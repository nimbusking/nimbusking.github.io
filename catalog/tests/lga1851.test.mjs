import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildOriginal as buildData, read, safe } from '../tools/data.mjs'
import { check1851Images } from '../tools/lga1851-data.mjs'
import { tableRow, timelineStop } from '../tools/directory.mjs'
import { csv, engine, initial, valid } from '../src/catalog.ts'

const slug = 'lga1851'
const data = valid(JSON.parse(buildData(slug)), slug, true)
const api = engine(data)
const board = id => api.byId.get(slug + '-' + String(id).padStart(6, '0'))
const result = (filters, q = '') => api.query({ ...initial(), filters, q }).result

test('LGA1851 复用 Intel 字段，各型号可追溯，修订版各自保留编号', () => {
  assert.deepEqual(data.fields, JSON.parse(buildData('lga1700')).fields)
  assert.equal(new Set(data.fields.map(f => f.group)).size, 13)
  assert.equal(data.boards.length, 353)
  assert.equal(api.hasMedia, false)
  for (const b of data.boards) {
    assert.deepEqual(Object.keys(b.raw), data.fields.map(f => f.key))
    assert(b.links.product_page.url.startsWith('https://'))
    assert.equal(b.raw.memory_type, 'DDR5')
    for (const k of ['m2_count','sata_count','pcie_x16_count']) assert(Number.isInteger(b.normalized[k].value))
    assert(b.raw.m2_layout && b.raw.ethernet)
  }
  assert.match(board(200).raw.model, /Rev. 1\.0/)
  assert.match(board(201).raw.model, /Rev. 1\.2\/1\.3/)
  assert.notEqual(board(200).links.product_page.url, board(201).links.product_page.url)
  const broken = structuredClone(data)
  broken.boards[0].sources = ['javascript:void(0)']
  assert.throws(() => valid(broken, slug), /链接异常/)
  assert.throws(() => valid(data, 'lga1700'))
})

test('LGA1851 图片、厂商依据和缺图原因逐项匹配，不改变文字版参数', () => {
  const photos = valid(JSON.parse(buildData(slug, true, new Map(), 'remote')), slug, true)
  assert.equal(photos.schemaVersion, 2)
  assert.equal(photos.boards.filter(b => b.media?.board).length, 287)
  assert.equal(photos.boards.filter(b => b.media?.rear_io).length, 280)
  const gallery = engine(photos)
  assert.deepEqual(gallery.query(initial()).counts.images, {both:280,board:7,none:66})
  const state = gallery.decode(new URLSearchParams('v=1&gallery=1&images=both&images=board'), '', assert.fail)
  assert.equal(gallery.query(state).result.length, 287)
  assert.equal(api.options.images, undefined)
  assert.deepEqual(photos.boards.map(({media, ...b}) => b), data.boards)
  assert.equal(photos.boards.find(b => b.row === 1).media.board.large.source, 'r2-v1')
  assert.match(photos.boards.find(b => b.row === 328).media.board.caption, /6\.0/)
  assert.equal(photos.boards.find(b => b.row === 345).media, undefined)
  for (const view of [tableRow, timelineStop]) assert.match(view(photos), /gallery=1/)
  assert.doesNotMatch(tableRow(data), /gallery=1/)
  const m = read('platforms/lga1851/media')
  const check = () => check1851Images(m,api.byId,data.source.sha256,safe)
  check()
  const missing = m.omitted.pop()
  assert.throws(check, /缺少审核/)
  m.omitted.push(missing)
  m.items[0].evidence = 'https://example.com/other.webp'
  assert.throws(check, /未核准地址/)
  // 转载图须写明网站，且地址与图注里的网站一致。
  m.items[0].ref = 'https://kakaku.com/item/K0000358788/'
  m.items[0].evidence = 'https://img1.kakaku.k-img.com/images/productimage/fullscale/K0000358788.jpg'
  assert.throws(check, /未核准地址/)
  m.items[0].caption = '厂商宣传图，转自 TEKWIND。'
  assert.throws(check, /未核准地址/)
  m.items[0].caption = '厂商宣传图，转自 某论坛。'
  assert.throws(check, /未登记的转载网站/)
  m.items[0].caption = '厂商宣传图，转自 価格.com。'
  check()
  // 带水印的图和存档图片，在本平台只对七彩虹放开。
  const swap = brand => m.items.find(p => api.byId.get(p.target).normalized.brand === brand)
  const other = { ...m.items[0] }, own = swap('colorful'), kept = { ...own }
  Object.assign(own, { ref: 'https://detail.zol.com.cn/a.shtml', evidence: 'https://2f.zol-img.com.cn/a.jpg', caption: '图片转自中关村在线，带该站水印。' })
  check()
  Object.assign(own, { ref: 'https://web.archive.org/web/20240608014155id_/https://www.colorful.cn/a', evidence: 'https://web.archive.org/web/20240608014155id_/https://www.colorful.cn/a.jpg', caption: '图片取自网页存档中的厂商官网。' })
  check()
  own.evidence = 'https://web.archive.org/web/20240608014155id_/https://example.com/a.jpg'
  assert.throws(check)
  Object.assign(own, kept)
  Object.assign(m.items[0], { ref: 'https://detail.zol.com.cn/a.shtml', evidence: 'https://2f.zol-img.com.cn/a.jpg', caption: '图片转自中关村在线，带该站水印。' })
  assert.throws(check, /未登记的图片来源/)
  Object.assign(m.items[0], other)
  check()
})

