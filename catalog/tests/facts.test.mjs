import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { buildData, buildOriginal, read, root } from '../tools/data.mjs'
import { pageData } from '../hedt/data.mjs'
import { info } from '../src/platforms.ts'
import { info as hedt } from '../hedt/src/platforms.ts'
import { bases, val } from '../src/catalog.ts'
import { dropStale } from '../tools/facts.mjs'

const has = slug => existsSync(root + 'facts/' + slug + '.json')
for (const slug of [...Object.keys(info), ...Object.keys(hedt)].filter(has)) test(slug + ' 补查的筛选参数有依据，只填空白和没写清的格子', () => {
  const list = read('facts/' + slug), seen = new Set()
  const data = Object.hasOwn(hedt, slug) ? pageData(slug) : JSON.parse(buildData(slug))
  const boards = new Map(data.boards.map(b => [b.id, b]))
  const old = Object.hasOwn(hedt, slug) ? null : new Map(JSON.parse(buildOriginal(slug)).boards.map(b => [b.id, b]))
  for (const f of list) {
    const at = f.id + ' ' + f.key, b = boards.get(f.id)
    assert(!seen.has(at), '重复 ' + at)
    seen.add(at)
    assert(f.quote.trim() && f.source.trim() && Object.hasOwn(bases, f.basis) && /^https?:\/\//.test(f.url) && /^\d{4}-\d\d-\d\d$/.test(f.reviewed), at)
    if (f.key.startsWith('cpu.')) {
      const series = f.key.slice(4)
      assert.equal(b.cpu[series], f.value, at)
      assert(b.cpuFacts.some(x => x.series.includes(series) && x.url === f.url && x.note === f.note), at)
      // 第三方资料只能证明能用，不能证明不能用。
      if (f.value === 'no') assert.equal(f.basis, 'official', at)
      if (old) assert.equal(old.get(f.id).cpu[series], 'unknown', at)
    } else {
      assert.equal(val(b, f.key), f.value, at)
      assert.equal(b.external[f.key].before ?? null, (b.edits?.[f.key] ? b.edits[f.key].value : b.raw[f.key]) ?? null, at)
    }
  }
})

test('旧批注里被新结论取代的“某代未确认”不再显示，其余说明保留', () => {
  assert.equal(dropStale('3000G 需 1006。1000、2000、2000G 系列未确认。'), '3000G 需 1006。')
  assert.equal(dropStale('支持第 6、7 代，第 8、9 代未确认。'), '支持第 6、7 代。')
  assert.equal(dropStale('6、7、8、9 代未确认。'), '')
  assert.equal(dropStale('锐龙 5000G 最低 BIOS 未确认。'), '锐龙 5000G 最低 BIOS 未确认。')
})
