import assert from 'node:assert/strict'
import { test } from 'node:test'
import { valid } from '../src/catalog.ts'
import { buildData, read } from '../tools/data.mjs'

for (const platform of ['lga1700', 'am5']) {
  test(platform + ' 复核主机仅授权校订后的对应资料链接', () => {
    const data = valid(JSON.parse(buildData(platform)), platform)
    assert.deepEqual(data.hosts, read('platforms/' + platform + '/baseline').hosts)
    const denied = (row, mutate) => {
      const patch = structuredClone(row)
      mutate(patch)
      const boards = data.boards.map(b => b === row ? patch : b)
      assert.throws(() => valid({ ...data, boards }, platform), /链接异常|资料链接/)
    }
    for (const host of ['www.biostar-europe.com', 'cdn-g.nzxt.com']) {
      const row = data.boards.find(b => b.links.manual_en && new URL(b.links.manual_en.url).host === host)
      assert.equal(row.links.manual_en.source, 'review')
      denied(row, b => b.links.manual_en.source = 'relation')
      denied(row, b => delete b.edits.manual_en)
      denied(row, b => b.links.manual_en.url = 'http://' + host + '/manual.pdf')
      denied(row, b => b.links.manual_en.url = 'https://' + host + '.example/manual.pdf')
      denied(row, b => b.edits.manual_en.evidence = 'https://' + host + '.example/manual.pdf')
      denied(row, b => {
        b.links.product_page = b.links.manual_en
        b.edits.product_page = b.edits.manual_en
      })
      denied(row, b => b.links.manual_en.url = 'https://support.nzxt.com/manual.pdf')
    }
    if (platform === 'lga1700') {
      const row = data.boards.find(b => b.id === 'lga1700-000207')
      assert.equal(new URL(row.links.product_page.url).host, 'support.nzxt.com')
      denied(row, b => b.links.product_page.source = 'relation')
    }
  })
}
