import { test } from 'node:test'
import assert from 'node:assert/strict'
import { gzipSync } from 'node:zlib'
import { buildOriginal as buildData, buildData as buildPublic, read, sha } from '../tools/data.mjs'
import { sameBoard } from '../tools/import-legacy.mjs'
import { valid, engine, initial, csv, encode, equal, show, val } from '../src/catalog.ts'
import { registry } from '../tools/media-plan.mjs'
import { physical } from '../tools/media-history.mjs'
import { originalBindings, originalRegistry } from './original-bindings.mjs'

const slug = 'lga1151-300'
const content = buildData(slug)
const data = valid(JSON.parse(content),slug,true)
const api = engine(data)
const decode = q => api.decode(new URLSearchParams(q),'',assert.fail)
test('300 系四态筛选，未确认只补充尚未命中的主板',()=>{
  assert.equal(data.boards.length,629)
  assert(gzipSync(content).length <= 400000)
  assert(!api.hasMedia && !decode('gallery=1').gallery)
  const s = decode('processor=9')
  const {result,counts,unknown} = api.query(s)
  assert.equal(result.length,602)
  assert.deepEqual(counts.processor,{6:85,7:85,8:625,9:602})
  assert.equal(unknown,20)
  assert(result.every(b=>['partial','yes'].includes(b.cpu[9])))
  const partial = result.find(b=>b.cpu[9]==='partial')
  assert.match(show(partial,'cpu_support'),/9 代（有条件）/)
  s.unknown = true
  const included = api.query(decode(encode(s,''))).result
  assert.equal(included.length,622)
  assert(!included.some(b=>b.cpu[9]==='no'))
  const absent = included.find(b=>!b.raw.cpu_support)
  assert(Object.values(absent.cpu).every(v=>v==='unknown'))
  assert(!equal([partial,absent],'cpu_support'))
  assert.match(csv([partial,absent],s.cols.map(k=>api.fields.get(k)),data.source),/9 代有条件[\s\S]*9 代未确认/)
  s.filters.processor.push('8')
  const multi = api.query(decode(encode(s,'')))
  assert.equal(multi.unknown,data.boards.filter(b=>[b.cpu[8],b.cpu[9]].every(x=>x==='unknown')).length)
  assert.equal(multi.result.length,629)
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

test('LGA1200 两代处理器与未确认芯片组',()=>{
  const content = buildData('lga1200')
  const data = valid(JSON.parse(content),'lga1200',true)
  const api = engine(data)
  assert.equal(data.boards.length,658)
  assert(gzipSync(content).length <= 400000 && !api.hasMedia)
  for (const [generation,count,extra] of [[10,654,2],[11,407,8]]) {
    const state = api.decode(new URLSearchParams('processor='+generation),'',assert.fail)
    const {result,unknown} = api.query(state)
    assert.equal(result.length,count)
    assert.equal(unknown,extra)
    assert(result.every(b=>['yes','partial'].includes(b.cpu[generation])))
    assert.equal(api.query({...state,unknown:true}).result.length,count+extra)
  }
  const state = api.decode(new URLSearchParams('chipset=unknown'),'',assert.fail)
  assert.deepEqual(api.query(state).result.map(b=>b.raw.chipset),[null])
})

const am4 = buildData('am4')
const boards = valid(JSON.parse(am4),'am4',true)
const ryzen = engine(boards)
const hits = {A:[250,144], R1000:[354,133], R2000:[451,103], R2000G:[422,136],
  R3000:[760,35], R3000G:[592,151], R4000:[727,60], R5000:[746,46], R5000G:[652,135]}

test('AM4 九个系列按固定顺序筛选和分享，未确认单独计数',()=>{
  assert.equal(boards.boards.length,800)
  assert.equal(ryzen.displayFields.length,63)
  assert(gzipSync(am4).length <= 400000 && !ryzen.hasMedia)
  assert.deepEqual(ryzen.options.processor,Object.keys(hits))
  for (const [key,[hit,extra]] of Object.entries(hits)) {
    const s = ryzen.decode(new URLSearchParams('processor='+key),'',assert.fail)
    const {result,unknown,counts} = ryzen.query(s)
    assert.equal(counts.processor[key],hit)
    assert.equal(result.length,hit)
    assert.equal(unknown,extra)
    const shared = encode({...s,unknown:true},'')
    assert.equal(ryzen.query(ryzen.decode(new URLSearchParams(shared),'',assert.fail)).result.length,hit+extra)
  }
})

test('AM4 空芯片组仍可筛选为未确认',()=>{
  const board = structuredClone(boards.boards[0])
  board.normalized.chipset = 'unknown'
  board.raw.chipset = null
  const api = engine({...boards,boards:[board,boards.boards[1]]})
  const s = api.decode(new URLSearchParams('chipset=unknown'),'',assert.fail)
  assert.deepEqual(api.query(s).result,[board])
})

test('AM4 列表按支持状态分段，详情、比较和 CSV 不受键序影响',()=>{
  const field = 'cpu_support'
  const all = v => Object.fromEntries(Object.keys(hits).map(k=>[k,v]))
  const board = cpu => ({...boards.boards[0],cpu})
  const yes = all('yes')
  assert.equal(show(board(yes),field),'锐龙 1000 至 5000G、A 系列')
  const cpu = {...yes,A:'no',R3000:'no',R5000:'partial',R5000G:'unknown'}
  const a = board(cpu), b = board(Object.fromEntries(Object.entries(cpu).reverse()))
  assert.equal(show(a,field),'锐龙 1000 至 2000G、锐龙 3000G 至 4000、锐龙 5000（有条件）、另有 1 项未确认')
  assert.equal(show(board({...yes,A:'partial'}),field),'锐龙 1000 至 5000G、A 系列（有条件）')
  assert.equal(show(board(all('unknown')),field),'另有 9 项未确认')
  assert.equal(show(a,field),show(b,field))
  assert(equal([a,b],field))
  assert.match(val(b,field),/^A 系列（含同代速龙）不支持、锐龙 1000支持.*锐龙 5000有条件、锐龙 5000G未确认$/)
  assert(csv([b],[ryzen.fields.get(field)],boards.source).includes(val(a,field)))
  const record = ({cpu}) => ({item:{brand:'msi',model:'B550'},values:{},core:{cpu},notes:{}})
  assert(sameBoard(record(a),record(b)))
  assert(!sameBoard(record(a),record(board(yes))))
})

test('100 / 200 系四代筛选、扩展支持及未确认芯片组',()=>{
  const content = buildData('lga1151')
  const api = engine(valid(JSON.parse(content),'lga1151',true))
  assert(gzipSync(content).length <= 400000 && !api.hasMedia)
  for (const [generation,count,extra] of [[6,754,80],[7,791,43],[8,38,95],[9,19,114]]) {
    const state = api.decode(new URLSearchParams('processor='+generation),'',assert.fail)
    const {result,unknown} = api.query(state)
    assert.equal(result.length,count)
    assert.equal(unknown,extra)
    assert(result.every(b=>['yes','partial'].includes(b.cpu[generation])))
    if (generation===8) assert(result.some(b=>b.raw.model==='H310CM-HDV/M.2 SE' && b.raw.chipset==='Q270'))
    assert.equal(api.query({...state,unknown:true}).result.length,count+extra)
  }
  const state = api.decode(new URLSearchParams('chipset=unknown'),'',assert.fail)
  assert.deepEqual(api.query(state).result.map(b=>b.raw.chipset),[null,null,null,null,null])
})

const pinned = {
  lga1151:'f5c48dd70269e6f9ef22379d7dc8d92af3a2d2b9887406cffa7728f301d3ff53',
  am4:'a89df94c9e81665e499e5eb953d2ae873023b09b7331f0c259decb97a594a961',
  lga1200:'19653c19594c6203dfffb53cf20ced4ca9b047909634a75bcd19da6a13f1e0ff',
  'lga1151-300':'ddc559886e8b73651a580ec629726b69f057a1215128741d1d74e6d0aeb79991',
  lga1700:'76ea0a1388360f3464d235703aa6aa77bc44574f56297dbb2cabff855ee3e0d0',
  am5:'fa94c1646952f7c72a969545fc0450628c868d993a757bb19d1aef20303834bc',
  lga1851:'6af53b3157112a7a141dcaf48f30ef2ecbf0bea206d88e9eec96c11488031a98'
}
test('七个平台公开数据哈希与三平台收据输入',()=>{
  const inputs = []
  for (const [key,hash] of Object.entries(pinned)) {
    const file = 'static/data/'+key+'.'+hash.slice(0,16)+'.json'
    if ([slug,'lga1200','am4','lga1151'].includes(key)) {
      // 参数摘要固定。加图后公开文件改名，内容仍须由同一份参数生成。
      assert.equal(sha(buildData(key)),hash)
      // 公开文件另含第三方补充，原始参数的摘要仍须不变。
      const full = read('release').modes[key] === 'approved' ? sha(buildPublic(key,true,new Map(),'remote')) : hash
      assert.equal(read('release').current['static/data/'+key+'.'+full.slice(0,16)+'.json'].sha256,full)
      continue
    }
    assert.equal(physical(read('release'))[file]?.sha256 ?? hash,hash)
    assert.equal(sha(buildData(key,true,new Map(),'remote')),hash)
    const binding = originalBindings[key]
    inputs.push(binding,originalRegistry(key,binding.receiptSha256).inputs)
  }
  assert.equal(sha(JSON.stringify(inputs)),'dce7762a999644edd88d30c2e3893eb6d5e34dd94479b35d5c111b0c439697b5')
})

test('H311、H100 注明是厂商命名，旧链接、搜索和 H310C 不受影响', () => {
  for (const [key, chip, count] of [['lga1151-300','H311',21],['lga1151','H100',4]]) {
    const d = JSON.parse(buildData(key)), api = engine(d), name = chip + '（厂商命名）'
    const {result} = api.query(api.decode(new URLSearchParams('chipset=' + chip),'',assert.fail))
    assert.equal(result.length, count)
    assert.equal(api.label('chipset',chip), name)
    for (const b of result) {
      assert.equal(b.raw.chipset, chip)
      assert.equal(show(b,'chipset'), name)
      assert.deepEqual(b.notes.chipset.map(n => n.text), ['厂商自己的叫法，不是英特尔官方型号。实际用的芯片组以实物为准。'])
    }
    assert(csv(result, [api.fields.get('chipset')], d.source).includes(name))
    const found = api.query(api.decode(new URLSearchParams('q=' + chip),'',assert.fail)).result
    assert(result.every(b => found.includes(b)))
  }
  assert.equal(api.label('chipset','H310C'), 'H310C')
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
  const keys = ['tier','pwm_controller','virtual_phases','vcore_phases','vccgt_phases','vccgt_mosfet','usb_19pin_right_angle','bclk_generator']
  assert.deepEqual(api.omitted.map(f => f.key), keys)
  assert.equal(data.fields.length, 69)
  assert.equal(api.displayFields.length, 61)
  assert.deepEqual(decode('cols=chipset,' + keys.join(',')).cols, ['brand','model','chipset'])
  const boards = structuredClone(data.boards.slice(0, 2))
  boards[1].raw.virtual_phases = 0
  boards[1].links.tier = {url:'https://example.org/', source:'厂商'}
  boards[1].notes.pwm_controller = [{text:'待核对', cell:'L6'}]
  for (const b of boards) b.raw.pcb_layers = null
  const sample = engine({...data, boards})
  for (const key of keys.slice(0, 3)) assert(sample.fields.has(key))
  assert(!sample.fields.has('pcb_layers') && !sample.options.pcbMin)
})

test('老平台补录的供电参数会显示，不列入未提供的参数', () => {
  for (const key of ['lga1151','lga1151-300','lga1200','am4']) {
    const d = JSON.parse(buildData(key)), api = engine(d)
    for (const b of d.boards) for (const k of Object.keys(b.edits ?? {}))
      assert(api.fields.has(k) && !api.omitted.some(f => f.key === k), key + ' ' + k)
    assert.equal(api.fields.get('actual_phases').label, '供电相数（厂商标称）')
    assert(d.boards.filter(b => val(b,'actual_phases') !== null).length > 200)
  }
  const d = JSON.parse(buildData('lga1151'))
  assert.equal(val(d.boards.find(b => b.id === 'lga1151-000093'),'actual_phases'),'10')
})

test('LGA1150、LGA1155 标明存档来源，各修订版分开', () => {
  for (const [slug, total, archived, processors] of [['lga1155',304,170,{2:263,3:289}],['lga1150',648,261,{4:648,5:160}]]) {
    const content = buildData(slug)
    assert(gzipSync(content).length <= 400000)
    const data = valid(JSON.parse(content),slug,true), api = engine(data)
    assert.equal(data.boards.length,total)
    assert.deepEqual(api.query(initial()).counts.processor,processors)
    // 用了存档页面的必须标注，没用的不能标。
    for (const b of data.boards)
      assert.equal(!!b.archived,(b.sources ?? []).some(u => new URL(u).hostname === 'web.archive.org'),b.id)
    assert.equal(data.boards.filter(b => b.archived).length,archived)
    // 只查到官网旧产品页的型号单独标注，且不应有图。
    assert.deepEqual(data.boards.filter(b => b.limited).map(b => b.raw.model).sort(),slug === 'lga1155'
      ? ['B75M DASH','B75M DASH/OL','TIZ68MG-L','TIZ68MG3-L'] : ['B85M DASH/2D','B85M DASH/IT','B85M DASH/OL','B85M-ITX/DASH','DB85PRO'])
    // 官网链接写原址，不写存档地址。
    assert(data.boards.every(b => Object.values(b.links).every(l => !l.url.includes('web.archive.org'))))
  }
  const api = engine(valid(JSON.parse(buildData('lga1155')),'lga1155',true))
  const layouts = api.query({...initial(),q:'GA-Z68XP-UD4'}).result.map(b => val(b,'pcie_x16_generations'))
  assert.equal(layouts.length,2)
  assert.notEqual(layouts[0],layouts[1])
})
