import {appendAdded} from "./added.mjs"
import { addCpuFacts, addUnconfirmed } from './facts.mjs'
import { applyReviewed } from './reviewed.mjs'
import { evidenceHosts, lga1700LinkHosts } from '../src/review-hosts.ts'
import { buildAM5, checkAM5Images } from './am5-data.mjs'
import { info } from '../src/platforms.ts'
import { buildVendor } from './vendor-data.mjs'
import { check1851Images } from './lga1851-data.mjs'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
export const root = fileURLToPath(new URL('../', import.meta.url))
export const read = (file) => JSON.parse(readFileSync(root + file + '.json', 'utf8'))
export const sha = (data) => createHash('sha256').update(data).digest('hex')
export const platforms = read('platforms/index')
// 历史收据绑定原始索引，新平台使用独立配置。
for (const [slug,p] of Object.entries(info)) {
  if (p.processors) platforms[slug] = {name:p.vendor+' '+p.socket,adapter:slug}
}
export function safe(url, hosts) {
  const u = new URL(url)
  assert(
    ['https:', 'http:'].includes(u.protocol) &&
      hosts.includes(u.hostname) &&
      !u.username &&
      !u.password &&
      (!u.port || u.host === 'download.maxsun.com.cn:8443') &&
      !/[\s\\<>"\x00-\x1f]/.test(url),
    '未核准地址',
  )
}
const quantity = (value, status = 'known', extra = {}) => ({ value, status, ...extra })
function count(raw, storage = false) {
  if (storage && raw === 'X') return quantity(0, 'none')
  const src = String(raw).replace(/\s+/g, ' ').trim()
  const m = (storage ? /^(\d+)x(?: or (\d+)x by card| (1) U\.2)?(\*)?$/ : /^(\d+)x\*?$/).exec(src)
  assert(m, '未知数量表达式 ' + src)
  return quantity(
    +m[1],
    src.includes('*') || m[2] ? 'conditional' : 'known',
    m[2] ? { withCard: +m[2] } : m[3] ? { u2: +m[3] } : {},
  )
}
export function normalize(r, aliases) {
  const brand = r.brand.toLowerCase(),
    form = aliases.forms[r.form_factor]
  assert(
    form &&
      aliases.brands[brand] &&
      [2, 4].includes(r.dimm_slots) &&
      ['DDR4', 'DDR5'].includes(r.memory_type),
  )
  const wifi = r.wifi.startsWith('OPT')
    ? 'optional'
    : r.wifi === 'NONE'
      ? 'none'
      : r.wifi === '-'
        ? 'unknown'
        : /^\d+ versions/.test(r.wifi)
          ? 'versions'
          : r.wifi.includes('Wi-Fi')
            ? 'onboard'
            : null
  const usb = /^(\d+)A(?:(\d+)C)?$/.exec(r.rear_usb_total.replace(/\s/g, ''))
  assert(wifi && usb, '无线或 USB 规格待复核')
  return {
    brand,
    form,
    chipset: r.chipset,
    memory: r.memory_type,
    slots: String(r.dimm_slots),
    wifi,
    pcb_layers: Number.isInteger(r.pcb_layers) ? quantity(r.pcb_layers) : quantity(null, 'unknown'),
    m2_count: count(r.m2_count, true),
    sata_count: count(r.sata_count),
    pcie_x16_count: count(r.pcie_x16_count),
    rear_usb_total: { a: +usb[1], c: +(usb[2] || 0) },
  }
}

export function requireOriginal(edit, original) {
  assert.equal(original, edit.before, '校订的原值已变化 ' + edit.cell)
}
export function buildOriginal(slug, media = false, imageHashes = new Map(), delivery = media ? 'local' : 'none') {
  assert(media ? ['local', 'dual', 'remote'].includes(delivery) : delivery === 'none', '图集与交付模式不匹配')
  const external = ['dual', 'remote'].includes(delivery)
  assert(Object.hasOwn(platforms, slug) && /^[a-z0-9-]+$/.test(slug))
  const get = (name) => read('platforms/' + slug + '/' + name)
  if (!info[slug].profile && !info[slug].workbook) {
    assert.equal(platforms[slug].adapter, slug)
    const fields = read('platforms/lga1700/fields').filter(f => ['reference', 'value'].includes(f.role))
    if (info[slug].processors) {
      fields.find(f=>f.key==='vga').label = 'VGA 等显示输出'
      for (const field of read('platforms/legacy-fields'))
        fields.splice(fields.findLastIndex(f=>f.group===field.group)+1,0,field)
    }
    const data = buildVendor({ slug, get, fields, name: platforms[slug].name, safe, sha, count, quantity })
    // 列名不属于核对过的资料，在算完来源摘要后再改，图片凭证不受影响。
    if (info[slug].processors) data.fields = data.fields.map(f =>
      f.key === 'actual_phases' ? {...f, label:'供电相数（厂商标称）'} : f)
    if (media) {
      const boards = new Map(data.boards.map(b => [b.id, b]))
      const photos = get('media')
      check1851Images(photos, boards, data.source.sha256, safe)
      addPictures(photos.items, boards, imageHashes, external)
      if (external) data.schemaVersion = 2
    }
    return serialize(data)
  }
  if (info[slug].profile) {
    assert.equal(platforms[slug].adapter, slug)
    const fileHash = key => sha(readFileSync(root + 'platforms/am5/' + key + '.json'))
    const { payload, boards, definitions, base } = buildAM5(get, platforms[slug].name, sha, external, fileHash)
    if (media) attachMedia(get, boards, definitions, base, imageHashes, external)
    return serialize(payload)
  }
  const base = get('baseline'),
    source = get('source'),
    over = get('overrides'),
    aliases = get('aliases')
  const all = get('fields'),
    fields = all.filter((f) => ['reference', 'value'].includes(f.role))
  const keys = new Map(fields.map((f) => [f.key, f]))
  const reg = get('identities').items
  const ids = new Map(reg.filter((b) => b.active).map((b) => [b.id, b.keys]))
  const { metadata } = source
  assert.equal(sha(JSON.stringify(source) + '\n'), get('review').source, '审核后输入发生变化')
  for (const k of ['sheet', 'range', 'attribution', 'asOf']) assert.equal(metadata[k], base[k])
  assert.equal(platforms[slug].adapter, 'lga1700')
  assert.equal(source.sha256, base.sha256)
  assert.equal(over.sha256, source.sha256)
  assert.equal(metadata.platform, slug)
  assert.equal(source.rows.length, base.counts.rows)
  assert.equal(ids.size, source.rows.length)
  assert.equal(keys.size, 64)
  assert.equal(new Set(fields.map((f) => f.group)).size, 13)
  const held = get('held-links'),
    boards = new Map(),
    rows = new Set()
  for (const b of source.rows) {
    assert(!boards.has(b.id) && !rows.has(b.row) && new RegExp('^' + slug + '-\\d{6}$').test(b.id))
    const tuple = ['chipset', 'form_factor', 'brand', 'model', 'memory_type'].map((k) =>
      b.raw[k].normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' '),
    )
    assert(
      ids.get(b.id)?.some((t) => JSON.stringify(t) === JSON.stringify(tuple)),
      '身份不符 ' + b.id,
    )
    assert.deepEqual(Object.keys(b.raw), [...keys.keys()])
    assert(Object.values(b.raw).every((x) => x === null || typeof x === 'string' || Number.isFinite(x)))
    // Check workbook links before a dated correction can replace them.
    for (const l of Object.values(b.links)) safe(l.url, base.hosts)
    for (const [k, ns] of Object.entries(b.notes)) {
      const f = all.find((f) => f.key === k)
      assert(f && ns.every((n) => n.cell === f.col + b.row && typeof n.text === 'string'))
    }
    boards.set(b.id, b)
    rows.add(b.row)
  }
  const dated = new Set()
  for (const e of over.edits) {
    const b = boards.get(e.id),
      f = keys.get(e.key)
    assert(b && f && f.col + b.row === e.cell && e.reason && ['confirmed', 'inferred'].includes(e.confidence))
    if (Object.hasOwn(e, 'reviewed')) {
      assert(!dated.has(e.cell), '重复校订 ' + e.cell)
      dated.add(e.cell)
      safe(e.evidence, [...base.hosts, ...evidenceHosts.lga1700])
      // An earlier undated correction remains in the receipt and the report.
      applyReviewed(b, f, e, url => safe(url, lga1700LinkHosts(base.hosts, e.key)), true, ['www.onda.cn'])
      continue
    }
    safe(e.evidence, base.hosts)
    const ref = f.role === 'reference'
    requireOriginal(e, ref ? held[e.cell] : b.raw[e.key])
    b.edits ??= {}
    assert(!Object.hasOwn(b.edits, e.key))
    b.edits[e.key] = { value: e.after, reason: e.reason, evidence: e.evidence, changed: e.before !== e.after }
    if (ref) {
      safe(e.after, base.hosts)
      b.links[e.key] = { url: e.after, source: 'review' }
    }
    if (e.confidence === 'confirmed') delete b.issues[e.key]
    else b.issues[e.key] = '推定值，待确认'
  }
  for (const b of boards.values()) {
    for (const k of Object.keys(b.links)) {
      assert(keys.get(k)?.role === 'reference' && !b.issues[k])
    }
    const r = { ...b.raw }
    for (const [k, e] of Object.entries(b.edits || {})) if (!b.links[k]) r[k] = e.value
    b.normalized = normalize(r, aliases)
  }
  if (media) attachMedia(get, boards, all, base, imageHashes, external)
  const payload = {
    schemaVersion: external ? 2 : 1,
    platform: slug,
    name: platforms[slug].name,
    source: { ...metadata, sha256: base.sha256 },
    aliases,
    fields,
    hosts: base.hosts,
    boards: [...boards.values()],
  }
  return serialize(payload)
}

