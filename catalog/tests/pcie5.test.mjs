import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildData } from '../tools/data.mjs'
import { engine, initial, encode, pcie5, project } from '../src/catalog.ts'

const load = (slug, cpu) => project(JSON.parse(slug === 'lga1151' ? buildData(slug) : buildData(slug, true, new Map(), 'remote')), cpu)
const kind = (pcie_x16_generations, pcie_x16_bandwidth, pcie_layout, pcie_x16_count = null) =>
  pcie5({ id: 'x-000001', raw: { pcie_x16_generations, pcie_x16_bandwidth, pcie_layout, pcie_x16_count }, links: {}, notes: {} })

test('PCIe 5.0 只算显卡长槽，区分单槽、双槽、通道不明和资料不足', () => {
  for (const [args, want] of [
    [['1:PCIe 5.0\n1:PCIe 4.0', 'x16/x4', null], 'x16'],
    [['PCIe 5.0 / PCIe 5.0 / PCIe 4.0', 'x16 / x8 / x4', null], 'dual'],
    [['2× PCIe 5.0', 'x16 或 x8/x8', null], 'dual'],
    [[null, null, '[CPU] PCI_E1 PCIe 5.0 x16\n[芯片组] PCI_E3 PCIe 4.0 x4'], 'x16'],
    [['1x PCIe 5.0 + 1x PCIe 4.0', '未注明 / x4', 'PCIe 5.0 x16（实际带宽未注明）\nPCIe 4.0 x16（x4）'], 'unsure'],
    [['1x PCIe 5.0', 'x1', 'PCIe 5.0 x16（x1）'], 'unsure'],
    [['1x PCIe 4.0', 'x16', 'PCIe 4.0 x16\nM2_1 PCIe 5.0 x4'], 'none'],
    [[null, null, '无 PCIe 长槽', '0x'], 'none'],
    [[null, null, 'PCIe 代际未注明 x16（实际带宽未注明）'], 'unknown'],
    [[null, null, null], 'unknown'],
  ]) assert.equal(kind(...args), want, String(args))
})

for (const [slug, cpu, want] of [
  ['lga1700', , { x16: 412, dual: 46, unsure: 10, none: 523, unknown: 181 }],
  ['am5', 'raphael', { x16: 340, dual: 41, unsure: 15, none: 312, unknown: 26 }],
  ['lga1851', , { x16: 299, dual: 29, none: 44, unknown: 2 }],
]) test([slug, cpu].filter(Boolean).join(' ') + ' PCIe 5.0 筛选、计数和分享链接', () => {
  const api = engine(load(slug, cpu))
  assert.deepEqual({ ...api.query(initial(cpu)).counts.pcie5 }, want)
  assert.deepEqual(api.options.pcie5, Object.keys(want))
  const state = { ...initial(cpu), filters: { pcie5: ['x16', 'dual'] } }
  assert.equal(api.query(state).result.length, want.x16 + want.dual)
  const back = api.decode(new URLSearchParams(encode(state, 'x')), 'x', assert.fail)
  assert.deepEqual(new Set(back.filters.pcie5), new Set(['x16', 'dual']))
})

test('没有 5.0 长槽的平台和锐龙 8000G 视图不显示 PCIe 5.0 条件', () => {
  for (const [slug, cpu] of [['lga1151'], ['lga1151-300'], ['am4'], ['lga1200'], ['am5', 'phoenix1'], ['am5', 'phoenix2']])
    assert.deepEqual(engine(load(slug, cpu)).options.pcie5, [])
})
