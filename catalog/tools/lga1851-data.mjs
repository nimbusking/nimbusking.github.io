import { applyReviewed } from './reviewed.mjs'
import { evidenceHosts } from '../src/review-hosts.ts'
import assert from 'node:assert/strict'

// Only the column definitions are shared with the spreadsheet. Each fact
// belongs to a model (including its revision) and its own vendor references.
export function build1851({ get, fields, name, safe, sha, count, quantity }) {
  const catalog = get('catalog')
  const { asOf, vendors, forms, series } = catalog
  const identities = get('identities')
  const aliases = { brands: {}, forms, series }
  const boards = [], seen = new Set(), inputs = {}
  const references = { product_page: '厂商资料', manual_en: '英文手册', manual_zh_cn: '简体中文手册' }
  const overrides = get('overrides')
  const edits = Map.groupBy(overrides.edits, e => e.id)
  const keys = new Map(fields.map(f => [f.key, f]))
  assert.equal(keys.size, 64)
  assert.equal(new Set(fields.map(f => f.group)).size, 13)
  for (const [brand, vendor] of Object.entries(vendors)) {
    aliases.brands[brand] = vendor.label
    const rows = get(brand)
    inputs[brand] = rows
    assert.equal(rows.length, vendor.count, brand)
    for (const item of rows) {
      const { notes = {}, sources = [], ...values } = item
      const { model, chipset, form_factor, memory_type, dimm_slots, wifi } = values
      const key = brand + '/' + model.normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' ')
      assert.equal(values.brand.toLowerCase().replaceAll(' ', ''), brand)
      assert(!seen.has(key) && Object.hasOwn(identities, key), '型号重复或未分配编号 ' + key)
      seen.add(key)
      const serial = identities[key]
      assert(Number.isInteger(serial) && serial > 0 && serial < 1000000)
      assert(model.trim() && /^(Z890|B860|H810|Q870|W880)$/.test(chipset), key)
      assert(Object.hasOwn(forms, form_factor) && memory_type === 'DDR5', key)
      assert([2, 4].includes(dimm_slots), key)
      assert(values.pcb_layers === undefined || (Number.isInteger(values.pcb_layers) && values.pcb_layers > 0), key)
      assert(wifi === undefined || /^(?:OPT|NONE$|\d+ versions)|Wi-Fi/.test(wifi), key)
      assert(values.product_page && Array.isArray(sources), key)
      const raw = Object.fromEntries(fields.map(f => [f.key, null]))
      const links = {}, annotations = {}
      const verify = url => {
        assert(typeof url === 'string' && url.startsWith('https://'), key)
        safe(url, vendor.hosts)
      }
      sources.forEach(verify)
      for (const [k, value] of Object.entries(values)) {
        assert(keys.has(k) && (Number.isFinite(value) || (typeof value === 'string' && value.trim())), key + '/' + k)
        if (Object.hasOwn(references, k)) {
          verify(value)
          raw[k] = references[k]
          links[k] = { url: value, source: 'vendor' }
        } else raw[k] = value
      }
      for (const [k, text] of Object.entries(notes)) {
        assert(keys.has(k) && typeof text === 'string' && text.trim(), key)
        annotations[k] = [{ cell: '规格', text }]
      }
      const id = 'lga1851-' + String(serial).padStart(6, '0')
      const board = { id, row: serial, raw, notes: annotations, links, issues: {}, ...(sources.length && { sources }) }
      const effective = { ...raw }
      for (const e of edits.get(id) ?? []) {
        safe(e.evidence, [...vendor.hosts, ...evidenceHosts.lga1851])
        applyReviewed(board, keys.get(e.key), e, verify)
        if (!links[e.key]) effective[e.key] = e.after
      }
      edits.delete(id)
      const wireless = effective.wifi
      assert(!wireless || /^(?:OPT|NONE$|\d+ versions)|Wi-Fi/.test(wireless), key)
      const normalized = {
        brand, chipset, form: forms[form_factor], memory: memory_type,
        slots: String(dimm_slots),
        wifi: !wireless ? 'unknown' : wireless.startsWith('OPT') ? 'optional' : wireless === 'NONE' ? 'none'
          : /^\d+ versions/.test(wireless) ? 'versions' : 'onboard',
        pcb_layers: effective.pcb_layers === null ? quantity(null, 'missing') : quantity(effective.pcb_layers),
      }
      const usb = /^(\d+)A(?:(\d+)C)?$/.exec(effective.rear_usb_total)
      if (usb) {
        const ports = [effective.rear_usb_a_10g, effective.rear_usb_a_5g, effective.rear_usb_a_480m]
        if (ports.every(n => Number.isInteger(n) || n === 'X')) {
          assert.equal(ports.reduce((sum, n) => sum + (n === 'X' ? 0 : n), 0), +usb[1], key)
        }
        normalized.rear_usb_total = { a: +usb[1], c: +(usb[2] || 0) }
      }
      for (const k of ['m2_count', 'sata_count', 'pcie_x16_count']) {
        normalized[k] = effective[k] === null ? quantity(null, 'missing') : count(effective[k], k === 'm2_count')
        if (notes[k] && normalized[k].value !== null) normalized[k].status = 'conditional'
      }
      boards.push({ ...board, normalized })
    }
  }
  assert.equal(new Set(Object.values(identities)).size, Object.keys(identities).length, '编号重复')
  const hosts = [...new Set(Object.values(vendors).flatMap(v => v.hosts))]
  const source = { attribution: '厂商公开规格与手册', asOf, kind: 'vendor',
    sha256: sha(JSON.stringify({ inputs, identities, catalog, fields })) }
  assert.equal(edits.size, 0, '校订身份不符')
  assert.equal(overrides.sha256, source.sha256, '校订与品牌资料版本不匹配')
  return { schemaVersion: 1, platform: 'lga1851', name, source, aliases, fields, hosts, boards }
}