function serialize(payload) {
  const content = JSON.stringify(payload)
  assert(!/file:\/\/|["\s]\/(?:mnt|home)\/|[A-Z]:\\\\/.test(content), '含本机路径')
  return content
}

function attachMedia(get, boards, all, base, imageHashes, external) {
  const m = get('media')
  assert.equal(m.sha256, base.sha256)
  const policy = get('media-policy'),
    seen = new Set()
  assert.equal(policy.sha256, m.sha256)
  const digest = /^[a-f0-9]{64}$/
  const am5 = Boolean(base.profiles)
  const placements = [...m.omitted, ...m.items]
  if (am5) checkAM5Images(placements, policy, boards, all, base.profiles)
  for (const p of placements) {
    const key = am5 ? p.profile + ':' + p.ordinal : p.ref + '/' + p.file
    assert(!seen.has(key) && /^xl\/media\/image\d+\.(?:png|jpeg)$/.test(p.file) && digest.test(p.original) && p.reason, key)
    if (p.evidence) {
      if (am5) assert(new URL(p.evidence).protocol === 'https:')
      safe(p.evidence, am5 ? base.hosts.evidence : base.hosts)
    }
    seen.add(key)
  }
  if (!am5) assert.equal(seen.size, 991, '图片放置审核不完整')
  for (const p of m.items) {
    const b = boards.get(p.target)
    const row = p.start[2] + 1
    const columns = am5 ? all[base.profiles[p.profile].layout] : all
    const roles = am5 ? policy.profiles[p.profile].roles : policy.roles
    if (am5) assert(row >= 12 && b?.profile === p.profile, 'AM5 跨表或表头图片 ' + p.ref)
    assert(
      [p.start, p.end].every((a) => a.length === 4 && a.every(Number.isInteger)) &&
        columns[p.start[0]].col + row === p.ref &&
        (row < 12 ? p.id === null : boards.get(p.id)?.row === row) &&
        roles[columns[p.start[0]].col] === p.role &&
        digest.test(p.rgba) &&
        (!p.caption || typeof p.caption === 'string'),
      p.ref,
    )
    if (am5) assert(p.large.w * p.large.h <= 16_777_216, '大图像素超限')
  }
  addPictures(m.items, boards, imageHashes, external)
}

function addPictures(items, boards, imageHashes, external) {
  const digest = /^[a-f0-9]{64}$/
  // Keep full checksums for release validation, outside the browser payload.
  function publicImage({ file, w, h, sha256 }) {
    if (imageHashes.has(file)) assert.equal(imageHashes.get(file), sha256)
    imageHashes.set(file, sha256)
    return { file, w, h }
  }
  for (const p of items) {
    const b = boards.get(p.target)
    for (const v of [p.thumb, p.large]) {
      assert(digest.test(v.sha256) && v.file === v.sha256.slice(0, 24) + '.webp')
      assert([v.w, v.h].every((x) => Number.isInteger(x) && x > 0))
    }
    assert(p.thumb.w <= Math.min(360, p.large.w) && p.thumb.h <= Math.min(320, p.large.h))
    assert(b && ['board', 'rear_io'].includes(p.role) && p.reason && p.original)
    b.media ??= {}
    assert(!b.media[p.role])
    const alt = (b.edits?.model?.value || b.raw.model) + (p.role === 'board' ? ' 主板外观' : ' 后置接口')
    const thumb = publicImage(p.thumb)
    const large = publicImage(p.large)
    b.media[p.role] = {
      alt, thumb,
      large: external ? { source: 'r2-v1', sha256: p.large.sha256, w: large.w, h: large.h } : large,
      caption: p.caption,
    }
  }
}

// 供电参数的第三方补充，每条都写明来源。只填空格，不覆盖厂商资料、原表和校订。
export function addExternal(data,slug,items=existsSync(root+'power/'+slug+'.json')?read('power/'+slug):[]){
  const boards=new Map(data.boards.map(b=>[b.id,b]))
  for(const {id,key,value,basis,source,url,note,before} of items){
    const b=boards.get(id)
    assert(b && !b.external?.[key],'补充身份不符或重复 '+id+' '+key)
    const now=(b.edits?.[key] ? b.edits[key].value : b.raw[key]) ?? null
    assert((now===null ? !b.edits?.[key] : now===before) && !b.issues[key],'该项已有数据，请删去补充 '+id+' '+key)
    b.external??={}
    b.external[key]={value,basis,source,url,...(note&&{note}),...(before&&{before})}
  }
  // 含第三方数据后，相数不再都是厂商标称。
  if(items.some(i=>i.key==='actual_phases' && i.basis!=='official'))
    data.fields=data.fields?.map(f=>f.label==='供电相数（厂商标称）'?{...f,label:'供电相数'}:f)
  // AM4 沿用 Intel 的字段表，核显供电两栏在 AMD 主板上是 SoC 供电。
  const soc={vccgt_phases:'SoC 供电相',vccgt_mosfet:'SoC 每相 MOSFET'}
  if(slug==='am4')data.fields=data.fields?.map(f=>soc[f.key]?{...f,label:soc[f.key]}:f)
  return data
}

// 筛选条件用到的参数，后来逐款补查的结果。key 为字段名，或 cpu.<系列>。
// 只填空白和原资料没写清的格子，before 是原来的写法。
const filterKeys={chipset:'chipset',form_factor:'form',memory_type:'memory',dimm_slots:'slots',wifi:'wifi'}
export function addFacts(data,slug,items=existsSync(root+'facts/'+slug+'.json')?read('facts/'+slug):[],open=existsSync(root+'facts/unconfirmed.json')?read('facts/unconfirmed').ids[slug]??{}:{}){
  const boards=new Map(data.boards.map(b=>[b.id,b]))
  for(const x of items)assert(x.quote?.trim(),'缺少依据原文 '+x.id+' '+x.key)
  addExternal(data,slug,items.filter(x=>!x.key.startsWith('cpu.')))
  for(const {id,key,value} of items){
    const b=boards.get(id),n=b.normalized
    if(key.startsWith('cpu.'))continue
    if(filterKeys[key])assert(['unknown','null',undefined].includes(n[filterKeys[key]]),'该筛选项已有结论 '+id+' '+key)
    if(key==='wifi')n.wifi=value==='NONE'?'none':value.startsWith('OPT')?'optional':'onboard'
    else if(key==='form_factor')n.form=data.aliases.forms[value]??=value
    else if(filterKeys[key])n[filterKeys[key]]=value
    else if(['m2_count','sata_count','pcie_x16_count'].includes(key)){
      assert((n[key]?.value ?? null)===null && /^\d+x$/.test(value),'数量写法不符 '+id+' '+key)
      n[key]={value:parseInt(value,10),status:'known'}
    }
    else if(key==='rear_usb_c' && n.usb4!==undefined)n.usb4=/USB4/.test(value)?'listed':'unlisted'
  }
  addCpuFacts(boards,items)
  addUnconfirmed(boards,slug,open)
  return data
}

// 官方写明的 PCIe 通道拆分，独立于平台参数。no 表示官方写明不支持。
export function addSplit(data,slug,items=existsSync(root+'split/'+slug+'.json')?read('split/'+slug):[]){
  const boards=new Map(data.boards.map(b=>[b.id,b]))
  for(const {id,quote,...x} of items){
    const b=boards.get(id)
    assert(b && quote && x.slot && x.source && ['single','dual'].includes(x.kind) && !!x.no!==!!x.modes?.length,'通道拆分记录异常 '+id)
    ;(b.split??=[]).push(x)
  }
  return data
}

// 保留原表和历次核查记录。对外只提供一个总相数，优先用厂商分项。
export function addPhaseRatings(data, slug, ratings = read('nominal/' + slug), reviews = read('nominal/' + slug + '-reviews')) {
  const boards = new Map(data.boards.map(b => [b.id, b]))
  const key = 'actual_phases'
  const original = b => b.edits?.[key]?.value ?? b.raw[key]
  const seen = new Set()
  function apply(id, { value, source, url, quote, basis = 'official', note }) {
    const b = boards.get(id)
    assert(b && !seen.has(id) && !b.issues[key] && quote?.trim() && /^\d+(\+\d+){0,3}$/.test(value), '供电标注异常 ' + id)
    seen.add(id)
    const before = original(b)
    // 已有分项校订（如魔剑 Z690），不被同一厂商只写总数的摘要覆盖。
    if (before?.includes('+') && !value.includes('+')) return
    b.external ??= {}
    b.external[key] = { value, basis, source, url, ...(before && { before }), ...(note && { note }) }
  }
  for (const item of ratings) apply(item.id, item)
  seen.clear()
  for (const item of reviews) {
    assert(item.ids.length && /^\d+(\+\d+){2,3}$/.test(item.value) && item.note?.trim(), '供电复核缺少分项或说明')
    for (const id of item.ids) {
      const b = boards.get(id)
      const previous = b.external?.[key]?.value ?? original(b)
      assert.equal(previous, item.from, '复核前相数不符 ' + id)
      apply(id, item)
    }
  }
  return data
}

export function buildData(slug,media=false,hashes=new Map(),delivery=media?'local':'none'){
  const content=buildOriginal(slug,media,hashes,delivery)
  const data=JSON.parse(content)
  if(!['lga1700','am5','lga1851'].includes(slug))return serialize(addSplit(addFacts(addExternal(data,slug),slug),slug))
  const get=name=>read('platforms/'+slug+'/'+name)
  const originals=new Map(data.boards.map(b=>[b.id,b]))
  const {boards,targets}=appendAdded(data,get)
  if(media){
    const items=get('added/media').flatMap(p=>{
      // 原表图片清单已锁定。原表主板后补的图片登记在这里，target 直接写编号，
      // replaces 写明因此失效的旧图注。
      const known=originals.get(p.target)
      if(known){
        if(p.replaces){
          assert.equal(known.media?.board?.caption,p.replaces,'旧图注不符 '+p.target)
          delete known.media.board.caption
        }
        boards.set(p.target,known)
      }
      assert((known || targets.has(p.target)) && /^[0-9a-f]{64}$/.test(p.original) && /^[0-9a-f]{64}$/.test(p.rgba))
      assert(p.large.w<=2048 && p.large.h<=2048 && [0,-90].includes(p.rotate))
      if(p.rotate)assert(p.role==='rear_io' && p.large.w>p.large.h)
      return (known?[known]:targets.get(p.target)).map(b=>({...p,target:b.id}))
    })
    addPictures(items,boards,hashes,['remote','dual'].includes(delivery))
  }
  addSplit(addFacts(addExternal(data,slug),slug),slug)
  if (slug === 'lga1700' || slug === 'am5') addPhaseRatings(data, slug)
  return serialize(data)
}

// Raw JSON budgets include the vendor additions, before HTTP compression.
export function platformJsonLimit(file) {
  const slug = file.split('/').pop().split('.')[0]
  if (slug === 'am5') return 8500000
  if (slug === 'lga1700') return 4250000
  if (slug === 'am4') return 3600000
  if (slug === 'lga1151') return 3000000
  return 2600000
}
