import fs from 'node:fs'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { checkReceipt, repo, regular, folder, hash } from './plan.mjs'

// New receipts need provenance and freshness. Ordinary article builds are offline.
const bytes = regular(folder+'receipt.json')
const r = JSON.parse(bytes)
checkReceipt(r,true)
assert.equal(r.commit,process.env.BASE)
assert.equal(hash(bytes), JSON.parse(regular(folder+'release.json')).receipt)
const gh = (...args) => execFileSync('gh',args,{encoding:'utf8'})
const data = JSON.parse(gh('api','repos/'+repo+'/actions/runs/'+r.run))
assert(data.head_repository.full_name === repo && data.repository.full_name === repo &&
  data.event === 'workflow_dispatch' && data.path === '.github/workflows/post-media-publish.yml' &&
  data.id === r.run && data.head_branch === 'main' && data.head_sha === r.commit &&
  data.conclusion === 'success' && data.run_attempt === r.attempt)
const out = fs.mkdtempSync(process.env.RUNNER_TEMP+'/post-proof-')
gh('run','download',String(r.run),'-R',repo,'-n','post-receipt-'+r.run+'-'+r.attempt,'-D',out)
assert(regular(out+'/receipt.json').equals(bytes),'收据与官方运行不符')
console.log('已核对 GitHub 运行与原始收据',r.run,r.attempt)
