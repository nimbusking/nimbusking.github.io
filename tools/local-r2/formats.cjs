'use strict'

const { crc32 } = require('node:zlib')
const { isUtf8 } = require('node:buffer')

const images = new Set(['jpg', 'jpeg', 'png', 'gif', 'webp'])
const downloads = new Set(['pdf', 'zip', '7z', 'xmind', 'mmap', 'csv'])
const tag = (bytes, offset, length = 4) => bytes.toString('latin1', offset, offset + length)

// Inspect the container in place. Never decompress an attachment or execute a decoder.
function png(b) {
  if (tag(b, 0, 8) !== '\x89PNG\r\n\x1a\n' || b.readUInt32BE(8) !== 13 ||
      tag(b, 12) !== 'IHDR' || !b.readUInt32BE(16) || !b.readUInt32BE(20)) return false
  let data = 0
  for (let i = 8; i + 12 <= b.length;) {
    const size = b.readUInt32BE(i)
    const end = i + 8 + size
    const name = tag(b, i + 4)
    if (end + 4 > b.length || crc32(b.subarray(i + 4, end)) !== b.readUInt32BE(end)) return false
    if (name === 'IDAT') data += size
    if (name === 'IEND') return data > 0 && size === 0 && end + 4 === b.length
    i = end + 4
  }
  return false
}

function jpeg(b) {
  if (b.readUInt16BE() !== 0xffd8) return false
  let frame = false
  let scan = false
  for (let i = 2; i < b.length;) {
    if (b[i++] !== 0xff) return false
    while (b[i] === 0xff) i++
    const marker = b[i++]
    if (marker === 0xd9) return frame && scan && i === b.length
    const len = b.readUInt16BE(i)
    if (len < 2 || i + len > b.length) return false
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      if (len < 11 || !b.readUInt16BE(i + 3) || !b.readUInt16BE(i + 5)) return false
      frame = true
    }
    i += len
    if (marker !== 0xda) continue
    if (!frame || len < 8) return false
    const start = i
    while (i < b.length && (b[i] !== 0xff || b[i + 1] === 0 || (b[i + 1] & 0xf8) === 0xd0)) i++
    scan = i > start
  }
  return false
}

function gif(b) {
  if (!['GIF87a', 'GIF89a'].includes(tag(b, 0, 6)) || !b.readUInt16LE(6) || !b.readUInt16LE(8)) return false
  const palette = flags => flags & 128 ? 6 << (flags & 7) : 0
  let frame = false
  for (let i = 13 + palette(b[10]); i < b.length;) {
    const type = b[i++]
    if (type === 0x3b) return frame && i === b.length
    if (type === 0x21) i++ // extension label
    else if (type === 0x2c) {
      if (!b.readUInt16LE(i + 4) || !b.readUInt16LE(i + 6)) return false
      i += 9 + palette(b[i + 8])
      if (b[i] < 2 || b[i++] > 8 || !b[i]) return false
      frame = true
    } else return false
    while (b[i]) i += 1 + b[i]
    i++
  }
  return false
}

function webp(b) {
  if (tag(b, 0) !== 'RIFF' || b.readUInt32LE(4) + 8 !== b.length || tag(b, 8) !== 'WEBP') return false
  let frame = false
  let i = 12
  while (i + 8 <= b.length) {
    const size = b.readUInt32LE(i + 4)
    const name = tag(b, i)
    if (name === 'VP8 ') frame = size > 10 && tag(b, i + 11, 3) === '\x9d\x01\x2a'
    if (name === 'VP8L') frame = size > 5 && b[i + 8] === 0x2f
    if (name === 'ANMF') frame = size > 24 && ['VP8 ', 'VP8L', 'ALPH'].includes(tag(b, i + 24))
    i += 8 + size + (size & 1)
  }
  return frame && i === b.length
}

function zip(b, ext) {
  const end = b.lastIndexOf('PK\x05\x06', b.length - 22, 'latin1')
  if (end < 0 || end + 22 + b.readUInt16LE(end + 20) !== b.length || b.readUInt32LE(end + 4)) return false
  const n = b.readUInt16LE(end + 10)
  let i = b.readUInt32LE(end + 16)
  if (i + b.readUInt32LE(end + 12) !== end || n !== b.readUInt16LE(end + 8)) return false
  if (n && tag(b, 0) !== 'PK\x03\x04') return false
  let recognized = ext === 'zip'
  for (let count = 0; count < n; count++) {
    if (tag(b, i) !== 'PK\x01\x02') return false
    const local = b.readUInt32LE(i + 42)
    const size = b.readUInt16LE(i + 28)
    if (tag(b, local) !== 'PK\x03\x04' || size !== b.readUInt16LE(local + 26) ||
        local + 30 + size + b.readUInt16LE(local + 28) + b.readUInt32LE(i + 20) > end) return false
    const name = b.subarray(i + 46, i + 46 + size)
    if (!name.equals(b.subarray(local + 30, local + 30 + size))) return false
    if (ext === 'xmind' && /^content\.(xml|json)$/.test(name.toString())) recognized = true
    if (ext === 'mmap' && /^document\.xml$/i.test(name.toString())) recognized = true
    i += 46 + size + b.readUInt16LE(i + 30) + b.readUInt16LE(i + 32)
  }
  return recognized && i === end
}

function sevenZip(b) {
  if (tag(b, 0, 6) !== '7z\xbc\xaf\x27\x1c' || crc32(b.subarray(12, 32)) !== b.readUInt32LE(8)) return false
  const offset = Number(b.readBigUInt64LE(12)) + 32
  return offset + Number(b.readBigUInt64LE(20)) === b.length && crc32(b.subarray(offset)) === b.readUInt32LE(28)
}

function csv(b) {
  if (!isUtf8(b)) return false
  const text = b.toString().trim()
  return !!text && !/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(text) &&
    !/^(?:MZ|#!|<|@echo\b|(?:import|function|const|var|let)\s)/i.test(text) && /[,;\t]/.test(text)
}

function checkFormat(bytes, extension) {
  const ext = extension === 'jpeg' ? 'jpg' : extension
  const test = { jpg: jpeg, png, gif, webp, zip, xmind: zip, mmap: zip, '7z': sevenZip, csv,
    pdf: b => /^%PDF-\d\.\d\b/.test(tag(b, 0, 10)) && /%%EOF\s*$/.test(tag(b, Math.max(0, b.length - 1024), 1024))
  }
  try {
    if (Object.hasOwn(test, ext) && test[ext](bytes, ext)) {
      const mime = images.has(ext) ? 'image/' + (ext === 'jpg' ? 'jpeg' : ext) : 'application/octet-stream'
      return { ext, mime }
    }
  } catch (error) {
    if (!(error instanceof RangeError)) throw error // truncated header
  }
  throw new Error('附件格式无效或与后缀不符')
}

module.exports = { checkFormat, images, downloads }
