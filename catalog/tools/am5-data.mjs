import { applyReviewed } from './reviewed.mjs'
import { am5ManualHosts, am5ProductHosts, evidenceHosts } from '../src/review-hosts.ts'
import assert from 'node:assert/strict'
import { validateAM5, cpus, effectiveText } from '../src/am5.ts'

const qty = (value, status = 'known', info = {}) => ({ value, status, ...info })
const unknown = () => qty(null, 'unknown')
const clean = value => String(value ?? '').replace(/\s+/g, ' ').trim()
const first = value => String(value ?? '').split('\n')[0].trim()

function count(value, key) {
  const source = clean(value)
  const basic = /^(\d+)x(\*)?$/.exec(source)
  if (basic) return qty(+basic[1], basic[2] ? 'conditional' : 'known')
  if (key === 'm2_count') {
    const card = /^(\d+)x or (\d+)x by card$/.exec(source)
    if (card) return qty(+card[1], 'conditional', { withCard: +card[2] })
    const sas = /^(\d+)x \+ 1x slim SAS 4\.0x4$/.exec(source)
    if (sas) return qty(+sas[1], 'conditional', { slimSas: 1 })
  }
  if (key === 'sata_count') {
    const back = /^(\d+)x back$/.exec(source)
    if (back) return qty(+back[1], 'conditional', { back: true })
    const card = /^(\d+)x On Rog Fps(?:-II)? Card$/.exec(source)
    if (card) return qty(null, 'unknown', { onCard: +card[1] })
  }
  return unknown()
}

function usb4(value) {
  const lines = String(value ?? '').split('\n').map(v => v.trim())
  if (lines.some(v => /^[1-9]\d*xUSB4\*?$/.test(v))) return 'listed'
  if (value === 'X' || lines.every(v => /^\d+x\s*(?:5|10|20)G\*?$/.test(v))) return 'unlisted'
  return 'unknown'
}

export function normalizeAM5(r, aliases) {
  const brand = r.brand.toLowerCase()
  assert(Object.hasOwn(aliases.brands, brand) && Object.hasOwn(aliases.forms, r.form_factor))
  assert([2, 4].includes(r.dimm_slots))
  const wifi = /^\d+ versions$/.test(first(r.wifi)) ? 'versions'
    : first(r.wifi) === 'OPT' ? 'optional'
      : r.wifi === 'NONE' ? 'none' : /\bWi-Fi\b/.test(r.wifi) ? 'onboard' : 'unknown'
  const usb = /^(\d+)A(?:(\d+)C)?$/.exec(clean(r.rear_usb_total))
  const clock = first(r.bclk_generator)
  return {
    brand, form: aliases.forms[r.form_factor], chipset: r.chipset, slots: String(r.dimm_slots), wifi,
    bclk: clock === 'YES' ? 'yes' : clock === 'NO' ? 'no' : 'unknown',
    usb4: usb4(r.rear_usb_c),
    pcb_layers: Number.isSafeInteger(r.pcb_layers) && r.pcb_layers > 0 ? qty(r.pcb_layers) : unknown(),
    m2_count: count(r.m2_count, 'm2_count'),
    sata_count: count(r.sata_count, 'sata_count'),
    pcie_x16_count: count(r.pcie_x16_count, 'pcie_x16_count'),
    rear_usb_total: usb ? { a: +usb[1], c: +(usb[2] || 0) } : unknown(),
  }
}

const purpose = key => key === 'product_page' ? 'product' : key.startsWith('review_') ? 'review' : 'manual'
function approved(url, hosts, kind) {
  const u = new URL(url)
  assert(/^https:\/\//.test(url) && !/[\s\\<>"\x00-\x1f\x7f]/.test(url)
    && !/%(?:0[0-9a-f]|1[0-9a-f]|7f)/i.test(url)
    && !u.username && !u.password && hosts[kind].includes(u.host), 'AM5 地址用途或主机未核准')
  if (kind === 'review') assert(/^\/(video\/BV\w+|read\/cv\d+)\/?$/.test(u.pathname) && !u.search && !u.hash)
}

