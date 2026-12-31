import {validateAdded} from "./added.ts"
import { chipName, info, vendorChip } from './platforms.ts'
import backConnectIds from './back-connect.json' with { type: 'json' }
import { evidenceHosts, lga1700LinkHosts } from './review-hosts.ts'
import { validateAM5, effectiveText, type Am5Catalog, type CpuProfile, type ProfileInfo } from './am5.ts'

export type Value = number | string | null
export type Field = {
  key: string
  label: string
  role: string
  group: string
  col: string
  sortable?: boolean
}
export type ImageFile = { file: string; w: number; h: number; sha256?: string }
export type RemoteImage = { source: 'r2-v1'; sha256: string; w: number; h: number }
export type Picture = { alt: string; caption?: string; thumb: ImageFile; large: ImageFile | RemoteImage }
export const pictureRoles = [
  { key: 'board', label: '主板外观', note: 'board_image' },
  { key: 'rear_io', label: '后置接口', note: 'rear_io_image' },
]
const localName = (name: string) => typeof name === 'string' && /^[0-9a-f]{24}\.webp$/.test(name)
const digest = (hash: string) => typeof hash === 'string' && /^[0-9a-f]{64}$/.test(hash)
const onlyKeys = (value: object, keys: string[]) => Object.keys(value).every((key) => keys.includes(key))
const dimension = (size: number) => Number.isSafeInteger(size) && size > 0 && size <= 16384

function localImage(img: ImageFile, legacy: boolean) {
  return img && dimension(img.w) && dimension(img.h) && localName(img.file) &&
    onlyKeys(img, ['w', 'h', 'file', 'sha256']) &&
    (!Object.hasOwn(img, 'sha256') ||
      (legacy && !!img.sha256 && digest(img.sha256) && img.file === img.sha256.slice(0, 24) + '.webp'))
}
function remoteImage(img: RemoteImage) {
  return img && dimension(img.w) && dimension(img.h) && img.source === 'r2-v1' &&
    digest(img.sha256) && onlyKeys(img, ['w', 'h', 'source', 'sha256'])
}
function validPicture(picture: Picture, schema: number) {
  if (!picture || typeof picture.alt !== 'string' || !picture.alt.trim() ||
      (picture.caption !== undefined && typeof picture.caption !== 'string') ||
      !onlyKeys(picture, ['alt', 'caption', 'thumb', 'large'])) return false
  const { thumb, large } = picture
  return localImage(thumb, schema === 1) && large && typeof large === 'object' &&
    (schema === 1 ? 'file' in large && localImage(large, true) : 'source' in large && remoteImage(large)) &&
    thumb.w <= Math.min(large.w, 360) && thumb.h <= Math.min(large.h, 320)
}
export function imageUrl(file: string) {
  if (!localName(file)) throw Error('图片路径异常')
  return '/motherboard/static/images/' + file
}
export function largeImageUrl(image: Picture['large']) {
  if ('source' in image && remoteImage(image)) return 'https://img.nimbusk.cc/mb/full/' + image.sha256 + '.webp'
  if ('file' in image && localImage(image, true)) return imageUrl(image.file)
  throw Error('图片来源异常')
}
export type Notes = Record<string, { text: string; cell: string }[]>
export const bases = {
  official: '厂商资料',
  teardown: '第三方拆解评测',
  photo: '产品图',
  spec: '第三方转述的标称值',
  list: '社区整理的供电表',
}
export type External = { value: string; basis: keyof typeof bases; source: string; url: string; note?: string; before?: string }
// 处理器支持的补充依据。series 为涉及的系列，note 写明条件。
export type CpuFact = { series: string[]; basis: keyof typeof bases; source: string; url: string; note: string }
export const thirdParty = (b: Board, k: string) => {
  const e = b.external?.[k]
  return e && e.basis !== 'official' ? e : undefined
}
export const cpuFactText = (b: Board, f: CpuFact) => {
  const names = info[b.id.slice(0, -7)].processors!
  return f.series.map(s => names[s]).join('、') + '：' + f.note.replace(/。$/, '') + '。' + (f.basis === 'official' ? '' : '官方未提供，仅供参考。')
}
export const sourceNote = (e: External, phaseDetails = false) =>
  (phaseDetails ? '厂商未提供完整分项，数据来源于' : '官方未提供，数据来源于') + e.source + '（' + bases[e.basis] + '），仅供参考。'
// 官方写明的 PCIe 通道拆分。no 表示官方写明不支持。
export type Split = { kind: 'single' | 'dual'; slot: string; modes?: string[]; cpu?: string; need?: string; no?: boolean; source: string; url: string }
export const splitNames: Record<string, string> = {
  x4x4x4x4: '单槽 x4+x4+x4+x4', x8x4x4: '单槽 x8+x4+x4', x8x8: '单槽 x8+x8', dual: '双槽 x8+x8',
}
// 已采集通道拆分资料的平台，详情里没有资料的写“官方未注明”。
export const hasSplit = (b: Board) => /^(am5|lga1700|lga1851)-/.test(b.id)
const splitKeys = (b: Board) => [...new Set((b.split ?? []).flatMap(s => (s.modes ?? []).map(m =>
  s.kind === 'dual' ? m === 'x8+x8' ? 'dual' : '' : m.replaceAll('+', ''))))].filter(Boolean)
export const splitText = (s: Split) => (s.kind === 'dual' ? '双槽 ' : '单槽 ') + s.slot + ' · ' +
  (s.no ? '官方写明不支持' : s.modes!.join('、') + (s.cpu ? '（' + s.cpu + '）' : '') + (s.need ? '。' + s.need : '')) + '。'
