// Commands run from the trusted checkout. No upload on npm build, release or PR.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { root, read, sha } from './data.mjs'
import { repo, checkStage } from './media-gates.mjs'
import { registry, digest, regular, canonical, makePlan, receiptHeader, checkReceipt, verifyBinding, policy } from './media-plan.mjs'
import { inspectWebp, uploadObjects, verifyPublic } from './media-transfer.mjs'

const env = process.env
const credentials = { R2_ACCESS_KEY_ID:env.R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY:env.R2_SECRET_ACCESS_KEY }
delete env.R2_ACCESS_KEY_ID
delete env.R2_SECRET_ACCESS_KEY
const command = process.argv[2]
const folder = root + '.work/media-run/'
const localRelease = read('release')
const L = sha(regular('release.json'))
const git = (...args) => execFileSync('git',args,{cwd:root+'..',encoding:'utf8',maxBuffer:16e6}).trim()
const T = ['check','public'].includes(command) ? null : git('rev-parse','HEAD')
const C = env.MEDIA_INPUT_COMMIT || T
const mode = localRelease.delivery?.lga1700
const delivery = env.MEDIA_DELIVERY || (mode === 'remote' ? 'remote' : 'dual')
const phase = env.MEDIA_PHASE || 'plan'
const samples = ['2a2571a278603b5c3441c421','3faaeddb10ffa4b019160a73','5fe032ca7539ef8e7723b7b9','eac4a51d897e55fdf32797e6']

function trusted() {
  assert(env.GITHUB_REPOSITORY === repo && env.GITHUB_REF === 'refs/heads/main' &&
    env.GITHUB_EVENT_NAME === 'workflow_dispatch' && env.GITHUB_SHA === T &&
    env.GITHUB_WORKFLOW_REF === repo + '/.github/workflows/media-publish.yml@refs/heads/main',
  '只能在指定仓库的 main 手动运行')
  assert.equal(git('ls-remote','https://github.com/'+repo+'.git','refs/heads/main').split('\t')[0],T,'已有新版本，请重新规划')
}

function prepareInputs() {
  assert(/^[0-9a-f]{40}$/.test(C),'输入必须为完整提交 SHA')
  if (C === T) return
  const prior = policy()
  // Read only new blobs at explicitly allowed paths. Never check out a
  // candidate ref or use its dependencies, hooks, attributes or tooling.
  git('fetch','--no-tags','https://github.com/'+repo+'.git',C)
  assert.equal(git('merge-base',C,T),T,'候选必须基于当前 main')
  const diff = git('diff','--raw','--no-abbrev','--no-renames','-z',T,C,'--').split('\0')
  const blobs = []
  for (let i=0; i<diff.length-1; i+=2) {
    const m = /^:(?:100644|000000) 100644 [0-9a-f]{40} ([0-9a-f]{40}) [AM]$/.exec(diff[i])
    const file = diff[i+1]
    assert(m && (file === 'catalog/media/policy.json' ||
      /^catalog\/platforms\/lga1700\/(?:media\.json|overrides\.json|images\/[a-f0-9]{24}\.webp)$/.test(file)),
      '候选混入非审核输入或删除')
    blobs.push([file,m[1]])
  }
  for (const [file,blob] of blobs) {
    const bytes = execFileSync('git',['cat-file','blob',blob],{cwd:root,maxBuffer:16_777_216})
    if (file.endsWith('.webp')) {
      assert(file.endsWith('/'+sha(bytes).slice(0,24)+'.webp'))
      assert(!fs.existsSync(root+'../'+file), '同名内容不可覆盖')
    }
    fs.writeFileSync(root+'../'+file,bytes)
  }
  const next = policy()
  for (const key of ['revokedHashes','revokedRelations']) {
    assert(prior[key].every(x => next[key].includes(x)), '候选不得自行撤销禁用清单')
  }
  if (prior.legacy !== next.legacy) assert(delivery === 'remote' && localRelease.delivery?.lga1700 === 'dual', '退役前必须已发布双份版本')
}

function select(objects) {
  if (['plan','complete','recheck'].includes(phase)) return objects
  const pilot = objects.filter(o => samples.includes(o.sha256.slice(0,24)))
  assert(pilot.length === 4 && objects.length === 857,'试点分组仅适用于首批图集')
  const rest = objects.filter(o => !pilot.includes(o))
  if (phase === 'sample') return pilot
  if (phase === 'batch-100') return rest.slice(0,96)
  if (phase === 'batch-400') return rest.slice(96,396)
  if (phase === 'batch-857') return rest.slice(396)
  throw Error('不支持的阶段')
}

function output(name, value) {
  assert(/^[a-z0-9-]+$/.test(String(value)))
  if (env.GITHUB_OUTPUT) fs.appendFileSync(env.GITHUB_OUTPUT,name+'='+value+'\n')
}
function save(name, value) {
  fs.mkdirSync(folder,{recursive:true})
  fs.writeFileSync(folder+name,canonical(value))
}

async function inspect(reg, objects) {
  let next = 0
  const results = []
  const worker = async () => {
    while (next < objects.length) {
      const i = next++
      const obj = objects[i]
      results[i] = {...obj,...await inspectWebp(reg.readSource(obj),obj)}
    }
  }
  await Promise.all(Array.from({length:4},worker))
  return results
}

