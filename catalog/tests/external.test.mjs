import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { addExternal, addPhaseRatings, buildData, buildOriginal, read } from '../tools/data.mjs'
import { engine, show, project, csv, valid, val, phaseNote, thirdParty } from '../src/catalog.ts'

const item = { id: 'lga1200-000001', key: 'pwm_controller', value: 'IR35201', basis: 'teardown', source: '某评测站', url: 'https://example.com/a' }
const base = () => JSON.parse(buildData('lga1200'))
const target = data => data.boards.find(b => (b.raw.pwm_controller ?? null) === null && !b.edits?.pwm_controller && !b.external?.pwm_controller)

test('第三方资料显示值、星号和来源', () => {
  const data = base(), b = target(data)
  addExternal(data, 'lga1200', [{ ...item, id: b.id }])
  valid(data, 'lga1200')
  assert.equal(val(b, 'pwm_controller'), 'IR35201')
  assert.equal(show(b, 'pwm_controller'), 'IR35201*')
  assert.ok(csv([b], data.fields, data.source).includes('官方未提供，数据来源于某评测站（第三方拆解评测），仅供参考'))
})
test('厂商资料不加第三方提示', () => {
  const data = base(), b = target(data)
  addExternal(data, 'lga1200', [{ ...item, id: b.id, basis: 'official', source: '华硕官网' }])
  assert.equal(thirdParty(b, 'pwm_controller'), undefined)
  assert.equal(show(b, 'pwm_controller'), 'IR35201')
})
test('不覆盖已有数据，拒绝重复和异常来源', () => {
  const data = base(), b = target(data), filled = data.boards.find(b => b.raw.actual_phases)
  assert.throws(() => addExternal(data, 'lga1200', [{ ...item, id: filled.id, key: 'actual_phases' }]))
  assert.throws(() => addExternal(data, 'lga1200', [{ ...item, id: b.id }, { ...item, id: b.id }]))
  const bad = base()
  addExternal(bad, 'lga1200', [{ ...item, id: target(bad).id, url: 'javascript:alert(1)' }])
  assert.throws(() => valid(bad, 'lga1200'))
})
test('正式数据里的补充全部通过校验', () => {
  for (const slug of ['lga1200', 'lga1700', 'am5', 'lga1851', 'lga1155', 'lga1150', 'am4']) valid(JSON.parse(buildData(slug)), slug)
  assert.ok(project(JSON.parse(buildData('am5')), 'raphael').boards.some(b => b.external))
})
test('老平台的补充都会显示，存档来源有注明', () => {
  for (const slug of ['lga1155', 'lga1150', 'am4']) {
    const api = engine(valid(JSON.parse(buildData(slug)), slug, true))
    let n = 0
    for (const b of api.data?.boards ?? JSON.parse(buildData(slug)).boards) for (const [k, e] of Object.entries(b.external ?? {})) {
      n++
      assert.ok(api.fields.has(k) && !api.omitted.some(f => f.key === k), b.id + ' ' + k)
      assert.equal(e.url.includes('web.archive.org'), (e.note ?? '').includes('取自官网旧页面存档。'), b.id + ' ' + k)
    }
    assert.ok(n > 600)
  }
})
test('AM4 的核显供电两栏显示为 SoC 供电，Intel 平台不变', () => {
  const label = slug => Object.fromEntries(JSON.parse(buildData(slug)).fields.map(f => [f.key, f.label]))
  assert.equal(label('am4').vccgt_phases, 'SoC 供电相')
  assert.equal(label('am4').vccgt_mosfet, 'SoC 每相 MOSFET')
  assert.equal(label('lga1200').vccgt_phases, 'Vccgt 核显供电相')
})
test('总相数只显示一个值，原表保留，单项带单位并明确资料范围', () => {
  const pending = new Map()
  const lines = readFileSync(new URL('../nominal/pending.tsv', import.meta.url), 'utf8').trimEnd().split('\n')
  for (const line of lines.slice(1)) {
    const [slug, ids, , , , total, reason] = line.split('\t')
    assert(reason?.trim())
    for (const id of ids.split(',')) {
      assert(id.startsWith(slug + '-') && !pending.has(id), id)
      pending.set(id, total)
    }
  }
  for (const slug of ['lga1700', 'am5']) {
    const data = valid(JSON.parse(buildData(slug)), slug)
    const profiles = slug === 'am5' ? ['raphael', 'phoenix1', 'phoenix2'] : [undefined]
    for (const profile of profiles) {
      const { boards, fields, source } = project(data, profile)
      for (const b of boards) {
        assert(!('nominal' in b))
        const total = val(b, 'actual_phases')
        if (total != null) {
          assert.match(total, /^\d+(?: 相|(?:\+\d+){1,3})$/, b.id)
          assert.equal(show(b, 'actual_phases').replace(/\*$/, ''), total)
          assert.equal(!!phaseNote(b), total.split('+').length < 3)
          if (total.split('+').length < 3) {
            assert.equal(pending.get(b.id), total, b.id)
            pending.delete(b.id)
          }
        } else assert(b.added, b.id)
        assert.doesNotMatch(String(val(b, 'virtual_phases')), /\d+x/)
      }
      const out = csv(boards, fields.filter(f => ['actual_phases','virtual_phases'].includes(f.key)), source)
      assert.doesNotMatch(out.replace(/https?:[^）\s]+/g, ''), /厂商标称相数|\b\d+x\b/)
    }
    const revised = new Map(read('nominal/' + slug + '-reviews').flatMap(r => r.ids.map(id => [id, r])))
    const byId = new Map(data.boards.map(b => [b.id, b]))
    for (const { id, value } of read('nominal/' + slug)) {
      const b = byId.get(id)
      const expected = revised.get(id)?.value ?? b.edits?.actual_phases?.value ?? value
      assert.equal(val(b, 'actual_phases'), /^\d+$/.test(expected) ? expected + ' 相' : expected, id)
    }
    for (const [id, r] of revised) {
      const b = byId.get(id)
      assert.equal(val(b, 'actual_phases'), r.value, id)
      assert.equal(b.external.actual_phases.url, r.url)
      assert.match(b.external.actual_phases.note, /校订/)
    }
  }
  assert.deepEqual([...pending.keys()], [], '待补清单仍含已补齐或无效的记录')
  const data = JSON.parse(buildData('lga1700')), b = data.boards.find(b => b.id === 'lga1700-000004')
  assert.equal(b.raw.actual_phases, '11x')
  assert.equal(val(b, 'actual_phases'), '10+1+1')
  assert.ok(csv([b], data.fields, data.source).includes('10+1+1（' + b.external.actual_phases.source))
  b.external.actual_phases.value = '十相'
  assert.throws(() => valid(data, 'lga1700'))
})
test('复核保留原表、厂商简写及来源，过期和重复的更正无法发布', () => {
  const data = JSON.parse(buildData('lga1700'))
  const b = data.boards.find(b => b.id === 'lga1700-000398')
  assert.equal(val(b, 'actual_phases'), '16+1+2')
  assert.equal(b.external.actual_phases.before, '17x')
  assert.ok(thirdParty(b, 'actual_phases'))
  const raw = () => JSON.parse(buildOriginal('lga1700'))
  const r = read('nominal/lga1700-reviews').find(i => i.ids.includes('lga1700-000086'))
  assert.equal(r.from, '19+2')
  assert.equal(r.value, '19+0+2')
  assert.throws(() => addPhaseRatings(raw(), 'lga1700', [], [r]), /复核前相数不符/)
  assert.throws(() => addPhaseRatings(raw(), 'lga1700', read('nominal/lga1700'), [r,r]))
})
