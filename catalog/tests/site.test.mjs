import test from 'node:test'
import assert from 'node:assert/strict'
import { candidates, assetRoute, checkSignature } from '../tools/site-posts.mjs'
import { routes, sizes } from '../tools/site-snapshot.mjs'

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
    'motherboard/static/data/one.json': { bytes: 2500000 },
    'motherboard/static/assets/app.js': { bytes: 450000 },
    'motherboard/static/assets/style.css': { bytes: 50000 },
    'motherboard/static/assets/legacy.js': { bytes: 100000 },
    'post/abc/image.webp': { bytes: 296900000 },
  }
  const release = { current: { 'static/assets/app.js': {}, 'static/assets/style.css': {} } }
  const measured = sizes(files, release)
  assert.equal(measured.bytes, 900000000)
  assert.equal(measured.siteWebp, 896900000)
  assert.equal(measured.catalogWebp, 600000000)
  assert.equal(measured.scriptStyle, 500000)
  const over = (key, limit, message) => assert.throws(() =>
    sizes({ [key]: { bytes: limit + 1 } }, release), message)
  over('index.html', 900000000, /站点超限/)
  over('motherboard/static/images/large.webp', 600000000, /图集超限/)
  over('motherboard/static/data/one.json', 2500000, /JSON 超限/)
  over('motherboard/static/assets/app.js', 500000, /脚本与样式超限/)
})

test('附件扩展名错误、下载返回 HTML 和缺少 WebP 文件头均阻断', () => {
  const png = Buffer.from('89504e470d0a1a0a', 'hex')
  checkSignature('post/1a/图.png', png)
  assert.throws(() => checkSignature('post/1a/图.jpg', png), /附件签名异常/)
  assert.throws(() => checkSignature('post/1a/文档.pdf', Buffer.from('<html>')), /附件签名异常/)
  assert.throws(() => checkSignature('post/1a/图.webp', Buffer.from('RIFF')), /WebP 签名异常/)
})
