import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildData } from '../tools/data.mjs'

test('标为图片检索不到的型号都存在，且确实缺图', () => {
  const { ids } = JSON.parse(readFileSync(new URL('../src/no-image.json', import.meta.url)))
  for (const [slug, list] of Object.entries(ids)) {
    assert.equal(new Set(list).size, list.length)
    if (slug === 'x99') continue
    const boards = new Map(JSON.parse(buildData(slug, true, new Map(), 'remote')).boards.map(b => [b.id, b]))
    for (const n of list) {
      const b = boards.get(slug + '-' + String(n).padStart(6, '0'))
      assert(b && !(b.media?.board && b.media?.rear_io), slug + ' ' + n)
      // 只查到旧产品页的型号另有说明，不重复标注。
      assert(!b.limited)
    }
  }
})
