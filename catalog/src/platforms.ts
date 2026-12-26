type Platform = {
  vendor:string; socket:string; released:string; cpu:string; memory:string; unit:string
  tiers:string[][]; profile?:string; workbook?:boolean; local?:boolean
  processors?:Record<string,string>; notice?:string; asOf?:string; http?:string[]
}
export const info: Record<string,Platform> = {
  'lga1151-300': {
    vendor:'Intel', socket:'LGA1151（300 系）', released:'2017-10', cpu:'酷睿 8 / 9 代', memory:'DDR3 / DDR3L / DDR4', unit:'款',
    tiers:[['Z370','Z390'],['B360','B365','H370'],['H310','H310C','H311'],['C242','C246','Q370']],
    processors:{6:'6 代',7:'7 代',8:'8 代',9:'9 代'}, asOf:'2026-12-25', http:['www.onda.cn'],
    notice:'本页是 300 系，适用 8、9 代，与 100/200 系主板的处理器通常不通用，以单板支持列表为准。'
  },
  lga1700: { workbook:true, local:true, vendor:'Intel', socket:'LGA1700', released:'2021-11', cpu:'酷睿 12 / 13 / 14 代', memory:'DDR4 / DDR5', unit:'款',
    tiers:[['Z790','Z690'], ['B760','B660','H770','H670'], ['H610'], []] },
  am5: { vendor:'AMD', socket:'AM5', released:'2022-09', cpu:'锐龙 7000 / 8000G / 9000', memory:'DDR5', unit:'款', profile:'raphael',
    tiers:[['X870E','X870','X670E','X670'], ['B650E','B650E/X870','B650'], ['A620','X600'], []] },
  lga1851: { vendor:'Intel', socket:'LGA1851', released:'2024-10', cpu:'酷睿 Ultra 200S', memory:'DDR5', unit:'条',
    tiers:[['Z890'], ['B860'], ['H810'], ['Q870','W880']] },
}
