// 删除图床上已被压缩版替换的旧大图。现行页面仍在用的、本机没有完好无损备份的一律拒绝。
// 先看清单：node tools/retire-media.mjs plan --platform am4
// 再删除：  node tools/retire-media.mjs delete --platform am4 --plan <摘要>
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { parseArgs } from 'node:util'
import { info } from '../src/platforms.ts'
import { root, read, sha } from './data.mjs'
import { digest, evidence } from './media-plan.mjs'
import { validate, readSite } from '../../tools/local-r2/config.cjs'
import { retireBoards } from '../../tools/local-r2/motherboard.cjs'
import { location, lock, save } from '../../tools/local-r2/state.cjs'

const repo = path.resolve(root,'..')
const { positionals, values } = parseArgs({allowPositionals:true, options:{platform:{type:'string'},plan:{type:'string'}}})
const [operation] = positionals
const slug = values.platform
assert(positionals.length === 1 && ['plan','delete'].includes(operation) && Object.hasOwn(info,slug), '参数不符')

// 仍在使用的图：各平台现行凭证、已发布的数据文件和页面、HEDT 图集。
// 上一版数据只供缓存未过期的旧页面使用。网页缓存 10 分钟，上线满 20 分钟后不再算使用中。
const { bindings, previous } = read('release')
const expired = new Set(Object.keys(previous).map(f => 'source/motherboard/' + f))
const used = new Set(read('hedt/media').map(p => p.large.sha256))
for (const b of Object.values(bindings))
  for (const o of evidence('receipts',b.receiptSha256).objects) used.add(o.sha256)
const known = new Map()
for (const name of fs.readdirSync(root + 'media/receipts')) {
  const receipt = JSON.parse(fs.readFileSync(root + 'media/receipts/' + name))
  for (const o of receipt.objects ?? []) if (o.key === 'mb/full/' + o.sha256 + '.webp') known.set(o.sha256,o)
}
const pages = execFileSync('git',['ls-files','-z','source','themes'],{cwd:repo,encoding:'utf8',maxBuffer:2 ** 26})
  .split('\0').filter(f => /\.(?:md|html|js|json|css|ejs|njk|yml)$/.test(f))
for (const name of pages) {
  const file = path.join(repo,name)
  if (expired.has(name)) continue
  if (!fs.existsSync(file)) continue
  for (const [hash] of fs.readFileSync(file,'utf8').matchAll(/(?<![a-f0-9])[a-f0-9]{64}(?![a-f0-9])/g)) used.add(hash)
}

// 本机无损备份，按内容核对。
const doc = '/mnt/soft/doc/'
const folders = fs.readdirSync(doc).filter(d => d.startsWith(slug + '-media-') || d === 'gap-media-' + slug)
  .map(d => doc + d + '/images/').filter(d => fs.existsSync(d))
const rows = []
let missing = 0
for (const receipt of owned()) {
  const file = folders.map(d => d + receipt.file).find(f => fs.existsSync(f))
  if (!file || sha(fs.readFileSync(file)) !== receipt.sha256) { missing++; continue }
  rows.push({sha256:receipt.sha256,bytes:receipt.bytes})
}
function owned() {
  // 只看这个平台自己的历次凭证。
  const own = new Set()
  for (const name of fs.readdirSync(root + 'media/receipts')) {
    const receipt = JSON.parse(fs.readFileSync(root + 'media/receipts/' + name))
    const plan = root + 'media/plans/' + receipt.planSha256 + '.json'
    if (!receipt.planSha256 || !fs.existsSync(plan)) continue
    if (JSON.parse(fs.readFileSync(plan)).inputs.some(i => i.path === 'platforms/' + slug + '/media.json'))
      for (const o of receipt.objects) own.add(o.sha256)
  }
  return [...own].filter(h => !used.has(h) && known.has(h)).sort().map(h => known.get(h))
}
const key = digest({slug,rows})
console.log(slug,'可删除',rows.length,'张',(rows.reduce((n,o) => n + o.bytes,0)/1e6).toFixed(1),'MB','缺完好备份而保留',missing,'计划',key)
if (operation === 'delete' && rows.length) {
  assert.equal(values.plan,key,'清单变动，请重新复核')
  const git = (...args) => execFileSync('git',args,{cwd:repo,encoding:'utf8'}).trim()
  const release = 'catalog/release.json'
  assert(!git('status','--porcelain','--',release) && !git('diff','origin/main','--',release), '现行版本尚未推送上线')
  assert(Date.now() / 1000 - Number(git('log','-1','--format=%ct','origin/main','--',release)) >= 1200, '上线未满 20 分钟')
  const config = validate(readSite(repo,true))
  assert(!process.env.CI && !process.env.GITHUB_ACTIONS && config.enable === true, '仅允许本机显式启用')
  const common = execFileSync('git',['rev-parse','--path-format=absolute','--git-common-dir'],{cwd:repo,encoding:'utf8'}).trim()
  const state = location(repo,common,config)
  const unlock = lock(path.join(state.dir,'motherboard-' + slug + '.lock'))
  try {
    const log = path.join(state.store,'runs','retire-' + slug + '-' + Date.now() + '.json')
    const progress = {}
    await retireBoards(repo,config,rows,(hash,present,time) => {
      progress[hash] = {deleted:present,time}
      save(log,{operation:'retire',plan:key,progress})
      const n = Object.keys(progress).length
      if (n % 50 === 0) console.log('已删除并确认',n)
    })
    const all = Object.values(progress)
    console.log('完成',all.length,'其中本次删除',all.filter(p => p.deleted).length,'记录',log)
  } finally { unlock() }
}