test('LGA1150、LGA1155 可收登记网站的图和存档里的官网图，来源须与图注相符', () => {
  const safe = (url, allowed) => assert(allowed.includes(new URL(url).hostname), '未核准地址')
  const pic = { ref: 'https://detail.zol.com.cn/a.shtml', evidence: 'https://2f.zol-img.com.cn/a.jpg', reason: '核对', crop: '10x10+0+0',
    width: 10, height: 10, rotate: 0, large: { w: 10, h: 10 }, original: 'a'.repeat(64), rgba: 'b'.repeat(64), file: 'a'.repeat(64) + '.jpeg' }
  const check = (platform, brand, change) => {
    const target = platform + '-000001'
    const media = { sha256: 'v', items: [{ ...pic, target, role: 'board', ...change }], omitted: [{ target, role: 'rear_io', reason: '缺' }] }
    check1851Images(media, new Map([[target, { normalized: { brand } }]]), 'v', safe)
  }
  const old = 'https://web.archive.org/web/20130202022544id_/http://'
  const zol = { caption: '图片转自中关村在线，带该站水印。' }
  const manual = { ref: old + 'www.foxconnchannel.com/a', evidence: old + 'www.foxconnchannel.com/a.pdf', caption: '图片取自网页存档中的官方手册。' }
  for (const p of ['lga1150', 'lga1155']) {
    check(p, 'maxsun', zol)
    check(p, 'jingyue', { caption: '图片转自中关村在线。' })
    check(p, 'foxconn', manual)
    assert.throws(() => check(p, 'maxsun', { caption: '图片转自某论坛。' }), /未登记的图片来源/)
    assert.throws(() => check(p, 'maxsun', { caption: '图片转自新蛋。' }), /未核准地址/)
    assert.throws(() => check(p, 'jetway', manual))
  }
  // LGA1151 的 100、200 系只放开网站图，不收存档图。
  const plain = { caption: '厂商宣传图，转自 中关村在线。' }
  check('lga1151', 'asus', zol)
  check('lga1151', 'asus', plain)
  assert.throws(() => check('lga1151', 'foxconn', manual))
  for (const p of ['lga1700', 'lga1151-300']) assert.throws(() => check(p, 'asus', plain), /未登记的转载网站/)
  assert.throws(() => check('lga1151-300', 'asus', zol), /未登记的图片来源/)
  assert.throws(() => check('lga1700', 'maxsun', zol), /未登记的图片来源/)
  assert.throws(() => check('lga1700', 'foxconn', manual))
})

test('LGA1851 目录、交叉筛选和中文别名均指向当前平台', () => {
  const { counts } = api.query(initial())
  assert.deepEqual(counts.chipset, { Z890:123, B860:156, H810:59, W880:9, Q870:6 })
  assert.deepEqual(counts.brand, { asus:74, msi:55, gigabyte:81, asrock:60, asrockrack:6,
    colorful:26, maxsun:29, biostar:7, jingyue:5, nzxt:2, ecs:8 })
  const html = tableRow(data) + timelineStop(data)
  for (const chipset of Object.keys(counts.chipset)) assert(html.includes('chipset=' + chipset))
  assert.doesNotMatch(html, /停更|原表|Andyskiwis/)
  assert.equal(result({ chipset:['B860'], form:['matx'], slots:['4'], brand:['asus'] }).length, 12)
  assert(result({}, '微星 迫击炮 B860').includes(board(101)))
  assert(result({}, '华擎 太极').includes(board(210)))
  assert.equal(board(239).normalized.wifi, 'onboard')
  assert.equal(board(240).normalized.wifi, 'optional')
  assert.equal(board(305).normalized.wifi, 'unknown')
})

test('保留板载数、转接与共享限制，缺失值不命中已知数量筛选', () => {
  assert.deepEqual(board(64).normalized.m2_count, { value:4, status:'conditional', withCard:6 })
  assert(!result({m2Min:['5']}).includes(board(64)))
  assert.equal(board(75).normalized.m2_count.withCard, 8)
  assert.equal(board(346).normalized.m2_count.value, 4)
  assert.equal(board(342).normalized.sata_count.value, 0)
  assert(!result({sataMin:['1']}).includes(board(342)))
  assert.equal(board(14).normalized.pcie_x16_count.value, 0)
  assert.equal(result({pcbMin:['0']}).length, data.boards.filter(b => b.raw.pcb_layers !== null).length)
  assert.deepEqual(board(210).normalized.rear_usb_total, {a:0,c:10})
  const text = csv([board(210)],data.fields,data.source)
  assert.match(text, /使用 M2_2 时/)
  assert(text.includes(board(210).links.product_page.url))
  assert.doesNotMatch(text, /原表版本|原行号/)
})
