import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildOriginal as buildData, read, requireOriginal } from '../tools/data.mjs'
import { valid, engine, initial, csv, encode, equal, val, imageUrl, largeImageUrl } from '../src/catalog.ts'
const slug = 'lga1700'
const data = valid(JSON.parse(buildData(slug)), slug)
const { query, decode, fields } = engine(data)
const at = (i) => data.boards[i - 12]
const rows = (filters = {}, q = '') => query({ ...initial(), filters, q }).result.map((b) => b.row)

test('黄金数据与板载数量', () => {
  const { counts } = query(initial())
  assert.equal(data.boards.length, 479)
  assert.equal(Object.keys(counts.brand).length, 12)
  assert.equal(Object.keys(counts.chipset).length, 7)
  assert.deepEqual(counts.memory, { DDR5: 259, DDR4: 220 })
  for (const n of [129, 353, 367]) assert.equal(val(at(n), 'memory_type'), 'DDR5')
  for (const n of [147, 152, 159, 331]) assert.equal(val(at(n), 'memory_type'), 'DDR4')
  assert.deepEqual(counts.wifi, { onboard: 211, optional: 101, none: 103, unknown: 12, versions: 52 })
  assert.equal(at(272).normalized.wifi, 'optional')
  assert.equal(at(304).normalized.wifi, 'unknown')
  assert.match(val(at(259), 'model'), /TX Gaming/)
  assert.deepEqual(at(14).normalized.rear_usb_total, { a: 6, c: 3 })
  assert.deepEqual(at(42).normalized.rear_usb_total, { a: 9, c: 3 })
  assert.deepEqual(at(116).normalized.rear_usb_total, { a: 4, c: 0 })
  for (const n of [119, 276]) assert.equal(val(at(n), 'rear_usb_c'), 'X')
  assert.equal(counts.pcbMin[0], 430)
  assert.deepEqual(
    [2, 3, 4, 5].map((x) => counts.m2Min[x]),
    [403, 232, 120, 37],
  )
  assert.equal(at(31).normalized.m2_count.status, 'conditional')
  assert.deepEqual(at(42).normalized.m2_count, { value: 3, status: 'conditional', withCard: 5 })
  assert.equal(at(19).normalized.wifi, 'optional')
  assert.equal(at(490).raw.vcore_phases, 'r')
  assert(!at(490).issues.vcore_phases)
  assert.equal(val(at(490), 'vcore_phases'), '16 组供电模组')
  assert.deepEqual(at(280).normalized.rear_usb_total, { a: 5, c: 1 })
  assert.equal(at(32).raw.ethernet, null)
  assert.match(val(at(32), 'ethernet'), /10GbE/)
  assert.equal(data.boards.filter((b) => ['B760', 'Z790'].includes(b.raw.chipset)).length, 235)
  assert.equal(rows({ chipset: ['B760', 'Z790'] }).length, 236)
  assert.equal(at(51).normalized.chipset, 'Z790')
  assert.match(val(at(337), 'model'), /B760/)
  assert.equal(at(278).links.manual_zh_cn, undefined)
  const edits = read('platforms/lga1700/overrides').edits
  for (const e of edits) assert.throws(() => requireOriginal(e, 'changed'))
})
test('搜索别名、组合与列范围', () => {
  assert.deepEqual(rows({}, '微星 DDR5'), rows({}, 'ＭＳＩ ddr5'))
  assert.deepEqual(rows({}, 'Mortar'), rows({}, '迫击炮'))
  assert(rows({}, '迫击炮').includes(231))
  assert(rows({}, 'AX211').includes(12))
  assert(!rows({}, 'PCIe M.2不受影响').includes(19))
  assert.deepEqual(
    rows({ chipset: ['B760'], memory: ['DDR5'], form: ['matx'], slots: ['4'], brand: ['asus'] }),
    [118, 145, 226, 227, 228, 229, 230, 324],
  )
  for (const desc of [true, false]) {
    const result = query({ ...initial(), sort: 'pcb_layers', desc }).result
    assert(result.slice(0, 430).every((b) => Number.isInteger(b.normalized.pcb_layers.value)))
    assert(result.slice(430).every((b) => b.normalized.pcb_layers.value === null))
    assert.equal(result[0].raw.pcb_layers, desc ? 14 : 4)
  }
})
test('比较保留限制条件、批注和资料版本', () => {
  for (const k of ['sata_count', 'm2_count', 'ethernet']) assert(!equal([at(12), at(13)], k))
  assert(equal([at(12), at(13)], 'memory_type'))
  const b = structuredClone(at(19))
  b.notes.sata_count[0].cell = 'AM66'
  assert(equal([at(19), b], 'sata_count'))
  b.notes.sata_count[0].text += '限制'
  assert(!equal([at(19), b], 'sata_count'))
  assert(data.fields.every((f) => equal([at(12), at(12)], f.key)))
})
test('URL 白名单、顺序、限额与隔离', () => {
  const s = {
    ...initial(),
    filters: { form: ['matx'], slots: ['4'] },
    q: 'a + b',
    view: 'compare',
    ids: [at(13).id, at(12).id],
    diff: true,
  }
  const alerts = []
  const load = (str) => decode(new URLSearchParams(str), 'rev', (msg) => alerts.push(msg))
  assert.deepEqual(load(encode(s, 'rev')), s)
  assert.deepEqual(load('v=222&brand=msi'), initial())
  assert.deepEqual(load('v=1&form=all&size=5&cols=unknown,brand&sort=__proto__').cols, ['brand', 'model'])
  assert.equal(
    load(
      'view=compare&ids=gone&' +
        data.boards
          .slice(0, 6)
          .map((x) => 'ids=' + x.id)
          .join('&'),
    ).ids.length,
    4,
  )
  assert.equal(alerts.length, 2)
})
test('CSV 文本、控制字符和转义', () => {
  const b = structuredClone(at(12))
  b.raw.model = '中"文\n测试'
  const output = () => csv([b], [fields.get('model')])
  assert.equal(output(), '\ufeff"主板型号"\r\n"中""文\n测试"\r\n')
  for (const prefix of ['=', ' +', '-', '@', '\t@', '\r＝', '＋', '　＠']) {
    b.raw.model = prefix + 'attack'
    assert(output().includes('\r\n"\''))
    assert(!output().includes('\t'))
  }
})
test('拒绝重复 ID、错误版本、外链与非法媒体路径', () => {
  for (const patch of [
    (d) => (d.schemaVersion = 3),
    (d) => (d.boards[0].id = d.boards[1].id),
    (d) => delete d.boards[0].raw.model,
    (d) => (d.boards[0].links.product_page.url = 'javascript:1'),
    (d) => (d.boards[0].media = { board: { thumb: { file: '../test' } } }),
  ]) {
    const d = structuredClone(data)
    patch(d)
    assert.throws(() => valid(d, slug, true))
  }
})
test('图集只有复核记录，图文版 ID、筛选和规格完全一致', () => {
  const hashes = new Map()
  const d = valid(JSON.parse(buildData(slug, true, hashes)), slug, true)
  const m = read('platforms/lga1700/media')
  assert.equal(hashes.size, 1714)
  for (const item of m.items)
    for (const file of [item.thumb, item.large]) assert.equal(hashes.get(file.file), file.sha256)
  for (const b of d.boards)
    for (const image of Object.values(b.media))
      for (const variant of [image.thumb, image.large]) assert.deepEqual(Object.keys(variant), ['file', 'w', 'h'])
  assert.equal(m.items.length, 954)
  assert.equal(m.omitted.length, 37)
  assert.equal(new Set(m.items.map((p) => p.large.file)).size, 857)
  assert.equal(new Set(m.items.map((p) => p.thumb.file)).size, 857)
  assert.equal(d.boards.filter((b) => b.media).length, 479)
  assert.equal(d.boards.filter((b) => b.media.board && b.media.rear_io).length, 475)
  assert.deepEqual(d.boards.filter((b) => !b.media.board).map((b) => b.row), [65, 390])
  assert.deepEqual(d.boards.filter((b) => !b.media.rear_io).map((b) => b.row), [86, 223])
  const targets = (ref) => m.items.filter((p) => p.ref === ref).map((p) => d.boards.find((b) => b.id === p.target).row)
  assert.deepEqual(targets('D9'), [32])
  assert.deepEqual(targets('E65'), [102])
  assert.deepEqual(targets('E99'), [85, 94])
  assert.deepEqual(targets('E309'), [34])
  assert.equal(targets('BD333').length, 2)
  assert.deepEqual(targets('F21'), [380])
  assert.deepEqual(targets('P286'), [56])
  assert.match(d.boards[451 - 12].media.board.caption, /Rev 1\.1/)
  assert(m.items.some((p) => p.large.h > 1280))
  assert(m.items.every((p) => p.thumb.w <= 360 && p.thumb.h <= 320))
  for (const b of d.boards) delete b.media
  assert.deepEqual(d, data)
})

