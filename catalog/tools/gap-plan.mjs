// Offline candidate only. Existing full images are covered by pinned receipts.
// All newly referenced files must be present locally, even when an old digest matches.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { read, root, sha } from './data.mjs'
import { checkPlatform, localPlan } from './media-bindings.mjs'
import { registry, digest, regular } from './media-plan.mjs'
import { inspectWebp } from './media-transfer.mjs'

const old = read('release')
for (const slug of ['lga1700', 'am5', 'lga1851']) {
  const binding = old.bindings[slug]
  const original = checkPlatform(slug, old.delivery[slug], binding)
  const reg = registry([slug], binding.receiptSha256, { added: true, staged: true })
  const photos = read('platforms/' + slug + '/added/media')
  const expected = new Set(photos.map((p) => p.large.sha256))
  assert(expected.size && reg.refs.length > original.refs.length)
  assert.deepEqual(new Set(reg.localObjects.map((o) => o.sha256)), expected)
  const queue = reg.localObjects.slice()
  await Promise.all(
    Array.from({ length: 5 }, async () => {
      while (queue.length) {
        const o = queue.pop()
        await inspectWebp(reg.readSource(o), o)
      }
    }),
  )
  const plan = localPlan(reg, slug, sha(regular('release.json')))
  const summary = {
    plan,
    digest: digest(plan),
    local: expected.size,
    bytes: reg.localObjects.reduce((n, o) => n + o.bytes, 0),
  }
  fs.writeFileSync(root + '.work/gap/' + slug + '-plan.json', JSON.stringify(summary, null, 2))
  console.log(slug, plan.expectedReferences, plan.expectedObjects, summary.local, summary.bytes, summary.digest)
}
