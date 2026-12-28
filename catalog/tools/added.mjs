import assert from 'node:assert/strict'
import { extraBrands, validateAdded } from '../src/added.ts'

const bandwidth = [
  'pcie_layout',
  'pcie_x16_bandwidth',
  'pcie_x16_generations',
  'm2_layout',
  'pcie3_x1',
  'pcie3_x4',
  'pcie4_x1',
  'pcie4_x4',
]
const refs = { product_page: '厂商资料', manual_en: '英文手册', manual_zh_cn: '简体中文手册' }
const names = { m2_count: 'm2', sata_count: 'sata', pcie_x16_count: 'x16' }
const forms = { 'E-ATX': 'eatx', 'Mini-ITX': 'itx', ATX: 'atx', 'M-ATX': 'matx' }
function normalize(brand, c, r, notes, profile) {
  const qty = (value, k) =>
    Number.isInteger(value)
      ? { value, status: notes[k] ? 'conditional' : 'known' }
      : { value: null, status: 'unknown' }
  const n = {
    brand,
    chipset: c.chipset,
    slots: String(c.dimm ?? 'unknown'),
    form: forms[c.form] ?? 'unknown',
    wifi: c.wifi ?? 'unknown',
    pcb_layers: qty(r.pcb_layers, 'pcb_layers'),
  }
  for (const [k, v] of Object.entries(names)) n[k] = qty(c[v], k)
  const card = /^\d+x 或通过扩展卡达到 (\d+)x$/.exec(r.m2_count)
  if (card) Object.assign(n.m2_count, { status: 'conditional', withCard: Number(card[1]) })
  if (c.usb_a != null && c.usb_c != null) n.rear_usb_total = { a: c.usb_a, c: c.usb_c }
  if (profile) {
    n.bclk = { YES: 'yes', NO: 'no' }[r.bclk_generator] ?? 'unknown'
    n.usb4 = /USB\s*4\b/i.test(r.rear_usb_c)
      ? 'listed'
      : r.rear_usb_c === 'X' || /^\d+x (5|10|20)G$/.test(r.rear_usb_c)
        ? 'unlisted'
        : 'unknown'
  } else n.memory = c.memory ?? 'unknown'
  return n
}

export function appendAdded(data, get) {
  const s = data.platform,
    records = get('added/records'),
    ids = get('added/identities')
  const originals = get('identities')
  const start = originals.next ?? Math.max(...Object.values(originals)) + 1
  const serials = Object.values(ids).sort((a, b) => a - b)
  assert(serials.every((v, i) => v === start + i))
  Object.assign(data.aliases.brands, extraBrands[s])
  const boards = new Map(),
    targets = new Map()
  for (const [key, item] of Object.entries(records)) {
    const brand = key.split('/')[0],
      core = item.core
    assert(Object.hasOwn(data.aliases.brands, brand))
    assert.deepEqual(
      Object.keys(core).sort(),
      'chipset cpu dimm form lan m2 memory sata usb_a usb_c wifi x16'.split(' '),
    )
    assert(Object.values(core).filter((v) => v === null).length < 3)
    const { notes, sources, cpu_support, ...values } = item.values ?? get('added/' + brand)[item.vendorIndex]
    for (const [k, v] of Object.entries({ chipset: 'chipset', form_factor: 'form', dimm_slots: 'dimm' }))
      assert.equal(values[k] ?? null, core[v], key)
    for (const [k, c] of Object.entries(names)) {
      const value = values[k]
      if (core[c] != null)
        assert(new RegExp('^' + core[c] + 'x(?:$| 或通过扩展卡达到 [0-9]+x$)').test(value), key + '/' + k)
    }
    if (core.usb_a != null && core.usb_c != null)
      assert.equal(values.rear_usb_total, core.usb_a + 'A' + core.usb_c + 'C', key)
    const supports = (k) => ['yes', 'partial'].includes(core.cpu?.[k])
    const views =
      s === 'am5'
        ? ['raphael', 'phoenix1', 'phoenix2'].filter((_, i) =>
            i ? supports('R8000G' + i) : supports('R7000') || supports('R9000'),
          )
        : ['']
    assert.deepEqual(Object.keys(item.ids), views)
    targets.set(key, [])
    for (const profile of views) {
      const serial = item.ids[profile]
      assert.equal(ids[profile + ':' + key], serial)
      const id = s + '-' + String(serial).padStart(6, '0')
      assert(!boards.has(id))
      const fields = profile ? data.layouts[data.profiles[profile].layout] : data.fields
      const raw = Object.fromEntries(fields.map((f) => [f.key, null]))
      const links = {},
        annotations = {}
      const note = (k, text) => {
        if (text) (annotations[k] ??= []).push({ cell: '厂商资料', text })
      }
      for (const [k, v] of Object.entries(values)) {
        if (!Object.hasOwn(raw, k)) {
          assert(profile.startsWith('phoenix') && k === 'memory_frequency', k)
          continue
        }
        raw[k] = refs[k] ?? v
        if (refs[k]) links[k] = { source: 'vendor', url: v }
      }
      for (const [k, v] of Object.entries(notes)) note(k === 'cpu_support' ? 'model' : k, v)
      if (cpu_support) note('model', '支持的处理器 · ' + cpu_support)
      if (profile.startsWith('phoenix')) {
        for (const k of bandwidth) {
          raw[k] = item[profile][k] ?? null
          if (raw[k] == null) note(k, '厂商未分列 8000G 的带宽')
        }
      }
      for(const [k,text] of Object.entries(item.displayNotes[profile])) note(k,text)
      const b = {
        id,
        row: serial + (s === 'lga1851' ? 0 : 11),
        added: true,
        ...(profile && { profile }),
        raw,
        notes: annotations,
        links,
        issues: {},
        ...(sources && { sources }),
        ...(item.archived && { archived: true }),
        normalized: normalize(brand, core, raw, notes, profile),
      }
      validateAdded(b, s, fields)
      boards.set(id, b)
      targets.get(key).push(b)
      data.boards.push(b)
      if (profile) data.profiles[profile].count++
    }
  }
  return { boards, targets }
}