test('同源旧版可带完整摘要，双份和外置版仅公开受控的大图摘要', () => {
  const hashes = new Map()
  const local = JSON.parse(buildData(slug, true, hashes))
  const dual = JSON.parse(buildData(slug, true, new Map(), 'dual'))
  assert.equal(dual.schemaVersion, 2)
  assert.deepEqual(dual, JSON.parse(buildData(slug, true, new Map(), 'remote')))
  const unique = new Set()
  for (const [i, b] of dual.boards.entries()) {
    for (const [role, { thumb, large }] of Object.entries(b.media)) {
      const old = local.boards[i].media[role]
      assert.deepEqual(thumb, old.thumb)
      assert.equal(imageUrl(thumb.file), '/motherboard/static/images/' + thumb.file)
      const sha256 = hashes.get(old.large.file)
      assert.deepEqual(large, { source: 'r2-v1', sha256, w: old.large.w, h: old.large.h })
      const url = largeImageUrl(large)
      assert.equal(url, 'https://img.nimbusk.cc/mb/full/' + sha256 + '.webp')
      unique.add(url)
      for (const file of [old.thumb, old.large]) file.sha256 = hashes.get(file.file)
      assert.equal(largeImageUrl(old.large), imageUrl(old.large.file))
    }
  }
  assert.equal(unique.size, 857)
  assert.equal(valid(local, slug, true), local)
  assert.equal(valid(dual, slug, true), dual)
  const params = new URLSearchParams('v=1&gallery=1&view=compare&ids=lga1700-000001&ids=lga1700-000002')
  assert.deepEqual(engine(dual).decode(params, 'new', assert.fail), engine(local).decode(params, 'old', assert.fail))
  for (const board of dual.boards) delete board.media
  assert.deepEqual(dual, { ...data, schemaVersion: 2 })
})