async function run() {
  const active = ['review','store','verify'].includes(command)
  if (active) {
    trusted()
    prepareInputs()
  }
  // Never synthesize upload inputs. Offline checks and a read-only public
  // verification can rely on the existing snapshot's pinned evidence.
  const archived = !active && mode === 'remote' && (command !== 'plan' || delivery === 'remote')
  const reg = registry(['lga1700'], archived ? localRelease.receiptSha256 : undefined)
  if (archived) verifyBinding(reg,localRelease,mode,false)
  if (command === 'check' || command === 'public') {
    if (command === 'public') {
      assert(['dual','remote'].includes(mode),'当前快照没有外部大图')
      if (!archived) verifyBinding(reg,localRelease,mode,false)
      await verifyPublic(reg.objects)
      console.log('公开域名全量复验通过',reg.objects.length)
      return
    }
    await inspect(reg,reg.localObjects)
    const objects = reg.objects
    console.log('核准大图',objects.length,'引用',reg.refs.length,'字节',objects.reduce((n,o)=>n+o.bytes,0),
      '含透明像素',objects.filter(o=>o.alpha).length,'本地解码',reg.localObjects.length,
      '仅验收据',objects.length - reg.localObjects.length)
    return
  }
  assert(active || command === 'plan','未知操作')
  if (!active) assert.equal(C,T,'本地只支持当前输入，指定提交请使用主线计划任务')
  const initial = !localRelease.receiptSha256
  if (active && initial && phase !== 'plan') {
    assert(C === T && delivery === 'dual' && reg.inputs.some(v => v.path === 'platforms/lga1700/media.json' &&
      v.sha256 === '9ba4cc044efcde0786d0f5481fff8b3f7c987019d7c1d4a4180bfe00b9ff4b5d'), '首期仅允许主线已冻结的 LGA1700 图集')
  }
  const plan = makePlan(reg,{toolCommit:T,inputCommit:C,parentReleaseSha256:L,delivery})
  const H = digest(plan)
  const objects = select(reg.objects)
  const amount = objects.reduce((sum,obj) => sum+obj.bytes,0)
  console.log({T,C,L,H,phase,delivery,objects:objects.length,bytes:amount,references:reg.refs.length})
  if (command === 'plan') return
  if (command === 'review') {
    if (phase !== 'plan' || env.MEDIA_CONFIRM) assert.equal(env.MEDIA_CONFIRM,H,'指定的计划摘要不符')
    // Only the two commit identifiers can differ from the reviewed pilot.
    const parent = initial && phase === 'batch-100' ? git('rev-parse',T+'^1') : null
    const parentPlan = parent && digest({...plan, toolCommit:parent, inputCommit:parent})
    await checkStage({phase, initial, id:env.MEDIA_PREVIOUS_RUN, head:T, plan:H, parent, parentPlan})
    const reviewed = await inspect(reg,objects)
    output('plan',H)
    const summary = ['## 图片任务计划', '', '提交 '+T, '输入 '+C, '前驱 '+L, '计划 '+H,
      '目标 '+plan.base, '阶段 '+phase+' / '+delivery+'，'+objects.length+' 个对象，共 '+amount+' 字节',
      '核对公开范围、前序阶段和费用。完整名单见计划工件。'].join('\n\n')
    fs.appendFileSync(env.GITHUB_STEP_SUMMARY,summary+'\n')
    save('review.json',{plan,phase,objects:reviewed,relations:reg.refs})
    return
  }
  assert(phase !== 'plan' && env.MEDIA_EXPECTED === H,'计划或审批摘要不符')
  const expanded = await inspect(reg,objects)
  fs.mkdirSync(folder,{recursive:true})
  const onProgress = entry => fs.appendFileSync(folder+'progress.ndjson',JSON.stringify(entry)+'\n')
  if (command === 'store') {
    const stored = await uploadObjects(expanded,{env:{...env,...credentials},readSource:reg.readSource,planSha256:H,onProgress,
      verifyOnly:phase === 'recheck' || (phase === 'complete' && !localRelease.receiptSha256)})
    assert(stored.every((o,i) => o.stored && o.sha256 === objects[i].sha256))
    console.log('已从 R2 逐项回读',stored.length,'新建',stored.filter(x => x.created).length)
    save('stored.json',{H,phase,hashes:stored.map(o => o.sha256)})
    return
  }
  const proof = JSON.parse(regular('.work/media-run/stored.json'))
  assert.deepEqual(proof,{H,phase,hashes:objects.map(o => o.sha256)})
  const results = await verifyPublic(expanded,{planSha256:H,onProgress})
  if (!['complete','recheck'].includes(phase)) {
    save('batch.json',{T,C,L,H,phase,verified:results.length,objects:results})
    console.log('分批通过，未生成可发布凭据',phase)
    return
  }
  const receipt = {...receiptHeader(plan),run:Number(env.GITHUB_RUN_ID),attempt:Number(env.GITHUB_RUN_ATTEMPT),
    verifiedAtUtc:new Date().toISOString(),objects:results.map(o => ({...o,storeVerified:true}))}
  checkReceipt(receipt,plan,reg.objects,true)
  const key = digest(receipt)
  for (const [name,file,value] of [['plans',H,plan],['receipts',key,receipt]]) {
    fs.mkdirSync(root+'media/'+name,{recursive:true})
    fs.writeFileSync(root+'media/'+name+'/'+file+'.json',canonical(value),{flag:'wx'})
  }
  execFileSync(process.execPath,['tools/release.mjs','--platform','lga1700','--media','approved',
    '--delivery',delivery,'--receipt',key],{cwd:root,stdio:'inherit'})
  execFileSync(process.execPath,['tools/release.mjs','--check'],{cwd:root,stdio:'inherit'})
  save('candidate.json',{T,C,L,H,receiptSha256:key,release:sha(regular('release.json')),delivery})
  output('receipt',key)
  output('plan',H)
  console.log('候选已重建，仅供审核',key)
}
await run()
