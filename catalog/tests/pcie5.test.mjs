import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildData } from '../tools/data.mjs'
import { show, engine, initial, encode, pcie5, project, val } from '../src/catalog.ts'

const load = (slug, cpu) => project(JSON.parse(buildData(slug, true, new Map(), 'remote')), cpu)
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
  ['lga1700', , { x16: 445, dual: 54, unsure: 11, none: 643, unknown: 73 }],
  ['am5', 'raphael', { x16: 369, dual: 45, unsure: 16, none: 332, unknown: 3 }],
  ['lga1851', , { x16: 301, dual: 29, none: 44, unknown: 2 }],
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

test('补录资料里的 PCIe 代数和通道与官方原文一致', () => {
  const boards = Object.fromEntries(['lga1700', 'am5'].map(slug => [slug, load(slug, slug === 'am5' ? 'raphael' : undefined).boards]))
  for (const [slug, model, want, width] of [
    ['lga1700', 'MS-iCraft B760M CROSS', 'x16', 'x16'],
    ['lga1700', 'MS-Terminator Z790M Gaming', 'none', 'x16'],
    ['lga1700', 'PRO Z690-A', 'x16', 'x16 / x4 / x1'],
    ['lga1700', 'Z690 UD (Rev. 1.x)', 'x16', 'x16 / x4 / x1'],
    ['lga1700', 'Z790 Taichi', 'dual', 'x16 / x0 / x4'],
    ['am5', 'X870E Taichi Lite', 'dual', 'x16 / x0'],
    ['am5', 'ROG CROSSHAIR 2006', 'dual', 'x8 / x8'],
    // 曾把 OCuLink 的 PCIe 3.0 x4 误当显卡槽。
    ['am5', 'B850I NIGHT DEVIL WIFI', 'unsure', '未注明'],
  ]) {
    const found = boards[slug].filter(b => b.added && b.raw.model.toLowerCase() === model.toLowerCase())
    assert.equal(found.length, 1, model)
    assert.equal(pcie5(found[0]), want, model)
    assert.equal(val(found[0], 'pcie_x16_bandwidth'), width, model)
  }
})

test('LGA1700 第三方长槽规格标星，保留其他插槽，未证实的电气位宽留空', () => {
  const boards = new Map(load('lga1700').boards.map(b => [Number(b.id.slice(-6)), b]))
  for (const id of [853, 919, 927, 948, 987, 990, 996]) {
    const b = boards.get(id)
    const gen = id === 853 ? '5.0' : '4.0'
    assert.equal(pcie5(b), id === 853 ? 'unsure' : 'none', b.raw.model)
    assert.equal(show(b, 'pcie_x16_generations'), '1×' + gen + '*')
    assert.equal(val(b, 'pcie_x16_bandwidth'), null)
    const rest = b.raw.pcie_layout?.split('\n').slice(1) ?? []
    assert.deepEqual(val(b, 'pcie_layout').split('\n'), [`PCIe ${gen} x16（实际带宽未注明）`, ...rest])
    assert.equal(b.external.pcie_layout.url, b.external.pcie_x16_generations.url)
  }
  // H610E-B 的相邻修订版、HD/W V2.11 和只试了第二槽的 VDH 仍待核。
  for (const id of [918, 863, 983, 997]) assert.equal(pcie5(boards.get(id)), 'unknown')
})

test('长槽代数的各种写法在列表里统一，没有长槽的写无', () => {
  const board = (text, count) => ({ raw: { pcie_x16_generations: text, pcie_x16_count: count }, notes: {}, links: {}, issues: {}, normalized: {} })
  for (const [text, count, want] of [
    ['1:PCIe 5.0\n1:PCIe 4.0', '2x', '1×5.0 + 1×4.0'],
    ['PCIe 5.0 / PCIe 3.0 / PCIe 4.0 / PCIe 4.0', '4x', '1×5.0 + 2×4.0 + 1×3.0'],
    ['2× PCIe 3.0', '2x', '2×3.0'],
    ['X', '0x', '无'], [null, '0x', '无'], [null, '1x', '未提供'],
  ]) assert.equal(show(board(text, count), 'pcie_x16_generations'), want)
})
