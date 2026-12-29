import assert from 'node:assert/strict'
import test from 'node:test'
import { addSplit, buildData } from '../tools/data.mjs'
import { csv, engine, initial, project, splitText, valid } from '../src/catalog.ts'

const load = p => JSON.parse(buildData(p))
test('通道拆分筛选按拆法多选，款数与说明一致', () => {
  for (const p of ['am5', 'lga1700', 'lga1851']) {
    const raw = load(p), data = p === 'am5' ? project(raw, 'raphael') : raw, api = engine(data)
    const has = (b, kind, m) => b.split?.some(s => s.kind === kind && s.modes?.includes(m))
    const want = { x4x4x4x4: ['single', 'x4+x4+x4+x4'], x8x4x4: ['single', 'x8+x4+x4'], x8x8: ['single', 'x8+x8'], dual: ['dual', 'x8+x8'] }
    assert(api.options.split.length > 1)
    for (const k of api.options.split) {
      const s = initial(data.profile); s.filters.split = [k]
      const r = api.query(s), ids = data.boards.filter(b => has(b, ...want[k])).map(b => b.id)
      assert(ids.length)
      assert.deepEqual(r.result.map(b => b.id).sort(), ids.sort(), p + k)
      assert.equal(r.counts.split[k], ids.length)
      assert.equal(r.noSplit, data.boards.filter(b => !b.split).length)
    }
    const s = initial(data.profile); s.filters.split = api.options.split.slice(0, 2)
    assert.equal(api.query(s).result.length, data.boards.filter(b => s.filters.split.some(k => has(b, ...want[k]))).length)
  }
})

test('其他平台没有通道拆分筛选', () => {
  assert.deepEqual(engine(load('lga1200')).options.split, [])
})

test('锐龙 8000 的限制只出现在对应处理器视图', () => {
  const raw = load('am5')
  assert(raw.boards.some(b => b.profile !== 'raphael' && b.split?.some(s => s.no)))
  const asus = raw.boards.filter(b => b.profile === 'raphael' && b.normalized.brand === 'Asus' && b.split?.some(s => s.no))
  assert.deepEqual(asus, [])
})

test('详情文字与导出带上拆法、条件和来源', () => {
  assert.equal(splitText({ kind: 'single', slot: 'PCIE1', modes: ['x8+x8'], cpu: '锐龙 7000', need: '需使用 PCIe 转接卡' }),
    '单槽 PCIE1 · x8+x8（锐龙 7000）。需使用 PCIe 转接卡。')
  assert.equal(splitText({ kind: 'single', slot: 'PCIE1', no: true }), '单槽 PCIE1 · 官方写明不支持。')
  const data = load('lga1700'), b = data.boards.find(b => b.id === 'lga1700-000266')
  assert(csv([b], data.fields.filter(f => f.key === 'pcie_x16_bandwidth'), data.source).includes(b.split[0].url))
})

test('拒绝格式不对的拆分记录', () => {
  const make = () => ({ boards: [{ id: 'x-1' }] }), ok = { id: 'x-1', kind: 'single', slot: 'A', modes: ['x8+x8'], source: 's', url: 'https://a.cn/', quote: 'q' }
  assert.equal(addSplit(make(), 'x', [ok]).boards[0].split[0].quote, undefined)
  for (const bad of [{ id: 'x-2' }, { quote: '' }, { kind: 'both' }, { modes: [] }, { no: true }]) assert.throws(() => addSplit(make(), 'x', [{ ...ok, ...bad }]))
  const data = load('lga1700'); data.boards.find(b => b.split).split[0].url = 'http://a.cn/'
  assert.throws(() => valid(data, 'lga1700'))
})
