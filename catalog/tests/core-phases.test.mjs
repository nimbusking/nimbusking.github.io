import test from 'node:test'
import assert from 'node:assert/strict'
import { buildData, platforms } from '../tools/data.mjs'
import { corePhases, encode, engine, initial, project, val } from '../src/catalog.ts'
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

// 独立按公开分项和原表核心栏推算期望值，不调用被测的 corePhases。
function expectedCore(b) {
  const total = String(val(b, 'actual_phases'))
  if (total.includes('+')) return Number(total.split('+')[0])
  const core = String(val(b, 'vcore_phases') ?? '').trim()
  if (core === '' || core === 'TBD') return null
  assert.match(core, /^(?:\d+|\[\d+(?:x\d+)?\])$/, b.id)
  return core.replace(/[\[\]]/g, '').split('x').map(Number).reduce((a,b) => a*b)
}

for (const [slug, cpu] of [['lga1700'], ['am5', 'raphael'], ['am5', 'phoenix1'], ['am5', 'phoenix2']]) {
  test([slug, cpu, '逐档核对核心供电、品牌交集、未确认数及分享链接'].filter(Boolean).join(' '), () => {
    const data = project(JSON.parse(buildData(slug)), cpu)
    const api = engine(data)
    const values = new Map(data.boards.map(b => [b.id, expectedCore(b)]))
    const levels = [...new Set(values.values())].filter(n => n !== null).sort((a,b) => a-b).map(String)
    assert.deepEqual(api.options.coreMin, levels)
    for (const brand of [undefined, 'asus', 'msi']) {
      const boards = data.boards.filter(b => !brand || b.normalized.brand === brand)
      const missing = boards.filter(b => values.get(b.id) === null).length
      for (const level of levels) {
        const state = { ...initial(cpu), filters: { coreMin: [level], ...(brand && { brand: [brand] }) } }
        const decoded = api.decode(new URLSearchParams(encode(state, 'r')), 'r', assert.fail)
        assert.deepEqual(decoded.filters, state.filters)
        const { result, counts, noCore } = api.query(decoded)
        assert.deepEqual(result.map(b => b.id), boards.filter(b => values.get(b.id) >= +level).map(b => b.id))
        assert.equal(noCore, missing)
        for (const other of levels)
          assert.equal(counts.coreMin[other] ?? 0, boards.filter(b => values.get(b.id) >= +other).length)
      }
    }
    if (!cpu) {
      const b = api.byId.get('lga1700-000391')
      assert.equal(corePhases(b), 14)
      assert.equal(val(b, 'vcore_phases').trim(), '[8x2]')
      assert(!api.query({ ...initial(), filters: { coreMin: ['16'] } }).result.includes(b))
      assert.equal(corePhases(api.byId.get('lga1700-000004')), 10)
      // 昂达 B660M 的拆解仅对应 Rev. 1.0，不能把同名 Rev. 2.0 的 8 相总数当成核心相数。
      const first = api.byId.get('lga1700-000868'), second = api.byId.get('lga1700-000870')
      assert.equal(val(first, 'actual_phases'), '6+1+1')
      assert.equal(val(second, 'actual_phases'), '8 相')
      assert.equal(corePhases(second), null)
      const at = n => api.query({ ...initial(), filters: { coreMin: [n] } }).result
      assert(at('6').includes(first) && !at('8').includes(first))
      assert(!at('6').includes(second))
    } else {
      const id = { raphael: '000114', phoenix1: '000221', phoenix2: '000316' }[cpu]
      const b = api.byId.get('am5-' + id)
      assert.equal(val(b, 'actual_phases'), '6+2+1')
      assert.equal(corePhases(b), 6)
    }
  })
}
