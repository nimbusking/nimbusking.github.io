import {validateAdded,extraBrands} from "./added.ts"
import { am5ManualHosts, am5ProductHosts, evidenceHosts } from './review-hosts.ts'
import baseline from '../platforms/am5/baseline.json' with { type: 'json' }
import definitions from '../platforms/am5/fields.json' with { type: 'json' }
import aliases from '../platforms/am5/aliases.json' with { type: 'json' }
import type { Board, Data, Field, Notes } from './catalog.ts'

export const cpus = ['raphael', 'phoenix1', 'phoenix2'] as const
export type CpuProfile = (typeof cpus)[number]
export type ProfileInfo = {
  layout: 'raphael' | 'phoenix'
  sheet: string
  range: string
  count: number
  asOf: string
  hint: string
  headers: Notes
}
export type Am5Catalog = {
  platform: 'am5'
  contract: 'am5-v1'
  schemaVersion: number
  name: string
  source: { attribution: string; sha256: string }
  profiles: Record<CpuProfile, ProfileInfo>
  layouts: Record<ProfileInfo['layout'], Field[]>
  hosts: typeof baseline.hosts
  aliases: Data['aliases']
  boards: Board[]
}

export const isCpu = (value: unknown): value is CpuProfile => cpus.some(cpu => cpu === value)

export function effectiveText(parts: { text: string; strike: boolean }[]) {
  // Some struck runs include the newline before the next slot (Phoenix AK47).
  return parts.map(part => part.strike ? part.text.replace(/[^\r\n]/g, '') : part.text)
    .join('').replace(/(?:\r?\n){2,}/g, '\n').trim() || null
}

function check(ok: unknown, where: string): asserts ok {
  if (!ok) throw Error('AM5 数据异常 ' + where)
}
const exactKeys = (record: object, keys: readonly string[]) =>
  Object.keys(record).length === keys.length && keys.every(k => Object.hasOwn(record, k))
const string = (text: unknown) => typeof text === 'string' && !!text.trim()
const value = (v: unknown) => v === null || typeof v === 'string' || Number.isFinite(v)
const fields = (layout: ProfileInfo['layout']) =>
  definitions[layout].filter(f => f.role === 'value' || f.role === 'reference')

// The workbook cannot grant a host access by including it in the downloaded payload.
function link(url: string, purpose: keyof typeof baseline.hosts, reviewed = false) {
  const extra = purpose === 'evidence' ? evidenceHosts.am5 : !reviewed ? [] : purpose === 'manual' ? am5ManualHosts : purpose === 'product' ? am5ProductHosts : []
  const u = new URL(url)
  check(/^https:\/\//.test(url) && !/[\s\\<>"\x00-\x1f\x7f]/.test(url) &&
    !/%(?:0[0-9a-f]|1[0-9a-f]|7f)/i.test(url) &&
    !u.username && !u.password && (baseline.hosts[purpose].includes(u.host) || extra.includes(u.host)), '资料链接')
  if (purpose === 'review') check(/^\/(video\/BV\w+|read\/cv\d+)\/?$/.test(u.pathname) &&
    !u.search && !u.hash, '评测链接')
}

function validateRow(b: Board, p: ProfileInfo, columns: Map<string, Field>, keys: string[]) {
  check(exactKeys(b.raw, keys) && Object.values(b.raw).every(value) && string(b.raw.model), b.id)
  for (const [k, group] of Object.entries(b.notes)) {
    const f = columns.get(k)
    check(f && Array.isArray(group) && group.every(n => n.cell === f.col + b.row && typeof n.text === 'string'), '批注 ' + b.id)
  }
  for (const [k, text] of Object.entries(b.issues))
    check(columns.has(k) && string(text), '核对说明 ' + b.id)
  for (const [k, parts] of Object.entries(b.runs ?? {})) {
    check(['pcie_x16_bandwidth', 'pcie_layout', 'm2_layout'].includes(k) &&
      Array.isArray(parts) && parts.some(r => r.strike) &&
      parts.every(r => typeof r.strike === 'boolean' && typeof r.text === 'string') &&
      parts.map(r => r.text).join('') === b.raw[k], '富文本 ' + b.id)
  }
  for (const s of b.supplements ?? []) {
    check(s.sheet === p.sheet && string(s.text) && (s.key === null || keys.includes(s.key)) &&
      ['unknown', 'duplicate'].includes(s.status) &&
      definitions[p.layout].some(f => f.role === 'spacer' && f.col + b.row === s.cell), '附注 ' + b.id)
  }
  for (const [k, ref] of Object.entries(b.links)) {
    check(columns.get(k)?.role === 'reference' && !b.issues[k] && string(ref.source), '引用 ' + b.id)
    link(ref.url, k.startsWith('review_') ? 'review' : k === 'product_page' ? 'product' : 'manual', ref.source === 'review' && !!b.edits?.[k])
  }
  for (const [k, e] of Object.entries(b.edits ?? {})) {
    check(keys.includes(k) && string(e.reason) && typeof e.changed === 'boolean' && value(e.value), '校订 ' + b.id)
    link(e.evidence, 'evidence')
  }
  const n = b.normalized
  check(Object.hasOwn(aliases.brands, String(n.brand)) && Object.values(aliases.forms).includes(String(n.form)) &&
    string(n.chipset) && ['2', '4'].includes(String(n.slots)) &&
    ['onboard', 'optional', 'none', 'unknown', 'versions'].includes(String(n.wifi)) &&
    ['listed', 'unlisted', 'unknown'].includes(String(n.usb4)) &&
    ['yes', 'no', 'unknown'].includes(String(n.bclk)), '筛选选项 ' + b.id)
  for (const key of ['m2_count', 'sata_count', 'pcb_layers', 'pcie_x16_count']) {
    const q = n[key]
    check(q && typeof q === 'object' && (q.status === 'unknown' ? q.value === null :
      ['known', 'none', 'conditional'].includes(q.status) && q.value !== null &&
      Number.isSafeInteger(q.value) && q.value >= 0 && q.value <= 100), '数量 ' + b.id)
    if (q.onCard !== undefined) check(key === 'sata_count' && q.value === null &&
      Number.isSafeInteger(q.onCard) && q.onCard > 0 && q.onCard <= 100, '扩展卡 ' + b.id)
  }
}

