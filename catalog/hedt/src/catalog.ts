// HEDT 的查询引擎。导出的名字与 ../../src/catalog.ts 对应，构建时替换给共用的页面组件。
import { info } from './platforms.ts'

export type Value = number | string | null
export type Field = { key: string; label: string; role: string; group: string; col: string; sortable?: boolean }
export type ImageFile = { file: string; w: number; h: number }
export type RemoteImage = { source: 'r2-v1'; sha256: string; w: number; h: number }
export type Picture = { alt: string; caption?: string; thumb: ImageFile; large: RemoteImage }
export type Board = {
  id: string; row: number; added?: boolean; profile?: undefined
  cpu: Record<string, string>
  raw: Record<string, Value>
  normalized: Record<string, string | string[] | { value: number | null }>
  notes: Record<string, { text: string; cell: string }[]>
  links: Record<string, { url: string; source: string }>
  sources: string[]
  archived?: boolean
  issues: Record<string, string>
  edits?: Record<string, { value: Value; reason: string; evidence: string; changed: boolean; fill?: boolean }>
  runs?: Record<string, { text: string; strike: boolean }[]>
  media?: Record<string, Picture>
  cpuFacts?: CpuFact[]
  unconfirmed?: Record<string, string[]>
}
export type CpuFact = { series: string[]; basis: string; source: string; url: string; note: string }
export const cpuFactText = (b: Board, f: CpuFact) => f.series.map((s) => platformOf(b).processors[s]).join('、') + '：' +
  f.note.replace(/。$/, '') + '。' + (f.basis === 'official' ? '' : '官方未提供，仅供参考。')
export type Data = {
  schemaVersion: number; platform: string; name: string; profile?: undefined
  source: { attribution: string; asOf: string; kind: 'vendor'; sheet?: undefined }
  aliases: { brands: Record<string, string> }
  fields: Field[]; boards: Board[]
}
export type State = {
  unknown?: boolean; q: string; filters: Record<string, string[]>; sort: string; desc: boolean; cols: string[]
  page: number; size: number; gallery: boolean; view: string; id: string; ids: string[]; diff: boolean
}

export const pictureRoles = [
  { key: 'board', label: '主板外观', note: 'board_image' },
  { key: 'rear_io', label: '后置接口', note: 'rear_io_image' },
]
export const labels: Record<string, string> = {
  processor: '处理器', chipset: '芯片组', memory: '内存', brand: '品牌', form: '板型', channels: '内存通道', module: '内存条',
  lan: '网口', bmc: '远程管理', wifi: '无线', images: '图片',
  m2Min: '板载 M.2', slotsMin: '内存槽', fullMin: '全速 x16 槽', x16Min: '长槽', sataMin: 'SATA',
}
export const mins: Record<string, string> = {
  m2Min: 'm2_count', slotsMin: 'dimm_slots', fullMin: 'pcie_x16_full', x16Min: 'pcie_x16_count', sataMin: 'sata_count',
}
export const facets = ['processor', 'chipset', 'memory', 'brand', 'form', 'channels', 'module', 'lan', 'bmc', 'wifi', 'images']
export const defaultCols = ['brand', 'model', 'chipset', 'cpu_support', 'form_factor', 'memory_channels', 'dimm_slots',
  'pcie_x16_full', 'm2_count', 'ethernet', 'bmc']
