import assert from 'node:assert/strict'
import test from 'node:test'
import { buildData, sha } from '../tools/data.mjs'
import { evidence, originalOverrides, registry, regular, verifyBinding } from '../tools/media-plan.mjs'
import { bindings, candidateBinding, checkLocal, checkPlatform, localPlan, localReceipt } from '../tools/media-bindings.mjs'
import { mediaTargets } from '../tools/media-publish.mjs'
import { isMediaAdapter } from '../tools/site-snapshot.mjs'
import { directoryEntry, shortcut } from '../tools/directory.mjs'

for (const [delivery,key,policy] of [
  ['remote','a918ebc2ea4d5ccb301b37a1371b85975fed6d98f62f7472477c0617197cc18b','98c50559'],
  ['dual','db09e97b502177d607bf113288abb3fe588e79aa4f3505ec4c59dfe560295c43','f526e865']
]) test('冻结的 Intel 单值证据只读兼容 ' + delivery, () => {
  const b = bindings({receiptSha256:key,delivery:{lga1700:delivery}}).lga1700
  const r = registry(['lga1700'],key)
  const plan = evidence('plans',b.planSha256)
  const input = path => plan.inputs.find(i=>i.path===path)
  assert.equal(input('platforms/index.json').bytes,113)
  assert.equal(input('platforms/index.json').sha256,'e52b0f856d180583cf91fd2163ac5041cdddbc9357fc547fb1f4ed8c3d2138f9')
  assert.equal(input('media/policy.json').sha256.slice(0,8),policy)
  assert.equal(verifyBinding(r,b,delivery,false).verifiedObjects,857)
  assert.equal(r.refs.length,954)
  assert.throws(()=>verifyBinding(r,b,delivery,true),/归档/)
  assert.throws(()=>candidateBinding(key,b.parentReleaseSha256))
  assert.throws(()=>checkPlatform('am5','remote',b))
  for (const changed of [{refs:r.refs.slice(1)},{objects:r.objects.slice(1)},{inputs:r.inputs.slice(1)}])
    assert.throws(()=>verifyBinding({...r,...changed},b,delivery,false))
})

test('增补的文字校订不影响图片收据，改动原有条目仍被拦截', () => {
  const plan = evidence('plans','a58d8283d44c815e79d847921a234a6bf4b46ab503b62777709793f19727d3b2')
  const locked = plan.inputs.find(i=>i.path==='platforms/lga1700/overrides.json').sha256
  const over = JSON.parse(regular('platforms/lga1700/overrides.json'))
  const hash = value => sha(originalOverrides(JSON.stringify(value)) + '\n')
  const later = over.edits.filter(e=>e.reviewed)
  assert(later.length >= 4 && later.every(e=>/^\d{4}-\d{2}-\d{2}$/.test(e.reviewed)))
  assert.equal(hash(over),locked)
  for (const change of [
    o=>o.edits.find(e=>!e.reviewed).after='X',
    o=>o.edits.find(e=>!e.reviewed).reviewed='2026-12-25',
    o=>o.edits.splice(o.edits.findIndex(e=>!e.reviewed),1),
    o=>delete o.edits.find(e=>e.reviewed).reviewed,
    o=>o.sha256='0'.repeat(64),
  ]) {
    const copy = structuredClone(over)
    change(copy)
    assert.notEqual(hash(copy),locked)
  }
})