export type Board = {
  split?: Split[]
  added?: boolean
  id: string
  cpu?: Record<string, string>
  row: number
  raw: Record<string, Value>
  notes: Notes
  profile?: CpuProfile
  runs?: Record<string, { text: string; strike: boolean }[]>
  supplements?: { sheet: string; cell: string; text: string; key: string | null; status: string }[]
  links: Record<string, { url: string; source: string }>
  sources?: string[]
  // 部分资料取自网页存档里的厂商旧页面
  archived?: boolean
  // 只查到官网旧产品页，没有找到可确认的实物图片
  limited?: boolean
  issues: Record<string, string>
  edits?: Record<string, { value: Value; reason: string; evidence: string; changed: boolean; fill?: boolean; note?: string }>
  // 原资料没有、后来从别处补到的参数。official 为厂商自己的资料，其余须在页面注明来源。
  external?: Record<string, External>
  cpuFacts?: CpuFact[]
  // 逐款查过仍定不了的参数，按字段写明原因。
  unconfirmed?: Record<string, string[]>
  media?: Record<string, Picture>
  normalized: Record<string, string | { value: number | null; status: string; onCard?: number }>
}
export type Data = {
  schemaVersion: number
  platform: string
  name: string
  profile?: CpuProfile
  source: { attribution: string; asOf: string; kind?: 'vendor' } & Partial<ProfileInfo>
  hosts: string[] | Am5Catalog['hosts']
  aliases: { brands: Record<string, string>; forms: Record<string, string>; series: Record<string, string> }
  fields: Field[]
  boards: Board[]
}
export type Payload = Data | Am5Catalog

// Keep full platform data available to release checks. Only the projected view
// enters the search index, comparison and URL decoder.
export function project(data: Payload, profile?: CpuProfile): Data {
  if (!('contract' in data)) {
    if (profile) throw Error('该平台没有 CPU 视图')
    return data
  }
  if (!profile || !Object.hasOwn(data.profiles, profile)) throw Error('请选择 CPU 视图')
  const info = data.profiles[profile]
  return {
    platform: data.platform,
    schemaVersion: data.schemaVersion,
    name: data.name,
    source: { ...data.source, ...info },
    profile,
    hosts: data.hosts,
    aliases: data.aliases,
    fields: data.layouts[info.layout],
    boards: data.boards.filter(b => b.profile === profile),
  }
}
export const labels: Record<string, string> = {
  processor: '处理器',
  chipset: '芯片组',
  memory: '内存',
  form: '板型',
  slots: '内存槽',
  brand: '品牌',
  wifi: '无线',
  lan: '网口',
  pcie5: 'PCIe 5.0',
  split: '通道拆分',
  btf: '接线',
  images: '图片',
  usb4: '后置 USB4',
  coreMin: '核心供电',
  m2Min: '板载 M.2',
  sataMin: 'SATA',
  pcbMin: 'PCB 层数',
  x16Min: '长槽',
}
export const wireless: Record<string, string> = {
  onboard: '自带',
  optional: '预留',
  none: '无',
  versions: '多版本',
  unknown: '未确认',
}
export const defaultCols = [
  'brand',
  'model',
  'chipset',
  'form_factor',
  'memory_type',
  'dimm_slots',
  'actual_phases',
  'pcie_x16_generations',
  'm2_count',
  'wifi',
]
const newCols = ['actual_phases', 'pcie_x16_generations']
export const oldCols = (cols: string[]) => cols.filter(k => !newCols.includes(k))
export const mins: Record<string, string> = {
  coreMin: 'core_phases',
  m2Min: 'm2_count',
  sataMin: 'sata_count',
  pcbMin: 'pcb_layers',
  x16Min: 'pcie_x16_count',
}
export const facets = ['chipset', 'memory', 'form', 'slots', 'brand', 'wifi', 'lan', 'pcie5', 'split', 'btf']
// 供电、SATA 和机箱接线都在主板背面的型号，按官方图片和说明逐款确认。
// 名单独立于平台数据，增补时无需重验图片。只把显卡插槽移到背面的主板不算。
const backConnect: Record<string, number[]> = backConnectIds
const hiddenPorts = (b: Board) => !!backConnect[b.id.slice(0, -7)]?.includes(+b.id.slice(-6))
// 有线网口按最快的一个归类，单位 Gbps。没写速率时才按网卡型号判断。选配网卡不算。
const lanSpeeds = ['25', '10', '5', '2.5', '1', '0.1', 'unknown']
const lanChips: [RegExp, string][] = [[/RTL8126/i, '5'], [/RTL8125/i, '2.5'], [/RTL8111|I219/i, '1']]
export function lanSpeed(b: Board) {
  const text = String(val(b, 'ethernet') ?? '').replace(/（可选[^）]*）/g, '')
  const found = [...text.matchAll(/(?<![\w.])(25|10|5|2\.5|1)\s*G(?:bE|bps|bit)?(?!\w)/gi)].map(m => +m[1])
  if (/千兆|(?<![\w.]|\d\s)GbE/i.test(text)) found.push(1)
  if (/(?<!\w)100\s*MbE/i.test(text)) found.push(.1)
  if (found.length) return String(Math.max(...found))
  return lanChips.find(([chip]) => chip.test(text))?.[1] ?? 'unknown'
}
// 只看显卡用的长槽，不含 M.2 和 x4 短槽。双槽指两条以上 5.0 长槽，同时使用时通常各 x8。
export const pcie5Names: Record<string, string> = {
  x16: '单槽 x16', dual: '双槽', unsure: '通道待确认', none: '不支持', unknown: '未确认',
}
export function pcie5(b: Board) {
  const text = (k: string) => String(val(b, k) ?? '')
  const speeds = text('pcie_x16_generations'), widths = text('pcie_x16_bandwidth')
  const slots = text('pcie_layout').split('\n').filter(x => /x16|长槽/i.test(x) && !/MCIO|M\.?2[^|]*PCIe/i.test(x))
  const lines = slots.filter(x => x.includes('5.0'))
  const sum = (all: Iterable<RegExpMatchArray>) => [...all].reduce((n, m) => n + +(m[1] ?? 1), 0)
  const count = speeds ? sum(speeds.matchAll(/(?:(\d)\s*[:×x]\s*)?PCIe\s*5\.0/gi))
    : sum(lines.map(x => x.match(/(\d)\s*[×x]\s*PCIe/) ?? ['']))
  if (count > 1) return 'dual'
  if (count) {
    if (lines.some(x => x.includes('未注明'))) return 'unsure'
    return (widths ? /x16/i.test(widths) : lines.length) ? 'x16' : 'unsure'
  }
  if (slots[0] && /未注明/.test(slots[0].replace(/（.*/, ''))) return 'unknown'
  return speeds || slots.some(x => /\d\.0/.test(x)) || /^0/.test(text('pcie_x16_count')) ? 'none' : 'unknown'
}
export function publicQuery(params: URLSearchParams) {
  return ['cpu', 'v', 'rev', 'id', 'view', 'gallery', 'q', 'sort', 'dir', 'size', 'page', 'cols',
    'ids', 'diff', ...Object.keys(labels)].some(k => params.has(k))
}
const am5Facets = ['chipset', 'form', 'slots', 'brand', 'wifi', 'lan', 'pcie5', 'split', 'btf', 'usb4']
const am5Cols = ['brand', 'model', 'chipset', 'form_factor', 'dimm_slots', 'actual_phases', 'pcie_x16_generations', 'pcie_x16_bandwidth', 'm2_count', 'wifi']
const states: Record<string, string> = {
  listed: '列有',
  unlisted: '未列',
  unknown: '未确认',
}
export const short: Record<string, string> = {
  actual_phases: '总相数',
  pcie_x16_generations: '长槽代数',
  cpu_support: '处理器',
  dimm_slots: '插槽',
  m2_count: 'M.2',
  memory_type: '内存',
  wifi: '无线',
  model: '型号',
  pcb_layers: 'PCB',
  pcie_x16_count: '长槽',
  pcie_x16_bandwidth: '长槽带宽',
  sata_count: 'SATA',
}
export type State = {
  cpu?: CpuProfile
  unknown?: boolean
  q: string
  filters: Record<string, string[]>
  sort: string
  desc: boolean
  cols: string[]
  page: number
  size: number
  gallery: boolean
  view: string
  id: string
  ids: string[]
  diff: boolean
}
export function initial(cpu?: CpuProfile): State {
  return {
    ...(cpu && { cpu }),
    q: '',
    filters: {},
    sort: '',
    desc: false,
    cols: cpu ? [...am5Cols] : [...defaultCols],
    page: 1,
    size: 20,
    gallery: false,
    view: 'list',
    id: '',
    ids: [],
    diff: false,
  }
}
const cpuStatus: Record<string,string> = { yes:'支持', partial:'有条件', no:'不支持', unknown:'未确认' }
// 存疑的值不对外提供，详情页只写明原因。型号是身份，照常显示。
export const doubt = (b: Board, k: string) =>
  !b.issues?.[k] ? '' : (k === 'model' ? '存疑，本款参数仅供参考。' : b.raw[k] == null ? '' : '存疑，仅供参考。') + b.issues[k]