export const short: Record<string, string> = {
  model: '型号', cpu_support: '处理器', memory_channels: '通道', dimm_slots: '内存槽', pcie_x16_full: '全速 x16',
  m2_count: 'M.2', ethernet: '网口', bmc: '远程管理', wifi: '无线', pcie_x16_count: '长槽', sata_count: 'SATA',
  memory_module: '内存条', memory_type: '内存', pcie_x16_generations: '长槽代数', memory_max: '最大内存',
}
const names: Record<string, Record<string, string>> = {
  wifi: { onboard: '自带', optional: '预留', none: '无', unknown: '未确认' },
  bmc: { yes: '板载', optional: '需另配管理卡', no: '无', unknown: '未确认' },
  images: { both: '主板和接口图', board: '仅主板图', rear_io: '仅接口图', none: '暂无图片' },
}
const cpuStatus: Record<string, string> = { yes: '支持', partial: '有条件', no: '不支持', unknown: '未确认' }
const forms = ['ATX', 'E-ATX', 'XL-ATX', 'SSI-CEB', 'SSI-EEB', 'M-ATX', 'Mini-ITX']
const speeds = ['25', '10', '5', '2.5', '1', '0.1', 'none', 'unknown']
const speedName = (x: string) => ({ none: '无网口', unknown: '未确认', '0.1': '百兆', '1': '千兆' })[x] ?? x + 'G'

