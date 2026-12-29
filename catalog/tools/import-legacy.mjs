import fs from 'node:fs'
import assert from 'node:assert/strict'
import { isDeepStrictEqual } from 'node:util'
import { root } from './data.mjs'
import { info } from '../src/platforms.ts'

const labels = {asus:'华硕',gigabyte:'技嘉',msi:'微星',asrock:'华擎',colorful:'七彩虹',onda:'昂达',
  maxsun:'铭瑄',soyo:'梅捷',biostar:'映泰',jingyue:'精粤',ecs:'精英',galaxy:'影驰',supermicro:'超微',
  evga:'EVGA',asrockrack:'ASRock Rack',nzxt:'恩杰',intel:'英特尔',foxconn:'富士康',jetway:'捷波',
  huananzhi:'华南金牌',zotac:'索泰'}
const brandNames = {asus:'ASUS',gigabyte:'Gigabyte',msi:'MSI',asrock:'ASRock',colorful:'Colorful',onda:'Onda',
  maxsun:'Maxsun',soyo:'Soyo',biostar:'Biostar',jingyue:'Jingyue',ecs:'ECS',galaxy:'Galaxy',supermicro:'Supermicro',
  evga:'EVGA',asrockrack:'ASRock Rack',nzxt:'NZXT',intel:'Intel',foxconn:'Foxconn',jetway:'Jetway',
  huananzhi:'Huananzhi',zotac:'ZOTAC'}
function model({model,revision}) {
  return revision && !model.includes(revision) ? model + ' (' + revision + ')' : model
}
function base({model, revision}) {
  const name = model.replace(/(?:\/(?:CSM|BR|H10)| GSM|-CM|-OP)$/i,'')
  return revision && name.endsWith(revision) ? name.slice(0,-revision.length).trim() : name
}
export function sameBoard(a,b) {
  // 产品页是各版本的出处，合并后保留所有网址。
  const specs = ({values:{product_page,...values},core,notes}) => [!!product_page,values,core,notes]
  return a.item.brand === b.item.brand && base(a.item) === base(b.item) &&
    isDeepStrictEqual(specs(a),specs(b))
}

function generate(slug) {
  assert(info[slug]?.processors)
  const dir = root + 'platforms/' + slug + '/'
  fs.mkdirSync(dir,{recursive:true})
  const read = file => fs.readFileSync(root+'.work/legacy/'+slug+'/'+file+'.jsonl','utf8').split('\n').filter(Boolean).map(s=>JSON.parse(s))
  const save = (file,data) => fs.writeFileSync(dir+file+'.json',JSON.stringify(data,null,2)+'\n')
  const inventory = read('inventory')
  const items = inventory.filter(i=>i.decision==='include')
  const records = new Map(read('collect/records').map(r=>[r.key,r]))
  assert.deepEqual(new Set(records.keys()),new Set(items.map(i=>i.key)))
  // 后续修正须能追溯到原裁定。
  const decisions = new Map()
  for (const d of [...read('collect/resolved'),...read('collect/fixes')]) {
    const key = d.key+':'+d.field
    if (decisions.has(key) && !isDeepStrictEqual(d.final,decisions.get(key).final)) assert.deepEqual(d.before,decisions.get(key).final,key)
    decisions.set(key,d)
  }
  for (const d of decisions.values())
    assert.deepEqual(records.get(d.key).core[d.field],d.final,d.key)
  const urls = new Map(read('collect/evidence').map(e=>[e.eid,e.url]))
  const pending = [], merged = [], groups = [], proofs = {}, quotes = [], index = new Map()
  const quote = q => {
    const url = urls.get(q.eid)
    assert(url,q.eid)
    const evidence = [url,q.quote ?? q.observation]
    const key = JSON.stringify(evidence)
    if (!index.has(key)) index.set(key,quotes.push(evidence)-1)
    return index.get(key)
  }
  for (const item of items) {
    const r = records.get(item.key)
    r.item = item
    const missing = Object.keys(r.core).filter(k=>r.core[k]===null)
    if (missing.length>=3) {
      pending.push({key:r.key,missing})
      continue
    }
    const facts = {identity:[quote(r.identity)]}
    for (const [field,f] of Object.entries(r.facts)) {
      if (f.status==='absent') continue
      facts[field] = f.status==='image' ? {image:quote(f)} : f.quotes.map(quote)
      if (f.status==='image' && f.quotes) facts[field].quotes = f.quotes.map(quote)
      if (f.closed) facts.closed = f.closed
    }
    proofs[r.key] = facts
    const group = groups.find(g=>sameBoard(g[0],r))
    if (group) group.push(r)
    else groups.push([r])
  }
  const vendors = {}, forms = {}, rows = {}, members = {}
  const existing = fs.existsSync(dir+'identities.json')
  const identities = existing ? JSON.parse(fs.readFileSync(dir+'identities.json')) : {}
  let last = Math.max(0,...Object.values(identities))
  for (const group of groups) {
    const {item,core,values,notes} = group[0]
    const {brand} = item
    const name = model(item)
    const aliases = group.flatMap(r=>[model(r.item),...r.item.aliases]).slice(1)
    if (group.length>1) merged.push(group.map(r=>r.key))
    const annotation = aliases.length ? {model:'涵盖版本及别名：'+[...new Set(aliases)].join('、')} : {}
    const links = group.flatMap(r=>Object.values(r.values).filter(v=>/^https?:/.test(v)))
    const cpuLinks = group.flatMap(r=>(r.facts['core.cpu']?.quotes||[]).map(q=>urls.get(q.eid)))
    const sources = [...new Set([...links,...cpuLinks,...group.flatMap(r=>r.sources??[])])].filter(v=>!Object.values(values).includes(v))
    const vendor = vendors[brand] ??= {label:labels[brand],count:0,hosts:[]}
    assert(vendor.label,brand)
    vendor.count++
    vendor.hosts = [...new Set([...vendor.hosts,...links.concat(sources).map(v=>new URL(v).hostname)])].sort()
    if (core.form) forms[core.form]=core.form
    const key = brand+'/'+name.normalize('NFKC').toLowerCase().trim().replace(/\s+/g,' ')
    const serial = identities[key] ??= existing ? ++last : items.indexOf(item)+1
    members[slug+'-'+String(serial).padStart(6,'0')] = group.map(r=>r.key)
    const list = rows[brand] ??= []
    list.push({brand:brandNames[brand],model:name,...values,notes:{...notes,...annotation},sources,core,
      ...(group.some(r=>r.archived) && {archived:true}),
      ...(group.some(r=>r.limited) && {limited:true})})
  }
  for (const [brand,list] of Object.entries(rows)) save(brand,list)
  save('catalog',{asOf:info[slug].asOf,vendors,forms,series:{}})
  save('identities',identities)
  save('pending',pending)
  save('merged',merged)
  save('evidence',{members,quotes,proofs})
  console.log('验收',items.length,'发布',groups.length,'待补',pending.length,'合并',merged)
}
if (import.meta.main) generate(process.argv[2])
