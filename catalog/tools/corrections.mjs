import { info } from '../src/platforms.ts'
import {read,buildData,root} from './data.mjs'
import {writeFileSync} from 'node:fs'
import {val} from '../src/catalog.ts'

function outcome(e, result, evidence) {
  if (!e.link) return [result, e.reason + '[依据](' + evidence + ')']
  const label = e.before === e.after ? '更新链接' : result
  return ['[' + label + '](<' + e.link + '>)', e.reason]
}

if (process.argv.length > 2) {
  const [, , option, platform] = process.argv
  if (process.argv.length !== 4 || option !== '--platform' || !Object.hasOwn(info,platform))
    throw Error('用法：node tools/corrections.mjs [--platform ' + Object.keys(info).join('|') + ']')
  if (info[platform].processors) {
    console.log(info[platform].socket,'校订已纳入厂商资料',JSON.parse(buildData(platform)).boards.length,'款')
    process.exit(0)
  }
  if (!info[platform].workbook && !info[platform].profile) {
    const data = JSON.parse(buildData(platform))
    const title = info[platform].socket
    const edits = read('platforms/'+platform+'/overrides').edits
    const boards = new Map(data.boards.map(b => [b.id, b]))
    const labels = new Map(data.fields.map(f => [f.key, f.label]))
    const fills = edits.filter(e => e.type === 'fill').length
    const format = v => v === null ? '空白' : '`' + String(v).replaceAll('|', '｜').replaceAll('\n', ' / ') + '`'
    const lines = [
      '# ' + title + ' 参数校订记录', '',
      '[资料说明](' + title + '_DATA.md) · [校订清单](platforms/' + platform + '/overrides.json)', '',
      '由 `node catalog/tools/corrections.mjs --platform ' + platform + '` 生成。' +
        '共校订 ' + (edits.length - fills) + ' 项，补充 ' + fills + ' 项。品牌原始记录未修改。', '',
    ]
    for (const [id, group] of Map.groupBy(edits, e => e.id)) {
      lines.push('## ' + boards.get(id).raw.model + ' · ' + id, '',
        '| 字段 | 原值 | 复核结果 | 说明 |', '| --- | --- | --- | --- |')
      for (const e of group)
        lines.push('| ' + [labels.get(e.key), format(e.before),
          ...outcome(e, format(e.after), '<' + e.evidence + '>')].join(' | ') + ' |')
      lines.push('')
    }
    writeFileSync(root + title + '_CORRECTIONS.md', lines.join('\n'))
    process.exit(0)
  }
  if (info[platform].profile) {
    const { report } = await import('./am5-report.mjs')
    writeFileSync(root + info[platform].socket + '_CORRECTIONS.md', report())
    process.exit(0)
  }
}

