// 由 data/*.json 生成页面数据。构建、检查、首页和测试共用。
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { info, brands } from './src/platforms.ts'
import { valid, engine } from './src/catalog.ts'
import { addCpuFacts, addUnconfirmed } from '../tools/facts.mjs'

export const here = new URL('.', import.meta.url).pathname
export const sha = (x) => createHash('sha256').update(x).digest('hex')
const read = (p) => JSON.parse(fs.readFileSync(here + p, 'utf8'))
export const ready = () => fs.existsSync(here + 'data/identities.json')

const wifi = { onboard: '自带', optional: '预留接口', none: '无' }
const bmc = { yes: '板载', optional: '需另配管理卡', no: '无' }
const ecc = { yes: '支持', cpu: '取决于处理器', no: '不支持' }
const socketName = { TR4: 'TR4（SP3r2）' }
const capacity = (n) => (n % 1024 ? n + ' GB' : n / 1024 + ' TB')
const pick = (map, x) => (x === null ? null : map[x])

function expand(b, chips) {
  const c = b.core
  assert(chips.includes(c.chipset), b.key + ' 芯片组未归类 ' + c.chipset)
  const usb = c.usb_a === null || c.usb_c === null ? null
    : c.usb_a + c.usb_c + ' 个（Type-A ' + c.usb_a + '，Type-C ' + c.usb_c + '）'
  // 国产板常用只有 SATA 2.0 的旧芯片组。单写“0”会被看成没有硬盘接口。
  const sata2 = b.notes.sata_count?.match(/另有 (\d+) 个 SATA 2\.0/)?.[1]
  const raw = {
    ...b.values, chipset: b.chipset, form_factor: c.form, brand: brands[b.brand], model: b.model,
    socket: socketName[c.socket] ?? c.socket, memory_channels: c.channels, dimm_slots: c.dimm, memory_type: c.memory,
    memory_module: c.module?.join('、') ?? null, ecc: pick(ecc, c.ecc), memory_max: c.mem_max && capacity(c.mem_max),
    pcie_x16_count: c.x16, pcie_x16_full: c.x16_full, m2_count: c.m2, sata_count: sata2 ? (c.sata ? c.sata + '（另有 ' + sata2 + '× SATA 2.0）' : sata2 + '（SATA 2.0）') : c.sata,
    wifi: pick(wifi, c.wifi), bmc: pick(bmc, c.bmc), rear_usb_total: usb,
  }
  const lan = c.lan?.map(String)
  return {
    raw, cpu: c.cpu,
    normalized: {
      chipset: c.chipset, brand: b.brand, form: c.form, channels: String(c.channels ?? 'unknown'),
      memory: c.memory?.split('+') ?? ['unknown'], module: c.module ?? ['unknown'], bmc: c.bmc ?? 'unknown', wifi: c.wifi ?? 'unknown',
      lan: !lan ? 'unknown' : lan[0] ?? 'none', ...(lan && { lanPorts: lan }),
      ...Object.fromEntries([['memory_channels', c.channels], ['dimm_slots', c.dimm], ['memory_max', c.mem_max],
        ['pcie_x16_count', c.x16], ['pcie_x16_full', c.x16_full], ['m2_count', c.m2], ['sata_count', c.sata]]
        .map(([k, value]) => [k, { value }])),
    },
  }
}

export function pageData(slug) {
  const p = info[slug]
  const fields = read('fields.json')
  const media = {}
  for (const i of read('media.json')) (media[i.id] ??= {})[i.role] = i
  const name = { board: '主板外观', rear_io: '后置接口' }
  const list = read('data/' + slug + '.json')
  const rank = Object.keys(brands)
  list.sort((a, b) => p.chips.indexOf(b.core.chipset) - p.chips.indexOf(a.core.chipset) ||
    rank.indexOf(a.brand) - rank.indexOf(b.brand) || a.id.localeCompare(b.id))
  const boards = list.map((b, i) => {
    const { raw, cpu, normalized } = expand(b, p.chips)
    const pics = media[b.id]
    return {
      id: b.id, row: i + 1, cpu,
      raw: Object.fromEntries(fields.map((f) => [f.key, raw[f.key]]).filter(([, v]) => v !== null && v !== undefined)),
      normalized, issues: {},
      notes: Object.fromEntries(Object.entries(b.notes).map(([k, text]) => [k, [{ text, cell: '规格' }]])),
      links: Object.fromEntries(Object.entries(b.links).map(([k, url]) => [k, { url, source: 'vendor' }])),
      sources: b.sources, ...(b.archived && { archived: true }),
      ...(pics && { media: Object.fromEntries(['board', 'rear_io'].filter((r) => pics[r]).map((r) => [r, {
        alt: brands[b.brand] + ' ' + b.model + ' ' + name[r], ...(pics[r].caption && { caption: pics[r].caption }),
        thumb: { file: pics[r].thumb.file, w: pics[r].thumb.w, h: pics[r].thumb.h },
        large: { source: 'r2-v1', sha256: pics[r].large.sha256, w: pics[r].large.w, h: pics[r].large.h },
      }])) }),
    }
  })
  const byId = new Map(boards.map((b) => [b.id, b]))
  const facts = '../facts/' + slug + '.json'
  if (fs.existsSync(here + facts)) addCpuFacts(byId, read(facts))
  addUnconfirmed(byId, slug, read('../facts/unconfirmed.json').ids[slug] ?? {})
  const used = new Set(boards.map((b) => b.normalized.brand))
  return valid({
    schemaVersion: 1, platform: slug, name: p.name,
    source: { attribution: '参数取自各厂商官网与手册；图片取自官网、手册，部分为第三方网站转载的厂商宣传图，已在图注注明', asOf: p.asOf, kind: 'vendor' },
    aliases: { brands: Object.fromEntries(Object.entries(brands).filter(([k]) => used.has(k))) },
    fields: fields.map(({ key, label, group, role, sortable }) => ({ key, label, group, role, col: '', ...(sortable && { sortable }) })),
    boards,
  }, slug)
}

const escape = (t) => String(t).replace(/[&<>"'{}]/g, (c) => '&#' + c.charCodeAt(0) + ';')
// 与查询页共用同一套筛选代码，条件失效或结果为空就中止。
export function entry(slug, data) {
  const p = info[slug], api = engine(data)
  const link = (filter, label, css = '') => {
    const params = new URLSearchParams({ v: '1', ...filter })
    const { result } = api.query(api.decode(params, '', assert.fail))
    assert(result.length && (!filter.chipset || result.every((b) => b.normalized.chipset === filter.chipset)), '快捷入口无有效结果')
    return '<a' + css + ' href="/hedt/' + slug + '/?' + escape(params) + '">' + escape(label) +
      (filter.gallery ? '' : ' <i>' + result.length + '</i>') + '</a>'
  }
  return {
    ...p, slug, count: data.boards.length,
    title: '<div class="mb-name" role="heading" aria-level="3"><a href="/hedt/' + slug + '/">' + escape(p.name) + '</a></div>',
    chipLinks: p.chips.filter((c) => data.boards.some((b) => b.normalized.chipset === c)).reverse().map((c) => link({ chipset: c }, c)),
    gallery: api.hasMedia ? link({ gallery: '1' }, '看图片', ' class="mb-pics"') : '',
  }
}
export const entries = () => Object.keys(info).map((slug) => entry(slug, pageData(slug)))
