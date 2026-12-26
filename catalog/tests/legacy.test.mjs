import { test } from 'node:test'
import assert from 'node:assert/strict'
import { gzipSync } from 'node:zlib'
import { buildData, read, sha } from '../tools/data.mjs'
import { sameBoard } from '../tools/import-legacy.mjs'
import { valid, engine, initial, csv, encode, equal, show } from '../src/catalog.ts'
import { registry } from '../tools/media-plan.mjs'

const slug = 'lga1151-300'
const content = buildData(slug)
const data = valid(JSON.parse(content),slug,true)
const api = engine(data)
const decode = q => api.decode(new URLSearchParams(q),'',assert.fail)
test('300 系四态筛选，未确认只补充尚未命中的主板',()=>{
  assert.equal(data.boards.length,627)
  assert(gzipSync(content).length <= 400000)
  assert(!api.hasMedia && !decode('gallery=1').gallery)
  const s = decode('processor=9')
  const {result,counts,unknown} = api.query(s)
  assert.equal(result.length,600)
  assert.deepEqual(counts.processor,{6:85,7:85,8:623,9:600})
  assert.equal(unknown,20)
  assert(result.every(b=>['partial','yes'].includes(b.cpu[9])))
  const partial = result.find(b=>b.cpu[9]==='partial')
  assert.match(show(partial,'cpu_support'),/9 代（有条件）/)
  s.unknown = true
  const included = api.query(decode(encode(s,''))).result
  assert.equal(included.length,620)
  assert(!included.some(b=>b.cpu[9]==='no'))
  const absent = included.find(b=>!b.raw.cpu_support)
  assert(Object.values(absent.cpu).every(v=>v==='unknown'))
  assert(!equal([partial,absent],'cpu_support'))
  assert.match(csv([partial,absent],s.cols.map(k=>api.fields.get(k)),data.source),/9 代有条件[\s\S]*9 代未确认/)
  s.filters.processor.push('8')
  const multi = api.query(decode(encode(s,'')))
  assert.equal(multi.unknown,data.boards.filter(b=>[b.cpu[8],b.cpu[9]].every(x=>x==='unknown')).length)
  assert.equal(multi.result.length,627)
  assert.equal(api.query({...initial(),q:'PRIME H310I-PLUS/CSM'}).result.length,1)
  assert.equal(api.query({...initial(),q:'H310M M.2 2.0 (Rev. 1.3)'}).result.length,1)
  delete absent.cpu[9]
  assert.throws(()=>valid(data,slug))
  absent.cpu[9]='unknown'
})

test('仅合并同品牌同型号的等规格修订和渠道版',()=>{
  const a = {item:{brand:'asus',model:'H310'},values:{wifi:'NONE'},notes:{},core:{cpu:{9:'yes'}}}
  const b = {...a,item:{...a.item,model:'H310/CSM'}}
  assert(sameBoard(a,b))
  assert(sameBoard(a,{...b,item:{...a.item,revision:'Rev. 2'}}))
  for (const diff of [{item:{...a.item,brand:'msi'}},{item:{...a.item,model:'H310M'}},
    {values:{wifi:'OPT'}},{notes:{wifi:'可选'}},{core:{cpu:{9:'partial'}}}])
    assert(!sameBoard(a,{...b,...diff}))
})

const pinned = {
  lga1700:'156c9bbf9e3fdb7f4286b24184dd522124492fb958b339318e0cdb426195bc61',
  am5:'ecd292a782c304008b1a8aa427b4c7eb4692acbd847c0724df921f454ee52c5e',
  lga1851:'42d9b797e59f29d5050c3f88d73e7b838d7788c90fefc17a7a99718d73eef44c'
}
test('三个旧平台公开数据与收据输入保持接入前字节',()=>{
  const inputs = []
  for (const [key,hash] of Object.entries(pinned)) {
    assert.equal(sha(buildData(key,true,new Map(),'remote')),hash)
    const binding = read('release').bindings[key]
    inputs.push(binding,registry([key],binding.receiptSha256).inputs)
  }
  assert.equal(sha(JSON.stringify(inputs)),'9890bceffe0671022d62394f250b0b84ee296d25d01fb33a739a23b0ac552aa8')
})

test('300 系品牌按厂商写法展示，分享与筛选仍用原键', () => {
  const names = ['ASUS','MSI','Gigabyte','ASRock','ASRock Rack','Colorful','Maxsun','Biostar',
    'ECS','NZXT','Jingyue','Onda','Soyo','Galaxy','EVGA','Supermicro']
  assert.deepEqual(new Set(data.boards.map(b => b.raw.brand)), new Set(names))
  for (const name of names) {
    const key = name.toLowerCase().replaceAll(' ', '')
    const state = decode('brand=' + key)
    assert.equal(new URLSearchParams(encode(state, '')).get('brand'), key)
    const { result } = api.query(state)
    assert(result.length && result.every(b => b.normalized.brand === key && b.raw.brand === name))
    assert(csv(result, [api.fields.get('brand')], data.source).includes(name))
  }
})

test('300 系按全平台资料隐藏空字段，忽略旧分享列，保留零值、链接和批注', () => {
  const keys = ['tier','pwm_controller','actual_phases','virtual_phases','vcore_phases',
    'vccgt_phases','vcore_mosfet','vccgt_mosfet','usb_19pin_right_angle','bclk_generator']
  assert.deepEqual(api.omitted.map(f => f.key), keys)
  assert.equal(data.fields.length, 69)
  assert.equal(api.displayFields.length, 59)
  assert.deepEqual(decode('cols=chipset,' + keys.join(',')).cols, ['brand','model','chipset'])
  const boards = structuredClone(data.boards.slice(0, 2))
  boards[1].raw.actual_phases = 0
  boards[1].links.tier = {url:'https://example.org/', source:'厂商'}
  boards[1].notes.pwm_controller = [{text:'待核对', cell:'L6'}]
  for (const b of boards) b.raw.pcb_layers = null
  const sample = engine({...data, boards})
  for (const key of keys.slice(0, 3)) assert(sample.fields.has(key))
  assert(!sample.fields.has('pcb_layers') && !sample.options.pcbMin)
})
