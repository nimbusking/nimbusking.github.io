import test from 'node:test'
import assert from 'node:assert/strict'
import { addExternal, buildData } from '../tools/data.mjs'
import { engine, show, project, csv, valid, val, thirdParty } from '../src/catalog.ts'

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
test('厂商标称相数单独列出，不改原表总相数', () => {
  for (const slug of ['lga1700', 'am5']) {
    const data = JSON.parse(buildData(slug))
    valid(data, slug)
    assert.ok(data.boards.filter(b => b.nominal).length > 200)
  }
  const data = JSON.parse(buildData('lga1700')), b = data.boards.find(b => b.id === 'lga1700-000004')
  assert.equal(b.nominal.value, '10+1+1')
  assert.equal(val(b, 'actual_phases'), '11x')
  assert.ok(csv([b], data.fields, data.source).includes('厂商标称 10+1+1，'))
  b.nominal.value = '十相'
  assert.throws(() => valid(data, 'lga1700'))
})
test('供电更正保留原值并写明来源', () => {
  const b = JSON.parse(buildData('lga1700')).boards.find(b => b.id === 'lga1700-000398')
  assert.equal(val(b, 'actual_phases'), '9x')
  assert.equal(b.external.actual_phases.before, '17x')
  assert.ok(thirdParty(b, 'actual_phases'))
})
