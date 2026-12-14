import assert from 'node:assert/strict'
import { test } from 'node:test'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { buildCandidate, prepare } from './delivery.mjs'
import { repo, base, digest, objects, bytes, imageURL, hash } from './plan.mjs'

// In-memory fixtures are not GitHub receipts. Nothing is persisted to the checkout.
const fixture = () => ({version:1,repo,base,plan:digest,run:1,attempt:1,commit:'0'.repeat(40),
  bytes,verifiedAt:new Date().toISOString(),verified:objects.map(o => o.sha256)})
const icon = fs.readFileSync('source/images/favicon-16x16-next.png')
const sample = { path:'post/abc/test.png', referenced:true, ext:'png', sha256:hash(icon), bytes:icon.length }
const page = sample.path.split('/').slice(0,2).join('/')+'.html'
const ref = '<img data-src="/'+sample.path+'">'
function setup(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(),'post-media-'))
  t.after(() => fs.rmSync(root,{recursive:true,force:true}))
  const put = (file,body) => {
    fs.mkdirSync(path.dirname(root+'/site/'+file),{recursive:true})
    fs.writeFileSync(root+'/site/'+file,body)
  }
  put('index.html','unchanged')
  put('search.json','[]')
  put(page,ref)
  put(sample.path,icon)
  const run = receipt => receipt
    ? prepare(root+'/site',root+'/candidate',receipt)
    : buildCandidate(root+'/site',root+'/candidate',[sample])
  return {put,run,exists:k => fs.existsSync(root+'/candidate/'+k),
    read:k => fs.readFileSync(root+'/candidate/'+k,'utf8'),raw:k => fs.readFileSync(root+'/site/'+k)}
}

test('仅移出命中且已批准的图片，原成品与下载不变', t => {
  const {put,run,exists,read,raw}=setup(t)
  put('post/abc/new.jpg','new')
  put('post/abc/doc.pdf','pdf')
  const result=run()
  assert.equal(result.retired,1)
  assert(!exists(sample.path))
  assert.deepEqual(raw(sample.path),icon)
  assert.equal(read('post/abc/new.jpg'),'new')
  assert.equal(read('post/abc/doc.pdf'),'pdf')
  assert.equal(read(page),'<img data-src="'+imageURL(sample)+'">')
})
test('同名替换、改名及新增文章保持可读', t => {
  const {put,run,read}=setup(t)
  put(sample.path,'different')
  put('post/def.html','<img src="abc/renamed.png">')
  put('post/abc/renamed.png','other')
  assert.equal(run().retired,0)
  assert.equal(read(page),ref)
  assert.equal(read(sample.path),'different')
  assert.equal(read('post/abc/renamed.png'),'other')
})
test('其他页面使用下载、搜索仍有 HTML 时整图保持同源', t => {
  for (const isSearch of [false,true]) {
    const {put,run,read,exists}=setup(t)
    if (isSearch) put('search.json',JSON.stringify([{url:'/'+page,content:ref}]))
    else put('archives/index.html','<a download href="/'+sample.path+'">下载</a>')
    assert.equal(run().retired,0)
    assert.equal(read(page),ref)
    assert(exists(sample.path))
  }
})
test('拒绝缺项、错误计划、未完成的成品和过期首次收据', t => {
  const {put,run,exists,raw}=setup(t)
  for (const patch of [{verified:[]},{plan:'a'.repeat(64)},{bytes:0}])
    assert.throws(()=>run({...fixture(),...patch}))
  assert.throws(()=>prepare('x','y',{...fixture(),verifiedAt:new Date(0).toISOString()},{strict:true}),/24 小时/)
  put('search.json','not-json')
  assert.throws(()=>run())
  assert(!exists('index.html'))
  assert.deepEqual(raw(sample.path),icon)
})
