// node catalog/tools/audit_diff.mjs  (CATALOG_BASE may name the pre-audit commit)
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { isDeepStrictEqual } from 'node:util'
import { val } from '../src/catalog.ts'

const repo = fileURLToPath(new URL('../../', import.meta.url))
const change = 'openspec/changes/archive/2026-12-25-audit-motherboard-data/'
const git = (...args) => execFileSync('git', args, { cwd: repo, encoding: 'utf8', maxBuffer: 8e6 })
const ref = process.env.CATALOG_BASE || (git('ls-tree', 'HEAD', '--', change + 'accepted.json') ? 'HEAD^' : 'HEAD')
const base = git('rev-parse', '--verify', '--end-of-options', ref + '^{commit}').trim()
const old = file => git('show', base + ':' + file)
const now = file => readFileSync(repo + file, 'utf8')
const prior = JSON.parse(old('catalog/release.json'))
const current = JSON.parse(now('catalog/release.json'))
const { accepted, pending_user } = JSON.parse(now(change + 'accepted.json'))
const { accepted: links, unresolved, date } = JSON.parse(now(change + 'links.json'))
const field = e => e.id + '/' + e.key
const pending = new Set(pending_user.map(field))
const seen = new Set()
const corrections = new Map(accepted.map(e => [field(e), e]))
const replacements = new Map(links.map(e => [field(e), e]))
assert.equal(accepted.length, 2470)
assert.equal(links.length, 412)
assert.equal(corrections.size, accepted.length, '原清单重复')
assert.equal(replacements.size, links.length, '链接清单重复')
assert.equal(date, '2026-12-25')
for (const e of accepted) {
  assert(!pending.has(field(e)) && e.id.startsWith(e.platform + '-'), field(e))
}
// A later approval of a link (including NZXT) grants no other pending change.
const combined = new Map([...corrections, ...replacements])
for (const e of unresolved) assert(!combined.has(field(e)), field(e))
const plan = Map.groupBy(combined.values(), e => e.id)
const merged = accepted.length + links.length - combined.size
assert.equal(merged, 27)

