import { chipName, info } from '../src/platforms.ts'
import assert from 'node:assert/strict'
import { engine, project } from '../src/catalog.ts'
import { platforms } from './data.mjs'
import { entries } from '../hedt/data.mjs'
import * as next from './upcoming.mjs'

const entities = { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;', '{':'&#123;', '}':'&#125;' }
export const escapeHTML = text => String(text).replace(/[&<>"'{}]/g, c => entities[c])

export function sourceNote(data) {
  return originalNote(data)+(data.boards.some(b=>b.added)?' 厂商资料补录来自各厂商官网和手册，核对于 2026-12-26。':'')
}
function originalNote(data) {
  const author = escapeHTML(data.source.attribution)
  if (data.source.kind === 'vendor') return author + '<br>整理于 ' + escapeHTML(data.source.asOf) + '。'
  if (info[data.platform].workbook) return author + ' 整理。<br>原表于 ' + escapeHTML(data.source.asOf) + ' 停更。'
  const {raphael, phoenix1, phoenix2} = data.profiles
  const date = p => escapeHTML(p.asOf)
  const versions = phoenix1.asOf === phoenix2.asOf ? 'Phoenix 1 / 2 ' + date(phoenix1)
    : 'Phoenix 1 版 ' + date(phoenix1) + '，Phoenix 2 版 ' + date(phoenix2)
  return author + ' 整理。<br>Raphael ' + date(raphael) + '，' + versions + '。'
}

const tierNames = ['高端', '主流', '入门', '商用 / 工作站']

// 用查询页的同一套代码核对每个直达链接，条件失效或结果为空就中止发布。
export function shortcut(data, filter, label) {
  const params = new URLSearchParams(Object.entries({ v:'1', ...filter }).flatMap(([k, x]) => [x].flat().map(v => [k, v])))
  const view = project(data, filter.cpu)
  const api = engine(view)
  const state = api.decode(params, '', assert.fail)
  if (filter.cpu) assert.equal(view.profile, filter.cpu)
  if (filter.chipset) assert.deepEqual(state.filters.chipset, [filter.chipset], '快捷筛选未生效')
  const { result } = api.query(state)
  if (filter.images) assert.equal(result.length, data.boards.filter(b => b.media?.board || b.media?.rear_io).length, '图片入口数量不符')
  assert(result.length && result.every(b => (!filter.cpu || b.profile === filter.cpu) &&
    (!filter.chipset || b.normalized.chipset === filter.chipset)), '快捷入口无有效结果')
  return '<a' + (filter.gallery ? ' class="mb-pics"' : '') + ' href="/motherboard/' + data.platform + '/?' + escapeHTML(params) + '">' + escapeHTML(label) +
    (filter.gallery ? '' : ' <i>' + result.length + '</i>') + '</a>'
}

// 只收录了部分图片的平台，入口直接筛出有图的型号，避免打开先看到一片空位。
function pictured(data) {
  if (!info[data.platform].processors) return {}
  const { options } = engine(data)
  return { images:options.images.filter(k => k !== 'none').sort() }
}

function parts(data) {
  const slug = data.platform, p = info[slug]
  assert(Object.hasOwn(platforms,slug) && /^[a-z0-9-]+$/.test(slug) && p)
  const cpu = p.profile ? { cpu:p.profile } : {}
  const boards = project(data, p.profile).boards
  // 新增芯片组必须先归档次，避免各档数量加起来与总数不符。
  assert.deepEqual([...new Set(boards.map(b => b.normalized.chipset).filter(c => !p.processors || c !== 'unknown'))].sort(), p.tiers.flat().sort(), '芯片组未归类')
  const extra = p.profile ? Object.keys(data.profiles).map(key =>
    shortcut(data, { cpu:key }, project(data,key).source.hint)) : []
  return {
    ...p,
    title:'<div class="mb-name" role="heading" aria-level="2"><a href="/motherboard/' + slug + '/">' + p.vendor + ' ' + p.socket + '</a></div>',
    tiers:p.tiers.map(list => list.map(chipset => shortcut(data, { ...cpu, chipset }, chipName(chipset)))),
    count:'<b>' + boards.length + '</b> ' + p.unit,
    gallery:data.boards.some(b => b.media) ? shortcut(data, { ...cpu, gallery:'1', ...pictured(data) }, '看图片') : '',
    cpus:extra.length ? '<div class="mb-cpus"><span>接线因处理器而异，按型号看</span>' + extra.join('') + '</div>' : '',
  }
}

export function tableRow(data) {
  const p = parts(data)
  return '<tr><th scope="row">' + p.title + '<div>' + p.cpu + '</div><div class="mb-dim">' + p.released.slice(0,4) + ' 年 · ' + p.memory +
    '</div><div>' + p.count + ' ' + p.gallery + '</div>' + p.cpus + '</th>' + p.tiers.map((list,i) =>
    '<td data-tier="' + tierNames[i] + '"' + (list.length ? '>' + list.join('') : ' class="mb-none">无') + '</td>').join('') + '</tr>'
}

export function timelineStop(data) {
  const p = parts(data)
  return '<li class="mb-' + p.vendor.toLowerCase() + '"><time datetime="' + p.released + '">' + p.released.slice(0,4) + '</time><div class="mb-stop">' +
    p.title + '<div>' + p.cpu + '，' + p.memory + '</div><div>' + p.count + ' ' + p.gallery + '</div><div class="mb-chips">' +
    p.tiers.flat().join('') + '</div>' + p.cpus + '</div></li>'
}

// 发烧 / 工作站平台单独一区，数据、字段和查询页都在 catalog/hedt/。
const count = p => '<div><b>' + p.count + '</b> ' + p.unit + ' ' + p.gallery + '</div>'
const hedtRow = p => '<tr><th scope="row">' + p.title + '<div>' + p.cpu + '</div><div class="mb-dim">' + p.released.slice(0,4) + ' 年 · ' + p.memory +
  '</div>' + count(p) + '</th>' + [['芯片组',p.chipLinks.join('')],['内存通道',p.channels],['PCIe 通道',p.lanes]]
  .map(([name,text]) => '<td data-tier="' + name + '"><div>' + text + '</div></td>').join('') + '</tr>'
const hedtStop = p => '<li class="mb-' + p.vendor.toLowerCase() + '"><time datetime="' + p.released + '">' + p.released.slice(0,4) + '</time><div class="mb-stop">' +
  p.title + '<div>' + p.cpu + '，' + p.memory + '</div>' + count(p) + '<div class="mb-chips">' + p.chipLinks.join('') + '</div></div></li>'

export function directory(list) {
  const hedt = entries().sort((a,b) => a.released.localeCompare(b.released))
  const order = [...list].sort((a,b) => info[a.platform].released.localeCompare(info[b.platform].released))
  // AM5 的三份处理器视图是同一批主板，只按主视图计数。
  const total = list.reduce((n,data) => n + project(data, info[data.platform].profile).boards.length, 0)
  return {
    total:'共收录 ' + list.length + ' 个主流平台、<b data-total>' + total + '</b> 款主板，另有 <a href="#hedt">发烧 / 工作站平台</a> ' +
      hedt.length + ' 个、<b data-hedt-total>' + hedt.reduce((n,p) => n + p.count, 0) + '</b> 款。' +
      next.upcoming.name.replace('Intel ','') + ' 尚未发布，先列出 ' + next.count + ' 款预告型号，不计入总数。',
    hedtRows:hedt.map(hedtRow).join('\n'),
    hedtStops:hedt.map(hedtStop).join('\n'),
    head:tierNames.map(name => '<th scope="col">' + name + '</th>').join(''),
    rows:[...order.map(tableRow), next.row()].join('\n'),
    stops:[...order.map(timelineStop), next.stop()].join('\n'),
    sources:order.map(data => '<li><b>' + info[data.platform].socket + '</b> ' + sourceNote(data).replace('<br>',' ') + '</li>').join('\n') +
      '\n' + next.source() +
      '\n<li><b>发烧 / 工作站平台</b> 参数和图片取自各厂商官网与手册，整理于 ' + hedt[0].asOf + '。官网查不到规格的型号没有收录。</li>',
  }
}
