// Additional sources for reviewed text only. Workbook, vendor and image
// inputs continue to use their own original host lists.
const manualHosts = ['www.biostar-europe.com', 'cdn-g.nzxt.com']
const productHosts = ['support.nzxt.com']
export const am5ProductHosts = ['www.gigabyte.com']
export const am5ManualHosts = [...manualHosts, 'download.msi.cn', 'dlcdnets.asus.com']
export const evidenceHosts: Record<string,string[]> = {
  am5: [...am5ManualHosts, ...am5ProductHosts, ...productHosts, 'rog.asus.com', 'download.maxsun.com.cn:8443', '33095899.s21i.faiusr.com'],
  lga1700: [...manualHosts, ...productHosts],
  lga1851: ['www.asrockchina.com.cn', 'download.asrockrack.com', 'www.ecs.com.tw', 'storage-asset.msi.com',
    'www.biostar-europe.com', 'www.msi.cn', 'www.jginyue.com'],
  am4: ['www.biostar.com.tw', 'www.onda.cn', 'jginyue.com', 'storage-asset.msi.com'],
  lga1200: ['test.colorful.cn', 'rog.asus.com', 'storage-asset.msi.com', 'nzxt.com', 'www.onda.cn',
    'jginyue.com'],
  lga1151: ['www.onda.cn', 'storage-asset.msi.com', 'colorful.vn', 'diy.zol.com.cn'],
  'lga1151-300': ['www.onda.cn', 'storage-asset.msi.com'],
}

export function lga1700LinkHosts(hosts: string[], key: string) {
  if (key === 'product_page') return [...hosts, ...productHosts]
  if (key === 'manual_en' || key === 'manual_zh_cn') return [...hosts, ...manualHosts]
  return hosts
}
