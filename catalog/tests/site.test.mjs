import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { candidates, assetRoute, checkSignature, isPostAssetURL } from '../tools/site-posts.mjs'
import { inventory, routes, sizes } from '../tools/site-snapshot.mjs'

test('附件路由按页面解相对路径，保留大小写和同名异目录，仅解码一次', () => {
  const page = 'post/1abc.html'
  assert.equal(assetRoute('1abc/图%20A.png?x=1#view', page), 'post/1abc/图 A.png')
  assert.equal(assetRoute('/post/2def/图 A.png', page), 'post/2def/图 A.png')
  assert.equal(assetRoute('https://nimbusk.cc/post/1abc/%2520.png', page), 'post/1abc/%20.png')
  assert.equal(assetRoute('https://elsewhere.test/post/1abc/图.png', page), undefined)
  assert.equal(assetRoute('data:image/png;base64,AA==', page), undefined)
  assert.throws(() => assetRoute('/post/1abc/子%2F图.png', page), /分隔符/)
  assert.throws(() => assetRoute('/post/1abc/%xx', page), URIError)
  assert.throws(() => assetRoute('//img.nimbusk.cc/mb/full/invalid.webp', page), /图片域名/)
  assert.deepEqual(candidates('data:image/png;base64,AA== 1x, 图%20A.png 2x'), ['data:image/png;base64,AA==', '图%20A.png'])
  assert.deepEqual(candidates('A.jpg, B.jpg 320w, C.jpg 640w'), ['A.jpg', 'B.jpg', 'C.jpg'])
})

test('文章只接受精确的图床对象路径，查询串、片段不改变资源归属', () => {
  const page = 'post/1abc.html'
  const host = 'https://img.nimbusk.cc/'
  const hash = 'a0'.repeat(32)
  const image = host + 'posts/v1/' + hash
  const file = host + 'files/v1/' + hash
  const named = host + 'files/v2/' + hash + '/' + 'b'.repeat(64)
  for (const ext of ['jpg', 'png', 'gif', 'webp']) {
    const link = image + '.' + ext + '?a=1&b=2#view'
    assert(isPostAssetURL(link, true))
    assert.equal(assetRoute(link, page, true), undefined)
  }
  for (const ext of ['pdf', 'zip', '7z', 'xmind', 'mmap', 'csv', 'exe', 'dll']) {
    const link = file + '.' + ext + '#page=1'
    assert(isPostAssetURL(link))
    assert.equal(assetRoute(link, page), undefined)
    assert.throws(() => assetRoute(link, page, true), /图片域名/)
  }
  for (const ext of ['pdf', 'zip', '7z', 'xmind', 'mmap', 'csv']) {
    const link = named + '.' + ext + '?v=1#page=2'
    assert(isPostAssetURL(link))
    assert.equal(assetRoute(link, page), undefined)
    assert.throws(() => assetRoute(link, page, true), /图片域名/)
  }
  for (const link of [
    named + '.exe', named + '.dll', named + '.webp', named + '/x.zip',
    named.slice(0, -1) + '.mmap', named.replace('v2/', 'v1/') + '.pdf',
    file.replace('v1/', 'v2/') + '.pdf', named.replace(hash, hash.toUpperCase()) + '.pdf',
    image + '.pdf', file + '.webp', file + '.xlsx', image + '.png/extra',
    host + 'mb/full/' + hash + '.webp', image.slice(0, -1) + '.png', image + '0.png',
    image.replace(hash, hash.toUpperCase()) + '.png', image.replace('v1/', 'v2/../v1/') + '.png',
    image.replace('https:', '') + '.png', image.replace('https:', 'http:') + '.png',
    image.replace('img.', 'user@img.') + '.png', image.replace('.cc/', '.cc:443/') + '.png',
  ]) {
    assert(!isPostAssetURL(link))
    assert.throws(() => assetRoute(link, page), /图片域名/)
  }
})

test('普通页面允许文章图片及下载，拒绝主板资源、非法图床地址和下载文件作为图片', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'site-inventory-')) + '/'
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  const check = html => {
    fs.writeFileSync(dir + 'index.html', html)
    return inventory(dir)
  }
  const key = 'a'.repeat(64)
  const image = 'https://img.nimbusk.cc/posts/v1/' + key + '.webp'
  const file = 'https://img.nimbusk.cc/files/v1/' + key + '.pdf'
  const board = 'https://img.nimbusk.cc/mb/full/' + key + '.webp'
  assert(check('<img data-src="' + image + '"><a href="' + file + '#page=2">下载</a>')['index.html'])
  for (const html of [
    '<img data-src="' + board + '">', '<img srcset="' + image + ' 1x, ' + board + ' 2x">',
    "<a href='" + board + "'>", '<img src="' + file + '">', '<img src="' + image + '.bad">',
    '<div id="mb-catalog">', '<script src="/motherboard/static/app.js">',
  ]) assert.throws(() => check(html), /index\.html/)
})

test('旧快照无 legacy 仍有效，新的物理归属不得重复', () => {
  const info = { sha256: 'a'.repeat(64), bytes: 100 }
  const old = { current: { 'index.md': info }, previous: { 'static/data/test.json': info } }
  assert.deepEqual(Object.keys(routes(old)), ['motherboard/index.html', 'motherboard/static/data/test.json'])
  const additions = { 'static/images/test.webp': info }
  assert.equal(Object.keys(routes({ ...old, legacy: additions })).length, 3)
  assert.throws(() => routes({ ...old, legacy: old.previous }), /重复清单路径/)
})

test('容量恰好达标通过，站点、主板图、单份 JSON、当前 JS + CSS 各超一字节拒绝', () => {
  const files = {
    'motherboard/static/images/large.webp': { bytes: 600000000 },
    'motherboard/static/data/one.json': { bytes: 2600000 },
    'motherboard/static/assets/app.js': { bytes: 450000 },
    'motherboard/static/assets/style.css': { bytes: 50000 },
    'motherboard/static/assets/legacy.js': { bytes: 100000 },
    'post/abc/image.webp': { bytes: 296800000 },
  }
  const release = { current: { 'static/assets/app.js': {}, 'static/assets/style.css': {} } }
  const measured = sizes(files, release)
  assert.equal(measured.bytes, 900000000)
  assert.equal(measured.siteWebp, 896800000)
  assert.equal(measured.catalogWebp, 600000000)
  assert.equal(measured.scriptStyle, 500000)
  const over = (key, limit, message) => assert.throws(() =>
    sizes({ [key]: { bytes: limit + 1 } }, release), message)
  over('index.html', 900000000, /站点超限/)
  over('motherboard/static/images/large.webp', 600000000, /图集超限/)
  over('motherboard/static/data/one.json', 2600000, /JSON 超限/)
  over('motherboard/static/data/am5.123.json', 8300000, /JSON 超限/)
  over('motherboard/static/data/lga1700.123.json', 4250000, /JSON 超限/)
  over('motherboard/static/assets/app.js', 500000, /脚本与样式超限/)
})

test('附件扩展名错误、下载返回 HTML 和缺少 WebP 文件头均阻断', () => {
  const png = Buffer.from('89504e470d0a1a0a', 'hex')
  checkSignature('post/1a/图.png', png)
  assert.throws(() => checkSignature('post/1a/图.jpg', png), /附件签名异常/)
  assert.throws(() => checkSignature('post/1a/文档.pdf', Buffer.from('<html>')), /附件签名异常/)
  assert.throws(() => checkSignature('post/1a/图.webp', Buffer.from('RIFF')), /WebP 签名异常/)
})