// Product galleries can be on a regional site, with files on a separate CDN.
// These domains are used for provenance checks only. The browser never hotlinks.
const galleries = {
  asus: ['www.asus.com', 'rog.asus.com', 'www.asus.com.cn', 'rog.asus.com.cn',
    'dlcdnwebimgs.asus.com', 'dlcdnwebimgs.asus.com.cn'],
  msi: ['www.msi.com', 'ipc.msi.com', 'in.msi.com', 'storage-asset.msi.com'],
  gigabyte: ['www.aorus.com', 'www.gigabyte.com', 'static.gigabyte.com'],
  asrock: ['www.asrock.com', 'pg.asrock.com', 'www.asrockchina.com.cn'],
  colorful: ['www.colorful.cn'],
  maxsun: ['www.maxsun.com', 'cdn.shopify.com'],
  biostar: ['www.biostar-europe.com'],
  nzxt: ['nzxt.com'],
  jingyue: ['www.jginyue.com', 'jginyue.com'],
}

export function check1851Images(media, boards, version, safe) {
  assert.equal(media.sha256, version, '图集与主板数据版本不匹配')
  const seen = new Set()
  for (const p of [...media.items, ...media.omitted]) {
    const key = p.target + ':' + p.role
    assert(boards.has(p.target) && ['board','rear_io'].includes(p.role) &&
      typeof p.reason === 'string' && p.reason.trim() && !seen.has(key), key)
    seen.add(key)
  }
  assert.equal(seen.size, boards.size * 2, '型号或图种缺少审核结论')
  const digest = /^[a-f0-9]{64}$/
  for (const p of media.items) {
    const brand = boards.get(p.target).normalized.brand
    for (const url of [p.ref, p.evidence]) {
      assert(url.startsWith('https://') && galleries[brand], p.target)
      safe(url, galleries[brand])
    }
    assert(digest.test(p.original) && digest.test(p.rgba) &&
      /^[a-f0-9]{64}\.(png|jpeg|webp)$/.test(p.file) && p.file.startsWith(p.original), p.target)
    const rect = /^(\d+)x(\d+)\+(\d+)\+(\d+)$/.exec(p.crop)
    assert(rect && Number.isInteger(p.width) && Number.isInteger(p.height), p.target)
    const [w, h, x, y] = rect.slice(1).map(Number)
    assert(w > 0 && h > 0 && x + w <= p.width && y + h <= p.height, p.target)
    assert(p.rotate === 0 || (p.role === 'rear_io' && p.rotate === -90))
    assert(p.large.w <= 2048 && p.large.h <= 2048 && (p.role === 'board' || p.large.w >= p.large.h), p.target)
    assert(!p.caption || typeof p.caption === 'string')
  }
}