export const unifiedPower = (b: Board) => /^(am5|lga1700)-/.test(b.id)
export function val(b: Board, k: string) {
  const value = effectiveValue(b, k)
  if ((k !== 'actual_phases' && k !== 'virtual_phases') || typeof value !== 'string' || !unifiedPower(b)) return value
  if (k === 'actual_phases') return value.replace(/^(\d+)x?$/, '$1 相')
  if (/^ALL\s+TRUE\s+PHASE$/.test(value)) return '全部直出'
  return value.replace(/^"(\d+)x"$/, '$1 组')
}
export function phaseNote(b: Board) {
  if (!unifiedPower(b)) return ''
  const value = String(val(b, 'actual_phases') ?? '')
  if (/^\d+ 相$/.test(value)) {
    return b.added || b.external?.actual_phases ? '仅确认总数，分项未确认' : '沿用原表总数，厂商分项未确认'
  }
  if (/^\d+\+\d+$/.test(value)) return '资料仅列两项，未确认其他分项'
  return ''
}
function effectiveValue(b: Board, k: string) {
  if (k !== 'model' && doubt(b, k)) return null
  if (b.cpu && k === 'cpu_support') {
    const series = info[b.id.slice(0,-7)].processors!
    return Object.keys(series).map(key => series[key] + cpuStatus[b.cpu![key]]).join('、')
  }
  if (b.external?.[k]) return b.external[k].value
  const edit = b.edits?.[k]
  if (b.links[k] && (!edit || edit.value === b.links[k].url))
    return b.raw[k] ?? (k === 'manual_en' ? '英文手册' : k === 'manual_zh_cn' ? '简体中文手册' : '查看资料')
  if (edit) return edit.value
  const parts = b.runs?.[k]
  if (k === 'chipset' && vendorChip(b.raw[k])) return chipName(String(b.raw[k]))
  return parts ? effectiveText(parts) : b.raw[k]
}
export const supplements = (b: Board, key: string | null) =>
  b.supplements?.filter(s => s.key === key && !['duplicate', 'unknown'].includes(s.status)) ?? []

// The note on AZ5 / AY5 covers the merged display-output heading. Its
// storage key is the first column, even when that column is hidden.
export const groupNotes = (source: Data['source'], group: string) =>
  group === '显示输出' ? source.headers?.displayport ?? [] : []
export const fieldNotes = (source: Data['source'], key: string) =>
  key === 'displayport' ? [] : source.headers?.[key] ?? []

