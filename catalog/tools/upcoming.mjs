// 尚未发售的平台，只登记厂商公开过的型号名，不进查询引擎，也不计入收录总数。
// 官方公布参数后在 src/platforms.ts 建平台，并删掉 src/upcoming.json，同一网址换成查询页。
import assert from 'node:assert/strict'
import { info } from '../src/platforms.ts'
import { read } from './data.mjs'

const entities = { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;', '{':'&#123;', '}':'&#125;' }
const text = x => String(x).replace(/[&<>"'{}]/g, c => entities[c])

export const upcoming = read('src/upcoming')
export const count = upcoming.brands.reduce((n,b) => n + b.boards.length, 0)
export function check(data = upcoming) {
  assert(!Object.hasOwn(info,data.slug), data.slug + ' 已正式收录，请删除预告名单')
  const models = data.brands.flatMap(b => b.boards)
  assert(models.length && new Set(models.map(b => b.model.toLowerCase())).size === models.length, '预告型号重复')
  for (const b of models) {
    assert(b.model.includes(data.chipset) && /^2026-\d{2}(-\d{2})?$/.test(b.date), '型号或日期不符 ' + b.model)
    assert([null,'E-ATX','ATX','Micro-ATX','Mini-ITX'].includes(b.form), '板型不符 ' + b.model)
  }
  for (const b of data.brands) {
    assert(b.boards.length || (b.series?.length && b.source), '品牌没有内容 ' + b.brand)
    for (const url of [b.source, ...b.boards.map(x => x.source)].filter(Boolean)) assert.equal(new URL(url).protocol,'https:')
  }
}

const title = '<div class="mb-name" role="heading" aria-level="2"><a href="/motherboard/' + upcoming.slug + '/">' + text(upcoming.name) + '</a></div>'
const cpu = '酷睿 Ultra 4 系列（Nova Lake）'
const status = count + ' 款预告型号，参数待官方公布'
export const row = () => '<tr><th scope="row">' + title + '<div>' + cpu + '</div><div class="mb-dim">2027 年（暂列） · DDR5</div><div>' + status +
  '</div></th><td data-tier="高端"><span>' + upcoming.chipset + ' <i>' + count + '</i></span></td>' +
  '<td class="mb-none">待公布</td>'.repeat(3) + '</tr>'
export const stop = () => '<li class="mb-intel"><time datetime="2027">2027<small>(暂列)</small></time><div class="mb-stop">' + title +
  '<div>' + cpu + '，DDR5</div><div>' + status + '</div><div class="mb-chips"><span>' + upcoming.chipset + ' <i>' + count + '</i></span></div></div></li>'
export const source = () => '<li><b>' + text(upcoming.name.replace('Intel ','')) + '</b> 型号来自厂商预告和展会报道，整理于 ' + upcoming.asOf + '。规格和图片待官方公布后收录。</li>'

export function page() {
  check()
  const link = (url, label) => '<a href="' + text(url) + '" target="_blank" rel="noopener noreferrer">' + label + '</a>'
  const groups = upcoming.brands.map(b => {
    const rows = b.boards.map(x => '<tr><th scope="row">' + text(x.model) + (x.note ? '<small>' + text(x.note) + '</small>' : '') + '</th><td>' +
      (x.form ?? '待公布') + '</td><td>' + x.date + '</td><td>' + link(x.source,'报道') + '</td></tr>').join('\n')
    return '<h2>' + text(b.brand) + (b.boards.length ? ' <small>' + b.boards.length + ' 款</small>' : '') + '</h2>\n' +
      (rows ? '<table>\n<thead><tr><th scope="col">型号</th><th scope="col">板型</th><th scope="col">公开时间</th><th scope="col">来源</th></tr></thead>\n<tbody>\n' + rows + '\n</tbody></table>\n' : '') +
      (b.series ? '<p>' + (rows ? '另外' : '') + '已预告 ' + b.series.map(text).join('、') + ' 系列，具体型号未公布。' + (b.source ? link(b.source,'报道') : '') + '</p>\n' : '')
  }).join('')
  return { name:text(upcoming.name), chipset:upcoming.chipset, count:String(count), asOf:upcoming.asOf, groups }
}
