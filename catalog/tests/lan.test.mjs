import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildData } from '../tools/data.mjs'
import { engine, initial, encode, lanSpeed, project, val } from '../src/catalog.ts'

const load = (slug, cpu) => project(JSON.parse(slug === 'lga1151' ? buildData(slug) : buildData(slug, true, new Map(), 'remote')), cpu)
const speed = ethernet => lanSpeed({ id: 'x-000001', raw: { ethernet }, links: {}, notes: {} })

test('网口按最快的一个归类，网卡型号和选配网卡不会误当速率', () => {
  for (const [text, want] of [
    ['LAN1:\nMarvell AQtion AQC113(10GbE)\nLAN2:\nIntel I226-V (2.5GbE)', '10'],
    ['1× Intel 2.5GbE\n1× Realtek 5GbE', '5'], ['Realtek 8126 5G LAN', '5'], ['RTL8126-CG 5Gbit', '5'],
    ['LAN1:\nKiller E3100G (2.5GbE)', '2.5'], ['2.5 GbE · E3100G', '2.5'], ['Realtek GbE + Realtek 2.5GbE', '2.5'],
    ['Realtek RTL8111K 1GbE（可选 RTL8125B 2.5GbE）', '1'], ['Realtek GbE', '1'], ['Intel I219-V 千兆', '1'],
    ['1× Realtek 8118 1GbE', '1'], ['1× Realtek RTL8106E 100MbE', '0.1'],
    ['2× Intel E810 25GbE（SFP28）\n1× Realtek RTL8211F（独立 IPMI 管理口）', '25'],
    ['RTL8125BG/D', '2.5'], ['RTL8126', '5'], ['RTL8111H/M', '1'], ['i219V', '1'],
    ['Killer E3100G', 'unknown'], [null, 'unknown'],
  ]) assert.equal(speed(text), want, String(text))
})

for (const [slug, cpu, want] of [
  ['lga1151', , { 10: 1, 5: 2, 1: 775, 0.1: 50, unknown: 6 }],
  ['lga1151-300', , { 10: 6, 5: 3, 2.5: 6, 1: 585, 0.1: 27, unknown: 2 }],
  ['lga1200', , { 10: 18, 5: 1, 2.5: 165, 1: 466, 0.1: 2, unknown: 6 }],
  ['lga1700', , { 10: 23, 5: 6, 2.5: 709, 1: 425, unknown: 13 }],
  ['lga1851', , { 25: 2, 10: 13, 5: 67, 2.5: 219, 1: 73 }],
  ['am4', , { 10: 10, 5: 2, 2.5: 141, 1: 636, 0.1: 7 }],
  ['am5', 'raphael', { 10: 26, 5: 128, 2.5: 450, 1: 130 }],
  ['am5', 'phoenix1', { 10: 23, 5: 119, 2.5: 409, 1: 125 }],
  ['am5', 'phoenix2', { 10: 23, 5: 119, 2.5: 409, 1: 125 }],
])
  test([slug, cpu].filter(Boolean).join(' ') + ' 网口筛选、计数和分享链接', () => {
    const data = load(slug, cpu), api = engine(data), { counts } = api.query(initial(cpu))
    assert.deepEqual({ ...counts.lan }, want)
    assert.deepEqual(api.options.lan, ['25', '10', '5', '2.5', '1', '0.1', 'unknown'].filter(x => want[x]))
    // 资料里写了网口的都必须能认出来，新增写法认不出时在这里报错。
    for (const b of data.boards) assert.equal(lanSpeed(b) === 'unknown', val(b, 'ethernet') == null, b.raw.model)
    const state = { ...initial(cpu), filters: { lan: ['1', '5'] } }
    const { result } = api.query(state)
    assert.equal(result.length, want['1'] + want['5'])
    const back = api.decode(new URLSearchParams(encode(state, 'x')), 'x', assert.fail)
    assert.deepEqual(new Set(back.filters.lan), new Set(['1', '5']))
    assert.equal(api.label('lan', '2.5', true), '2.5G')
  })
