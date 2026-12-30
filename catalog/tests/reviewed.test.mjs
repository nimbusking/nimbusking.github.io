import assert from 'node:assert/strict'
import { test } from 'node:test'
import { buildData, read } from '../tools/data.mjs'
import { applyReviewed } from '../tools/reviewed.mjs'
import { applyEdits } from '../tools/am5-data.mjs'
import { csv, engine, initial, project, val } from '../src/catalog.ts'

test('LGA1700 同一字段只允许以已显示的值为起点替换旧校订', () => {
  const field = { key: 'wifi', role: 'value' }
  const b = { id: 'lga1700-000001', raw: { wifi: '原表' }, issues: {}, edits: { wifi: { value: '旧校订' } } }
  const edit = { id: b.id, key: field.key, before: '旧校订', after: 'NONE', reviewed: '2026-12-25',
    confidence: 'confirmed', evidence: 'https://www.asus.com/', reason: '厂商未列无线模块。' }
  assert.throws(() => applyReviewed(b, field, edit, assert.fail), /重复校订/)
  assert.throws(() => applyReviewed(b, field, { ...edit, before: '原表' }, assert.fail, true), /原值/)
  applyReviewed(b, field, edit, assert.fail, true)
  assert.equal(b.raw.wifi, '原表')
  assert.equal(b.edits.wifi.value, 'NONE')
  assert.match(b.edits.wifi.reason, /旧校订/)
})

test('补手册须给出 PDF，已隔离的地址仍须核对原摘要', () => {
  const get = name => read('platforms/am5/' + name)
  const d = JSON.parse(buildData('am5'))
  const originals = get('source').rows
  const edits = get('overrides').edits
  const apply = e => {
    const b = structuredClone(originals.find(b => b.id === e.id))
    applyEdits([e], new Map([[b.id,b]]), d.layouts, d.profiles, d.hosts, get('held-links'))
    return b
  }
  const manual = edits.find(e => e.id === 'am5-000001' && e.key === 'manual_zh_cn')
  assert.equal(apply(manual).links.manual_zh_cn.url, manual.evidence)
  assert.throws(() => apply({ ...manual, evidence: 'https://www.msi.cn/' }), /手册原件/)
  assert.throws(() => apply({ ...manual, evidence: 'https://www.msi.cn/other.pdf' }), /用途或主机/)
  const held = edits.find(e => e.beforeSha256)
  assert.throws(() => apply({ ...held, beforeSha256: '0'.repeat(64) }), /原地址变化/)
})

test('手册和产品页的校订分别控制标签与跳转，CSV 同步采用生效值', () => {
  for (const slug of ['lga1700','am5','lga1851']) {
    const data = JSON.parse(buildData(slug))
    const entries = read('platforms/' + slug + '/overrides').edits
    for (const e of entries.filter(e => e.type && /^(manual_en|manual_zh_cn|product_page)$/.test(e.key))) {
      const d = project(data, e.profile)
      const f = d.fields.find(f => f.key === e.key)
      const b = d.boards.find(b => b.id === e.id)
      const target = b.links[e.key].url
      const output = csv([b], [f], d.source)
      if (e.type === 'fill') assert.equal(target, e.evidence)
      if (e.after.startsWith('https://')) {
        assert.equal(target, e.after)
        assert.equal(val(b, e.key), e.label ?? e.before ?? (e.key === 'manual_en' ? '英文手册' : '简体中文手册'))
      } else {
        assert.equal(val(b, e.key), e.after)
        assert(output.includes(e.after))
        if (e.link) {
          assert.deepEqual(b.links[e.key], { url: e.link, source: 'review' })
          assert.equal(b.edits[e.key].evidence, e.link)
          assert.equal(b.edits[e.key].changed, true)
        } else if (e.type === 'error') assert.equal(b.links[e.key].source, 'relation')
      }
      assert(output.includes(target))
    }
  }
})

test('同一手册前后两次核准的标签和跳转只生成一条校订', () => {
  const { edits } = read('platforms/lga1700/overrides')
  const cases = [
    ['lga1700-000033', 'manual_zh_cn', '第一版 2023年10月 C22500', /华硕手册封面或版权页/, 'C22500_'],
    ['lga1700-000070', 'manual_en', 'First Edition Sep 2021 E18785', /MAXIMUS Z690 APEX/, 'E18785_'],
    ['lga1700-000070', 'manual_zh_cn', '第一版 2022年7月 C20536', /MAXIMUS Z690 APEX/, 'C20536_'],
  ]
  for (const [id, key, label, reason, number] of cases) {
    const entries = edits.filter(e => e.id === id && e.key === key)
    assert.equal(entries.length, 1)
    const [e] = entries
    assert.equal(e.after, label)
    assert.match(e.reason, reason)
    assert(new URL(e.link).pathname.split('/').pop().startsWith(number))
    assert.equal(e.link, e.evidence)
  }
})

