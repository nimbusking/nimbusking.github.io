// 厂商自己起的芯片组名称。数据、筛选和分享链接仍用原名，只在显示时注明。
const vendorChips = ['H311', 'H100']
export const vendorChip = (x: unknown) => vendorChips.includes(x as string)
export const chipName = (x: string) => vendorChip(x) ? x + '（厂商命名）' : x

type Platform = {
  vendor:string; socket:string; released:string; cpu:string; memory:string; unit:string
  tiers:string[][]; profile?:string; workbook?:boolean; local?:boolean
  processors?:Record<string,string>; notice?:string; related?:{slug:string; label:string; suffix?:string}; asOf?:string; http?:string[]
  reprints?:boolean // 有图片转自第三方网站
}
export const info: Record<string,Platform> = {
  lga1155: {
    vendor:'Intel', socket:'LGA1155', released:'2011-01', cpu:'酷睿 2 / 3 代', memory:'DDR3', unit:'款',
    tiers:[['Z77','Z68'],['H77','B75'],[],[]],
    processors:{2:'2 代',3:'3 代'}, reprints:true, asOf:'2026-12-28', http:['www.onda.cn','jetway.com.tw','www.jetway.com.tw','www.foxconnchannel.com','foxconnchannel.com','hkftp.zotac.com','dl.msi.com'],
    notice:'这页只收 Z77、Z68、H77、B75 主板。部分主板要先更新 BIOS 才支持 3 代酷睿，以“处理器”一栏和批注为准。'
  },
  lga1150: {
    vendor:'Intel', socket:'LGA1150', released:'2013-06', cpu:'酷睿 4 / 5 代', memory:'DDR3', unit:'款',
    tiers:[['Z97','Z87'],['H97','H87','B85'],['H81'],['Q87','C226']],
    processors:{4:'4 代',5:'5 代'}, reprints:true, asOf:'2026-12-28', http:['www.onda.cn','jetway.com.tw','www.jetway.com.tw','www.foxconnchannel.com','foxconnchannel.com','hkftp.zotac.com','dl.msi.com'],
    notice:'5 代酷睿型号很少，主要由 Z97、H97 主板支持，部分要先更新 BIOS，以“处理器”一栏和批注为准。'
  },
  lga1151: {
    vendor:'Intel', socket:'LGA1151（100 / 200 系）', released:'2015-08', cpu:'酷睿 6 / 7 代', memory:'DDR3 / DDR3L / DDR4', unit:'款',
    tiers:[['Z170','Z270'],['B150','B250','H170','H270'],['H110','H100'],['Q170','Q270','C232','C236']],
    processors:{6:'6 代',7:'7 代',8:'8 代',9:'9 代'}, reprints:true, asOf:'2026-12-26', http:['www.onda.cn'],
    notice:'这里主要是 6、7 代酷睿的主板。用 8、9 代请看 ',
    related:{slug:'lga1151-300',label:'300 系那一页',suffix:'；本页也有少数主板，厂商标明支持 8、9 代，以“处理器”一栏为准。'}
  },
  am4: {
    vendor:'AMD', socket:'AM4', released:'2017-03', cpu:'锐龙 1000 至 5000 / A 系列', memory:'DDR4', unit:'款',
    tiers:[['X570','X470','X370'],['B550','B450','B350'],['A520','A320','X300'],['PRO565']],
    processors:{A:'A 系列（含同代速龙）',R1000:'锐龙 1000',R2000:'锐龙 2000',R2000G:'锐龙 2000G',
      R3000:'锐龙 3000',R3000G:'锐龙 3000G',R4000:'锐龙 4000',R5000:'锐龙 5000',R5000G:'锐龙 5000G'},
    reprints:true, asOf:'2026-12-26', http:['www.onda.cn'],
    notice:'同一芯片组的主板支持的处理器可能不同。新处理器常需更新 BIOS，部分新版 BIOS 会取消对 A 系列等老处理器的支持。请看单板处理器一栏和批注。'
  },
  'lga1151-300': {
    vendor:'Intel', socket:'LGA1151（300 系）', released:'2017-10', cpu:'酷睿 8 / 9 代', memory:'DDR3 / DDR3L / DDR4', unit:'款',
    tiers:[['Z370','Z390'],['B360','B365','H370'],['H310','H310C','H311'],['C242','C246','Q370']],
    processors:{6:'6 代',7:'7 代',8:'8 代',9:'9 代'}, reprints:true, asOf:'2026-12-25', http:['www.onda.cn'],
    notice:'这里主要是 8、9 代酷睿的主板。有些主板厂商标明 6 到 9 代都支持，用 6、7 代的也可以在这页找，以“处理器”一栏为准。另见 ',
    related:{slug:'lga1151',label:'100/200 系页面',suffix:'。'}
  },
  lga1200: {
    vendor:'Intel', socket:'LGA1200', released:'2020-05', cpu:'酷睿 10 / 11 代', memory:'DDR4', unit:'款',
    tiers:[['Z590','Z490','Z390'],['B560','B460','H570','H470','B360','H370'],['H510','H410','H511'],['Q470','Q570','W480','W580']],
    processors:{10:'10 代',11:'11 代'}, reprints:true, asOf:'2026-12-25', http:['www.onda.cn'],
    notice:'B460、H410 主板通常只支持 10 代，部分型号名带 H410、B460 的主板实际使用其他芯片组，11 代请以单板处理器一栏为准。'
  },
  lga1700: { workbook:true, local:true, reprints:true, vendor:'Intel', socket:'LGA1700', released:'2021-11', cpu:'酷睿 12 / 13 / 14 代', memory:'DDR4 / DDR5', unit:'款',
    tiers:[['Z790','Z690'], ['B760','B660','H770','H670'], ['H610'], ['Q670','W680']] },
  am5: { vendor:'AMD', socket:'AM5', released:'2022-09', cpu:'锐龙 7000 / 8000G / 9000', memory:'DDR5', unit:'款', profile:'raphael',
    tiers:[['X870E','X870','X670E','X670'], ['B850','B650E','B650'], ['B840','A620A','A620','X600'], ['PRO600','PRO665']] },
  lga1851: { vendor:'Intel', socket:'LGA1851', released:'2024-10', cpu:'酷睿 Ultra 200S', memory:'DDR5', unit:'条',
    tiers:[['Z890'], ['B860'], ['H810'], ['Q870','W880']] },
}
