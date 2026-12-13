import fs from 'node:fs'
import assert from 'node:assert/strict'
import { hash, folder, regular } from './plan.mjs'
import { prepare } from './delivery.mjs'

const receipt = regular(folder+'receipt.json')
const policy = JSON.parse(regular(folder+'release.json'))
assert.equal(policy.delivery,'remote')
assert.equal(policy.receipt,hash(receipt))
const report = prepare(process.argv[2],process.argv[3],JSON.parse(receipt),{strict:process.argv[4] === '--strict'})
console.log('文章图发布结果',JSON.stringify(report))
if (process.argv[4] === '--strict') {
  assert.equal(report.retired,625)
  assert.equal(report.removed,231427031)
  assert.equal(report.links,1325)
  assert.equal(report.repairs,11)
}