export function applyEdits(edits, boards, fields, profiles, hosts, held) {
  const reviewedHosts = { ...hosts, product: [...hosts.product, ...am5ProductHosts], manual: [...hosts.manual, ...am5ManualHosts],
    evidence: [...hosts.evidence, ...evidenceHosts.am5] }
  for (const e of edits) {
    const b = boards.get(e.id)
    assert(b && b.profile === e.profile, '校订身份不符')
    const f = fields[profiles[b.profile].layout].find(f => f.key === e.key)
    assert(f && f.col + b.row === e.cell && e.reason && ['confirmed','inferred'].includes(e.confidence))
    if (Object.hasOwn(e, 'reviewed')) {
      approved(e.evidence, reviewedHosts, 'evidence')
      const locked = held[b.profile + '!' + e.cell]
      if (locked) {
        assert.equal(e.beforeSha256, locked.sha256, '原地址变化')
        assert(e.after.startsWith('https://'), '缺少替代链接')
      }
      applyReviewed(b, f, e, url => approved(url, reviewedHosts, purpose(e.key)))
      continue
    }
    approved(e.evidence, hosts, 'evidence')
    const ref = f.role === 'reference'
    b.edits ??= {}
    assert(!Object.hasOwn(b.edits, e.key), '重复校订')
    if (ref) {
      assert(!Object.hasOwn(e, 'before') && e.beforeSha256 && e.confidence === 'confirmed')
      assert.equal(held[b.profile + '!' + e.cell]?.sha256, e.beforeSha256, '原地址变化')
      approved(e.after, hosts, purpose(e.key))
      b.links[e.key] = { url: e.after, source: 'review' }
    } else {
      assert.equal(e.before, b.raw[e.key], '校订原值已变化 ' + e.cell)
    }
    b.edits[e.key] = { value: e.after, reason: e.reason, evidence: e.evidence, changed: ref || e.before !== e.after }
    if (e.confidence === 'confirmed') delete b.issues[e.key]
    else b.issues[e.key] = '推定值，待确认'
  }
}

