'use strict'

const fs = require('node:fs')
const path = require('node:path')
const { isUtf8 } = require('node:buffer')
const { createHash } = require('node:crypto')
const moment = require('moment-timezone')
const { front, parse } = require('./parser.cjs')
const { images, downloads, checkFormat } = require('./formats.cjs')

const hash = bytes => createHash('sha256').update(bytes).digest('hex')
const MiB = 1024 ** 2
const markdown = /\.(md|markdown)$/i
const validQuery = query => /^(?:\?(?:v|ver|version)=[a-zA-Z0-9._-]{1,64})?$/.test(query)
const mediaURL = /^https:\/\/img\.nimbusk\.cc\/(?:posts\/v1|files\/v[12])\//
const unsafe = /[\x00-\x1f\x7f-\x9f\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069\\]/

function requireSafe(condition, message) {
  if (!condition) throw new Error(message)
}

// Check each directory before descending, then check the open descriptor and
// the final path again. Do not follow a newly substituted symlink or block on a FIFO.
function readSafe(root, relativePath, maxBytes = 64 * MiB) {
  const parts = relativePath.split('/')
  requireSafe(!unsafe.test(relativePath) && parts.every(part => part && part !== '.' && part !== '..'),
    '文件路径不安全')
  let file = path.resolve(root)
  let before
  let fd
  try {
    for (const [i, part] of parts.entries()) {
      requireSafe(fs.readdirSync(file).includes(part), '缺少文件或大小写不符')
      file = path.join(file, part)
      before = fs.lstatSync(file, { bigint: true })
      if (i + 1 < parts.length) requireSafe(before.isDirectory(), '目录不安全或存在符号链接')
    }
    requireSafe(before.isFile() && before.nlink === 1n && fs.realpathSync(file) === file, '必须是独立普通文件，禁止链接')
    requireSafe(before.size <= maxBytes, '文件大小超限')
    requireSafe((before.mode & 0o444n) !== 0n, '文件不可读')
    fd = fs.openSync(file, fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW | fs.constants.O_NONBLOCK)
    const verify = stat => requireSafe(['dev', 'ino', 'nlink', 'size', 'mtimeNs', 'ctimeNs'].every(k => stat[k] === before[k]),
      '读取期间文件发生变化')
    verify(fs.fstatSync(fd, { bigint: true }))
    const bytes = Buffer.alloc(Number(before.size))
    let n = 0
    while (n < bytes.length) {
      const read = fs.readSync(fd, bytes, n, bytes.length - n)
      requireSafe(read > 0, '文件读取不完整')
      n += read
    }
    verify(fs.fstatSync(fd, { bigint: true }))
    verify(fs.lstatSync(file, { bigint: true }))
    requireSafe(fs.realpathSync(file) === file, '文件实际路径发生变化')
    return bytes
  } catch (error) {
    if (error.code) throw new Error('文件无法安全读取 ' + error.code)
    throw error
  } finally {
    if (fd !== undefined) fs.closeSync(fd)
  }
}

function excluded(file, config) {
  const relative = file.slice('source/'.length)
  const parts = relative.split('/')
  if (['uploads', 'motherboard', 'avatars', 'images', 'icons', 'public', 'node_modules', 'themes'].includes(parts[0])) return true
  if (parts.some((p, i) => /^[_.]/.test(p) && !(i === 0 && p === '_posts'))) return true
  if (parts.includes('assets')) return true
  return [config.exclude, config.ignore, config.skip_render].flat().some(rule =>
    typeof rule === 'string' && rule && (path.matchesGlob(relative, rule) || path.matchesGlob(file, rule)))
}

function *documents(root, config, index) {
  if (index) {
    for (const file of index.keys()) {
      if (file.startsWith('source/') && markdown.test(file) && !excluded(file, config)) yield file
    }
    return
  }
  function *walk(dir) {
    const entries = fs.readdirSync(path.join(root, dir), { withFileTypes: true })
    // A post's namesake folder holds attachments, including possible Markdown
    // downloads. There is never a need to enumerate its old originals.
    const assets = new Set(entries.filter(e => markdown.test(e.name)).map(e => e.name.replace(markdown, '')))
    for (const entry of entries) {
      const file = dir + '/' + entry.name
      if (excluded(file, config)) continue
      if (entry.isDirectory()) {
        if (!dir.startsWith('source/_posts') || !assets.has(entry.name)) yield *walk(file)
      } else if (markdown.test(entry.name)) yield file
    }
  }
  requireSafe(fs.lstatSync(path.join(root, 'source')).isDirectory(), 'source 必须是实际目录')
  yield *walk('source')
}