test('发布拒绝异常图种，客户端隔离该图且保留参数、同板其他图种与原始输入', () => {
  const remote = JSON.parse(buildData(slug, true, new Map(), 'remote'))
  const first = remote.boards[0]
  const { board, rear_io } = first.media
  const { large, thumb } = board
  const check = (picture) => {
    const candidate = { ...remote, boards: [{ ...first, media: { board: picture, rear_io } }] }
    let warnings = 0
    const browser = valid(candidate, slug, false, () => warnings++)
    assert.equal(warnings, 1)
    assert.deepEqual(browser.boards[0], { ...first, media: { rear_io } })
    assert.throws(() => valid(candidate, slug, true), /图片/)
  }
  for (const extra of [
    { source: 'local' }, { source: undefined }, { sha256: large.sha256.slice(0, 24) },
    { sha256: large.sha256.toUpperCase() }, { sha256: '../' + large.sha256 },
    { sha256: large.sha256 + '?x' }, { sha256: [large.sha256] },
    { url: 'https://img.nimbusk.cc/' }, { revision: 'a'.repeat(40) },
    { file: thumb.file }, { w: 0 }, { h: 1.5 }, { h: 20000 },
  ]) {
    const image = { ...large, ...extra }
    check({ ...board, large: image })
    assert.throws(() => largeImageUrl(image))
  }
  for (const file of ['../' + thumb.file, '//' + thumb.file, thumb.file + '#x', '%2f' + thumb.file, [thumb.file]]) {
    check({ ...board, thumb: { ...thumb, file } })
    assert.throws(() => imageUrl(file))
  }
  check(null)
  check({ ...board, large: thumb })
  check({ ...board, thumb: { ...thumb, source: 'r2-v1' } })
  check({ ...board, thumb: { ...thumb, sha256: large.sha256 } })
  check({ ...board, thumb: { ...thumb, w: 361 } })
  check({ ...board, alt: '' })
  check({ ...board, caption: {} })
  const local = JSON.parse(buildData(slug, true))
  local.boards[0].media.board.large.sha256 = '0'.repeat(64)
  assert.throws(() => valid(local, slug, true), /图片/)
  for (const media of [null, [], {}, { badRole: board }, { board: { ...board, large: null } }]) {
    const broken = { ...remote, boards: [{ ...first, media }] }
    assert.throws(() => valid(broken, slug, true), /图片/)
    assert.equal(engine(valid(broken, slug)).hasMedia, false)
  }
})
