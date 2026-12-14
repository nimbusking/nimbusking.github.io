import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { buildData, read, root, sha } from '../tools/data.mjs'
import { applyEdits, buildAM5, normalizeAM5 } from '../tools/am5-data.mjs'

const folder = 'platforms/am5/'
const get = name => read(folder + name)
const data = JSON.parse(buildData('am5'))
const at = (profile, row) => data.boards.find(b => b.profile === profile && b.row === row)
const r = row => at('raphael', row)

test('工作簿审批和永久身份复核不依赖原件', () => {
  assert.equal(sha(buildData('lga1700',true,new Map(),'remote')),
    '03a1af6c83afb31299afc57d48690b962523383e3c67481e05b445855a16af7b')
  const fingerprint = key => sha(readFileSync(root + folder + key + '.json'))
  for (const [file, patch] of [
    ['source', s => s.rows[0].raw.model = '更名'],
    ['identities', s => s.items[149].keys = s.items[0].keys],
    ['identities', s => s.items[0].active = false],
    ['review', s => s.fields = 'f'.repeat(64)],
    ['review', s => s.baseline = 'f'.repeat(64)],
    ['overrides', s => s.sha256 = 'f'.repeat(64)],
    ['held-links', s => delete s['raphael!BW58']],
  ]) {
    const patched = key => {
      const obj = get(key)
      if (key === file) patch(obj)
      return obj
    }
    assert.throws(() => buildAM5(patched, data.name, sha, false, fingerprint), undefined, file)
  }
  assert.equal(r(12).id, 'am5-000001')
  assert.equal(at('phoenix1', 12).id, 'am5-000150')
  assert.equal(at('phoenix2', 106).id, 'am5-000339')
})

test('数量和阈值严格区分板载、背面、扩展卡和未知', () => {
  assert.deepEqual(r(12).normalized.m2_count, { value: 5, status: 'conditional', withCard: 7 })
  assert.deepEqual(r(14).normalized.m2_count, { value: 5, status: 'conditional', slimSas: 1 })
  assert.deepEqual(r(52).normalized.sata_count, { value: null, status: 'unknown', onCard: 2 })
  assert.deepEqual(r(12).normalized.rear_usb_total, { a:8, c:7 })
  for (const n of [137,143]) assert.equal(r(n).normalized.pcb_layers.value, null)
  const sample = patch => normalizeAM5({ ...r(12).raw, ...patch }, data.aliases)
  assert.deepEqual(sample({ sata_count:'4x back' }).sata_count, { value:4, status:'conditional', back:true })
  for (const value of ['4x?', '5x or 7x', 'TBD 4', 'X', '-', null]) {
    assert.equal(sample({ m2_count:value }).m2_count.value, null)
    assert.equal(sample({ pcie_x16_count:value }).pcie_x16_count.value, null)
  }
  assert.equal(sample({ rear_usb_c: 'X', front_usb_c: '2xUSB4' }).usb4, 'unlisted')
  assert.equal(sample({ rear_usb_c: 'USB4?' }).usb4, 'unknown')
  assert.equal(sample({ rear_usb_c: '1x20G\n2xUSB4*' }).usb4, 'listed')
  assert.equal(sample({ bclk_generator: 'Maybe\nYES' }).bclk, 'unknown')
  assert.equal(sample({ wifi:'OPT\nWi-Fi 7' }).wifi, 'optional')
  assert.equal(sample({ wifi:'2 versions\nWi-Fi 7' }).wifi, 'versions')
  assert.equal(sample({ wifi:'-' }).wifi, 'unknown')
  assert.equal(r(64).normalized.usb4, 'listed')
  assert.match(r(64).notes.rear_usb_c[0].text, /M2_2/)
  assert.equal(r(79).normalized.chipset, 'B650E/X870')
  assert.equal(at('phoenix1',52).raw.wifi, '2 versions')
  assert.equal(at('phoenix2',52).raw.wifi, '3 versions')
  assert.equal(data.profiles.phoenix2.headers.displayport, undefined)
})

test('审核决定可追溯到表、单元格、ID 和用途，外链校订检查旧目标摘要', () => {
  const held = get('held-links')
  assert.equal(Object.keys(held).length, 42)
  assert.equal(data.boards.reduce((sum,b) => sum + Object.keys(b.links).length, 0), 979)
  assert(!/spm_id_from|vd_source|http:\/\/|file:\/\//.test(JSON.stringify(data)))
  for (const [addr, item] of Object.entries(held)) {
    const [p, cell] = addr.split('!')
    const [, col, row] = cell.match(/^([A-Z]+)(\d+)$/)
    const f = data.layouts[data.profiles[p].layout].find(f => f.col === col)
    assert.equal(at(p,+row).issues[f.key], item.reason)
    assert(!at(p,+row).links[f.key])
  }
  const one = r(20)
  const edit = {
    profile:one.profile, id:one.id, cell:'BW20', key:'product_page', beforeSha256:held['raphael!BW20'].sha256,
    after:'https://www.gigabyte.cn/test', evidence:'https://www.gigabyte.cn/evidence',
    reason:'离线测试', confidence:'confirmed',
  }
  const check = patch => {
    const b = structuredClone(one)
    applyEdits([{ ...edit, ...patch }], new Map([[one.id, b]]), data.layouts, data.profiles, data.hosts, held)
    return b
  }
  assert.equal(check({}).links.product_page.url, edit.after)
  assert.equal(check({}).issues.product_page, undefined)
  for (const invalid of [
    { beforeSha256:'0'.repeat(64) }, { cell:'BW21' }, { profile:'phoenix1' },
    { after:'http://www.gigabyte.cn/test' }, { after:'https://www.bilibili.com/video/BV12345/' },
    { cell:'D20', key:'model', before:'原型号不符' },
  ]) assert.throws(() => check(invalid))
})

test('AM5 审核报告与当前输入一致', async () => {
  const { report } = await import('../tools/am5-report.mjs')
  assert.equal(readFileSync(root + 'AM5_CORRECTIONS.md', 'utf8'), report())
})
