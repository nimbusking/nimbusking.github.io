import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { root, read, sha } from '../tools/data.mjs'
import { digest, registry, register, makePlan, checkReceipt, receiptHeader, cacheControl,
  regular, legacyIndex, sourceFile, verifyBinding } from '../tools/media-plan.mjs'

import { archived, originalBindings, originalRegistry } from './original-bindings.mjs'
const release = read('release')
// 归档凭证只对应原有图片，补录图片由现行收据另行核对。
const active = originalBindings.lga1700
// With images switched off, exercise the frozen registry without accessing
// the retired full-size files. This never activates the archived receipt.
const historical = 'a918ebc2ea4d5ccb301b37a1371b85975fed6d98f62f7472477c0617197cc18b'
const images = originalRegistry('lga1700', release.modes.lga1700 === 'off' ? historical :
  release.delivery.lga1700 === 'remote' ? active.receiptSha256 : undefined)
const plan = makePlan(images, {toolCommit:'c'.repeat(40), inputCommit:'b'.repeat(40),
  parentReleaseSha256:sha(regular('release.json')), delivery:read('media/policy').legacy === 'retain' ? 'dual' : 'remote'})
test('O1/O3 归属以核准目标为准，跨库同一对象只存一次，短名冲突停止', () => {
  const pins = legacyIndex()
  assert.equal(pins.large.length,857)
  assert.equal(pins.thumb.length,857)
  assert.equal(images.refs.length,read('platforms/lga1700/media').items.length)
  const byRole = new Set(images.refs.map(i => i.target + ':' + i.role))
  assert.equal(byRole.size,images.refs.length)
  assert.equal(new Set(images.refs.map(i => i.large)).size,images.objects.length)
  const seen = new Map()
  const hash = images.objects[0].sha256
  register(seen,hash)
  register(seen,hash)
  assert.equal(seen.size,1)
  assert.throws(()=>register(seen,hash.slice(0,24)+'0'.repeat(40)), /短名冲突/)
  assert.throws(()=>sourceFile('lga1700','../hidden.webp'))
  assert.throws(()=>sourceFile('not-approved',images.objects[0].file))
})

test('远程大图绑定核准计划与收据，缺失原件不能用于本地发布或上传', () => {
  const mode = release.delivery.lga1700
  if (mode === 'remote') {
    const record = verifyBinding(images, active, mode, false)
    assert.equal(record.verifiedObjects, images.objects.length)
    const items = JSON.parse(archived('lga1700')).items
    for (const ref of ['D60', 'BD60', 'BD345', 'E233', 'BD117']) {
      const { large, rgba } = items.find(item => item.ref === ref)
      const obj = images.objects.find(o => o.sha256 === large.sha256)
      assert.equal(obj.rgbaSha256, rgba)
      assert.equal(obj.alpha, ref !== 'BD117')
    }
    assert.throws(() => verifyBinding(images, {...active, parentReleaseSha256:'0'.repeat(64)}, mode, false))
    const absent = images.objects.find(o => !images.localObjects.includes(o))
    if (absent) {
      assert.throws(() => registry(['lga1700']), /ENOENT/)
      assert.throws(() => images.readSource(absent), /缺少大图原件/)
    }
  }
  assert.equal(images.localObjects.length, images.objects.filter(o =>
    fs.existsSync(root + sourceFile('lga1700',o.file))).length)
})