export function buildAM5(get, name, sha, external, fileHash) {
  const base = get('baseline'), review = get('review'), source = get('source')
  const definitions = get('fields'), aliases = get('aliases'), edits = get('overrides')
  const held = get('held-links'), hosts = base.hosts
  assert.equal(sha(JSON.stringify(source) + '\n'), review.source, 'AM5 核准来源已变化')
  for (const k of ['fields','baseline'])
    assert.equal(fileHash(k), review[k], k + ' 与 AM5 审核不符')
  assert.equal(source.sha256, base.sha256)
  assert.equal(edits.sha256, base.sha256)
  assert.equal(source.attribution, base.attribution)
  const layouts = {}
  for (const [layout, all] of Object.entries(definitions)) {
    const spec = Object.values(base.profiles).find(p => p.layout === layout)
    assert.equal(new Set(all.map(f => f.key)).size, spec.counts.columns)
    all.forEach((f, i) => {
      const col = (i >= 26 ? String.fromCharCode(64 + Math.floor(i / 26)) : '') + String.fromCharCode(65 + i % 26)
      assert(f.i === i + 1 && f.col === col && f.headers.every(c => Object.hasOwn(spec.anchors, c)))
    })
    layouts[layout] = all.filter(f => ['value', 'reference'].includes(f.role))
    assert.equal(layouts[layout].length, spec.counts.fields)
  }
  const registry = get('identities')
  const ids = new Map(registry.items.map(b => [b.id,b]))
  const keys = registry.items.flatMap(item => item.keys.map(k => JSON.stringify(k)))
  assert(ids.size === registry.items.length && new Set(keys).size === keys.length, 'AM5 身份冲突')
  assert([...ids].every(([id]) => /^am5-\d{6}$/.test(id) && Number(id.slice(4)) < registry.next))
  const boards = new Map(source.rows.map(b => [b.id,b]))
  assert(boards.size === source.rows.length && boards.size === registry.items.filter(b => b.active).length)
  const checked = new Set()
  for (const b of boards.values()) {
    const p = b.profile
    assert(cpus.includes(p) && ids.get(b.id)?.active, 'AM5 身份已失效')
    const tuple = [p, ...['chipset', 'form_factor', 'brand', 'model']
      .map(k => clean(b.raw[k].normalize('NFKC').toLowerCase()))]
    assert(ids.get(b.id).keys.some(k => JSON.stringify(k) === JSON.stringify(tuple)), '身份与原值不符 ' + b.id)
    const fields = layouts[source.profiles[p].layout]
    assert.deepEqual(Object.keys(b.raw), fields.map(f => f.key))
    for (const f of fields.filter(f => f.role === 'reference')) {
      const addr = f.col + b.row, id = p + '!' + addr
      const rec = b.links[f.key]
      if (rec) {
        assert(!held[id] && rec.source === 'relation' && review.profiles[p].links[addr])
        approved(rec.url, hosts, purpose(f.key))
        if (!f.key.startsWith('review_')) assert.equal(sha(rec.url), review.profiles[p].links[addr])
      } else if (review.profiles[p].decisions[addr + '+地址']) {
        assert(held[id] && held[id].reason === review.profiles[p].decisions[addr + '+地址'], '缺少已隔离资料 ' + id)
        assert(/^[\da-f]{64}$/.test(held[id].sha256) && held[id].reason === b.issues[f.key])
        checked.add(id)
      }
    }
  }
  assert.deepEqual(new Set(Object.keys(held)), checked, 'AM5 隔离索引不完整')
  applyEdits(edits.edits, boards, layouts, source.profiles, hosts, held)
  for (const b of boards.values()) {
    const effective = { ...b.raw }
    for (const [key, parts] of Object.entries(b.runs ?? {}))
      effective[key] = effectiveText(parts)
    for (const [key, e] of Object.entries(b.edits ?? {}))
      if (!b.links[key] && !b.issues[key]) effective[key] = e.value
    b.normalized = normalizeAM5(effective, aliases)
  }
  const payload = {
    schemaVersion: external ? 2 : 1, platform: 'am5', contract: 'am5-v1', name,
    source: { attribution: base.attribution, sha256: base.sha256 },
    hosts, aliases, layouts, profiles: source.profiles, boards: source.rows,
  }
  validateAM5(payload)
  return { payload, boards, definitions, base }
}

// A worksheet may place two pictures at the same cell, or reuse the same picture.
// Ordinals locate individual placements. Only the reviewed target is published.
export function checkAM5Images(placements, policy, boards, fields, profiles) {
  assert.deepEqual(Object.keys(policy.profiles).sort(), [...cpus].sort())
  const originals = new Set(), assets = new Map()
  for (const [i, cpu] of cpus.entries()) {
    const group = placements.filter(x => x.profile === cpu)
    const spec = policy.profiles[cpu], positions = {}, distinct = new Set()
    assert.equal(group.length, spec.count, '绘图位置数错误 ' + cpu)
    for (const p of group) {
      assert(Number.isInteger(p.ordinal) && p.ordinal >= 1 && p.ordinal <= spec.count)
      assert.equal(p.drawing, 'xl/drawings/drawing' + (i + 1) + '.xml')
      assert([p.start,p.end].every(a => a.length === 4 && a.every(Number.isSafeInteger)))
      const col = fields[profiles[cpu].layout][p.start[0]].col
      const row = p.start[2] + 1
      assert(row > 0 && p.ref === col + row)
      if (assets.has(p.file)) assert.equal(assets.get(p.file), p.original, '同图原件不符')
      assets.set(p.file, p.original)
      if (row < 12) {
        assert(p.id === null && p.role === null && !p.target, '禁止发布表头图片')
        continue
      }
      const b = boards.get(p.id)
      assert(b && b.row === row && b.profile === cpu && p.role === spec.roles[col], '锚点行或角色错误 ' + p.ref)
      positions[col] = (positions[col] ?? 0) + 1
      distinct.add(p.file)
      originals.add(p.original)
    }
    assert.deepEqual(positions, spec.positions)
    assert.equal(distinct.size, spec.files)
  }
  assert.equal(placements.length, 774)
  assert.equal(assets.size, 319)
  assert.equal(originals.size, 288)
}
