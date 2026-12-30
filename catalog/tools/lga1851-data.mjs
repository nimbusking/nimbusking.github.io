import assert from 'node:assert/strict'

// Product galleries can be on a regional site, with files on a separate CDN.
// These domains are used for provenance checks only. The browser never hotlinks.
const galleries = {
  asus: ['www.asus.com', 'rog.asus.com', 'www.asus.com.cn', 'rog.asus.com.cn',
    'dlcdnwebimgs.asus.com', 'dlcdnwebimgs.asus.com.cn', 'dlcdnimgs.asus.com', 'dlcdnets.asus.com'],
  msi: ['www.msi.com', 'ipc.msi.com', 'in.msi.com', 'us.msi.com', 'vn.msi.com', 'it.msi.com', 'es.msi.com', 'storage-asset.msi.com',
    'www.msi.cn', 'storage-asset.msi.cn', 'asset.msi.com', 'ru.msi.com', 'ca.msi.com', 'fr.msi.com', 'jp.msi.com', 'mx.msi.com', 'download.msi.com', 'download-2.msi.com'],
  gigabyte: ['www.aorus.com', 'www.gigabyte.com', 'static.gigabyte.com', 'cz.gigabyte.com',
    'download.gigabyte.com', 'download1.gigabyte.com'],
  asrock: ['www.asrock.com', 'pg.asrock.com', 'www.asrockchina.com.cn'],
  asrockrack: ['www.asrockrack.com', 'download.asrockrack.com'],
  // 承启官网保留了七彩虹老型号的同名产品页。
  colorful: ['www.colorful.cn', 'www.colorfulgroup.com', 'test.colorful.cn', 'www.chaintech.com.tw'],
  maxsun: ['www.maxsun.com', 'www.maxsun.com.cn', 'cdn.shopify.com', 'download.maxsun.com.cn'],
  biostar: ['www.biostar-europe.com', 'www.biostar.com.tw'],
  nzxt: ['nzxt.com', 'support.nzxt.com', 'cdn-g.nzxt.com'],
  jingyue: ['www.jginyue.com', 'jginyue.com', 'jginyue.com.cn'],
  galaxy: ['www.szgalaxy.com', 'file2.szgalaxy.com'],
  ecs: ['www.ecs.com.tw', 'campaign.ecs.com.tw'],
  evga: ['www.evga.com'],
  huananzhi: ['www.huananzhi.com'],
  onda: ['www.onda.cn'],
  soyo: ['www.soyocn.net'],
  intel: ['www.intel.com', 'download.intel.com'],
  foxconn: ['foxconnchannel.com', 'www.foxconnchannel.com'],
  supermicro: ['www.supermicro.com'],
  zotac: ['www.zotac.com'],
  jetway: ['jetway.com.tw', 'www.jetway.com.tw'],
  sapphire: ['www.sapphiretech.com', 'media.cdn.sapphiretech.com.cn'],
}
// 第三方网站转载的厂商宣传图，图注须写明转自哪个网站，域名与站名对应。
const reprints = {
  'TEKWIND': ['www.tekwind.co.jp'],
  '価格.com': ['kakaku.com', 'img1.kakaku.k-img.com'],
  'MotherboardDB': ['motherboarddb.com', 'www.motherboarddb.com'],
  'Hinta.fi': ['hinta.fi'],
  'GECID.com': ['ru.gecid.com'],
  'Computer Alliance': ['www.computeralliance.com.au'],
  'PC Upgrade': ['www.pcupgrade.co.uk'],
  'Morele.net': ['www.morele.net', 'images.morele.net'],
  'TechSpot': ['www.techspot.com'],
  'Tejar.pk': ['www.tejar.pk', 'www.tejar.com', 'ae.tejar.com'],
  'Nivo': ['nivo.co.za'],
  'Mini-Box.com': ['resources.mini-box.com'],
  'Hardware Info': ['hardware.info'],
  'Tech-America': ['www.tech-america.com'],
  'ASK': ['www.ask-corp.jp', 'static.ask-corp.jp'],
  'Multitronic': ['www.multitronic.fi', 'cdn.multitronic.fi'],
  'Pangoly': ['pangoly.com', 'media.pangoly.com'],
  'Paradigit': ['www.paradigit.nl', 'images.paradigit.nl'],
  'iXBT': ['www.ixbt.com'],
  'Inventus': ['inventus.com.tr'],
  'Help Tech': ['helptechco.com'],
  'Expert Komputer': ['expertkomputer.com'],
  'PC Builder': ['pc-builder.io'],
  'OICP': ['www.oicp.fr'],
  'Scan': ['www.scan.co.uk'],
  'Hardwareluxx': ['www.hardwareluxx.ru', 'www.hardwareluxx.de'],
  'LDLC': ['www.ldlc.com', 'media.ldlc.com'],
  'Song Phương': ['songphuong.vn'],
  'Hardstore': ['hardstore.com.br', 'fotos.hardstore.com.br'],
  'CompX': ['compx.ua'],
  'JIB': ['www.jib.co.th'],
  'Bytesatwork': ['www.bytesatwork.be'],
  'Premium Informática': ['www.premium.com.br'],
  'Vi Tính Mạnh Quý': ['vitinhmanhquy.com', 'product.hstatic.net'],
  'Waz': ['www.waz.com.br', 'waz.vtexassets.com'],
  'PC Informática': ['www.pcinformatica.info'],
  'Techinn': ['www.tradeinn.com'],
  'アユート': ['www.aiuto-jp.co.jp'],
  'PCinfo': ['www.pcinfo.es'],
  'Neobyte': ['www.neobyte.es'],
  'Geizhals': ['geizhals.de', 'gzhls.at'],
  'MDComputers': ['mdcomputers.in'],
  'Đại Phú Gia Store': ['daiphugia.vn', 'static.daiphugia.vn'],
  'CHQstore': ['chqstore.com', 'cdn11.bigcommerce.com'],
  'Pana Compu': ['www.panacompu.com', 'cdn.panacompu.com'],
  "Tom's Hardware": ['www.tomshardware.com', 'cdn.mos.cms.futurecdn.net'],
  'HS-Design': ['hs-design.ru'],
  'City Center': ['citycenter.jo', 'image.citycenter.jo'],
  'Hartware': ['www.hartware.de'],
  'UltraPrice': ['ultraprice.by', 'imgproxy.onliner.by'],
  'Регард': ['www.regard.ru'],
  'Sintech': ['sintech.vn', 'cdn.hstatic.net'],
  'ACI Galaxy': ['acigalaxy.dz'],
  'ComputerBase': ['www.computerbase.de', 'pics.computerbase.de'],
  'ModLabs.net': ['www.modlabs.net'],
  'ServerDataWorks': ['www.serverdataworks.com.au'],
  'Microland USA': ['www.microlandusa.com'],
  'ServeTheHome': ['www.servethehome.com'],
  'Colorful Vietnam': ['colorful.vn'],
  'Colorful Europe': ['www.colorfly.eu'],
  'Network Hub': ['it.networkhub.vn'],
  'Tứ Gia Computer': ['www.tugia.vn'],
  'IT168': ['product.it168.com', 'img.product.it168.com'],
  'Wiredzone': ['www.wiredzone.com'],
  'CFD販売': ['www.cfd.co.jp'],
  'XT Bilişim': ['xtbilisim.com.tr'],
  'Centralfield 中田': ['centralfield.com'],
  '游民星空': ['www.gamersky.com', 'img1.gamersky.com'],
  'Ascenti': ['ascenti.co.th'],
  'PcSpecsUp': ['www.pcspecsup.com', 'pcspecsup.com'],
  'Wccftech': ['wccftech.com', 'cdn.wccftech.com'],
  'Overclockers.ua': ['www.overclockers.ua'],
  'Cyberpuerta': ['www.cyberpuerta.mx'],
  'SME Group': ['smegroup.id'],
  '京东': ['www.jd.com', 'img30.360buyimg.com'],
  '中关村在线': ['detail.zol.com.cn', 'diy.zol.com.cn', 'mb.zol.com.cn', 'pro-fd.zol-img.com.cn', ...[...'abcdef'].map(h => `2${h}.zol-img.com.cn`)],
}
// LGA1150、LGA1151、LGA1155、LGA1200 和 AM4 的部分官网图已撤下，可收这些网站的图，图注须写明站名和有无水印。
const reposts = {
  '中关村在线': reprints['中关村在线'],
  'Hardstore': reprints['Hardstore'],
  'GECID.com': reprints['GECID.com'],
  'Inventus': reprints['Inventus'],
  '新蛋': ['www.newegg.com', 'c1.neweggimages.com'],
  'iXBT': ['www.ixbt.com'],
  'Hardware Info': ['hardware.info'],
  '3Logic': ['3logic.ru'],
  'Overclockers Club': ['www.overclockersclub.com'],
  'VideoCardz': ['videocardz.com', 'cdn.videocardz.com'],
  'TweakTown': ['www.tweaktown.com', 'static.tweaktown.com'],
  'KitGuru': ['www.kitguru.net'],
  'FPT Computer': ['fptcomputer.com', 'vn-test-11.slatic.net'],
  'DimensiData': ['www.dimensidata.com', 'images.dimensidata.com'],
  '京东': ['item.jd.com', 'img10.360buyimg.com'],
  'VR-Zone': ['www.hardwareluxx.de', 'www.overclockers.ua'],
}
// 厂商已撤下的手册由这些网站保存，只用于图注写明取自官方手册的图。
const manuals = {
  asrock: ['gzhls.at'],
  biostar: ['gzhls.at', 'motherboarddb.com'],
  // 精英官网下载页的手册文件放在这个文件站。
  ecs: ['d2caf01sdkyx7e.cloudfront.net'],
  intel: ['ftpmirror.infania.net', 'www.thomas-krenn.com', 'wit.ru', 'www.kabelfreak.de', 'gzhls.at'],
  msi: ['gzhls.at', 'cdn.inet.se', 'cdn-reichelt.de', 'helptechco.com'],
  supermicro: ['gzhls.at', 'motherboarddb.com', 'robelighting.fr', 'images-na.ssl-images-amazon.com'],
}
function hosts(brand, caption = '', relaxed = false) {
  const site = /^厂商宣传图，转自 (.+?)。/.exec(caption)?.[1]
  if (site) {
    assert(Object.hasOwn(reprints, site) && (relaxed || site !== '中关村在线'), '未登记的转载网站 ' + site)
    return reprints[site]
  }
  const repost = /^图片转自(.+?)(?:，带该站水印)?。/.exec(caption)?.[1]
  if (repost) {
    // 其他平台只有七彩虹可收中关村在线的图。
    assert(relaxed ? Object.hasOwn(reposts, repost) : brand === 'colorful' && repost === '中关村在线', '未登记的图片来源 ' + repost)
    return reposts[repost]
  }
  return /^图片(?:取自|为)官方手册/.test(caption) ? [...galleries[brand], ...(manuals[brand] || [])] : galleries[brand]
}
// 昂达官网没有 https。
const plain = ['www.onda.cn']
// 停产型号的说明页可能只剩网页存档，按存档内的厂商原址核对。图片本身须是厂商现行地址。
const original = url => /^https:\/\/web\.archive\.org\/web\/\d{14}(?:id_)?\/(https?:\/\/.+)$/.exec(url)?.[1]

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
    assert(galleries[brand], p.target)
    const old = /^lga115[05]-/.test(p.target)
    // LGA1151、LGA1200 和 AM4 也可收带站点水印的商品图，但不收存档图。
    const relaxed = old || /^(?:lga1151(?:-300)?|lga1200|am4)-\d{6}$/.test(p.target)
    const allowed = hosts(brand, p.caption, relaxed)
    const page = original(p.ref)
    if (page) assert(galleries[brand].includes(new URL(page).hostname), p.target)
    // 只有七彩虹和 LGA1150、LGA1155 收存档里的官网图、手册图，原址须是厂商官网。
    const archived = (old || brand === 'colorful') &&
      /^图片(?:取自网页存档中的(?:厂商官网|官方手册)|为网页存档中的官方手册线图)。/.test(p.caption) && original(p.evidence)
    if (archived) assert(galleries[brand].includes(new URL(archived).hostname), p.target)
    for (const url of archived ? page ? [] : [p.ref] : page ? [p.evidence] : [p.ref, p.evidence]) {
      assert(url.startsWith('https://') || plain.includes(new URL(url).hostname), p.target)
      safe(url, allowed)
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