test('保留标签的校订必须明确提供替代地址，依据须与手册一致', () => {
  const field = { key: 'manual_en', role: 'reference' }
  const link = 'https://dlcdnets.asus.com/new.pdf'
  const old = 'https://dlcdnets.asus.com/old.pdf'
  const edit = { id: 'lga1700-000003', key: field.key, type: 'error', before: '英文手册', after: '英文手册',
    link, evidence: link, reason: '原地址已失效，改用厂商同名手册。', confidence: 'confirmed', reviewed: '2026-12-25' }
  const apply = e => {
    const b = { id: edit.id, raw: { manual_en: edit.before }, links: { manual_en: { url: old } }, issues: {} }
    applyReviewed(b, field, e, url => assert.equal(url, link))
    return b
  }
  const b = apply(edit)
  assert.equal(val(b, field.key), edit.before)
  assert.equal(b.links.manual_en.url, link)
  const noLink = { ...edit }
  delete noLink.link
  assert.throws(() => apply(noLink), /校订值未变化/)
  assert.throws(() => apply({ ...edit, link: old, evidence: old }), /跳转未变化/)
  assert.throws(() => apply({ ...edit, evidence: old }), /新地址本身/)
  assert.throws(() => apply({ ...edit, after: link }), /文字标签/)
  assert.throws(() => apply({ ...edit, link: link + '.html', evidence: link + '.html' }), /手册原件/)
})

test('LGA1851 厂商记录的补充进入检索、筛选、计数与导出，原始记录保留空值', () => {
  const d = JSON.parse(buildData('lga1851'))
  const { query, fields, byId } = engine(d)
  assert.deepEqual(query(initial()).counts.wifi, { none: 88, optional: 64, onboard: 199, unknown: 4, versions: 21 })
  const b = byId.get('lga1851-000070')
  assert.equal(b.raw.spdif, null)
  assert(query({ ...initial(), q: '板载输出接针' }).result.includes(b))
  assert.match(csv([b], [fields.get('spdif')], d.source), /板载输出接针.*SPDIF_OUT/)
  const noWifi = query({ ...initial(), filters: { wifi: ['none'] } }).result
  assert.equal(noWifi.filter(b => b.raw.wifi === null && !b.external?.wifi).length, 39)
  assert.deepEqual(byId.get('lga1851-000296').normalized.rear_usb_total, { a: 9, c: 2 })
  assert.equal(byId.get('lga1851-000315').normalized.rear_usb_total, undefined)
})

test('存疑的值不对外提供，只写明原因，型号照常显示', () => {
  let left = 0
  for (const slug of ['am5','lga1700']) {
    const data = JSON.parse(buildData(slug))
    const views = data.profiles ? Object.keys(data.profiles).map(p => project(data, p)) : [data]
    for (const d of views) for (const b of d.boards) for (const [key, reason] of Object.entries(b.issues)) {
      const f = d.fields.find(f => f.key === key)
      if (!f) continue // 没有表头的辅助列本来就不展示
      left++
      const output = csv([b], [f], d.source)
      assert(output.includes(reason))
      if (key === 'model') { assert.equal(val(b, key), b.raw.model); continue }
      assert.equal(val(b, key), null)
      if (b.raw[key] !== null) {
        assert(output.includes('存疑，仅供参考'))
        assert(!output.includes(String(b.raw[key])))
      }
      // 参与筛选的参数不能带着存疑的值
      assert(f.role === 'reference' || b.raw[key] === null, b.id + ' ' + key)
    }
  }
  assert(left > 0)
})

test('核实无误的条目去掉疑点，不改数值', () => {
  const b = () => ({id:'am5-000001', raw:{displayport:'X'}, links:{}, issues:{displayport:'两表不同'}})
  const e = {id:'am5-000001', key:'displayport', type:'verified', before:'X', after:'X', reason:'官方清单', evidence:'https://example.org/',
    confidence:'confirmed', reviewed:'2026-12-27'}
  const field = {key:'displayport', role:'value'}, one = b()
  applyReviewed(one, field, e, () => {})
  assert.deepEqual(one.issues, {})
  assert.equal(one.edits.displayport.changed, false)
  assert.throws(() => applyReviewed(b(), field, {...e, after:'1'}, () => {}), /不能改值/)
  assert.throws(() => applyReviewed(b(), field, {...e, type:'error'}, () => {}), /未变化/)
})
