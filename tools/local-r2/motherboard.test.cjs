'use strict'
const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { fixture, repo } = require('./fixture.cjs')
const { validate, readSite } = require('./config.cjs')
const { sha, cache, signer, motherboardSigner, retireSigner } = require('./transfer.cjs')
const { transferBoards, retireBoards, batches } = require('./motherboard.cjs')
const config = { ...validate(readSite(repo,false)), enable:true }
const env = {
  [config.account_id_env]: 'a'.repeat(32), [config.access_key_id_env]: 'b'.repeat(32),
  [config.secret_access_key_env]: 'c'.repeat(64),
}
const bytes = Buffer.from('UklGRiAAAABXRUJQVlA4TBMAAAAvAQAAEA8wZPs///Mf0qhARP8DAA==','base64')
const names = hash => ({sha256:hash,file:hash.slice(0,24)+'.webp', key:'mb/full/'+hash+'.webp'})
const sample = {
  ...names(sha(bytes)),bytes:bytes.length,w:2,h:1,alpha:true,lossless:true,
  rgbaSha256:sha(Buffer.from([255,0,0,0,0,100,255,255])),format:'webp',mime:'image/webp'
}
const missing = {status:404,body:Buffer.from('<Error><Code>NoSuchKey</Code></Error>')}
const ok = { status:200,body:bytes,headers:{'content-type':'image/webp','cache-control':cache} }
const run = (request,readOnly=false,record=()=>{},object=sample) =>
  transferBoards(repo,config,[object],()=>bytes,readOnly,record,{env,request,sleep:()=>{}})

test('主板与文章授权互斥，限单个已核准对象，只读禁止 PUT', () => {
  const obj = {hash:sha(bytes),key:sample.key,mime:sample.mime,size:bytes.length,bytes}
  const post = {...obj,key:'posts/v1/'+obj.hash+'.webp'}
  assert.throws(()=>signer(repo,config,env)(obj,'GET'))
  const sign = motherboardSigner(repo,config,env,[obj,post],true)
  assert.throws(()=>sign(post,'GET'))
  assert.throws(()=>sign({...obj},'GET'))
  assert.throws(()=>sign(obj,'PUT'))
  assert.throws(()=>sign(obj,'DELETE'))
  const token = Buffer.from(sign(obj,'GET').headers['x-amz-security-token'],'base64').toString()
  const jwt = JSON.parse(Buffer.from(token.split('.')[1],'base64url'))
  assert.deepEqual(jwt.paths,{objectPaths:[obj.key],prefixPaths:[]})
  assert.deepEqual(jwt.actions,['HeadObject','GetObject'])
  assert.equal(jwt.exp - jwt.iat,1800)
})

test('同批次对象与字节上限，拒绝越界、重复和非清单路径', () => {
  const rows = Array.from({length:101},(_,i)=>({...sample,...names(sha(String(i)))}))
  assert.deepEqual(batches(config,rows).map(b=>b.length),[100,1])
  assert.deepEqual(batches(config,rows.slice(0,17).map(o=>({...o,bytes:16*1024**2}))).map(b=>b.length),[16,1])
  for (const changes of [{w:2**24},{bytes:16*1024**2+1},{key:'posts/v1/image.webp'},{lossless:undefined}])
    assert.throws(()=>batches(config,[{...sample,...changes}]))
  assert.throws(()=>batches(config,[sample,sample]))
})

test('只在明确缺失时条件创建，竞争和超时重新探测，公开端匿名', async () => {
  for (const status of [200,409,412,0]) {
    const calls = [], records = []
    let exists = false
    await run(async req => {
      const pub = req.url.startsWith(config.public_base)
      calls.push(pub ? 'public' : req.method)
      if (pub) {
        assert.equal(req.url,config.public_base+sample.key)
        assert.deepEqual(req.headers,{'accept-encoding':'identity'})
        return ok
      }
      if (req.method === 'PUT') {
        assert.equal(req.headers['if-none-match'],'*')
        assert.deepEqual(req.body,bytes)
        exists = true
        if (!status) throw Error('timeout')
        return {status}
      }
      if (calls.length === 1) return {status:429}
      return exists ? ok : missing
    },false,(hash,created)=>records.push([hash,created]))
    assert.deepEqual(calls,['HEAD','HEAD','GET','PUT',...(status === 200 ? [] : ['HEAD']),'GET','public'])
    assert.deepEqual(records,[[sample.sha256,status===200]])
  }
  const calls = []
  await run(async r=>{calls.push(r.method); return ok},true)
  assert.deepEqual(calls,['HEAD','GET','GET'])
  await assert.rejects(run(async()=>missing,true),/只读/)
  await assert.rejects(run(async()=>({status:404})),/无法确认/)
})

test('主板双端拒绝错误 MIME、缓存、尺寸、像素、透明度与半成品', async () => {
  for (const bad of [{body:bytes.subarray(1)},{body:Buffer.alloc(bytes.length)},{headers:{}},
    {headers:{...ok.headers,'content-length':'1'}},{headers:{...ok.headers,'content-type':'image/jpeg'}},
    {headers:{...ok.headers,'cache-control':'no-store'}},{status:302}]) {
    let records = 0
    await assert.rejects(run(async r=>r.url.startsWith(config.public_base)? {...ok,...bad}:ok,false,()=>records++))
    assert.equal(records,0)
  }
  for (const bad of [{w:3},{alpha:false},{rgbaSha256:sha('other')}]) {
    let requests = 0
    await assert.rejects(run(async()=>{requests++; return ok},true,()=>{},{...sample,...bad}))
    assert.equal(requests,0)
  }
  await assert.rejects(transferBoards(repo,{...config,enable:false},[sample],()=>bytes,true,()=>{}),/未开启/)
})

