// 核对筛选条件用到的参数是否都有结论。新补录的主板也在内，逐款查过仍定不了的，
// 须在 facts/unconfirmed.json 写明原因，详情页会照原样显示。
// 用法：node tools/facet-gaps.mjs [平台]
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { engine, lanSpeed, mins, pcie5, project, val } from '../src/catalog.ts'
import { info } from '../src/platforms.ts'
import { buildData } from './data.mjs'
import * as hedt from '../hedt/data.mjs'
import { engine as hedtEngine, mins as hedtMins } from '../hedt/src/catalog.ts'
import { info as hedtInfo } from '../hedt/src/platforms.ts'

const number = (b, k) => b.normalized[k]?.value ?? null
const plain = k => b => [undefined, 'unknown', 'null'].includes(b.normalized[k])
const listed = k => b => !b.normalized[k]?.length || [b.normalized[k]].flat().includes('unknown')
// 每个筛选条件怎样算“没有结论”。新增筛选条件时须在这里补上，否则核对会报错。
const rules = {
  chipset: plain('chipset'), memory: plain('memory'), form: plain('form'), slots: plain('slots'), brand: plain('brand'), wifi: plain('wifi'),
  usb4: plain('usb4'), lan: b => lanSpeed(b) === 'unknown', pcie5: b => ['unknown', 'unsure'].includes(pcie5(b)),
  processor: b => Object.keys(b.cpu).filter(s => b.cpu[s] === 'unknown'),
  m2Min: b => number(b, mins.m2Min) === null, sataMin: b => number(b, mins.sataMin) === null, x16Min: b => number(b, mins.x16Min) === null,
}
const hedtRules = {
  chipset: listed('chipset'), memory: listed('memory'), brand: listed('brand'), form: listed('form'), channels: listed('channels'),
  module: listed('module'), lan: listed('lan'), bmc: listed('bmc'), wifi: listed('wifi'), processor: rules.processor,
  ...Object.fromEntries(Object.entries(hedtMins).map(([k, field]) => [k, b => number(b, field) === null])),
}
// 不要求有结论：图片、背插和通道拆分各有自己的名单，PCB 层数和核心供电厂商大多不公布。
const optional = ['images', 'btf', 'split', 'pcbMin', 'coreMin']

const register = () => JSON.parse(readFileSync(new URL('../facts/unconfirmed.json', import.meta.url), 'utf8')).ids
const engineOf = slug => Object.hasOwn(hedtInfo, slug) ? hedtEngine : engine
function load(slug) {
  if (Object.hasOwn(hedtInfo, slug)) return [hedt.pageData(slug)]
  const d = JSON.parse(buildData(slug, true, new Map(), 'remote'))
  return d.contract ? Object.keys(d.profiles).map(p => project(d, p)) : [d]
}
export const slugs = [...Object.keys(info), ...Object.keys(hedtInfo)]
// 没有结论的项，如 { id, model, key: 'wifi' }。处理器逐代列出，如 processor.7。
export function gaps(slug) {
  const known = Object.hasOwn(hedtInfo, slug) ? hedtRules : rules
  return load(slug).flatMap(d => {
    const { dimensions, options } = engineOf(slug)(d)
    const keys = [...new Set([...dimensions, ...Object.keys(options)])].filter(k => options[k]?.length && !optional.includes(k))
    return d.boards.flatMap(b => keys.flatMap(k => {
      assert(known[k], '筛选条件还没有核对规则 ' + k)
      const miss = known[k](b)
      const found = Array.isArray(miss) ? miss.map(s => k + '.' + s) : miss ? [k] : []
      return found.map(key => ({ id: b.id, brand: b.normalized.brand, model: val(b, 'model') ?? b.raw.model, key }))
    }))
  })
}
export function check(slug, list = register()[slug] ?? {}) {
  const noted = new Set(Object.entries(list).flatMap(([key, groups]) => groups.flatMap(g => {
    assert(g.reason?.trim() && g.ids.length, slug + ' ' + key + ' 没有写原因')
    return g.ids.map(n => slug + '-' + String(n).padStart(6, '0') + ' ' + key)
  })))
  const open = gaps(slug), now = new Set(open.map(g => g.id + ' ' + g.key))
  return { missing: open.filter(g => !noted.has(g.id + ' ' + g.key)), stale: [...noted].filter(x => !now.has(x)) }
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const only = process.argv[2]
  assert(!only || slugs.includes(only), '没有这个平台 ' + only)
  let bad = 0
  for (const slug of only ? [only] : slugs) {
    const { missing, stale } = check(slug)
    const count = {}
    for (const g of missing) count[g.key] = (count[g.key] ?? 0) + 1
    console.log(slug, missing.length ? '待查 ' + missing.length + ' 项' : '齐全', JSON.stringify(count), stale.length ? '登记已过期 ' + stale.join('、') : '')
    if (only) for (const g of missing) console.log(' ', g.id, g.brand, g.model, g.key)
    bad += missing.length + stale.length
  }
  process.exitCode = bad ? 1 : 0
}
