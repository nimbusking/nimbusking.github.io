import test from 'node:test'
import assert from 'node:assert/strict'
import { buildData, platforms } from '../tools/data.mjs'
import { corePhases, encode, engine, initial, project } from '../src/catalog.ts'
import { info } from '../src/platforms.ts'

const board = (actual_phases, vcore_phases = null) => ({ raw: { actual_phases, vcore_phases }, notes: {}, issues: {}, links: {} })
const open = slug => engine(project(JSON.parse(buildData(slug)), info[slug].profile))

test('核心相数按标称计算，单个总数不采用', () => {
  for (const [total, core, n] of [
    ['16+2+1', null, 16], ['16+2', '[8]', 16], ['6+2', '12（6+6 并联）', 12], ['12+2', '4（每相三组）', 12], ['8+1+1+1（直出）', null, 8], ['8', null, null], [8, null, null],
    ['8', '4', 4], ['TBD', '    [4x3]', 12], [null, '[8+8]', 16], [null, '12（6 相倍相）', 12], [null, '8+4 组供电模组', 8],
    [null, '11 路 PWM 控制 22 组功率级（Teamed）', 22], [null, '三相固态供电', 3], ['TBD', 'TBD', null], [null, null, null],
  ]) assert.equal(corePhases(board(total, core)), n, total + ' / ' + core)
})
test('核心供电筛选只列有值的型号，款数与说明一致', () => {
  const api = open('am5'), data = project(JSON.parse(buildData('am5')), info.am5.profile)
  const known = data.boards.filter(b => corePhases(b) !== null), at = n => known.filter(b => corePhases(b) >= n)
  const state = n => ({ ...initial(info.am5.profile), filters: n ? { coreMin: [n] } : {} })
  assert.deepEqual(api.options.coreMin, [...new Set(known.map(corePhases))].sort((a, b) => a - b).map(String))
  for (const n of api.options.coreMin) {
    const q = api.query(state(n))
    assert.deepEqual(q.result.map(b => b.id), at(+n).map(b => b.id))
    assert.equal(q.counts.coreMin[n], q.result.length)
    assert.equal(q.noCore, data.boards.length - known.length)
  }
  assert.equal(api.query(state()).result.length, data.boards.length)
  assert.equal(api.query(state()).noCore, 0)
  assert.equal(api.label('coreMin', '16'), '核心供电 ≥ 16 相')
  assert.deepEqual(api.decode(new URLSearchParams(encode(state('16'), 'r')), 'r', assert.fail).filters, { coreMin: ['16'] })
  assert.deepEqual(api.decode(new URLSearchParams('v=1&coreMin=17'), '', assert.fail).filters, {})
})
test('资料太少的平台不显示核心供电筛选', () => {
  for (const slug of Object.keys(platforms))
    assert.equal(!!open(slug).options.coreMin?.length, ['am5', 'am4', 'lga1851', 'lga1700', 'lga1200', 'lga1155'].includes(slug), slug)
})