function published(meta, config) {
  if (meta.published === false || meta.published === 'false' || meta.draft || meta.private || meta.encrypted || meta.encrypt || meta.password ||
      meta.visibility === 'private' || meta.layout === 'draft') return false
  if (config.future !== false || !meta.date) return true
  const zone = config.timezone
  requireSafe(!zone || moment.tz.zone(zone), '时区配置无效')
  const date = zone ? moment.tz(String(meta.date), moment.ISO_8601, zone) : moment(String(meta.date), moment.ISO_8601)
  requireSafe(date.isValid(), '无法确定发布日期')
  return !date.isAfter()
}

function decode(segment) {
  let decoded
  try { decoded = decodeURIComponent(segment) } catch { throw new Error('路径编码无效') }
  requireSafe(decoded && !unsafe.test(decoded) && !/[/:]|%[\da-f]{2}/i.test(decoded) &&
    !/^[.]/.test(decoded), '禁止隐藏文件、越界路径、控制字符或多重编码')
  return decoded
}

function resolve(doc, target, ids) {
  const { url, image } = target
  requireSafe(!/^file:/i.test(url), '禁止本地文件协议')
  if (!url || /^(?:#|\/\/|[a-z][a-z\d+.-]*:)/i.test(url) && !/^[a-z]:/i.test(url)) return
  const raw = url.split(/[?#]/, 1)[0]
  if (!raw || !image && (raw.endsWith('/') || /\.(?:md|markdown|html?|xml)$/i.test(raw))) return
  requireSafe(!unsafe.test(raw) && !/^[a-z]:/i.test(raw), '禁止磁盘绝对路径、反斜杠或控制字符')
  const shared = raw.startsWith('/uploads/')
  const absolute = raw.startsWith('/post/')
  if (raw.startsWith('/') && !absolute && !shared) return
  if (!image && !shared && !absolute && !/\.[^/]+$/.test(raw) && !/%2e/i.test(raw)) return
  if (/^(?:\.\/)?(?:motherboard|avatars|icons|images|themes|css|js)\//.test(raw)) return
  const parts = raw.replace(/^(?:\.\/|\/)/, '').split('/').map(decode)
  const ext = path.posix.extname(parts.at(-1)).slice(1).toLowerCase()
  const photo = images.has(ext)
  if (!shared && doc.post) {
    if (absolute) {
      requireSafe(doc.id && parts[1] === doc.id && parts.length > 2, '短链 ID 不属于本文章')
      parts.splice(0, 2)
    } else if (parts.length > 1) {
      const first = parts[0]
      requireSafe(!ids.has(first) || first === doc.id, '引用了其他文章的 ID')
      if (first === doc.id || first === doc.slug) {
        requireSafe(first !== 'assets', '同名目录与 assets 归属不明确')
        parts.shift()
      } else if (first !== 'assets') {
        if (/^[\da-f]+$/i.test(first)) throw new Error('未知或不属于本文章的 ID')
        return
      }
    }
  } else if (!shared) {
    if (absolute) throw new Error('页面不能使用文章 ID 短链')
    if (parts[0] !== 'assets') return
  }
  requireSafe(photo || downloads.has(ext), '不支持此附件格式')
  requireSafe(!image || photo, '图片目标不是允许的图片类型')
  requireSafe(!/^(?:credentials?|id_rsa|id_ed25519|secrets?|passwords?|_config|r2_credentials?|r2_secret_access_key)(?:[._-]|$)/i.test(parts.at(-1)), '禁止凭据或配置文件')
  const suffix = url.slice(raw.length)
  const query = suffix.split('#', 1)[0]
  let decoded
  try { decoded = decodeURIComponent(suffix) } catch { throw new Error('查询参数或锚点编码无效') }
  requireSafe(validQuery(query) && !unsafe.test(decoded) && !/\s|[<>"']/.test(suffix) &&
    !/(?:^|[#&?])(?:x-amz-[\w-]+|signature|token|access_token|password|secret)=/i.test(decoded),
  '查询参数或锚点不安全')
  const base = shared ? 'source' : doc.post ? doc.path.replace(markdown, '') : path.posix.dirname(doc.path)
  const native = shared || !doc.post || absolute || doc.id && raw.replace(/^\.\//, '').startsWith(doc.id + '/')
  return { path: [base, ...parts].join('/'), query, suffix, ext, photo, native }
}

// micromark and YAML use UTF-16 indices; rewriting uses raw UTF-8 byte ranges.
function offsets(text) {
  const positions = new Uint32Array(text.length + 1)
  let n = 0
  let i = 0
  for (const c of text) {
    positions[i] = n
    n += Buffer.byteLength(c)
    i += c.length
  }
  positions[i] = n
  return positions
}

function location(text, start) {
  const prefix = text.slice(0, start)
  const line = prefix.split(/\r\n?|\n/).length
  const column = [...prefix.slice(Math.max(prefix.lastIndexOf('\n'), prefix.lastIndexOf('\r')) + 1)].length + 1
  return { line, column }
}

// Only check collisions with files about to be excluded. An absolute site link
// never becomes an upload instruction, including a link to another article.
function sameSitePath(url, ids, host) {
  if (!/^(?:https?:)?\/\//i.test(url) && !/^\/(?!uploads\/|post\/)/.test(url)) return
  try {
    const address = new URL(url, 'https://' + host)
    if (address.host !== host) return
    const parts = address.pathname.slice(1).split('/').map(decode)
    if (parts[0] === 'post' && ids.has(parts[1])) {
      return [ids.get(parts[1]).replace(markdown, ''), ...parts.slice(2)].join('/')
    }
    return ['source', ...parts].join('/')
  } catch { return }
}

function scan(root, config = {}, index, remoteOnly = false) {
  const all = []
  const ids = new Map()
  const owners = new Map()
  const docs = []
  const remote = []
  const sameSite = []
  const host = new URL(config.url || 'https://nimbusk.cc/').host
  const files = new Map()
  const blobs = new Map()
  const errors = []
  let total = 0
  for (const file of documents(root, config, index)) {
    try {
      const bytes = index ? index.get(file) : readSafe(root, file)
      requireSafe(Buffer.isBuffer(bytes) && isUtf8(bytes), '文档须为有效 UTF-8')
      const text = bytes.toString('utf8')
      const header = front(text, meta => published(meta, config))
      if (!header) continue
      const post = file.startsWith('source/_posts/')
      if (post) {
        const folder = file.replace(markdown, '')
        requireSafe(!owners.has(folder), '同名目录归属不明确 ' + owners.get(folder))
        owners.set(folder, file)
      }
      const id = post && header.meta.abbrlink != null ? String(header.meta.abbrlink) : ''
      if (id) {
        requireSafe(/^[\w-]+$/.test(id), 'abbrlink 格式不明确')
        requireSafe(!ids.has(id), 'abbrlink 重复 ' + ids.get(id))
        ids.set(id, file)
      }
      all.push({ path: file, text, bytes, header, id, post, slug: path.posix.basename(file).replace(markdown, '') })
    } catch (error) { errors.push(file + ':' + error.message) }
  }
  function load(path, ext, photo) {
    if (files.has(path)) return
    if (index) {
      requireSafe(index.has(path), '索引缺少原件')
      return
    }
    const max = photo ? config.local_r2?.image_max_mib ?? 32 : config.local_r2?.download_max_mib ?? 64
    const bytes = readSafe(root, path, max * MiB)
    const digest = hash(bytes)
    const format = checkFormat(bytes, ext)
    if (!blobs.has(digest)) {
      total += bytes.length
      requireSafe(total <= 256 * MiB, '本轮去重内容超过 256 MiB')
      blobs.set(digest, bytes)
    }
    files.set(path, { path, hash: digest, bytes: blobs.get(digest), ...format })
  }
  for (const doc of all) {
    const { text, bytes, path } = doc
    let targets
    try { targets = parse(text, doc.header).targets } catch (error) {
      errors.push(path + ':' + error.message)
      continue
    }
    const refs = []
    let positions
    for (const target of targets) {
      const { start, end, kind, url } = target
      if (mediaURL.test(url)) remote.push(url)
      if (remoteOnly) continue
      const original = sameSitePath(url, ids, host)
      if (original) sameSite.push({ path, text, start, original })
      if (/^(?:https?:|data:|\/\/|#)/i.test(url)) continue
      const { line, column } = location(text, start)
      let attachment
      try {
        attachment = resolve(doc, target, ids)
        if (!attachment) continue
        const { path: file, ext, photo, suffix, query, native } = attachment
        requireSafe(!index || native, '索引中的插件别名无法由原生 Hexo 解析')
        load(file, ext, photo)
        positions ??= offsets(text)
        const a = positions[start]
        const b = positions[end - suffix.length]
        requireSafe(bytes.subarray(a, b).toString() + suffix === url, '原文字节定位失败')
        refs.push({ path: file, start: a, end: b, query, suffix, kind, line, column, url })
      } catch (error) {
        errors.push(path + ':' + line + ':' + column + ' ' + (attachment?.path || '') + ' ' + error.message)
      }
    }
    if (refs.length) docs.push({ path, bytes, hash: hash(bytes), refs })
  }
  for (const { path, text, start, original } of sameSite) {
    if (!files.has(original)) continue
    const { line, column } = location(text, start)
    errors.push(path + ':' + line + ':' + column + ' 同源引用仍依赖待排除原件 ' + original)
  }
  if (errors.length) throw new Error('附件预检失败，尚未保护，请勿暂存\n' + errors.join('\n') +
    (files.size ? '\n' + [...files.keys()].join('\n') : ''))
  return { scanned: all.length, docs, files: [...files.values()], remote }
}

module.exports = { scan, resolve, readSafe, validQuery }