const size = (n: number) => Number.isSafeInteger(n) && n > 0 && n <= 16384
function validPicture(p: Picture) {
  return typeof p?.alt === 'string' && !!p.alt.trim() && (p.caption === undefined || typeof p.caption === 'string') &&
    /^[0-9a-f]{24}\.webp$/.test(p.thumb?.file) && size(p.thumb.w) && size(p.thumb.h) && p.thumb.w <= 360 && p.thumb.h <= 320 &&
    p.large?.source === 'r2-v1' && /^[0-9a-f]{64}$/.test(p.large.sha256) && size(p.large.w) && size(p.large.h)
}
export function imageUrl(file: string) {
  if (!/^[0-9a-f]{24}\.webp$/.test(file)) throw Error('图片路径异常')
  return '/hedt/static/images/' + file
}
export function largeImageUrl(image: RemoteImage) {
  if (image.source !== 'r2-v1' || !/^[0-9a-f]{64}$/.test(image.sha256)) throw Error('图片来源异常')
  return 'https://img.nimbusk.cc/mb/full/' + image.sha256 + '.webp'
}
export function valid(data: Data, platform: string, onInvalidMedia?: () => void): Data {
  if (data?.schemaVersion !== 1 || data.platform !== platform || !Object.hasOwn(info, platform) ||
      !Array.isArray(data.fields) || !Array.isArray(data.boards) || !data.boards.length ||
      new Set(data.boards.map((b) => b.id)).size !== data.boards.length) throw Error('数据版本不兼容')
  const series = Object.keys(info[platform].processors)
  for (const b of data.boards) {
    if (!b.raw?.model || !data.aliases.brands[String(b.normalized?.brand)] ||
        series.some((k) => !Object.hasOwn(cpuStatus, b.cpu?.[k])) ||
        [...Object.values(b.links).map((x) => x.url), ...b.sources].some((x) => !/^https?:\/\/[^\s\\<>"@]+$/.test(x)))
      throw Error('记录不完整 ' + b.id)
  }
  const boards = data.boards.map((b) => {
    if (!b.media) return b
    const all = Object.entries(b.media)
    const good = all.filter(([k, p]) => pictureRoles.some((r) => r.key === k) && validPicture(p))
    if (good.length === all.length) return b
    if (!onInvalidMedia) throw Error('图片格式异常 ' + b.id)
    onInvalidMedia()
    return { ...b, media: good.length ? Object.fromEntries(good) : undefined }
  })
  return { ...data, boards }
}

const platformOf = (b: Board) => info[b.id.slice(0, -7)]
export function val(b: Board, k: string): Value {
  if (k === 'cpu_support') {
    const { processors } = platformOf(b)
    return Object.keys(processors).map((x) => processors[x] + ' ' + cpuStatus[b.cpu[x]]).join('、')
  }
  if (b.links[k]) return k === 'manual_en' ? '英文手册' : k === 'manual_zh_cn' ? '简体中文手册' : '查看资料'
  return b.raw[k] ?? null
}
// 列表里的一行摘要。完整内容在详情页。
export function show(b: Board, k: string): string {
  const mark = b.notes[k] ? '*' : ''
  if (k === 'cpu_support') {
    const { processors } = platformOf(b)
    const on = Object.keys(processors).filter((x) => ['yes', 'partial'].includes(b.cpu[x]))
    const rest = Object.values(b.cpu).filter((x) => x === 'unknown').length
    if (!on.length) return '未确认' + mark
    return on.map((x) => processors[x] + (b.cpu[x] === 'partial' ? '（有条件）' : '')).join('、') +
      (rest ? '，另有 ' + rest + ' 项未确认' : '')
  }
  if (k === 'ethernet' && Array.isArray(b.normalized.lanPorts)) {
    const n: Record<string, number> = {}
    for (const x of b.normalized.lanPorts) n[x] = (n[x] ?? 0) + 1
    return (speeds.filter((x) => n[x]).map((x) => n[x] + '×' + speedName(x)).join(' + ') || '无') + mark
  }
  const text = val(b, k)
  if (text === null) return '未确认'
  const [line, ...more] = String(text).trim().split('\n')
  return line + (more.length ? ' …' : '') + (['model', 'brand'].includes(k) ? '' : mark)
}
// 共用组件会调用以下几项。HEDT 没有原表附注和存疑标记，返回空。
export const doubt = (_: Board, __: string) => ''
export const quantityNote = doubt
export const supplements = (_: Board, __: string | null): { cell: string; text: string; status: string }[] => []
export const groupNotes = (_: Data['source'], __: string): { cell: string; text: string }[] => []
export const fieldNotes = groupNotes
export const oldCols = (_: string[]): string[] => []
// 至尊平台没有第三方补充，只为共用详情组件保留同名函数。
export const thirdParty = (_: Board, __: string) => undefined
export const sourceNote = (_: unknown) => ''
export const hasSplit = (_: Board) => false
export const splitText = (_: unknown) => ''

export function equal(boards: Board[], k: string) {
  return new Set(boards.map((b) => JSON.stringify([val(b, k), b.links[k]?.url, b.notes[k]?.map((n) => n.text),
    k === 'product_page' ? b.sources : 0]))).size === 1
}
export function publicQuery(params: URLSearchParams) {
  return ['v', 'rev', 'id', 'view', 'gallery', 'q', 'sort', 'dir', 'size', 'page', 'cols', 'ids', 'diff', ...Object.keys(labels)]
    .some((k) => params.has(k))
}
const fold = (x: string) => x.normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' ')
const compact = (x: string) => fold(x).replace(/[\s‐‑–—-]/g, '')
// “rog吹雪”“b850吹雪”这类连写按中英文边界拆开；不含字母的“13代”“锐龙9000”保持整体。
const split = (q: string, whole: (t: string) => boolean) => fold(q).split(' ')
  .flatMap((t) => whole(t) ? [t] : t.replace(/[^\p{Script=Han}]*[a-z][^\p{Script=Han}]*/gu, ' $& ').split(' '))
  .filter(Boolean)
const number = (b: Board, k: string) => {
  const n = b.normalized[k]
  return typeof n === 'object' && !Array.isArray(n) ? n.value : null
}

export function engine(data: Data) {
  const { processors, chips } = info[data.platform]
  const byId = new Map(data.boards.map((b) => [b.id, b]))
  const hasMedia = data.boards.some((b) => b.media)
  const dimensions = hasMedia ? facets : facets.filter((k) => k !== 'images')
  const has = (k: string) => k === 'cpu_support' || data.boards.some((b) => b.links[k] || b.notes[k] || (b.raw[k] ?? null) !== null)
  const omitted = data.fields.filter((f) => !has(f.key))
  const displayFields = data.fields.filter((f) => has(f.key))
  const fields = new Map(displayFields.map((f) => [f.key, f]))
  const brandKeys = new Map(Object.entries(data.aliases.brands).flatMap(([k, name]) => [[k, k], [fold(name), k]] as [string, string][]))
  const index = new Map(data.boards.map((b) => [b.id, [
    ...data.fields.filter((f) => f.role !== 'reference').map((f) => compact(String((f.key === 'cpu_support' ? show : val)(b, f.key) ?? ''))),
    ...(b.notes.model ?? []).map((n) => compact(n.text)),
  ].join('\0')]))
  // 一款主板可以同时属于多个选项，如同时支持 UDIMM 和 RDIMM，或同时有 DDR3 和 DDR4 插槽。
  function choices(b: Board, k: string): string[] {
    if (k === 'processor') return Object.keys(processors).filter((x) => ['yes', 'partial'].includes(b.cpu[x]))
    if (k === 'images') return [b.media?.board ? (b.media.rear_io ? 'both' : 'board') : b.media?.rear_io ? 'rear_io' : 'none']
    const n = b.normalized[k]
    return Array.isArray(n) ? n : [String(n)]
  }
  const order: Record<string, string[]> = {
    processor: Object.keys(processors), chipset: chips, brand: Object.keys(data.aliases.brands), form: forms, lan: speeds,
    memory: ['DDR3', 'DDR4', 'DDR5', 'unknown'], channels: ['2', '3', '4', '6', '8', 'unknown'], module: ['UDIMM', 'SODIMM', 'RDIMM', 'LRDIMM', 'unknown'],
    bmc: ['yes', 'optional', 'no', 'unknown'], wifi: Object.keys(names.wifi), images: Object.keys(names.images),
  }
  const options: Record<string, string[]> = {}
  for (const k of dimensions) {
    const found = new Set(data.boards.flatMap((b) => choices(b, k)))
    options[k] = k === 'processor' ? order[k] : [...found].sort((a, b) => order[k].indexOf(a) - order[k].indexOf(b))
  }
  for (const [k, key] of Object.entries(mins))
    options[k] = Array.from({ length: Math.max(...data.boards.map((b) => number(b, key) ?? 0)) + 1 }, (_, i) => String(i))
  function label(k: string, x: string, brief = false): string {
    if (Object.hasOwn(mins, k)) return labels[k] + ' ≥ ' + x
    const text = k === 'processor' ? processors[x] : k === 'brand' ? data.aliases.brands[x] : k === 'lan' ? speedName(x)
      : names[k]?.[x] ?? (x === 'unknown' ? '未确认' : k === 'channels' ? x + ' 通道' : x)
    return brief || !['lan', 'bmc', 'wifi'].includes(k) ? text : labels[k] + ' ' + text
  }
  function query(s: State, favorites?: Set<string>) {
    const terms = split(s.q, (t) => brandKeys.has(t)).map((t) => ({ brand: brandKeys.get(t), term: compact(t) }))
    const active = Object.entries(s.filters).filter(([, a]) => a.length)
    const counts: Record<string, Record<string, number>> = Object.fromEntries(Object.keys(options).map((k) => [k, {}]))
    const result: Board[] = []
    const selected = s.filters.processor ?? []
    let unknown = 0
    for (const b of data.boards) {
      if (favorites && !favorites.has(b.id)) continue
      if (!terms.every((t) => (t.brand ? t.brand === b.normalized.brand : index.get(b.id)!.includes(t.term)))) continue
      const uncertain = selected.some((x) => b.cpu[x] === 'unknown') && !selected.some((x) => choices(b, 'processor').includes(x))
      const failed = active.filter(([k, a]) => Object.hasOwn(mins, k) ? (number(b, mins[k]) ?? -1) < +a[0]
        : !choices(b, k).some((x) => a.includes(x)) && !(k === 'processor' && uncertain && s.unknown)).map(([k]) => k)
      if (failed.length > 1) continue
      const open = (k: string) => !failed.length || failed[0] === k
      if (uncertain && open('processor')) unknown++
      if (!failed.length) result.push(b)
      for (const k of dimensions) if (open(k)) for (const x of choices(b, k)) counts[k][x] = (counts[k][x] || 0) + 1
      for (const [k, key] of Object.entries(mins)) if (open(k))
        for (let i = 0; i <= (number(b, key) ?? -1); i++) counts[k][i] = (counts[k][i] || 0) + 1
    }
    if (s.sort) {
      const v = (b: Board) => number(b, s.sort) ?? val(b, s.sort)
      result.sort((a, b) => {
        const x = v(a), y = v(b)
        const cmp = x === null || y === null ? Number(x === null) - Number(y === null)
          : (s.desc ? -1 : 1) * (typeof x === 'number' && typeof y === 'number' ? x - y
            : String(x).localeCompare(String(y), 'zh-Hans', { numeric: true }))
        return cmp || a.id.localeCompare(b.id)
      })
    }
    return { result, counts, unknown }
  }
  function decode(params: URLSearchParams, rev: string, warn: (msg: string) => void): State {
    const get = (k: string) => params.get(k) || ''
    const s: State = { q: '', filters: {}, sort: '', desc: false, cols: defaultCols.filter((k) => fields.has(k)), page: 1,
      size: 20, gallery: false, view: 'list', id: '', ids: [], diff: false }
    if (get('v') && get('v') !== '1') {
      warn('分享链接版本不支持，已恢复默认视图')
      return s
    }
    if (get('rev') && get('rev') !== rev) warn('数据已更新，以下为当前版本的结果')
    s.q = [...get('q')].slice(0, 100).join('')
    s.gallery = hasMedia && get('gallery') === '1'
    for (const [k, list] of Object.entries(options)) {
      const picked = [...new Set(params.getAll(k).filter((x) => list.includes(x)))]
      if (picked.length) s.filters[k] = Object.hasOwn(mins, k) ? picked.slice(0, 1) : picked
    }
    if (s.filters.processor && get('unknown') === '1') s.unknown = true
    if (fields.get(get('sort'))?.sortable) {
      s.sort = get('sort')
      s.desc = get('dir') === 'desc'
    }
    if (['20', '50', '100'].includes(get('size'))) s.size = +get('size')
    if (/^[1-9]\d{0,6}$/.test(get('page'))) s.page = +get('page')
    if (get('cols')) s.cols = [...new Set(['brand', 'model', ...get('cols').split(',').filter((x) => fields.has(x))])]
    if (get('view') === 'detail') {
      if (byId.has(get('id'))) {
        s.view = 'detail'
        s.id = get('id')
      } else warn('该型号已失效，已返回列表')
    }
    if (get('view') === 'compare') {
      const ids = params.getAll('ids')
      s.ids = [...new Set(ids.filter((id) => byId.has(id)))].slice(0, 4)
      if (s.ids.length !== ids.length || s.ids.length < 2) warn('已忽略失效、重复或超出上限的型号，比较需要 2 至 4 款')
      if (s.ids.length >= 2) {
        s.view = 'compare'
        s.diff = get('diff') === '1'
      }
    }
    return s
  }
  return { byId, fields, displayFields, omitted, options, label, filterLabels: labels, query, decode, hasMedia, dimensions }
}
export function encode(s: State, rev: string) {
  const p = new URLSearchParams({ v: '1', rev })
  if (s.unknown && s.filters.processor?.length) p.set('unknown', '1')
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
export function csv(boards: Board[], columns: Field[], _source?: Data['source']) {
  const cell = (v: Value) => {
    let t = String(v ?? '').replace(/[\x00-\x09\x0b-\x1f]/g, ' ')
    // 避免表格软件把内容当公式执行。
    if (/^[\s\u200b-\u200f]*[=+\-@]/.test(t.normalize('NFKC'))) t = "'" + t
    return '"' + t.replaceAll('"', '""') + '"'
  }
  const field = (b: Board, f: Field) => {
    if (f.role === 'reference')
      return [b.links[f.key]?.url, ...(f.key === 'product_page' ? b.sources : [])].filter(Boolean).join('\n') || '未提供'
    const note = (b.notes[f.key] ?? []).map((n) => n.text).join('。')
    return (val(b, f.key) ?? '未确认') + (note ? '（' + note + '）' : '')
  }
  return '\uFEFF' + [columns.map((f) => f.label), ...boards.map((b) => columns.map((f) => field(b, f)))]
    .map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n'
}