const slug = Object.keys(info).find(k=>info[k].workbook)
const {edits,reviewed,sha256}=read('platforms/'+slug+'/overrides')
const data=JSON.parse(buildData(slug,true))
const byId=new Map(data.boards.map(b=>[b.id,b]))
const fields=new Map(data.fields.map(f=>[f.key,f]))
const cell=v=>v===null?'空白':'`'+String(v).replaceAll('\n',' / ').replaceAll('|','｜')+'`'
const later=Map.groupBy(edits.filter(e=>e.reviewed),e=>e.reviewed)
const added=[...later].map(([date,list])=>date+' 增补 '+list.length+' 项。').join('')
const unchanged=e=>!e.link&&e.before===e.after
const retained=edits.filter(unchanged).length
const inferred=edits.filter(e=>e.confidence==='inferred').length
const row=values=>'| '+values.map(v=>String(v).replaceAll('|','｜').replace(/\s*\n\s*/g,' ')).join(' | ')+' |'
const lines=[
  '# LGA1700 数据校订记录','',
  '复核日期 '+reviewed+'。'+added+'原表由 Andyskiwis 整理，停更于 2024-10-09。原文件未修改。','',
  '工作簿 SHA-256 为 `'+sha256+'`。','',
  '累计复核 '+edits.length+' 项。'+(edits.length-retained-inferred)+' 项确定改值，'+inferred+' 项为有标识的推定值，'+retained+' 项核对后保留原值。公开页显示校订值，展开对应单元格的“校订”“补充”或“已核对”可查依据。旧错误地址仅作文本留档。','',
  'A51 从 Z690 归入 Z790。原表中两组各有 98 和 110 款，校订后为 97 和 111 款。B760 与 Z790 的并集合计由 235 款变为 236 款。D337 校订型号后仍归 B760。原表的四组同名记录均保留独立 ID。','',
  '## 参数与资料','',
  '| 原位置 | 主板与编号 | 原值 | 处理结果 | 说明 |','| --- | --- | --- | --- | --- |'
]
for(const e of edits){
  const b=byId.get(e.id)
  const result=unchanged(e)?'核实后保留':(e.confidence==='inferred'?'推定 ':'')+cell(e.after)
  lines.push('| '+[e.cell,val(b,'model')+' · '+e.id,cell(e.before),...outcome(e,result,e.evidence)].join(' | ').replaceAll('\n',' ')+' |')
}
lines.push('','## 未决与不提供跳转的项目','','| 原位置 | 型号 | 处置 |','| --- | --- | --- |')
for(const b of data.boards)for(const [key,reason] of Object.entries(b.issues)){
  const f=fields.get(key)
  lines.push(row([f.col+b.row,val(b,'model'),f.label+' · '+reason]))
}
const {items,omitted}=read('platforms/'+slug+'/media')
const boardCount=items.filter(m=>m.role==='board').length
const both=[...Map.groupBy(items,m=>m.target).values()].filter(g=>new Set(g.map(m=>m.role)).size===2).length
const files=new Set(items.map(m=>m.large.file)).size
const total=new Set(items.map(m=>m.target)).size
const anchor=m=>m.ref+' · '+m.file.split('/').pop()
const reason=m=>m.reason+(m.evidence?' [依据]('+m.evidence+')':'')
lines.push('','BW77 无版本与地址，按普通缺失展示。AO136 的非原生 SATA 数量仍为空白。O490 未获厂商对相位拓扑的明确说明，页面和导出均保留推定提示。','','## 图片纠偏（2026-12-13）','',
  '本轮对照实物图增补了 12 项参数校订。AT272 改为预留插槽，AT304 取消未经证实的 AX201 标识并归入未确认。自带无线由 213 款变为 211 款，预留从 100 款变为 101 款，未确认从 107 款变为 108 款。','',
  '工作簿有 890 份媒体、991 次图片放置及一个其他绘图对象。'+total+' 款有图片，'+both+' 款有两种图片。采用 '+boardCount+' 张主板图和 '+(items.length-boardCount)+' 张后置图，实际复用 '+files+' 份独立图片。','',
  '图层与参数行错位。第 65 行的借图批注针对微星 DDR5，E65 锚定的照片却属于第 102 行技嘉。D9 与 E11 在表头附近。E99、E309、BD333 等重叠位置按原文件分别判定。原图尺寸、逐像素摘要、图注和所有排除项保存在[图片清单](platforms/lga1700/media.json)。','',
  '### 未采用的图片位置','',
  '共 '+omitted.length+' 处，其中 '+omitted.filter(m=>!m.candidate).length+' 处为表头标识或说明图。其余如下。','',
  '| 原锚点与文件 | 候选型号 | 处置 |','| --- | --- | --- |')
for(const m of omitted.filter(m=>m.candidate)){
  const b=byId.get(m.candidate)
  lines.push(row([anchor(m),b.row+' · '+val(b,'model'),reason(m)]))
}
lines.push('','[逐图核对记录](IMAGE_REVIEW.md) · [原值与新值](platforms/lga1700/overrides.json) · [隔离的历史链接](platforms/lga1700/held-links.json) · [维护手册](README.md)','')
writeFileSync(root+'CORRECTIONS.md',lines.join('\n'))

const log=['# LGA1700 图片核对记录','',
  '第一个数字为目标参数行，在页面中可按型号和稳定编号查找。各图以原工作簿的锚点和媒体文件联合定位。尺寸为大图的原始像素宽 × 高。共用图片只保留一份。','',
  '[参数校订和排除说明](CORRECTIONS.md) · [机器可读清单](platforms/lga1700/media.json) · [验收记录](VERIFICATION.md)','']
for (const [role,title] of [['board','主板外观'],['rear_io','后置接口']]) {
  log.push('## '+title,'','| 目标行与型号 | 编号 | 原锚点与文件 | 尺寸 | 核对依据 | 图注 |','| --- | --- | --- | --- | --- | --- |')
  for (const m of items.filter(m=>m.role===role)) {
    const b=byId.get(m.target)
    log.push(row([b.row+' · '+val(b,'model'),b.id,anchor(m),m.large.w+' × '+m.large.h,reason(m),m.caption||'']))
  }
  log.push('')
}
writeFileSync(root+'IMAGE_REVIEW.md',log.join('\n'))
