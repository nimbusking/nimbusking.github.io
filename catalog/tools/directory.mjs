import assert from 'node:assert/strict'
import { engine, project } from '../src/catalog.ts'
import { platforms } from './data.mjs'

const entities = { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;', '{':'&#123;', '}':'&#125;' }
export const escapeHTML = text => String(text).replace(/[&<>"'{}]/g, c => entities[c])

export function sourceNote(data) {
  const author = escapeHTML(data.source.attribution)
  if (data.platform === 'lga1851') return author + '<br>整理于 ' + escapeHTML(data.source.asOf) + '。'
  if (data.platform === 'lga1700') return author + ' 整理。<br>原表于 ' + escapeHTML(data.source.asOf) + ' 停更。'
  const {raphael, phoenix1, phoenix2} = data.profiles
  const date = p => escapeHTML(p.asOf)
  const versions = phoenix1.asOf === phoenix2.asOf ? 'Phoenix 1 / 2 ' + date(phoenix1)
    : 'Phoenix 1 版 ' + date(phoenix1) + '，Phoenix 2 版 ' + date(phoenix2)
  return author + ' 整理。<br>Raphael ' + date(raphael) + '，' + versions + '。'
}

// 首页按平台发布时间排列。收据锁定 platforms/index.json，展示信息单独放在这里。
const info = {
  lga1700: { vendor:'Intel', socket:'LGA1700', released:'2021-11', cpu:'酷睿 12 / 13 / 14 代', memory:'DDR4 / DDR5', unit:'款',
    tiers:[['Z790','Z690'], ['B760','B660','H770','H670'], ['H610'], []] },
  am5: { vendor:'AMD', socket:'AM5', released:'2022-09', cpu:'锐龙 7000 / 8000G / 9000', memory:'DDR5', unit:'款', profile:'raphael',
    tiers:[['X870E','X870','X670E','X670'], ['B650E','B650E/X870','B650'], ['A620','X600'], []] },
  lga1851: { vendor:'Intel', socket:'LGA1851', released:'2024-10', cpu:'酷睿 Ultra 200S', memory:'DDR5', unit:'条',
    tiers:[['Z890'], ['B860'], ['H810'], ['Q870','W880']] },
}
const tierNames = ['高端', '主流', '入门', '商用 / 工作站']

// 用查询页的同一套代码核对每个直达链接，条件失效或结果为空就中止发布。
export function shortcut(data, filter, label) {
  const params = new URLSearchParams({ v:'1', ...filter })
  const view = project(data, filter.cpu)
  const api = engine(view)
  const state = api.decode(params, '', assert.fail)
  if (filter.cpu) assert.equal(view.profile, filter.cpu)
  if (filter.chipset) assert.deepEqual(state.filters.chipset, [filter.chipset], '快捷筛选未生效')
  const { result } = api.query(state)
  assert(result.length && result.every(b => (!filter.cpu || b.profile === filter.cpu) &&
    (!filter.chipset || b.normalized.chipset === filter.chipset)), '快捷入口无有效结果')
  return '<a' + (filter.gallery ? ' class="mb-pics"' : '') + ' href="/motherboard/' + data.platform + '/?' + escapeHTML(params) + '">' + escapeHTML(label) +
    (filter.gallery ? '' : ' <i>' + result.length + '</i>') + '</a>'
}

function parts(data) {
  const slug = data.platform, p = info[slug]
  assert(Object.hasOwn(platforms,slug) && /^[a-z0-9-]+$/.test(slug) && p)
  const cpu = p.profile ? { cpu:p.profile } : {}
  const boards = project(data, p.profile).boards
  // 新增芯片组必须先归档次，避免各档数量加起来与总数不符。
  assert.deepEqual([...new Set(boards.map(b => b.normalized.chipset))].sort(), p.tiers.flat().sort(), '芯片组未归类')
  const extra = p.profile ? Object.keys(data.profiles).map(key =>
    shortcut(data, { cpu:key }, project(data,key).source.hint)) : []
  return {
    ...p,
    title:'<div class="mb-name" role="heading" aria-level="2"><a href="/motherboard/' + slug + '/">' + p.vendor + ' ' + p.socket + '</a></div>',
    tiers:p.tiers.map(list => list.map(chipset => shortcut(data, { ...cpu, chipset }, chipset))),
    count:'<b>' + boards.length + '</b> ' + p.unit,
    gallery:data.boards.some(b => b.media) ? shortcut(data, { ...cpu, gallery:'1' }, '看图片') : '',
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

export function directory(list) {
  const order = [...list].sort((a,b) => info[a.platform].released.localeCompare(info[b.platform].released))
  return {
    head:tierNames.map(name => '<th scope="col">' + name + '</th>').join(''),
    rows:order.map(tableRow).join('\n'),
    stops:order.map(timelineStop).join('\n'),
    sources:order.map(data => '<li><b>' + info[data.platform].socket + '</b> ' + sourceNote(data).replace('<br>',' ') + '</li>').join('\n'),
  }
}
