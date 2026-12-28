import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { info } from '../hedt/src/platforms.ts'
import { csv, encode, engine, equal, show, val, valid } from '../hedt/src/catalog.ts'
import { pageData, entries } from '../hedt/data.mjs'

const pages = Object.fromEntries(Object.keys(info).map((k) => [k, pageData(k)]))
const open = (api, q) => api.decode(new URLSearchParams(q), 'r', assert.fail)
const run = (api, q) => api.query(open(api, q)).result

test('编号稳定且唯一，每款都有官方链接', () => {
  const ids = JSON.parse(fs.readFileSync('hedt/data/identities.json', 'utf8'))
  assert.equal(new Set(Object.values(ids)).size, Object.keys(ids).length)
  for (const [slug, data] of Object.entries(pages)) for (const b of data.boards) {
    assert(b.id.startsWith(slug + '-') && Object.values(ids).includes(b.id))
    assert(Object.keys(b.links).length, b.id)
    assert.equal(b.raw.socket.split('（')[0], slug === 'x99' ? 'LGA2011-3' : info[slug].sockets[b.normalized.chipset], b.id)
  }
})
test('同页同品牌没有重复型号', () => {
  for (const { boards } of Object.values(pages)) {
    const names = boards.map((b) => (b.raw.brand + b.raw.model).toLowerCase().replace(/[\s_-]/g, ''))
    assert.deepEqual(names.filter((x, i) => names.indexOf(x) !== i), [])
  }
})
test('数量关系成立', () => {
  for (const { boards } of Object.values(pages)) for (const b of boards) {
    const n = (k) => b.normalized[k].value
    if (n('pcie_x16_full') !== null) assert(n('pcie_x16_full') <= n('pcie_x16_count'), b.id)
    if (n('memory_channels') !== null) assert(n('dimm_slots') >= n('memory_channels') || n('dimm_slots') < 4 || b.notes.dimm_slots || b.notes.memory_channels, b.id)
  }
})
test('筛选计数与点击后的结果一致，内存条种类可多选', () => {
  for (const data of Object.values(pages)) {
    const api = engine(data), { counts } = api.query(open(api, ''))
    for (const k of Object.keys(api.options)) for (const x of api.options[k])
      assert.equal(run(api, k + '=' + encodeURIComponent(x)).length, counts[k][x] ?? 0, k + x)
    for (const x of api.options.module) for (const b of run(api, 'module=' + x)) assert(b.normalized.module.includes(x), x)
  }
})
test('内存类型筛选，双插槽主板两边都能找到', () => {
  const api = engine(pages.x99), ids = (x) => run(api, 'memory=' + x).map((b) => b.id)
  assert.deepEqual(api.options.memory, ['DDR3', 'DDR4'])
  const both = pages.x99.boards.filter((b) => b.raw.memory_type === 'DDR4+DDR3').map((b) => b.id)
  assert.equal(both.length, 5)
  assert.deepEqual(ids('DDR3').filter((x) => ids('DDR4').includes(x)), both)
  assert.equal(ids('DDR3').length + ids('DDR4').length - both.length, pages.x99.boards.length)
  assert.deepEqual(engine(pages.threadripper).options.memory, ['DDR4', 'DDR5'])
})
test('处理器筛选不含不支持和未确认的主板，勾选后才包含未确认', () => {
  for (const data of Object.values(pages)) {
    const api = engine(data)
    for (const x of api.options.processor) {
      const base = run(api, 'processor=' + x)
      assert(base.every((b) => ['yes', 'partial'].includes(b.cpu[x])))
      const { result, unknown } = api.query(open(api, 'processor=' + x + '&unknown=1'))
      assert.equal(result.length, base.length + unknown)
    }
  }
  const api = engine(pages.threadripper)
  assert(run(api, 'processor=TR7000').every((b) => ['TRX50', 'WRX90'].includes(b.raw.chipset)))
  assert(run(api, 'processor=TR2000').every((b) => b.raw.chipset === 'X399'))
})
test('中英文连写与加空格的搜索结果相同', () => {
  const api = engine(pages.x299), find = (q) => run(api, 'q=' + encodeURIComponent(q)).map((b) => b.id)
  assert(find('华硕 X299').length)
  assert.deepEqual(find('华硕X299'), find('华硕 X299'))
})
test('分享链接往返，失效条件被忽略', () => {
  const api = engine(pages.x299)
  const [a, b] = pages.x299.boards
  const s = open(api, 'v=1&brand=asus&m2Min=2&sort=memory_max&dir=desc&view=compare&ids=' + a.id + '&ids=' + b.id)
  assert.deepEqual(open(api, encode(s, 'r')), s)
  assert.deepEqual(open(api, 'chipset=Z790').filters, {})
})
test('缺失值显示未确认，对比能找出差异', () => {
  const data = structuredClone(pages.x99)
  delete data.boards[0].raw.pcie_multi
  assert.equal(show(data.boards[0], 'pcie_multi'), '未确认')
  assert.equal(equal([data.boards[0], data.boards[0]], 'model'), true)
  const other = data.boards.find((b) => val(b, 'model') !== val(data.boards[0], 'model'))
  assert.equal(equal([data.boards[0], other], 'model'), false)
})
test('CSV 防公式并带批注', () => {
  const data = structuredClone(pages.x99), b = data.boards[0]
  b.raw.model = '=1+1'
  b.notes.model = [{ text: '说明', cell: '规格' }]
  assert.match(csv([b], data.fields.filter((f) => f.key === 'model')), /"'=1\+1（说明）"/)
})
test('异常图片和链接被拦下', () => {
  const data = structuredClone(pages.x299), b = data.boards.find((x) => x.media)
  b.media.board = { ...Object.values(b.media)[0], thumb: { file: '../x.webp', w: 1, h: 1 } }
  assert.throws(() => valid(data, 'x299'))
  let flagged = false
  valid(data, 'x299', () => { flagged = true })
  assert(flagged)
  data.boards[0].sources = ['javascript:alert(1)']
  assert.throws(() => valid(data, 'x299', () => {}))
})
test('首页数量与查询页一致', () => {
  for (const e of entries()) {
    assert.equal(e.count, pages[e.slug].boards.length)
    assert.equal(e.chipLinks.reduce((n, x) => n + +/<i>(\d+)/.exec(x)[1], 0), e.count)
  }
})
test('每张大图都已上传并从公开地址核对', () => {
  const done = JSON.parse(fs.readFileSync('hedt/uploaded.json', 'utf8'))
  for (const i of JSON.parse(fs.readFileSync('hedt/media.json', 'utf8'))) assert(done[i.large.sha256], i.id)
})
test('用到网页存档的主板都有标注，其他主板没有', () => {
  for (const { boards } of Object.values(pages)) for (const b of boards) {
    assert.equal(!!b.archived, b.sources.some((u) => new URL(u).hostname === 'web.archive.org'), b.id)
    assert(Object.values(b.links).every((l) => !l.url.includes('web.archive.org')), b.id)
  }
})
