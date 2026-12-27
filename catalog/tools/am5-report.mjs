import assert from 'node:assert/strict'
import { buildOriginal as buildData, read } from './data.mjs'

const get = name => read('platforms/am5/' + name)
const tableRow = values => '| ' + values.map(v => String(v).replaceAll('|', '\\|')
  .replace(/[\r\n]+/g, ' / ').replaceAll('<','&lt;')).join(' | ') + ' |'
const match = (b, key, n) => b.normalized[key] === n

export function report() {
  const data = JSON.parse(buildData('am5'))
  const fields = get('fields'), decisions = get('review').profiles
  const edits = get('overrides').edits, held = get('held-links')
  const lines = [
    '# AM5 参数审核记录', '',
    '[维护步骤](AM5_DATA.md) · [审核决定](platforms/am5/review.json) · [隔离索引](platforms/am5/held-links.json) · [校订](platforms/am5/overrides.json)', '',
    '由 `node catalog/tools/corrections.mjs --platform am5` 生成。来源为 ' + data.source.attribution +
      ' 的三张工作表。工作簿 SHA-256 为 `' + data.source.sha256 + '`。', '',
    '每条记录属于一个 CPU 视图。“待确认”按行去重，包含地址、辅助列和不同表之间的疑点。资料列按引用次数计数，生成报告时不联网。', '',
    '| 工作表 | 原表版本 | 记录 | 待确认 | 公开资料 | 隔离地址 | 校订 |',
    '| --- | --- | ---: | ---: | ---: | ---: | ---: |',
  ]
  const filters = []
  for (const [key, p] of Object.entries(data.profiles)) {
    const rows = data.boards.filter(b => b.profile === key)
    const approved = rows.reduce((n,b) => n + Object.keys(b.links).length, 0)
    const omitted = Object.keys(held).filter(id => id.startsWith(key+'!')).length
    lines.push(tableRow([p.sheet, p.asOf, rows.length, rows.filter(b => Object.keys(b.issues).length).length,
      approved, omitted, edits.filter(e => e.profile === key).length]))
    const count = (k,...values) => values.map(x => rows.filter(b => match(b,k,x)).length).join(' / ')
    filters.push(tableRow([p.sheet, count('wifi','onboard','optional','none','versions','unknown'),
      count('usb4','listed','unlisted','unknown'), count('bclk','yes','no','unknown'),
      rows.filter(b => b.normalized.m2_count.value >= 3).length,
      rows.filter(b => b.normalized.pcb_layers.value === null).length]))
  }
  lines.push('', '## 按当前查询规则统计', '',
    '| 工作表 | 无线自带 / 预留 / 无 / 多版本 / 未确认 | 后置 USB4 列有 / 未列 / 未确认 | 外置时钟有 / 无 / 未确认 | 原表 M.2 基础数 ≥ 3 | PCB 层数未知 |',
    '| --- | --- | --- | --- | ---: | ---: |', ...filters, '',
    '## 有证校订', '')
  if (!edits.length) lines.push('本版未覆盖原表参数。以下审核决定保留原文、说明疑点或隔离不适用的跳转。')
  if (edits.length) lines.push('隔离地址仍按原表统计。校订采用已核实的替代手册，保留原始审核决定供追溯。', '',
    '| 工作表与单元格 | 稳定编号 | 字段 | 原值 | 复核结果 | 说明 |', '| --- | --- | --- | --- | --- | --- |')
  for (const e of edits) {
    const p = data.profiles[e.profile]
    const f = fields[p.layout].find(f => f.key === e.key)
    const label = e.before === e.after ? '更新链接' : e.after
    lines.push(tableRow([p.sheet + '!' + e.cell, e.id, f.label,
      e.beforeSha256 && !Object.hasOwn(e, 'before') ? '已隔离' : e.before ?? '空白',
      e.link ? '[' + label + '](' + e.link + ')' : e.after,
      e.link ? e.reason : e.reason + '[依据](' + e.evidence + ')']))
  }
  for (const [cpu, p] of Object.entries(data.profiles)) {
    lines.push('', '## ' + p.sheet + ' 原表审核决定', '',
      '| 原位置 | 稳定编号 | 型号 | 处理 | 说明 |', '| --- | --- | --- | --- | --- |')
    const rows = new Map(data.boards.filter(b => b.profile === cpu).map(b => [b.row, b]))
    const events = Object.entries(decisions[cpu].decisions).map(([name, detail]) => {
      const [, cell, index, kind] = name.match(/^([A-Z]+(\d+))\+(.+)$/)
      const b = rows.get(Number(index))
      const f = fields[p.layout].find(f => f.col + b.row === cell)
      assert(f && detail, name)
      const result = kind === '附注' ? (detail.status === 'duplicate' ? '重复值' : '原表附注')
        : kind === '地址' ? '隔离跳转' : '保留原值'
      return { row:b.row, col:f.i, line:tableRow([cell, b.id, b.raw.model, result, detail.reason ?? detail]) }
    })
    lines.push(...events.sort((a,b) => a.row - b.row || a.col - b.col).map(e => e.line))
  }
  return [...lines, ''].join('\n')
}
