import allowed from './added-hosts.json' with { type: 'json' }
import type { Board, Field } from './catalog.ts'
import { info } from './platforms.ts'

export const extraBrands: Record<string, Record<string, string>> = {
  am5: { jingyue: '精粤', galaxy: '影驰', soyo: '梅捷', ecs: '精英' },
  lga1700: { erying: '尔英', soyo: '梅捷', ecs: '精英', supermicro: '超微', asrockrack: '华擎服务器' },
  lga1851: { onda: '昂达', galaxy: '影驰', supermicro: '超微', erying: '尔英' },
}
const hosts: Record<string, Record<string, string[]>> = allowed
const lastOriginal: Record<string, number> = { am5: 339, lga1700: 479, lga1851: 353 }
export function validateAdded(b: Board, slug: string, fields: Field[]) {
  const brand = String(b.normalized.brand)
  const serial = Number(b.id.split('-').at(-1))
  const keys = fields.map((f) => f.key)
  const refs = fields.filter((f) => f.role === 'reference').map((f) => f.key)
  if (
    !Object.hasOwn(hosts, slug) ||
    !Object.hasOwn(hosts[slug], brand) ||
    !new RegExp('^' + slug + '-\\d{6}$').test(b.id) ||
    !(serial > lastOriginal[slug]) ||
    b.row !== serial + (slug === 'lga1851' ? 0 : 11) ||
    b.edits ||
    b.runs ||
    b.supplements ||
    !b.raw.model ||
    String(b.raw.brand).toLowerCase().replaceAll(' ', '') !== brand ||
    !info[slug].tiers.flat().includes(String(b.raw.chipset)) ||
    b.normalized.chipset !== b.raw.chipset ||
    Object.keys(b.raw).length !== keys.length ||
    !keys.every(
      (k) =>
        Object.hasOwn(b.raw, k) &&
        (b.raw[k] === null || typeof b.raw[k] === 'string' || Number.isFinite(b.raw[k])),
    ) ||
    !Object.entries(b.notes).every(
      ([k, notes]) => keys.includes(k) && notes.every((n) => n.cell === '厂商资料' && n.text.trim()),
    ) ||
    !Object.keys(b.links).every((k) => refs.includes(k) && b.links[k].source === 'vendor') ||
    !(b.links.product_page || b.links.manual_en || b.links.manual_zh_cn || b.sources?.length)
  )
    throw Error('补录记录不完整 ' + b.id)
  for (const url of [...Object.values(b.links).map((l) => l.url), ...(b.sources ?? [])]) {
    // 网页存档里的官网旧页面按原址核对，且只能作为出处，并须标注。
    const old = /^https:\/\/web\.archive\.org\/web\/\d{14}\/(https?:\/\/.+)$/.exec(url)
    if (old && !(b.archived && b.sources?.includes(url))) throw Error('补录链接异常 ' + url)
    const u = new URL(old?.[1] ?? url)
    if (
      !hosts[slug][brand].includes(u.host) ||
      u.username ||
      u.password ||
      !(u.protocol === 'https:' || (u.protocol === 'http:' && u.host === 'www.onda.cn')) ||
      /[\s\\<>"\x00-\x1f\x7f]|%(?:0[0-9a-f]|1[0-9a-f]|7f)/i.test(url)
    )
      throw Error('补录链接异常 ' + url)
  }
}