// The AM5 sheet counts some bundled DIMM modules in the base M.2 total.
// Its separately listed "by card" maximum never enters numeric filtering.
export function quantityNote(b: Board, k: string) {
  if (b.edits?.[k]?.note) return b.edits[k].note
  if (!b.profile) return ''
  if (k === 'm2_count' && String(val(b, 'm2_layout')).includes('DIMM_1&2位于附赠Gen-Z.2 Card上'))
    return '基础数含配套 Gen-Z.2 卡'
  const n = b.normalized[k]
  if (k === 'sata_count' && typeof n === 'object' && n.value === null && n.onCard !== undefined)
    return '扩展卡 ' + n.onCard + '，板载未确认'
  return ''
}
function processorSummary(cpu: Record<string,string>, series: Record<string,string>) {
  const keys = Object.keys(series)
  const ryzen = keys.filter(k => series[k].startsWith('锐龙 '))
  const parts: string[] = []
  const mark = (key: string) => cpu[key] === 'partial' ? '（有条件）' : ''
  // 只有相邻且支持条件相同的系列才能共用一个区间。
  for (let i = 0; i < ryzen.length; i++) {
    const start = ryzen[i]
    if (!['yes','partial'].includes(cpu[start])) continue
    while (i + 1 < ryzen.length && cpu[ryzen[i+1]] === cpu[start]) i++
    const end = ryzen[i]
    parts.push(series[start] + (end === start ? '' : ' 至 ' + series[end].slice(3)) + mark(start))
  }
  for (const key of keys) {
    if (!ryzen.includes(key) && ['yes','partial'].includes(cpu[key]))
      parts.push(series[key].split('（')[0] + mark(key))
  }
  const unknown = keys.filter(k => cpu[k] === 'unknown').length
  if (unknown) parts.push('另有 ' + unknown + ' 项未确认')
  return parts.join('、') || '不支持'
}