test('真实 Hexo 插件开关均跳过主板，无 catalog 依赖也能生成文章', t => {
  const {root,dir,write,read,hexo} = fixture(t)
  for (const p of ['local-r2','post-media/downloads.json'])
    fs.cpSync(repo+'/tools/'+p,root+'/tools/'+p,{recursive:true})
  const store = path.join(dir,'store')
  fs.mkdirSync(store)
  const inject = {FIXTURE_STORE:store,NODE_OPTIONS:'--require=./tools/local-r2/mock.cjs'}
  const post = 'source/_posts/a.md'
  write(post,'---\ntitle: A\nabbrlink: deadf00d\n---\n![A](a.gif)\n')
  write('source/_posts/a/a.gif',Buffer.from('R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==','base64'))
  const file = 'source/motherboard/index.md', body = '---\ntitle: 主板\n---\n![主板](static/board.webp)\n'
  write(file,body)
  write('source/motherboard/static/board.webp',bytes)
  hexo(['g'],inject)
  assert.equal(read(file),body)
  assert(!fs.existsSync(store+'/calls'))
  write('_config.r2.local.yml','local_r2:\n  enable: true\n')
  hexo(['g','--config','_config.yml,_config.r2.local.yml'],inject)
  assert.match(read(post),/img\.nimbusk\.cc\/posts\/v1\//)
  assert.equal(read(file),body)
  assert.deepEqual(fs.readFileSync(root+'/public/motherboard/static/board.webp'),bytes)
  assert.doesNotMatch(fs.readFileSync(store+'/calls','utf8'),/mb\/full\/|\.webp/)
})

test('第二批公开端失败不会合成成功结果，重跑只复验已存在的对象', async () => {
  // A constant pixel VP8L stream can be decoded at these different widths.
  const sources = new Map(), stored = new Map()
  const objects = Array.from({length:101},(_,i) => {
    const image = Buffer.from('524946461a000000574542505650384c0e0000002f00000000071011fd0f4444ff03','hex')
    image.writeUInt32LE(i,21)
    const id = names(sha(image))
    sources.set(id.key,image)
    return {...sample,...id,w:i+1,alpha:false,bytes:image.length,
      rgbaSha256:sha(Buffer.alloc((i+1)*4,Buffer.from([0,0,0,255])))}
  })
  let interrupted = true, writes = 0
  const request = async req => {
    const key = req.url.slice(req.url.indexOf('mb/full/'))
    if (req.method === 'PUT') {
      writes++
      stored.set(key,req.body)
      return {status:200}
    }
    if (!stored.has(key)) return missing
    if (interrupted && key === objects.at(-1).key && req.url.startsWith(config.public_base)) return {status:403}
    return {...ok,body:stored.get(key)}
  }
  const pass = records => transferBoards(repo,config,objects,o=>sources.get(o.key),false,
    (hash,created)=>records.set(hash,created),{request,env,sleep:()=>{}})
  const partial = new Map(), retry = new Map()
  await assert.rejects(pass(partial),/403/)
  assert.equal(partial.size,100)
  interrupted = false
  await pass(retry)
  assert.equal(writes,101)
  assert.equal(retry.size,101)
  assert([...retry.values()].every(created => !created))
})

test('删除只限清单内的主板图，逐个确认后才记录，其他入口仍禁止删除', async () => {
  const obj = {hash:sha(bytes),key:sample.key,mime:sample.mime,size:bytes.length}
  const post = {...obj,key:'posts/v1/'+obj.hash+'.webp'}
  const sign = retireSigner(repo,config,env,[obj,post])
  for (const bad of [post,{...obj}]) assert.throws(()=>sign(bad,'DELETE'))
  assert.throws(()=>sign(obj,'PUT'))
  assert.throws(()=>motherboardSigner(repo,config,env,[obj],false)(obj,'DELETE'))
  const token = Buffer.from(sign(obj,'DELETE').headers['x-amz-security-token'],'base64').toString()
  const jwt = JSON.parse(Buffer.from(token.split('.')[1],'base64url'))
  assert.deepEqual(jwt.actions,['DeleteObject'])
  assert.deepEqual(jwt.paths,{objectPaths:[obj.key],prefixPaths:[]})

  const go = (exists,works,records=[],calls=[]) => retireBoards(repo,config,[sample],
    (hash,present)=>records.push([hash,present]), {env,sleep:()=>{},request:async req => {
      calls.push(req.method)
      if (req.method === 'DELETE') { if (works) exists = false; return {status:204} }
      return exists ? {status:200,headers:{}} : missing
    }}).then(()=>[records,calls])
  assert.deepEqual(await go(true,true),[[[sample.sha256,true]],['HEAD','DELETE','HEAD','GET']])
  assert.deepEqual(await go(false,true),[[[sample.sha256,false]],['HEAD','GET']])
  const records = []
  await assert.rejects(go(true,false,records),/仍存在/)
  assert.deepEqual(records,[])
})
