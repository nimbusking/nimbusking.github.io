import assert from 'node:assert/strict'
import test from 'node:test'
import { check, count, page, row, stop, upcoming } from '../tools/upcoming.mjs'
import { info } from '../src/platforms.ts'

test('预告名单型号不重复、都有来源，正式收录后不能再留', () => {
  check()
  assert.equal(count,28)
  assert.deepEqual(upcoming.brands.map(b => [b.brand,b.boards.length]),
    [['华硕',2],['微星',4],['技嘉',5],['华擎',12],['铭瑄',5],['七彩虹',0]])
  const change = f => { const d = structuredClone(upcoming); f(d); return () => check(d) }
  assert.throws(change(d => { d.brands[0].boards.push(d.brands[1].boards[0]) }),/重复/)
  assert.throws(change(d => { d.brands[0].boards[0].source = 'http://example.com' }))
  assert.throws(change(d => { d.brands[0].boards[0].form = 'XL' }),/板型/)
  assert.throws(change(d => { d.slug = Object.keys(info)[0] }),/已正式收录/)
})

test('预告页列出全部型号并说明待收录，首页标明暂列且不计入总数', () => {
  const { groups } = page()
  for (const b of upcoming.brands.flatMap(b => b.boards)) assert(groups.includes('<th scope="row">' + b.model + '<'), b.model)
  assert.equal(groups.match(/>报道<\/a>/g).length,count + 1)
  assert.match(row(),/2027 年（暂列）/)
  assert.match(stop(),/<time datetime="2027">2027<small>\(暂列\)/)
  // 首页合计按 <b> 累加，预告数量不能用它。
  assert.doesNotMatch(row() + stop(),/<b>/)
})
