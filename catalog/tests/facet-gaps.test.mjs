import test from 'node:test'
import assert from 'node:assert/strict'
import { check, gaps, slugs } from '../tools/facet-gaps.mjs'
import { filterFields } from '../tools/filter-fields.mjs'

// 补录新主板后先看这里：筛选条件用到的参数要么有结论，要么登记原因。
for (const slug of slugs) test(slug + ' 筛选条件用到的参数都有结论或登记了原因', () => {
  const { missing, stale } = check(slug)
  assert.deepEqual(missing.map(g => [g.id, g.model, g.key].join(' ')), [], '先查资料补上，查不到的登记到 facts/unconfirmed.json')
  assert.deepEqual(stale, [], '已有结论的编号要从 facts/unconfirmed.json 删掉')
})

test('没登记的缺项和过期的登记都会被发现', () => {
  const [g] = gaps('am5')
  if (g) assert(check('am5', {}).missing.some(x => x.id === g.id && x.key === g.key))
  assert.deepEqual(check('am5', { wifi: [{ reason: '测试', ids: [999999] }] }).stale, ['am5-999999 wifi'])
  assert.throws(() => check('am5', { wifi: [{ reason: '', ids: [1] }] }), /没有写原因/)
  for (const k of ['processor', 'wifi', 'lan', 'pcie5', 'usb4', 'm2Min', 'sataMin', 'x16Min', 'fullMin', 'slotsMin', 'channels', 'module', 'bmc']) assert(filterFields[k], k)
})
