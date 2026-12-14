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

export function shortcut(data, key, value) {
  const cpu = key === 'cpu'
  assert(key === (data.platform === 'am5' ? 'cpu' : 'chipset'))
  const params = new URLSearchParams({v:'1',[key]:value})
  const view = project(data,cpu ? params.get(key) : undefined)
  const api = engine(view)
  const state = api.decode(params,'',assert.fail)
  if (cpu) assert.equal(view.profile,value)
  else assert.deepEqual(state.filters[key],[value], '快捷筛选未生效')
  const {result} = api.query(state)
  assert(result.length && result.every(b => (cpu ? b.profile : b.normalized[key]) === value),'快捷入口无有效结果')
  const label = cpu ? view.source.hint : value
  const description = cpu ? escapeHTML(view.source.sheet) + ' · ' + result.length + ' 条'
    : result.length + (data.platform === 'lga1851' ? ' 条' : ' 款')
  return '<li><a href="/motherboard/' + data.platform + '/?' + escapeHTML(params) + '">' +
    escapeHTML(label) + '</a><span>' + description + '</span></li>'
}

export function directoryEntry(data) {
  const slug = data.platform
  assert(Object.hasOwn(platforms,slug) && /^[a-z0-9-]+$/.test(slug))
  const intel = slug !== 'am5'
  const title = escapeHTML(platforms[slug].name) + ' 主板参数查询'
  const gallery = slug === 'lga1851' && data.boards.some(b => b.media)
    ? ' <a href="/motherboard/lga1851/?v=1&amp;gallery=1">浏览主板和后置接口图片</a>' : ''
  const intro = slug === 'lga1851'
    ? 'Intel 800 系列，收录 ' + data.boards.length + ' 条 DDR5 主板记录，含单列的修订版。'
    : intel ? 'Intel 600 / 700 系列，收录 ' + data.boards.length + ' 款。可按 DDR4、DDR5 筛选。'
    : '同款主板的 PCIe 带宽和 M.2 接线可能随 CPU 改变。请按型号选择视图。'
  const chipsets = slug === 'lga1851' ? ['Z890','B860','H810','Q870','W880'] : ['B760','Z790']
  const list = slug === 'lga1851' ? ' class="mb-chipsets"' : intel ? '' : ' class="mb-cpus"'
  const links = intel ? chipsets.map(key => shortcut(data,'chipset',key))
    : ['raphael','phoenix1','phoenix2'].map(key => shortcut(data,'cpu',key))
  return '<section aria-labelledby="mb-' + slug + '"><header role="heading" aria-level="2" id="mb-' + slug + '"><a href="/motherboard/' +
    slug + '/">' + title + '</a></header><p>' + intro + gallery + '</p><ul' + list + '>' + links.join('') +
    '</ul><p class="mb-version">' + sourceNote(data) + '</p></section>'
}