// 各来源的写法不同，如“1:PCIe 5.0”“1x PCIe 5.0”“PCIe 5.0 / PCIe 4.0”，列表统一成“1×5.0 + 1×4.0”。
export function generations(b: Board) {
  if (/^0(\D|$)/.test(String(val(b, 'pcie_x16_count') ?? ''))) return '无'
  const text = String(val(b, 'pcie_x16_generations') ?? '')
  const sum: Record<string, number> = {}
  for (const [, n, gen] of text.matchAll(/(?:(\d+)\s*[:×x]\s*)?PCIe\s*(\d\.0)/gi)) sum[gen] = (sum[gen] ?? 0) + +(n ?? 1)
  return Object.keys(sum).sort().reverse().map(gen => sum[gen] + '×' + gen).join(' + ') || text
}
export function show(b: Board, k: string) {
  if (k === 'pcie_x16_generations') {
    const label = generations(b)
    if (label) return label + (thirdParty(b, k) ? '*' : '')
  }
  if (k === 'cpu_support' && b.cpu) {
    const series = info[b.id.slice(0,-7)].processors!
    if (Object.keys(series).length > 4) return processorSummary(b.cpu,series)
    return Object.entries(b.cpu).filter(([,v]) => v !== 'no')
      .map(([key,v]) => series[key] + (v === 'yes' ? '' : '（'+cpuStatus[v]+'）')).join('、') || '不支持'
  }
  if (k === 'wifi') return wireless[String(b.normalized.wifi)]
  const n = b.normalized[k]
  const note = quantityNote(b, k)
  if (note && k === 'sata_count' && typeof n === 'object' && n.value === null) return note
  if (typeof n === 'object' && n && 'value' in n && n.value !== null)
    return String(n.value) + (n.status === 'conditional' || b.notes[k] ? '*' : '') + (note ? '（' + note + '）' : '')
  const text = val(b, k) ?? (b.cpu ? '未确认' : '未提供')
  if (b.profile && typeof text === 'string' && !['model', 'brand'].includes(k)) {
    const [line, ...more] = text.trim().split(/\r?\n/)
    return line + (more.length ? ' …' : '') + ((b.notes[k] || b.issues[k] || thirdParty(b, k)) && !line.includes('*') ? '*' : '')
  }
  return thirdParty(b, k) ? text + '*' : text
}
export function equal(boards: Board[], k: string) {
  const tidy = (x: Value) => (typeof x === 'string' ? x.replace(/\s+/g, ' ').trim() : x)
  return (
    new Set(
      boards.map((b) =>
        JSON.stringify([
          tidy(b.raw[k]),
          tidy(val(b, k)),
          b.normalized[k],
          quantityNote(b, k),
          b.notes[k]?.map((n) => tidy(n.text)),
          b.runs?.[k]?.map(r => [tidy(r.text), r.strike]),
          supplements(b, k).map(s => [s.status, tidy(s.text)]),
          b.links[k]?.url,
          k === 'product_page' ? b.sources : undefined,
          tidy(b.issues[k]),
          b.edits?.[k] && [tidy(b.edits[k].reason), b.edits[k].evidence],
          b.external?.[k] && [b.external[k].source, b.external[k].url, b.external[k].note],
        ]),
      ),
    ).size === 1
  )
}
export function valid(data: Payload, platform: string, strictMedia = false, onInvalidMedia?: () => void) {
  if (
    (data?.schemaVersion !== 1 && data?.schemaVersion !== 2) ||
    data.platform !== platform ||
    !Array.isArray(data.boards) || !data.boards.length ||
    new Set(data.boards.map((b) => b.id)).size !== data.boards.length
  )
    throw Error('数据版本不兼容')
  if ('contract' in data) {
    validateAM5(data)
    data.boards.forEach(b => checkExternal(b, data.layouts[data.profiles[b.profile!].layout]))
  }
  else {
    const config = info[platform]
    const size = config?.processors ? 69 : 64
    if (!Object.hasOwn(info,platform) || config.profile || data.fields.length !== size ||
        new Set(data.fields.map(f => f.key)).size !== size || !Array.isArray(data.hosts))
      throw Error('数据版本不兼容')
    validateBoards(data, data.hosts)
  }
  let sanitized: Board[] | undefined
  for (const [index, b] of data.boards.entries()) {
    if (b.media === undefined) continue
    const entries = b.media && typeof b.media === 'object' && !Array.isArray(b.media)
      ? Object.entries(b.media) : []
    const pictures = entries.filter(([role, picture]) =>
      pictureRoles.some(({ key }) => role === key) && validPicture(picture, data.schemaVersion))
    if (entries.length && pictures.length === entries.length) continue
    if (strictMedia) throw Error('图片来源或格式异常 ' + b.id)
    // Only the browser drops invalid roles. Never mutate a payload that might be rechecked for release.
    sanitized ??= data.boards.slice()
    sanitized[index] = { ...b, media: pictures.length ? Object.fromEntries(pictures) : undefined }
  }
  if (!sanitized) return data
  onInvalidMedia?.()
  return { ...data, boards: sanitized }
}
// 补来的参数只能填在原本空白的格子里，来源网址不限厂商域名，但须是普通网页链接。
export function checkExternal(b: Board, fields: Field[]) {
  for (const s of b.split ?? []) {
    const u = new URL(s.url)
    if (!['single', 'dual'].includes(s.kind) || !s.slot || !s.source || !!s.no === !!s.modes?.length || (s.modes ?? []).some(m => !/^x[48](\+x[48]){1,3}$/.test(m)) ||
      u.protocol !== 'https:' || u.username || u.password || /[\s\\<>"\x00-\x1f]/.test(s.url)) throw Error('通道拆分异常 ' + b.id)
  }
  for (const f of b.cpuFacts ?? []) {
    const u = new URL(f.url)
    if (!f.series.length || f.series.some(s => !b.cpu || !Object.hasOwn(b.cpu, s) || b.cpu[s] === 'unknown') || !f.note.trim() || !f.source.trim() ||
      !Object.hasOwn(bases, f.basis) || !['https:', 'http:'].includes(u.protocol) || u.username || u.password || /[\s\\<>"\x00-\x1f]/.test(f.url))
      throw Error('处理器依据异常 ' + b.id)
  }
  for (const [k, reasons] of Object.entries(b.unconfirmed ?? {}))
    if (!fields.some(f => f.key === k) || !reasons.length || reasons.some(r => !r.trim())) throw Error('未确认说明异常 ' + b.id + ' ' + k)
  for (const [k, e] of Object.entries(b.external ?? {})) {
    const u = new URL(e.url)
    if (k === 'actual_phases' && unifiedPower(b) && !/^\d+(?:x|(?:\+\d+){1,3})?$/.test(e.value))
      throw Error('总相数格式异常 ' + b.id)
    if (!fields.some(f => f.key === k && f.role === 'value') || ((b.edits?.[k] ? b.edits[k].value : b.raw[k]) ?? null) !== (e.before ?? null) || (b.edits?.[k] && !e.before) || b.issues[k] ||
      !e.value?.trim() || !e.source?.trim() || !Object.hasOwn(bases, e.basis) ||
      !['https:', 'http:'].includes(u.protocol) || u.username || u.password || /[\s\\<>"\x00-\x1f]/.test(e.url))
      throw Error('补充来源异常 ' + b.id + ' ' + k)
  }
}
function validateBoards(data: Data, hosts: string[]) {
  const { workbook, processors, http } = info[data.platform]
  const vendor = !workbook
  const id = new RegExp('^' + data.platform + '-[0-9]{6}$')
  const reviewed = [...hosts, ...(evidenceHosts[data.platform] ?? [])]
  const url = (s: string, allowed = hosts) => {
    const u = new URL(s)
    const legacy = (!vendor && hosts.includes(u.hostname)) || http?.includes(u.hostname)
    if (
      !(u.protocol === 'https:' || (legacy && u.protocol === 'http:')) ||
      !allowed.includes(u.hostname) ||
      u.username ||
      u.password ||
      (u.port && u.host !== 'download.maxsun.com.cn:8443') ||
      /[\s\\<>"\x00-\x1f]/.test(s)
    )
      throw Error('链接异常')
  }
  for (const b of data.boards) {
    checkExternal(b, data.fields)
    if(b.added){ validateAdded(b,data.platform,data.fields); continue }
    if (
      !id.test(b.id) ||
      (processors && (!b.cpu || Object.keys(b.cpu).length !== Object.keys(processors).length ||
        Object.keys(processors).some(k => !Object.hasOwn(cpuStatus,b.cpu![k])))) ||
      (vendor && (!(b.links?.product_page || (processors && (b.links.manual_en || b.links.manual_zh_cn || b.sources?.length))) || data.source.kind !== 'vendor')) ||
      !b.normalized ||
      !b.raw.model ||
      data.fields.some((f) => !Object.hasOwn(b.raw, f.key)) ||
      !data.aliases.brands[String(b.normalized.brand)]
    )
      throw Error('记录不完整')
    for (const [key, ref] of Object.entries(b.links)) {
      const corrected = !vendor && ref.source === 'review' && b.edits?.[key]
      url(ref.url, corrected ? lga1700LinkHosts(hosts, key) : hosts)
    }
    b.sources?.forEach(s => url(s))
    Object.values(b.edits || {}).forEach((e) => url(e.evidence, reviewed))
  }
}
// 核心供电筛选只在资料较全的平台开放，其余平台有值的太少，筛出来容易误导。
const corePlatforms = ['am5', 'am4', 'lga1851', 'lga1700', 'lga1200', 'lga1155']
// 核心供电相数，按厂商常用的标称算，倍相和并联后的组数都计入。
// 总相数分组写的（16+2+1）首位是核心。只有一个总数的可能含核显或 SoC，不采用。
// 其他平台拆解写真实相数、核心一栏写组数的（6+2 与 12（6+6 并联）），取较大的组数。
export function corePhases(b: Board) {
  const total = +(String(val(b, 'actual_phases') ?? '').match(/^\s*(\d+)\+\d/)?.[1] ?? 0)
  // 两个平台已有统一分项，优先采用首项，避免用旧表中更大的并联组数覆盖。
  if (total && unifiedPower(b)) return total
  const core = String(val(b, 'vcore_phases') ?? '')
  const pair = core.match(/\[(\d+)([x+])(\d+)\]/)
  const own = pair ? (pair[2] === 'x' ? +pair[1] * +pair[3] : +pair[1] + +pair[3])
    : +(core.match(/控制 (\d+) 组/)?.[1] ?? core.match(/\d+/)?.[0] ?? (core.startsWith('三相') ? 3 : 0))
  return Math.max(total, own) || null
}
const fold = (x: string) => x.normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' ')
const compact = (x: string) => fold(x).replace(/[\s‐‑–—-]/g, '')
// “rog吹雪”“b850吹雪”这类连写按中英文边界拆开；不含字母的“13代”“锐龙9000”保持整体。
const split = (q: string, whole: (t: string) => boolean) => fold(q).split(' ')
  .flatMap((t) => whole(t) ? [t] : t.replace(/[^\p{Script=Han}]*[a-z][^\p{Script=Han}]*/gu, ' $& ').split(' '))
  .filter(Boolean)
export function engine(data: Data) {
  const filterLabels: Record<string, string> = data.profile ? { ...labels, m2Min: '原表 M.2 基础数' } : labels
  const byId = new Map(data.boards.map((b) => [b.id, b]))
  const hasMedia = data.boards.some((b) => pictureRoles.some(({ key }) => b.media?.[key]))
  const processors = info[data.platform]?.processors
  const dimensions = data.profile ? am5Facets
    : processors ? ['processor', ...facets, ...(hasMedia ? ['images'] : [])]
    : hasMedia && data.source.kind === 'vendor' ? [...facets, 'images'] : facets
  const imageLabels: Record<string, string> = {
    both: '主板和接口图', board: '仅主板图', rear_io: '仅接口图', none: '暂无图片',
  }
  const omitted = processors ? data.fields.filter(({ key }) => !data.boards.some(b =>
    (b.raw[key] != null && b.raw[key] !== '') || b.edits?.[key] || b.external?.[key] || b.links[key] || b.notes[key]?.length
  )) : []
  const displayFields = omitted.length ? data.fields.filter(f => !omitted.includes(f)) : data.fields
  const fields = new Map(displayFields.map(f => [f.key, f]))
  const minimums = Object.entries(mins).filter(([k, key]) =>
    k === 'coreMin' ? corePlatforms.includes(data.platform) : !processors || fields.has(key))
  const cores = new Map(data.boards.map(b => [b.id, corePhases(b)]))
  const brands = new Map(
    Object.entries(data.aliases.brands).flatMap(
      ([key, name]) =>
        [
          [key, key],
          [fold(name), key],
        ] as [string, string][],
    ),
  )
  const index = new Map(
    data.boards.map((b) => {
      const terms = data.fields
        .filter((f) => f.role !== 'reference' && !(data.profile && ['pair_7950x', 'tier', 'review_listed'].includes(f.key)))
        .map((f) => compact(String(val(b, f.key) ?? '')))
      if (b.notes.model && processors) terms.push(...b.notes.model.map(n=>compact(n.text)))
      // 补录型号的中文名称和国行型号写在型号批注里，也要能搜到。
      if (b.added && b.notes.model) terms.push(...b.notes.model.filter(n=>n.text.startsWith('中文名称 · ')).map(n=>compact(n.text)))
      if (data.profile) terms.push(String(b.normalized.form))
      if (hiddenPorts(b)) terms.push('背插')
      const model = compact(String(val(b, 'model')))
      for (const [key, name] of Object.entries(data.aliases.series))
        if (model.includes(compact(key))) terms.push(compact(name))
      return [b.id, terms.join('\0')]
    }),
  )
  function choice(b: Board, k: string) {
    if (k === 'btf') return hiddenPorts(b) ? 'yes' : 'no'
    if (k === 'lan') return lanSpeed(b)
    if (k === 'pcie5') return pcie5(b)
    if (k === 'images') {
      if (b.media?.board) return b.media.rear_io ? 'both' : 'board'
      return b.media?.rear_io ? 'rear_io' : 'none'
    }
    return String(b.normalized[k])
  }
  // 一款可支持几种拆法，其余条件每款只有一个值。
  const picks = (b: Board, k: string) => k === 'split' ? splitKeys(b) : [choice(b, k)]
  const options: Record<string, string[]> = {}
  for (const k of dimensions) options[k] = [...new Set(data.boards.flatMap((b) => picks(b, k)))]
  options.split = Object.keys(splitNames).filter(x => options.split.includes(x))
  if (data.boards.some(b=>b.added)) {
    const brands = Object.keys(data.aliases.brands), chips = info[data.platform].tiers.flat()
    options.brand.sort((a,b)=>brands.indexOf(a)-brands.indexOf(b))
    options.chipset.sort((a,b)=>chips.indexOf(a)-chips.indexOf(b))
  }
  if (processors) options.processor = Object.keys(processors)
  options.lan.sort((a, b) => lanSpeeds.indexOf(a) - lanSpeeds.indexOf(b))
  // 平台没有 5.0 长槽时不显示。锐龙 8000G 只到 PCIe 4.0，这两个视图也不显示。
  options.pcie5 = data.profile?.startsWith('phoenix') || !options.pcie5.some(x => ['x16', 'dual', 'unsure'].includes(x))
    ? [] : Object.keys(pcie5Names).filter(x => options.pcie5.includes(x))
  options.btf = options.btf.includes('yes') ? ['yes'] : []
  for (const [k, key] of minimums) {
    if (k === 'coreMin') {
      options[k] = [...new Set(cores.values())].filter(n => n !== null).sort((a, b) => a - b).map(String)
      continue
    }
    const max = Math.max(...data.boards.map((b) => numeric(b, key) ?? 0))
    options[k] = Array.from({ length: max + 1 }, (_, i) => String(i))
  }
  function label(k: string, x: string, compact = false) {
    if (!['lan', 'pcie5'].includes(k) && (processors || ['form','memory','slots'].includes(k)) && x === 'unknown') return '未确认'
    switch (k) {
      case 'processor': return processors![x]
      case 'chipset': return chipName(x)
      case 'brand':
        return data.aliases.brands[x]
      case 'wifi':
        return wireless[x]
      case 'images':
        return imageLabels[x]
      case 'btf':
        return '背插'
      case 'pcie5':
        return compact ? pcie5Names[x] : 'PCIe 5.0 ' + pcie5Names[x]
      case 'split':
        return splitNames[x]
      case 'lan': {
        const speed = x === 'unknown' ? '未确认' : x === '0.1' ? '百兆' : x === '1' ? '千兆' : x + 'G'
        return compact ? speed : '网口 ' + speed
      }
      case 'usb4':
        return compact ? states[x] : labels[k] + ' ' + states[x]
      case 'form':
        return Object.keys(data.aliases.forms).find((a) => data.aliases.forms[a] === x)!
      case 'slots':
        return x + ' 槽'
      default:
        return Object.hasOwn(mins, k) ? filterLabels[k] + ' ≥ ' + x + (k === 'coreMin' ? ' 相' : '') : x
    }
  }
  function numeric(b: Board, k: string) {
    if (k === 'core_phases') return cores.get(b.id) ?? null
    const n = b.normalized[k]
    return typeof n === 'object' ? n.value : null
  }
  function query(s: State, favorites?: Set<string>) {
    const terms = split(s.q, (t) => brands.has(t))
      .map((t) => ({ brand: brands.get(t), term: compact(t) }))
    const active = Object.entries(s.filters).filter(([, a]) => a.length)
    const counts: Record<string, Record<string, number>> = {}
    for (const k of Object.keys(options)) counts[k] = {}
    const result: Board[] = []
    let unknown = 0, noCore = 0, noSplit = 0
    const selected = s.filters.processor ?? []
    const supports = (b: Board,x: string) => ['yes','partial'].includes(b.cpu![x])
    for (const b of data.boards) {
      if (favorites && !favorites.has(b.id)) continue
      if (
        !terms.every(({ brand, term }) =>
          brand ? brand === b.normalized.brand : index.get(b.id)!.includes(term),
        )
      )
        continue
      const uncertain = selected.some(x=>b.cpu?.[x] === 'unknown') && !selected.some(x=>supports(b,x))
      const failed = active.filter(([k, a]) =>
        k === 'processor' ? !a.some(x=>supports(b,x)) && !(uncertain && s.unknown) :
        Object.hasOwn(mins, k) ? (numeric(b, mins[k]) ?? -1) < +a[0] : !picks(b, k).some(x => a.includes(x)),
      )
      if (failed.length > 1) continue
      if (uncertain && (!failed.length || failed[0][0] === 'processor')) unknown++
      if (!failed.length) result.push(b)
      // 其余条件都符合，只因没有核心相数资料而没列出的款数。
      if (failed.length === 1 && failed[0][0] === 'coreMin' && cores.get(b.id) === null) noCore++
      if (failed.length === 1 && failed[0][0] === 'split' && !b.split) noSplit++
      for (const k of dimensions)
        if (!failed.length || failed[0][0] === k) {
          if (k === 'processor') {
            for (const x of options.processor)
              if (supports(b,x)) counts[k][x] = (counts[k][x] || 0) + 1
            continue
          }
          for (const key of picks(b, k)) counts[k][key] = (counts[k][key] || 0) + 1
        }
      for (const [k, key] of minimums)
        if (!failed.length || failed[0][0] === k)
          for (const x of options[k]) if (+x <= (numeric(b, key) ?? -1)) counts[k][x] = (counts[k][x] || 0) + 1
    }
    if (s.sort) {
      const v = (b: Board) => (typeof b.normalized[s.sort] === 'object' ? numeric(b, s.sort) : val(b, s.sort))
      result.sort((a, b) => {
        const x = v(a),
          y = v(b)
        const cmp =
          x === null || y === null
            ? Number(x === null) - Number(y === null)
            : (s.desc ? -1 : 1) *
              (typeof x === 'number' && typeof y === 'number'
                ? x - y
                : String(x).localeCompare(String(y), 'zh-Hans', { numeric: true }))
        return cmp || a.id.localeCompare(b.id)
      })
    }
    return { result, counts, unknown, noCore, noSplit }
  }
  function decode(params: URLSearchParams, rev: string, warn: (msg: string) => void) {
    const s = initial(data.profile),
      get = (key: string) => params.get(key) || ''
    if (processors) {
      s.cols.splice(3, 0, 'cpu_support')
      s.cols = s.cols.filter(k => fields.has(k))
    }
    if (get('v') && get('v') !== '1') {
      warn('分享链接版本不支持，已恢复默认视图')
      return s
    }
    if (get('rev') && get('rev') !== rev) warn('数据已更新，以下为当前版本的结果')
    s.q = [...get('q')].slice(0, 100).join('')
    s.gallery = hasMedia && get('gallery') === '1'
    for (const [k, list] of Object.entries(options)) {
      const choices = [...new Set(params.getAll(k).filter((x) => list.includes(x)))]
      if (choices.length) s.filters[k] = Object.hasOwn(mins, k) ? choices.slice(0, 1) : choices
    }
    if (s.filters.processor && get('unknown') === '1') s.unknown = true
    if (fields.get(get('sort'))?.sortable) {
      s.sort = get('sort')
      s.desc = get('dir') === 'desc'
    }
    if (['20', '50', '100'].includes(get('size'))) s.size = +get('size')
    if (/^[1-9]\d{0,6}$/.test(get('page'))) s.page = +get('page')
    if (get('cols'))
      s.cols = [
        ...new Set([
          'brand',
          'model',
          ...get('cols')
            .split(',')
            .filter((x) => fields.has(x)),
        ]),
      ]
    if (get('view') === 'detail') {
      if (byId.has(get('id'))) {
        s.view = 'detail'
        s.id = get('id')
      } else warn('该型号已失效，已返回列表')
    }
    if (get('view') === 'compare') {
      const ids = params.getAll('ids')
      s.ids = [...new Set(ids.filter((id) => byId.has(id)))].slice(0, 4)
      if (s.ids.length !== ids.length || s.ids.length < 2)
        warn('已忽略失效、重复或超出上限的型号，比较需要 2 至 4 款')
      if (s.ids.length >= 2) {
        s.view = 'compare'
        s.diff = get('diff') === '1'
      } else if (data.profile) s.ids = [] // Restore this CPU's local selection on fallback.
    }
    return s
  }
  return { byId, fields, displayFields, omitted, options, label, filterLabels, query, decode, hasMedia, dimensions }
}
export function encode(s: State, rev: string) {
  const p = new URLSearchParams({ v: '1', rev })
  if (s.cpu) p.set('cpu', s.cpu)
  if (s.unknown && s.filters.processor?.length) p.set('unknown','1')
  if (s.gallery) p.set('gallery', '1')
  if (s.q) p.set('q', s.q)
  for (const k of Object.keys(labels)) for (const v of [...(s.filters[k] || [])].sort()) p.append(k, v)
  if (s.sort) {
    p.set('sort', s.sort)
    p.set('dir', s.desc ? 'desc' : 'asc')
  }
  p.set('size', String(s.size))
  p.set('page', String(s.page))
  p.set('cols', s.cols.join(','))
  p.set('view', s.view)
  if (s.view === 'detail') p.set('id', s.id)
  if (s.view === 'compare') {
    for (const id of s.ids) p.append('ids', id)
    if (s.diff) p.set('diff', '1')
  }
  return p.toString()
}
export function csv(boards: Board[], columns: Field[], source?: Data['source']) {
  const cell = (v: Value) => {
    let t = String(v ?? '')
    if (/^[\s\u200b-\u200f]*[=+\-@]/.test(t.normalize('NFKC'))) t = "'" + t
    t = t.replace(/^['\s\x00-\x1f]+/, (m) =>
      m.replace(/[\x00-\x1f]/g, (x) => '\\u' + x.charCodeAt(0).toString(16).padStart(4, '0')),
    )
    return '"' + t.replaceAll('"', '""') + '"'
  }
  const field = (b: Board, f: Field) => {
    const k = f.key
    if (f.role === 'reference') {
      const links = [b.links[k]?.url, ...(k === 'product_page' ? b.sources ?? [] : [])].filter(Boolean)
      if (b.edits?.[k] && b.edits[k].value !== b.links[k]?.url) links.unshift(String(val(b, k)))
      return links.join('\n') || doubt(b, k) || '未提供'
    }
    const details = [doubt(b, k), quantityNote(b, k)]
    if (k === 'pcie_x16_bandwidth' && b.split) details.push(...b.split.map(s => '通道拆分 ' + splitText(s) + s.url))
    const e = b.external?.[k]
    const total = k === 'actual_phases' && unifiedPower(b)
    if (total) details.push(phaseNote(b))
    if (e) {
      const origin = thirdParty(b, k) ? sourceNote(e, total && e.value.includes('+')).slice(0, -1) : total ? e.source : ''
      details.push(origin, (total ? e.note?.replace(/。$/, '') : e.note) ?? '', e.url)
    }
    if (k === 'cpu_support') details.push(...(b.cpuFacts ?? []).map(f => cpuFactText(b, f) + f.url))
    details.push(...(b.unconfirmed?.[k] ?? []).map(r => '已逐款查过，仍未确认：' + r))
    if (b.added || source?.sheet || source?.kind === 'vendor') {
      details.push(...(b.notes[k] || []).map(n => n.text), ...supplements(b, k).map(s => s.text))
      const edit = b.edits?.[k]
      if (edit) {
        if (edit.note && edit.reason.includes(edit.note)) details[1] = ''
        details.push(edit.reason)
      }
    }
    const note = details.filter(Boolean).join('。')
    return note ? (val(b, k) ?? (b.cpu ? '未确认' : '未提供')) + '（' + note + '）' : val(b, k)
  }
  const header = (f: Field) => {
    if (!source?.headers) return f.label
    const notes = [...groupNotes(source, f.group), ...fieldNotes(source, f.key)]
    return f.label + notes.map(n => '（表头 ' + n.cell + ' · ' + n.text + '）').join('')
  }
  return (
    '\uFEFF' +
    [
      [...(source?.sheet ? ['CPU 视图', '原表版本', '原行号'] : []), ...columns.map(header)],
      ...boards.map(b => [
        ...(source?.sheet ? [source.sheet, b.added?'厂商资料补录 2026-12-26':source.asOf, b.added?'':b.row] : []),
        ...columns.map(f => field(b, f)),
      ]),
    ]
      .map((r) => r.map(cell).join(','))
      .join('\r\n') +
    '\r\n'
  )
}