export function validateAM5(data: Am5Catalog) {
  check(data.platform === 'am5' && data.contract === 'am5-v1' &&
    data.source.attribution === baseline.attribution && data.source.sha256 === baseline.sha256 &&
    exactKeys(data.profiles, cpus) && exactKeys(data.layouts, ['raphael', 'phoenix']) &&
    JSON.stringify(data.hosts) === JSON.stringify(baseline.hosts) &&
    JSON.stringify(data.aliases) === JSON.stringify(data.boards.some(b=>b.added)?{...aliases,brands:{...aliases.brands,...extraBrands.am5}}:aliases), '版本及来源')
  for (const layout of ['raphael', 'phoenix'] as const) {
    const actual = data.layouts[layout]
    const expected = fields(layout)
    check(Array.isArray(actual) && actual.length === expected.length && new Set(actual.map(f => f.group)).size === 13 &&
      actual.every((f, i) => {
        const ref = expected[i]
        return f.key === ref.key && f.role === ref.role && f.group === ref.group && f.col === ref.col &&
          f.sortable === ref.sortable && f.label === ref.label
      }), '字段 ' + layout)
  }
  for (const b of data.boards)
    check(isCpu(b.profile) && /^am5-\d{6}$/.test(b.id) && Number.isSafeInteger(b.row), '身份')
  for (const cpu of cpus) {
    const p = data.profiles[cpu], base = baseline.profiles[cpu]
    check(p.sheet === base.sheet && p.range === base.range && p.count === base.count + data.boards.filter(b=>b.added && b.profile===cpu).length &&
      p.hint === base.hint && p.layout === base.layout && p.asOf === base.asOf, '视图 ' + cpu)
    const keys = data.layouts[p.layout].map(f => f.key)
    const columns = new Map(definitions[p.layout].map(f => [f.key, f]))
    const anchors: Record<string,string> = {
      cpu_power_connectors: 'L6', virtual_phases: 'O8', pair_7950x: 'F9', tier: 'G9',
    }
    if (cpu !== 'phoenix2') anchors.displayport = cpu === 'raphael' ? 'AZ5' : 'AY5'
    check(exactKeys(p.headers, Object.keys(anchors)), '表头批注 ' + cpu)
    for (const [key, cell] of Object.entries(anchors)) {
      const group = p.headers[key]
      check(columns.has(key) && Object.hasOwn(base.anchors, cell) && Array.isArray(group) &&
        group.length === 1 && group[0].cell === cell && string(group[0].text), '表头 ' + key)
    }
    for(const b of data.boards.filter(b=>b.added && b.profile===cpu)) validateAdded(b,"am5",data.layouts[p.layout])
    const rows = data.boards.filter(b => !b.added && b.profile === cpu)
    check(rows.length === base.count && rows.every((b, i) => b.row === i + 12), '来源行 ' + cpu)
    let struck = 0, notes = 0
    for (const b of rows) {
      validateRow(b, p, columns, keys)
      struck += Object.keys(b.runs ?? {}).length
      for (const group of Object.values(b.notes)) notes += group.filter(n => n.text.trim()).length
    }
    check(struck === base.counts.struck && notes === base.counts.nonempty, '批注或划除数 ' + cpu)
  }
}
