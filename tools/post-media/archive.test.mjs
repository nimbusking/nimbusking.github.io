import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { checkReceipt, folder, hash, images, regular, verifySources } from './plan.mjs'

test('存量图片与历史清单、回读收据一致', () => {
  assert.equal(images.length, 642)
  checkReceipt(JSON.parse(fs.readFileSync(folder + 'receipt.json')))
  verifySources()
})

test('下载清单对应独立的 Git 原件和按内容寻址的 R2 对象', () => {
  const { version, base, files } = JSON.parse(fs.readFileSync(folder + 'downloads.json'))
  assert.equal(version, 1)
  assert.equal(base, 'https://img.nimbusk.cc/')
  assert.equal(files.length, 18)
  for (const field of ['key', 'file', 'path']) {
    assert.equal(new Set(files.map(o => o[field])).size, files.length)
  }
  for (const entry of files) {
    assert.match(entry.file, /^[\w-]+\/[^/\\]+\.(?:pdf|csv|zip|7z|xmind|mmap|exe|dll)$/)
    const data = regular(path.join('media/posts', entry.file))
    assert.equal(data.length, entry.bytes)
    assert.equal(hash(data), entry.sha256)
    assert.equal(entry.key, 'files/v1/' + entry.sha256 + path.extname(entry.file))
    assert.equal(decodeURIComponent(path.basename(entry.path)), path.basename(entry.file))
  }
})