test('P3 全量清单一一绑定，拒绝错域、过期、缺失、伪成功及旧输入', () => {
  const record = {...receiptHeader(plan),run:123,attempt:1,verifiedAtUtc:new Date().toISOString(),
    objects:images.objects.map(o=>({...o,https:true,status:200,redirects:0,
      publicVerified:true,storeVerified:true,cacheControl}))}
  checkReceipt(record,plan,images.objects,true)
  const bad = [
    o => o.objects[0].alpha=!o.objects[0].alpha, o => o.objects.pop(), o => o.objects[0]=o.objects[1], o => o.objects[0].status=404,
    o => o.objects[0].mime='text/html', o => o.objects[0].storeVerified=false,
    o => o.objects[0].redirects=1, o => o.objects[0].bytes--, o => o.objects[0].w++,
    o => o.base='https://invalid.example/', o => o.planSha256=digest({}),
    o => o.status='incomplete', o => o.run=null, o => o.parentReleaseSha256='f'.repeat(64),
  ]
  for (const patch of bad) {
    const attempt = structuredClone(record)
    patch(attempt)
    assert.throws(()=>checkReceipt(attempt,plan,images.objects,true))
  }
  record.verifiedAtUtc = '2020-01-01T00:00:00.000Z'
  assert.throws(()=>checkReceipt(record,plan,images.objects,true),/过期/)
  checkReceipt(record,plan,images.objects,false)
  assert.equal(digest({a:1,b:[1]}),digest({b:[1],a:1}))
})

import { checkStage, requireRun, repo } from '../tools/media-gates.mjs'
test('P1/P3 前序工件、主线、尝试次数和四图观察期都必须符合', async () => {
  const head = 'c'.repeat(40), H = digest(plan)
  const stage = { initial:true, phase:'batch-100', id:'123', head, plan:H }
  const run = {id:123,head_sha:head,head_branch:'main',repository:{full_name:repo},head_repository:{full_name:repo},
    path:'.github/workflows/media-publish.yml',event:'workflow_dispatch',status:'completed',conclusion:'success',
    run_attempt:2,updated_at:'2020-01-01T00:00:00Z'}
  const artifact = {name:'verified-sample-'+H+'-2',workflow_run:{id:123},expired:false}
  const get = async path => path === '123' ? run : {artifacts:[artifact]}
  await checkStage(stage,get)
  await assert.rejects(checkStage({...stage,id:undefined},get))
  for (const phase of ['batch-400','batch-857','complete','recheck'])
    await assert.rejects(checkStage({...stage,phase},get))
  await assert.rejects(requireRun({id:123,head,attempt:1,label:'sample-'+H},get))
  for (const patch of [{head_branch:'feature'},{conclusion:'failure'},{event:'pull_request'},
      {head_sha:'d'.repeat(40)},{updated_at:new Date().toISOString()}]) {
    await assert.rejects(checkStage(stage,async path => path==='123' ? {...run,...patch} : get(path)))
  }
  artifact.expired = true
  await assert.rejects(checkStage(stage,get))
})

test('G3 仅限本次四图复验的直接后继和相同冻结清单立即扩批', async () => {
  const parent = 'ddd7a52a1c1184d9d0d9a71d00dc99ccf6d7156b'
  const parentPlan = 'fb3408fbbbbf20f561302cc97f1752ea058228de2c679ac70f365630ef7e20bf'
  const stage = {initial:true, phase:'batch-100', id:'49162294272', head:'d'.repeat(40),
    plan:'e'.repeat(64), parent, parentPlan}
  const run = {id:Number(stage.id), head_sha:parent, head_branch:'main', repository:{full_name:repo},
    head_repository:{full_name:repo}, path:'.github/workflows/media-publish.yml', event:'workflow_dispatch',
    status:'completed', conclusion:'success', run_attempt:1, updated_at:new Date().toISOString()}
  const artifact = {name:'verified-sample-'+parentPlan+'-1', workflow_run:{id:run.id}, expired:false}
  const get = async path => path === stage.id ? run : {artifacts:[artifact]}
  await checkStage(stage,get)
  for (const patch of [{initial:false},{phase:'batch-400'},{id:'123'},{parent:stage.head},{parentPlan:stage.plan}])
    await assert.rejects(checkStage({...stage,...patch},get))
  run.run_attempt = 2
  artifact.name = 'verified-sample-'+parentPlan+'-2'
  await assert.rejects(checkStage(stage,get))
  run.run_attempt = 1
  artifact.name = 'verified-sample-'+parentPlan+'-1'
  artifact.expired = true
  await assert.rejects(checkStage(stage,get))
})