// Check 'old' against the public destination *after* the first review. On
// overlapping fields that review fixed either the label or the destination.
function referenceChange(board, link, first) {
  const { id, key, old, label, basis } = link
  const name = field(link)
  assert(['manual_en', 'manual_zh_cn', 'product_page'].includes(key), name)
  assert(/^https:\/\//.test(link.new) && board.links[key], name)
  const before = val(board, key)
  let display = before
  if (first) {
    assert.equal(first.before, before, name)
    assert.equal(first.type, 'error', name)
    assert.notEqual(first.before, first.after, name)
  }
  if (basis === 'label_only') {
    assert.equal(id, 'lga1700-000070')
    assert.equal(first?.after, old, name)
    assert.equal(link.new, old, name)
    assert(label, name)
  } else {
    assert(['same_path', 'official_replacement'].includes(basis), name)
    assert.equal(old, board.links[key].url, name)
    assert.notEqual(link.new, old, name)
    if (basis === 'same_path') assert.equal(new URL(link.new).pathname, new URL(old).pathname, name)
    if (first) {
      assert.equal(label, null, name)
      display = first.after
    }
  }
  if (label !== null) assert(typeof label === 'string' && label.trim() && label !== display, name)
  const after = label ?? display
  assert(!/^https?:/i.test(after), name)
  return { id, key, type: 'error', before, after, url: link.new }
}

// Compatibility files can have the same platform name. Only use the active manifest.
function snapshot(platform, release, read) {
  const paths = Object.keys(release.current).filter(k => k.startsWith('static/data/' + platform + '.'))
  assert.equal(paths.length, 1, platform + ' 当前快照不唯一')
  const file = paths[0]
  const text = read('source/motherboard/' + file)
  const hash = createHash('sha256').update(text).digest('hex')
  assert.equal(file, 'static/data/' + platform + '.' + hash.slice(0, 16) + '.json')
  assert.deepEqual(release.current[file], { bytes: Buffer.byteLength(text), sha256: hash })
  const data = JSON.parse(text)
  assert.equal(data.platform, platform)
  return data
}

// Interpret the accepted expressions independently of the build adapters.
function normalized({ platform, key, after: value }, forms) {
  switch (key) {
    case 'form_factor': return ['form', forms[value]]
    case 'memory_type': return ['memory', value]
    case 'dimm_slots': return ['slots', String(value)]
    case 'wifi':
      assert.match(value, /^(?:NONE$|OPT)|Wi-Fi/)
      return [key, value === 'NONE' ? 'none' : value.startsWith('OPT') ? 'optional' : 'onboard']
    case 'pcb_layers': return [key, { value, status: 'known' }]
    case 'm2_count':
    case 'sata_count':
    case 'pcie_x16_count':
      assert.match(value, /^\d+x\*?$/)
      return [key, { value: parseInt(value, 10), status: value.endsWith('*') ? 'conditional' : 'known' }]
    case 'rear_usb_c':
      if (platform === 'am5') return ['usb4', value.includes('USB4') ? 'listed' : 'unlisted']
      break
    case 'rear_usb_total': {
      const m = /^(\d+)A(?:(\d+)C)?$/.exec(value)
      if (m) return [key, { a: +m[1], c: +(m[2] || 0) }]
      // No Type-C count can be inferred from an unspecified USB4 connector.
      assert.equal(value, '1x USB4 40G + 4x USB 5G Type-A + 4x USB 2.0 Type-A')
    }
  }
  return []
}

function additions(platform, source) {
  const path = 'catalog/platforms/' + platform + '/overrides.json'
  const text = now(path)
  const { edits, ...metadata } = JSON.parse(text)
  let offset = 0
  if (platform === 'lga1851') assert.deepEqual(metadata, { sha256: source.sha256 })
  else {
    const original = old(path)
    const previous = JSON.parse(original)
    offset = previous.edits.length
    assert.deepEqual({ ...metadata, edits: edits.slice(0, offset) }, previous)
    if (offset) assert(text.startsWith(original.slice(0, original.lastIndexOf(']')).trimEnd()),
      platform + ' 旧校订字节变化')
  }
  const added = edits.slice(offset)
  const byField = new Map(added.map(e => [field(e), e]))
  assert.equal(byField.size, added.length, platform + ' 校订重复')
  return byField
}

const code = v => '<code>' + JSON.stringify(v).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('|', '&#124;') + '</code>'
const report = ['# 主板公开数据逐字段核对', '',
  '基线提交为 `' + base + '`。依据 [参数清单](accepted.json) 的 ' + accepted.length +
    ' 项和 [链接清单](links.json) 的 ' + links.length + ' 项，合并 ' + merged +
    ' 项同字段校订，共 ' + combined.size + ' 个字段。链接清单中 ' +
    links.filter(e => e.old !== e.new).length + ' 项替换地址，另有 2 项只校正现用手册标签。', '',
  '原值与新值按清单的类型显示。网址表示跳转目标。标签与跳转分别核对，同一字段只计一次。', '']
const held = JSON.parse(old('catalog/platforms/am5/held-links.json'))
for (const platform of ['lga1700', 'am5', 'lga1851']) {
  const { boards, ...metadata } = snapshot(platform, prior, old)
  const { boards: actual, ...other } = snapshot(platform, current, now)
  assert.deepEqual(other, metadata)
  assert.deepEqual(actual.map(b => b.id), boards.map(b => b.id))
  const targets = new Map(actual.map(b => [b.id, b]))
  assert.equal(targets.size, boards.length)
  const edits = additions(platform, metadata.source)
  const rows = []
  const totals = { error: 0, fill: 0, links: 0, normalized: 0 }
  for (const b of boards) {
    const target = targets.get(b.id)
    const expected = structuredClone(b)
    const columns = metadata.fields ?? metadata.layouts[metadata.profiles[b.profile].layout]
    for (const item of plan.get(b.id) ?? []) {
      const name = field(item)
      const link = replacements.get(name)
      const e = link ? referenceChange(b, link, corrections.get(name)) : item
      const { id, key, type, before, after, url } = e
      assert(!seen.has(name) && edits.has(name), name)
      seen.add(name)
      assert(type === 'error' || type === 'fill')
      totals[type]++
      const f = columns.find(c => c.key === key)
      assert(f && Object.hasOwn(b.raw, key), name)
      const original = b.edits?.[key] ? b.edits[key].value : b.raw[key]
      assert.equal(original, before, name)
      assert.equal(target.edits?.[key]?.value, after, name)
      if (!link) assert.notEqual(after, before, name)
      const { reason } = edits.get(name)
      assert(reason.trim() && !/\.json|\b[A-Z]\d{3}[a-z]\b/.test(reason), name)
      const review = { id, key, type, before, after, evidence: url, reason, confidence: 'confirmed', reviewed: '2026-12-25' }
      if (link) {
        assert.equal(f.role, 'reference', name)
        if (link.old !== link.new) assert.match(reason, /原地址已失效/, name)
        review.link = link.new
      }
      if (platform !== 'lga1851') review.cell = f.col + b.row
      if (b.profile) {
        review.profile = b.profile
        const locked = held[b.profile + '!' + review.cell]
        if (locked) review.beforeSha256 = locked.sha256
      }
      const edit = { value: after, reason, evidence: url, changed: true }
      if (type === 'fill' && before !== null) edit.fill = true
      if (key === 'sata_count' && after === '0x*') review.note = edit.note = '附卡可提供 2 口'
      assert.deepEqual(edits.get(name), review, name)
      edits.delete(name)
      expected.edits ??= {}
      expected.edits[key] = edit
      delete expected.issues[key]
      const extra = []
      if (edit.note) extra.push('批注 ' + edit.note)
      if (b.issues[key]) extra.push('已解决 ' + code(b.issues[key]))
      let label = after
      if (f.role === 'reference') {
        const address = /^https:\/\//.test(after)
        if (address) label = before ?? (key === 'manual_en' ? '英文手册' : '简体中文手册')
        if (address && before === null) extra.push('标签 ' + label)
        if (link || address || type === 'fill') {
          const dest = link || type === 'fill' ? url : after
          if (address) assert.equal(dest, after, name)
          if (key.startsWith('manual_')) assert.match(new URL(dest).pathname, /\.pdf$/i)
          expected.links[key] = { url: dest, source: 'review' }
          assert.notEqual(b.links[key]?.url, dest, name)
          extra.push('链接 ' + code(b.links[key]?.url ?? null) + ' → ' + (address ? '新值' : code(dest)))
          totals.links++
        } else assert(b.links[key], name)
      }
      assert.equal(val(target, key), label, name)
      const [k, value] = normalized(e, metadata.aliases.forms)
      if (k && !isDeepStrictEqual(b.normalized[k], value)) {
        expected.normalized[k] = value
        extra.push(k + ' ' + (k in b.normalized ? code(b.normalized[k]) : '未列') + ' → ' + code(value))
        totals.normalized++
      }
      rows.push(`| ${id} | ${key} | ${type === 'fill' ? '补充' : '校订'} | ${code(original)} | ${code(target.edits[key].value)} | ${extra.join('<br>')} |`)
    }
    // This also locks every unlisted field, prior edit, original note, image and URL.
    assert.deepEqual(target, expected, b.id)
  }
  assert.equal(edits.size, 0, platform + ' 存在清单外校订')
  const summary = `${platform.toUpperCase()} 共 ${boards.length} 条记录，校订 ${totals.error} 项，补充 ${totals.fill} 项，跳转变化 ${totals.links} 项，归一化变化 ${totals.normalized} 项。`
  console.log(summary)
  report.push('## ' + summary, '', '| ID | 字段 | 类别 | 原值 | 新值 | 跳转、归一化与批注 |', '| --- | --- | --- | --- | --- | --- |', ...rows, '')
}
assert.equal(seen.size, combined.size, '验收清单有未匹配记录')
writeFileSync(repo + change + 'diff.md', report.join('\n'))
console.log('逐项核对通过，共', seen.size, '项')
