import assert from 'node:assert/strict'
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
import { digest, repo, base, images, objects, bytes, verifySources, readSource, checkReceipt } from './plan.mjs'
import { storeImages, verifyPublic } from './transfer.mjs'

const env = process.env
const auth = {}
for (const key of ['R2_ACCOUNT_ID','R2_ACCESS_KEY_ID','R2_SECRET_ACCESS_KEY']) {
  auth[key] = env[key]
  delete env[key]
}
const command = process.argv[2]
const git = (...args) => execFileSync('git', args, { encoding:'utf8', env:{ PATH:env.PATH } }).trim()
const flags = { run:Number(env.GITHUB_RUN_ID), attempt:Number(env.GITHUB_RUN_ATTEMPT), commit:env.GITHUB_SHA }
const pilot = ['gif','webp','png','jpg'].map(ext =>
  objects.filter(o => o.ext === ext).sort((a,b) => b.bytes-a.bytes)[0]).filter(Boolean)
const rest = objects.filter(o => !pilot.includes(o))

function trusted() {
  assert(env.GITHUB_REPOSITORY === repo && env.GITHUB_REF === 'refs/heads/main' &&
    env.GITHUB_EVENT_NAME === 'workflow_dispatch' &&
    env.GITHUB_WORKFLOW_REF === repo+'/.github/workflows/post-media-publish.yml@refs/heads/main')
  assert(['publish','recheck'].includes(env.MODE))
  assert.equal(env.CONFIRM, digest, '清单已变化')
  assert.equal(env.EXPECTED_COMMIT, flags.commit, '主线已更新')
  assert.equal(git('rev-parse','HEAD'), flags.commit)
  assert.equal(git('ls-remote','https://github.com/'+repo+'.git','refs/heads/main').split('\t')[0],flags.commit)
}
function progress(event) {
  fs.appendFileSync('post-report/'+command+'.ndjson',JSON.stringify(event)+'\n')
}
async function main() {
  verifySources({ requireFiles: !['plan', 'public'].includes(command) })
  console.log({ plan:digest, images:images.length, objects:objects.length, bytes, pilot:pilot.length })
  if (command === 'plan') return
  const online = command !== 'public'
  if (online) trusted()
  fs.mkdirSync('post-report',{recursive:true})
  const options = { onProgress:progress }
  if (command === 'store-pilot' || command === 'store-rest') {
    const targets = command === 'store-pilot' ? pilot : rest
    const results = targets.length ? await storeImages(targets,{
      ...options, env:auth, readSource, verifyOnly:env.MODE === 'recheck',
    }) : []
    assert.deepEqual(results.map(v => v.sha256),targets.map(o => o.sha256))
    console.log({checked:results.length, created:results.filter(v => v.created).length})
    return
  }
  assert(['check-pilot','verify','public'].includes(command))
  const targets = command === 'check-pilot' ? pilot : objects
  const verified = await verifyPublic(targets,options)
  assert(verified.every(o => o.status === 200))
  assert.deepEqual(verified.map(o => o.sha256), targets.map(o => o.sha256))
  console.log('公开图片逐字节核对通过',targets.length)
  if (command === 'verify') {
    trusted()
    const receipt = {version:1, repo, base, plan:digest, ...flags, bytes,
      verifiedAt:new Date().toISOString(),verified:verified.map(o => o.sha256)}
    checkReceipt(receipt,true)
    fs.writeFileSync('post-report/receipt.json',JSON.stringify(receipt,null,2)+'\n',{flag:'wx'})
  }
}
await main()
