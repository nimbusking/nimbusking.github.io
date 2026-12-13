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
export type Board = {
  id: string
  row: number
  raw: Record<string, Value>
  notes: Record<string, { text: string; cell: string }[]>
  links: Record<string, { url: string; source: string }>
  issues: Record<string, string>
  edits?: Record<string, { value: Value; reason: string; evidence: string; changed: boolean }>
  media?: Record<string, Picture>
  normalized: Record<string, string | { value: number | null; status: string }>
}
export type Data = {
  schemaVersion: number
  platform: string
  name: string
  source: { attribution: string; asOf: string }
  hosts: string[]
  aliases: { brands: Record<string, string>; forms: Record<string, string>; series: Record<string, string> }
  fields: Field[]
  boards: Board[]
}
export const labels: Record<string, string> = {
  chipset: '芯片组',
  memory: '内存',
  form: '板型',
  slots: '内存槽',
  brand: '品牌',
  wifi: '无线',
  m2Min: '板载 M.2',
  sataMin: 'SATA',
  pcbMin: 'PCB 层数',
  x16Min: '长槽',
  review: '核对状态',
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
  'm2_count',
  'wifi',
]
export const mins: Record<string, string> = {
  m2Min: 'm2_count',
  sataMin: 'sata_count',
  pcbMin: 'pcb_layers',
  x16Min: 'pcie_x16_count',
}
export const facets = ['chipset', 'memory', 'form', 'slots', 'brand', 'wifi', 'review']
export const short: Record<string, string> = {
  dimm_slots: '插槽',
  m2_count: 'M.2',
  memory_type: '内存',
  wifi: '无线',
  model: '型号',
  pcb_layers: 'PCB',
  pcie_x16_count: '长槽',
  sata_count: 'SATA',
}
export type State = {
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
export function initial(): State {
  return {
    q: '',
    filters: {},
    sort: '',
    desc: false,
    cols: [...defaultCols],
    page: 1,
    size: 20,
    gallery: false,
    view: 'list',
    id: '',
    ids: [],
    diff: false,
  }
}
export const val = (b: Board, k: string) => (b.links[k] ? b.raw[k] : (b.edits?.[k]?.value ?? b.raw[k]))
export function show(b: Board, k: string) {
  if (k === 'wifi') return wireless[String(b.normalized.wifi)]
  const n = b.normalized[k]
  if (typeof n === 'object' && n && 'value' in n && n.value !== null)
    return String(n.value) + (n.status === 'conditional' || b.notes[k] ? '*' : '')
  return val(b, k) ?? '未提供'
}
export function equal(boards: Board[], k: string) {
  const tidy = (x: Value) => (typeof x === 'string' ? x.replace(/\s+/g, ' ').trim() : x)
  return (
    new Set(
      boards.map((b) =>
        JSON.stringify([
          tidy(val(b, k)),
          b.normalized[k],
          b.notes[k]?.map((n) => tidy(n.text)),
          b.links[k]?.url,
          b.issues[k],
        ]),
      ),
    ).size === 1
  )
}
export function valid(data: Data, platform: string, strictMedia = false, onInvalidMedia?: () => void) {
  if (
    (data?.schemaVersion !== 1 && data?.schemaVersion !== 2) ||
    data.platform !== platform ||
    !data.boards.length ||
    data.fields.length !== 64 ||
    new Set(data.fields.map((f) => f.key)).size !== 64 ||
    new Set(data.boards.map((b) => b.id)).size !== data.boards.length
  )
    throw Error('数据版本不兼容')
  const url = (s: string) => {
    const u = new URL(s)
    if (
      !['https:', 'http:'].includes(u.protocol) ||
      !data.hosts.includes(u.hostname) ||
      u.username ||
      u.password ||
      (u.port && u.host !== 'download.maxsun.com.cn:8443') ||
      /[\s\\<>"\x00-\x1f]/.test(s)
    )
      throw Error('链接异常')
  }
  let sanitized: Board[] | undefined
  for (const [index, b] of data.boards.entries()) {
    if (
      !new RegExp('^' + platform + '-\\d{6}$').test(b.id) ||
      !b.normalized ||
      !b.raw.model ||
      data.fields.some((f) => !Object.hasOwn(b.raw, f.key)) ||
      !data.aliases.brands[String(b.normalized.brand)]
    )
      throw Error('记录不完整')
    Object.values(b.links).forEach((l) => url(l.url))
    Object.values(b.edits || {}).forEach((e) => url(e.evidence))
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
const fold = (x: string) => x.normalize('NFKC').toLowerCase().trim().replace(/\s+/g, ' ')
const compact = (x: string) => fold(x).replace(/[\s‐‑–—-]/g, '')
export function engine(data: Data) {
  const byId = new Map(data.boards.map((b) => [b.id, b]))
  const hasMedia = data.boards.some((b) => pictureRoles.some(({ key }) => b.media?.[key]))
  const fields = new Map(data.fields.map((f) => [f.key, f]))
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
        .filter((f) => f.role !== 'reference')
        .map((f) => compact(String(val(b, f.key) ?? '')))
      const model = compact(String(val(b, 'model')))
      for (const [key, name] of Object.entries(data.aliases.series))
        if (model.includes(compact(key))) terms.push(compact(name))
      return [b.id, terms.join('\0')]
    }),
  )
  const choice = (b: Board, k: string) =>
    k === 'review' ? (Object.keys(b.issues).length ? 'pending' : 'clear') : String(b.normalized[k])
  const options: Record<string, string[]> = {}
  for (const k of facets) options[k] = [...new Set(data.boards.map((b) => choice(b, k)))]
  options.review = ['pending']
  for (const [k, key] of Object.entries(mins)) {
    const max = Math.max(...data.boards.map((b) => numeric(b, key) ?? 0))
    options[k] = Array.from({ length: max + 1 }, (_, i) => String(i))
  }
  function label(k: string, x: string) {
    switch (k) {
      case 'brand':
        return data.aliases.brands[x]
      case 'wifi':
        return wireless[x]
      case 'review':
        return '待确认'
      case 'form':
        return Object.keys(data.aliases.forms).find((a) => data.aliases.forms[a] === x)!
      case 'slots':
        return x + ' 槽'
      default:
        return Object.hasOwn(mins, k) ? labels[k] + ' ≥ ' + x : x
    }
  }
  function numeric(b: Board, k: string) {
    const n = b.normalized[k]
    return typeof n === 'object' ? n.value : null
  }
  function query(s: State, favorites?: Set<string>) {
    const terms = fold(s.q)
      .split(' ')
      .filter(Boolean)
      .map((t) => ({ brand: brands.get(t), term: compact(t) }))
    const active = Object.entries(s.filters).filter(([, a]) => a.length)
    const counts: Record<string, Record<string, number>> = {}
    for (const k of Object.keys(options)) counts[k] = {}
    const result: Board[] = []
    for (const b of data.boards) {
      if (favorites && !favorites.has(b.id)) continue
      if (
        !terms.every(({ brand, term }) =>
          brand ? brand === b.normalized.brand : index.get(b.id)!.includes(term),
        )
      )
        continue
      const failed = active.filter(([k, a]) =>
        Object.hasOwn(mins, k) ? (numeric(b, mins[k]) ?? -1) < +a[0] : !a.includes(choice(b, k)),
      )
      if (failed.length > 1) continue
      if (!failed.length) result.push(b)
      for (const k of facets)
        if (!failed.length || failed[0][0] === k) {
          const key = choice(b, k)
          counts[k][key] = (counts[k][key] || 0) + 1
        }
      for (const [k, key] of Object.entries(mins))
        if (!failed.length || failed[0][0] === k)
          for (let i = 0; i <= (numeric(b, key) ?? -1); i++) counts[k][i] = (counts[k][i] || 0) + 1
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
    return { result, counts }
  }
  function decode(params: URLSearchParams, rev: string, warn: (msg: string) => void) {
    const s = initial(),
      get = (key: string) => params.get(key) || ''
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
      }
    }
    return s
  }
  return { byId, fields, options, label, query, decode, hasMedia }
}
export function encode(s: State, rev: string) {
  const p = new URLSearchParams({ v: '1', rev })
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
export function csv(boards: Board[], columns: Field[]) {
  const cell = (v: Value) => {
    let t = String(v ?? '')
    if (/^[\s\u200b-\u200f]*[=+\-@]/.test(t.normalize('NFKC'))) t = "'" + t
    t = t.replace(/^['\s\x00-\x1f]+/, (m) =>
      m.replace(/[\x00-\x1f]/g, (x) => '\\u' + x.charCodeAt(0).toString(16).padStart(4, '0')),
    )
    return '"' + t.replaceAll('"', '""') + '"'
  }
  return (
    '\uFEFF' +
    [
      columns.map((f) => f.label),
      ...boards.map((b) =>
        columns.map((f) =>
          f.role === 'reference'
            ? b.links[f.key]?.url || b.issues[f.key] || '未提供'
            : b.issues[f.key]
              ? (val(b, f.key) ?? '未提供') + '（' + b.issues[f.key] + '）'
              : val(b, f.key),
        ),
      ),
    ]
      .map((r) => r.map(cell).join(','))
      .join('\r\n') +
    '\r\n'
  )
}