test('新收据绑定完整对象、关系、平台、核验时窗、父清单和两端结果', () => {
  const parent = sha('reviewed parent')
  const reg = {refs:[{slug:'am5',profile:'phoenix2',target:'am5-000261'}],
    inputs:[{path:'platforms/am5/media.json',sha256:sha('reviewed')}],
    objects:[{sha256:sha('image'),bytes:1024,alpha:true}]}
  const now = new Date().toISOString()
  const plan = localPlan(reg,'am5',parent)
  const receipt = localReceipt(plan,reg.objects,[now],now)
  const check = (r=receipt,p=plan,data=reg,base=parent,fresh=true) => checkLocal(r,p,data,'am5',base,fresh)
  check()
  const old = new Date(Date.now()-86400001).toISOString()
  const stale = {...receipt,times:[old]}
  check(stale,plan,reg,parent,false)
  for (const patch of [stale,{times:[]},{verifiedAtUtc:old},{verifiedObjects:0},{objects:[]},
    {slug:'lga1700'}, {status:'partial'}, {issuer:'actions-v1'}, {planSha256:sha('other')},
    {objects:[{...receipt.objects[0],storeVerified:false}]}, {objects:[{...receipt.objects[0],publicVerified:false}]}])
    assert.throws(()=>check({...receipt,...patch}))
  assert.throws(()=>check(receipt,plan,reg,sha('new parent')))
  assert.throws(()=>check(receipt,{...plan,expectedReferences:2}))
  assert.throws(()=>check(receipt,plan,{...reg,refs:[{...reg.refs[0],profile:'raphael'}]}))
  assert.throws(()=>check(receipt,plan,{...reg,inputs:[]}))
  assert.throws(()=>checkPlatform('am5','remote',undefined))
})

test('目录只生成指定平台，拒绝无效筛选或空结果', () => {
  const intel = JSON.parse(buildData('lga1700')), amd = JSON.parse(buildData('am5'))
  assert.doesNotMatch(directoryEntry(intel),/am5|Phoenix/)
  assert.doesNotMatch(directoryEntry(amd),/lga1700|停更/)
  assert.throws(()=>shortcut(intel,'chipset','invalid'))
  assert.throws(()=>shortcut(amd,'cpu','__proto__'))
  assert.throws(()=>shortcut({...amd,boards:[]},'cpu','phoenix1'))
})

test('博客对照仅允许本次适配器的五个文件', () => {
  for (const file of ['transfer.cjs','storage.cjs','motherboard.cjs','motherboard.test.cjs','README.md'])
    assert(isMediaAdapter('tools/local-r2/'+file))
  for (const file of ['tools/local-r2/plan.cjs','tools/local-r2/config.cjs','tools/local-r2/transfer.cjs.bak',
    'tools/local-r2/x/../storage.cjs','scripts/local-r2.js','package.json','.github/workflows/autodeploy.yml'])
    assert(!isMediaAdapter(file))
})

test('公开复验不带参数只访问已发布平台，候选模式只选择指定平台', () => {
  const release = {modes:{lga1700:'approved'}}
  assert.deepEqual(mediaTargets(release),['lga1700'])
  assert.deepEqual(mediaTargets(release,'am5',sha('receipt')),['am5'])
  assert.throws(()=>mediaTargets(release,'am5'))
  assert.throws(()=>mediaTargets(release,undefined,sha('receipt')))
})

test('并发更改父清单或快照替换后核验失败时保留原站', async t => {
  const fs = await import('node:fs')
  const { root } = await import('../tools/data.mjs')
  const { installSnapshot } = await import('../tools/media-history.mjs')
  fs.mkdirSync(root+'.work',{recursive:true})
  const folder = fs.mkdtempSync(root+'.work/swap-')+'/'
  t.after(()=>fs.rmSync(folder,{recursive:true,force:true}))
  const live = folder+'live', file = folder+'release.json', tmp = folder+'.work/snapshot-test', dir = tmp+'/site'
  fs.mkdirSync(dir,{recursive:true})
  fs.mkdirSync(live)
  fs.writeFileSync(file,'{}')
  fs.writeFileSync(live+'/index.md','original')
  const attempt = previousHash => installSnapshot({root:folder,live,file,tmp,dir,release:{},previousHash,
    validate:()=>assert.fail('注入替换失败')})
  assert.throws(()=>attempt(sha('other')),/并发/)
  assert.equal(fs.readFileSync(live+'/index.md','utf8'),'original')
  assert.throws(()=>attempt(sha('{}')),/注入替换失败/)
  assert.equal(fs.readFileSync(live+'/index.md','utf8'),'original')
  assert.equal(fs.readFileSync(file,'utf8'),'{}')
})
