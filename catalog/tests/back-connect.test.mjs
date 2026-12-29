import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildData } from '../tools/data.mjs'
import { engine, initial, encode, project } from '../src/catalog.ts'
import ids from '../src/back-connect.json' with { type: 'json' }

const load = (slug, cpu) => project(JSON.parse(buildData(slug, true, new Map(), 'remote')), cpu)
const name = /BTF|\bPZ\b|PROJECT ZERO|STEALTH|YTX|DIY-APE|B650M Ape/i

for (const [slug, cpu, total] of [
  ['am5', 'raphael', 17], ['am5', 'phoenix1', 17], ['am5', 'phoenix2', 17],
  ['lga1700', undefined, 10], ['lga1851', undefined, 2],
]) test([slug, cpu].filter(Boolean).join(' ') + ' 背插筛选、搜索、计数和分享链接', () => {
  const data = load(slug, cpu), api = engine(data)
  const state = { ...initial(cpu), filters: { btf: ['yes'] } }
  const { result } = api.query(state)
  assert.equal(result.length, total)
  assert(result.every(b => name.test(b.raw.model)))
  // 新增型号若用了这些系列名，必须先核对再决定是否列入名单。
  assert.deepEqual(new Set(result), new Set(data.boards.filter(b => name.test(b.raw.model))))
  assert.equal(api.query(initial(cpu)).counts.btf.yes, total)
  assert.deepEqual(api.options.btf, ['yes'])
  assert.equal(api.label('btf', 'yes'), '背插')
  assert.deepEqual(new Set(api.query({ ...initial(cpu), q: '背插' }).result), new Set(result))
  const back = api.decode(new URLSearchParams(encode(state, 'x')), 'x', assert.fail)
  assert.deepEqual(back.filters.btf, ['yes'])
})

test('铭瑄 BKB 只把显卡插槽移到背面，不算背插；没有背插型号的平台不显示该条件', () => {
  for (const [slug, cpu] of [['am5', 'raphael'], ['lga1700']]) {
    const bkb = load(slug, cpu).boards.filter(b => /BKB/.test(b.raw.model))
    assert.equal(bkb.length, 1)
    assert(!ids[slug].includes(+bkb[0].id.slice(-6)))
  }
  for (const slug of ['am4', 'lga1200', 'lga1151-300'])
    assert.deepEqual(engine(load(slug)).options.btf, [])
})
