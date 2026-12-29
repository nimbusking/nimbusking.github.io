import assert from 'node:assert/strict'
import test from 'node:test'
import { archived, originalBindings, originalRegistry } from './original-bindings.mjs'
import { buildData, sha } from '../tools/data.mjs'
import { evidence, identityDigest, originalOverrides, registry, regular, verifyBinding } from '../tools/media-plan.mjs'
import { bindings, candidateBinding, checkLocal, checkPlatform, freshObjects, keepOverrides, localPlan, localReceipt, reusable, sampleSize } from '../tools/media-bindings.mjs'
import { mediaTargets } from '../tools/media-publish.mjs'
import { isMediaAdapter } from '../tools/site-snapshot.mjs'
import { directory, shortcut, tableRow, timelineStop } from '../tools/directory.mjs'

for (const [delivery,key,policy] of [
  ['remote','a918ebc2ea4d5ccb301b37a1371b85975fed6d98f62f7472477c0617197cc18b','98c50559'],
  ['dual','db09e97b502177d607bf113288abb3fe588e79aa4f3505ec4c59dfe560295c43','f526e865']
]) test('冻结的 Intel 单值证据只读兼容 ' + delivery, () => {
  const b = bindings({receiptSha256:key,delivery:{lga1700:delivery}}).lga1700
  const r = originalRegistry('lga1700',key)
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

test('三个平台的现行凭证同时覆盖原有图片和补录图片，撤下任一补录图片即失效', () => {
  const active = bindings(JSON.parse(regular('release.json')))
  for (const [slug,prior] of Object.entries(originalBindings)) {
    const binding = active[slug]
    assert.notEqual(binding.receiptSha256,prior.receiptSha256)
    const reg = checkPlatform(slug,'remote',binding)
    const before = originalRegistry(slug,prior.receiptSha256)
    // 大图可以换成压缩版，但每张原图归属的型号、图种、缩略图不变，压缩版尺寸也不变。
    const place = (r,objects) => {
      const {w,h} = objects.get(r.large)
      return JSON.stringify([r.profile,r.target,r.role,r.ref,r.original,r.thumb,w,h])
    }
    const places = x => { const objects = new Map(x.objects.map(o => [o.sha256,o])); return x.refs.map(r => place(r,objects)) }
    const known = new Set(places(reg))
    assert(places(before).every(p => known.has(p)) && reg.objects.length > before.objects.length)
    const receipt = evidence('receipts',binding.receiptSha256), plan = evidence('plans',binding.planSha256)
    assert.throws(() => checkLocal(receipt,plan,{...reg,objects:reg.objects.slice(1)},slug,binding.parentReleaseSha256,false))
    assert.throws(() => checkLocal(receipt,plan,before,slug,binding.parentReleaseSha256,false))
  }
})

test('补录参数可单独更正，换图、改编号或改型号仍须重新核对图片', () => {
  const active = bindings(JSON.parse(regular('release.json')))
  for (const slug of ['lga1700','am5','lga1851']) {
    const binding = active[slug], parent = binding.parentReleaseSha256
    const plan = evidence('plans',binding.planSha256), receipt = evidence('receipts',binding.receiptSha256)
    const reg = registry([slug],binding.receiptSha256,{added:true})
    const dir = 'platforms/' + slug + '/added/', records = dir + 'records.json'
    // identity 为 false 时模拟不参与文字更正的文件。
    const swap = (path,change,identity=true) => {
      const data = JSON.parse(regular(path))
      const bytes = JSON.stringify(change(data) ?? data)
      return {...reg, inputs:reg.inputs.map(i => i.path !== path ? i
        : {path, bytes:Buffer.byteLength(bytes), sha256:sha(bytes), ...(identity && {identitySha256:identityDigest(bytes)})})}
    }
    const check = (r,p=plan,e=receipt,fresh=false) => checkLocal(e,p,r,slug,parent,fresh)
    const first = d => Object.values(d)[0]
    check(reg)
    const text = swap(records,d => { first(d).displayNotes = {'':{hdmi:'X'}} })
    check(text)
    for (const change of [
      d => { const ids = first(d).ids; ids[Object.keys(ids)[0]]++ },
      d => { delete d[Object.keys(d)[0]] },
      d => { const [[key,row],...rest] = Object.entries(d); return Object.fromEntries([[key + 'x',row],...rest]) },
      d => { if (slug === 'lga1851') first(d).vendorIndex++; else first(d).values.model += ' II' },
      d => { if (slug === 'lga1851') first(d).vendorIndex++; else first(d).values.memory_type = 'DDR3' },
    ]) assert.throws(() => check(swap(records,change)),/输入不符/)
    if (slug === 'lga1851') {
      check(swap(dir+'onda.json',d => { d[0].hdmi = 'X' }))
      assert.throws(() => check(swap(dir+'onda.json',d => { d[0].model += ' II' })),/输入不符/)
    }
    for (const name of ['media','identities','excluded'])
      assert.throws(() => check(swap(dir+name+'.json',d => Array.isArray(d) ? d.slice(1) : {...d,x:1},false)),/输入不符/)
    // 图片、挂靠关系另有摘要，与文件是否允许更正无关。
    assert.throws(() => check({...text,objects:text.objects.slice(1)}),/输入不符/)
    assert.throws(() => check({...text,refs:text.refs.map((r,i) => i ? r : {...r,target:text.refs.at(-1).target})}),/输入不符/)
    // 新凭证自带型号身份，启用时仍须与核对过的文件完全一致。
    const now = new Date().toISOString(), next = localPlan(reg,slug,parent)
    const proof = localReceipt(next,reg.objects,reg.objects.map(() => now),now)
    check(reg,next,proof,true)
    check(text,next,proof)
    assert.throws(() => check(text,next,proof,true),/输入不符/)
    assert.throws(() => check(swap(records,d => { delete d[Object.keys(d)[0]] }),next,proof),/输入不符/)
  }
})

test('凭证之后追加的参数校订沿用现有凭证，旧条目和缺日期的条目仍被拦截', () => {
  const day = {id:'am4-000001', key:'actual_phases', before:null, after:'6', reviewed:'2026-12-27'}
  const bytes = edits => JSON.stringify({sha256:'0'.repeat(64),edits},null,2) + '\n'
  const item = data => ({path:'platforms/am4/overrides.json', bytes:Buffer.byteLength(data), sha256:sha(data)})
  const keep = (edits,was) => { const data = bytes(edits); return keepOverrides(item(data),was,'2026-12-26',data) }
  const old = [{...day,reviewed:'2026-12-20'},{...day,key:'hdmi',reviewed:undefined}]
  const was = item(bytes(old))
  assert.equal(keep(old,was),was)
  assert.equal(keep([...old,day],was),was)
  for (const edits of [[day],[old[1],old[0],day],[{...old[0],after:'8'},old[1],day],[...old,{...day,reviewed:undefined}]])
    assert.notEqual(keep(edits,was),was)
  // 签发当天已录入的条目属于原文件，同日再追加可以沿用，改动或删除它则不行。
  const sameDay = {...day,key:'vga',reviewed:'2026-12-26'}
  const signed = item(bytes([...old,sameDay]))
  assert.equal(keep([...old,sameDay,{...day,reviewed:'2026-12-26'}],signed),signed)
  assert.equal(keep([...old,sameDay,day],signed),signed)
  for (const edits of [[...old,day],[...old,{...sameDay,after:'8'},day],[...old,day,sameDay],
    [{...old[0],after:'8'},old[1],sameDay,day],[...old,sameDay,{...day,reviewed:'2026-12-25'}]])
    assert.notEqual(keep(edits,signed),signed)
  // 四个老平台的凭证早于校订文件，文件里只能有凭证之后的条目。
  assert.deepEqual(keep([day],undefined),[])
  assert.notDeepEqual(keep([day,old[0]],undefined),[])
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

test('AM5 历史校订表只有空数组，保留摘要和所有未带日期的内容', () => {
  const plan = evidence('plans','c38cb722f66cc7eb773ea890f0be414cdc6dfaf228215f375850cc02b768355d')
  const path = 'platforms/am5/overrides.json'
  const locked = plan.inputs.find(i=>i.path===path)
  const over = JSON.parse(regular(path))
  const hash = value => sha(originalOverrides(JSON.stringify(value)) + '\n')
  const edit = {id:'am5-000001', key:'manual_en', after:'X'}
  assert.equal(hash({...over,edits:[...over.edits,{...edit,reviewed:'2026-12-25'}]}),locked.sha256)
  assert.notEqual(hash({...over,sha256:sha('other')}),locked.sha256)
  assert.notEqual(hash({...over,edits:[edit]}),locked.sha256)
  assert.throws(()=>hash({...over,edits:[{...edit,reviewed:''}]}),/复核日期/)
  // Exercise a non-empty original too. Re-dating an old edit deletes it from
  // the reconstructed input, so neither the date nor a value change can pass.
  const baseline = hash({...over,edits:[edit]})
  for (const edits of [[],[{...edit,after:'Y'}],[{...edit,reviewed:'2026-12-25'}]])
    assert.notEqual(hash({...over,edits}),baseline)
})

for (const slug of ['lga1700','am5','lga1851']) test(slug + ' 原始记录、身份表和图集输入仍逐字节绑定', () => {
  const binding = originalBindings[slug]
  const plan = evidence('plans',binding.planSha256)
  const receipt = evidence('receipts',binding.receiptSha256)
  const reg = originalRegistry(slug,binding.receiptSha256)
  const check = inputs => slug === 'lga1700'
    ? verifyBinding({...reg,inputs},binding,'remote',false)
    : checkLocal(receipt,plan,{...reg,inputs},slug,binding.parentReleaseSha256,false)
  check(reg.inputs)
  const dir = 'platforms/' + slug + '/'
  const file = dir + (slug === 'lga1851' ? 'asus.json' : 'source.json')
  const input = (path,bytes) => ({path, bytes:Buffer.byteLength(bytes), sha256:sha(bytes)})
  const replace = (path,bytes) => reg.inputs.map(i=>i.path===path ? input(path,bytes) : i)
  for (const change of [
    rows => (rows[0].raw ?? rows[0]).brand = 'X',
    rows => rows[0].reviewed = '2026-12-25',
    rows => rows.shift()
  ]) {
    const data = JSON.parse(regular(file))
    change(data.rows ?? data)
    assert.throws(()=>check(replace(file,JSON.stringify(data))))
  }
  for (const path of [file,dir+'identities.json',dir+'media.json']) {
    assert.throws(()=>check(replace(path,(path === dir+'media.json' ? archived(slug) : regular(path)) + ' ')))
    assert.throws(()=>check(reg.inputs.filter(i=>i.path!==path)))
  }
  assert.throws(()=>check([...reg.inputs,input(dir+'other.json','{}')]))
  const overrides = dir+'overrides.json'
  if (slug === 'lga1851') {
    assert(!plan.inputs.some(i=>i.path===overrides))
    check([...reg.inputs.filter(i=>i.path!==overrides),input(overrides,'{"edits":[]}')])
  } else {
    assert.throws(()=>check(replace(overrides,'{}')))
    assert.throws(()=>check(reg.inputs.filter(i=>i.path!==overrides)))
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

test('新凭证沿用已核对的旧图，新图和抽查数量不足、旧图被改动时仍被拦截', () => {
  const parent = sha('reviewed parent'), key = bindings(JSON.parse(regular('release.json'))).am5.receiptSha256
  const prior = evidence('receipts',key)
  const known = prior.objects.map(({https,redirects,status,cacheControl,publicVerified,storeVerified,...obj}) => obj)
  const added = {...known[0],sha256:sha('new image')}
  const objects = [...known,added]
  const reg = {refs:[{slug:'am5',target:'am5-000261'}], inputs:[{path:'platforms/am5/media.json',sha256:sha('reviewed')}], objects}
  const plan = localPlan(reg,'am5',parent), now = new Date().toISOString()
  // 旧图中前 n 张为本次抽查，其余沿用原时间。
  const issue = (n,data=objects,from=key,last=now) =>
    localReceipt(plan,data,[...prior.times.map((t,i) => i < n ? now : t),last],now,from)
  const check = (receipt,data=reg,p=plan) => checkLocal(receipt,p,data,'am5',parent,true)
  const old = reusable(key,'am5',objects)
  assert.equal(old.size,known.length)
  assert(!old.has(added.sha256))
  const good = issue(sampleSize)
  check(good)
  assert.equal(freshObjects(good,objects).length,sampleSize + 1)
  assert.equal(freshObjects({...good,reusedFrom:undefined},objects).length,objects.length)
  assert.throws(() => check(issue(sampleSize-1)),/抽查数量不足/)
  // 新图没有旧记录，不能用旧时间。
  assert.throws(() => check(issue(sampleSize,objects,key,new Date(Date.now()-86400001).toISOString())),/过期/)
  assert.throws(() => check(issue(sampleSize,objects,sha('missing'))))
  assert.throws(() => reusable(key,'am4',objects),/不能沿用/)
  // 尺寸、像素摘要等任一项与旧记录不同，就要重新核对。
  for (const change of [{w:known[50].w+1},{bytes:known[50].bytes+1},{rgbaSha256:sha('x')},{alpha:!known[50].alpha}]) {
    const changed = objects.map((o,i) => i === 50 ? {...o,...change} : o)
    assert(!reusable(key,'am5',changed).has(known[50].sha256))
  }
})

test('目录只生成指定平台，拒绝无效筛选、空结果和未归类的芯片组', () => {
  const intel = JSON.parse(buildData('lga1700')), amd = JSON.parse(buildData('am5'))
  assert.doesNotMatch(tableRow(intel) + timelineStop(intel),/am5|处理器而异/)
  assert.doesNotMatch(tableRow(amd) + timelineStop(amd),/lga1700|停更/)
  assert.throws(()=>shortcut(intel,{chipset:'invalid'},'x'))
  assert.throws(()=>shortcut(amd,{cpu:'__proto__'},'x'))
  assert.throws(()=>shortcut({...amd,boards:[]},{cpu:'phoenix1'},'x'))
  const extra = structuredClone(intel)
  extra.boards[0].normalized.chipset = 'Z999'
  assert.throws(()=>tableRow(extra),/芯片组未归类/)
})

test('目录按平台发布时间从早到晚排列，两种视图的链接一致', () => {
  const data = ['lga1851','am5','lga1700'].map(slug => JSON.parse(buildData(slug)))
  const { rows, stops, sources } = directory(data)
  const hrefs = html => [...html.matchAll(/href="([^"]+)"/g)].map(m => m[1])
  for (const html of [rows, stops, sources])
    assert.deepEqual(['LGA1700','AM5','LGA1851'].map(s => html.indexOf(s)).toSorted((a,b) => a - b),
      ['LGA1700','AM5','LGA1851'].map(s => html.indexOf(s)))
  assert.deepEqual(hrefs(rows).sort(), hrefs(stops).sort())
  assert.match(sources, /Andyskiwis 整理。 原表于 2024-10-09 停更/)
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
