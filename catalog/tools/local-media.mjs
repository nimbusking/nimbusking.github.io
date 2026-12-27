import { info } from '../src/platforms.ts'
// Explicit operator command. Neither Hexo nor the offline release imports this file.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { randomInt } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { parseArgs } from 'node:util'
import { root, read, sha } from './data.mjs'
import { canonical, digest, evidence, registry, regular } from './media-plan.mjs'
import { bindings, checkLocal, localPlan, localReceipt, reusable, sampleSize } from './media-bindings.mjs'
import { inspectWebp } from './media-transfer.mjs'
import { validate, readSite } from '../../tools/local-r2/config.cjs'
import { batches, transferBoards } from '../../tools/local-r2/motherboard.cjs'
import { location, lock, save, privateDir } from '../../tools/local-r2/state.cjs'

const repo = path.resolve(root,'..')
const { positionals, values } = parseArgs({allowPositionals:true, options:{
  platform:{type:'string'}, plan:{type:'string'}, backup:{type:'string'}
}})
const [operation] = positionals
const slug = values.platform
const offline = operation === 'plan'
assert(Object.hasOwn(info,slug) && positionals.length === 1 && ['plan','complete','recheck'].includes(operation))
assert(offline ? !values.plan : /^[a-f0-9]{64}$/.test(values.plan), '请先核准完整计划摘要')
const config = validate(readSite(repo,true))
if (!offline) {
  assert(!process.env.CI && !process.env.GITHUB_ACTIONS && config.enable === true, '仅允许本机显式启用')
  assert(!/(?:HTTP|TLS|\*)/i.test(process.env.NODE_DEBUG || ''), '请关闭 HTTP/TLS 调试')
}
const media = read('platforms/' + slug + '/media')
const backup = values.backup ?? '/mnt/soft/doc/' + slug + '-media-' + media.sha256.slice(0,16)
assert(path.resolve(backup) === backup && path.relative(repo,backup).startsWith('../'), '备份应在仓库外')
privateDir(backup,false)
// Vendor additions keep their originals and lossless files in a second private folder.
const added = fs.existsSync(root + 'platforms/' + slug + '/added/media.json') ? read('platforms/' + slug + '/added/media') : []
const addedBackup = '/mnt/soft/doc/gap-media-' + slug
if (added.length) privateDir(addedBackup,false)
const addedFiles = new Set(added.map(p => p.large.file))
const fromBackup = obj => regular(path.join(addedFiles.has(obj.file) ? addedBackup : backup, 'images', obj.file))
const collect = () => registry([slug],undefined,{staged:true,added:added.length > 0})
const parent = () => sha(regular('release.json'))
const reg = collect()
const plan = localPlan(reg,slug,parent())
const key = digest(plan)
assert(offline || values.plan === key, '计划变动，请重新复核')
// complete 沿用现行凭证，只核对新图并抽查旧图。recheck 全量核对，用于更换图床或怀疑图片丢失时。
const active = bindings(JSON.parse(regular('release.json')))[slug]
const reusedFrom = operation !== 'recheck' && active?.issuer === 'local-r2' ? active.receiptSha256 : undefined
const old = reusedFrom ? reusable(reusedFrom,slug,reg.objects) : new Map()
const pool = [...old.keys()]
for (let i = 0; i < sampleSize && pool.length; i++) old.delete(pool.splice(randomInt(pool.length),1)[0])
const pending = reg.objects.filter(o => !old.has(o.sha256))
const groups = batches(config,pending)
const originals = new Map()
for (const {file,original} of media.items) {
  if (!info[slug].profile && !info[slug].local) assert(/^[a-f0-9]{64}\.(png|jpeg|webp)$/.test(file))
  else assert(/^xl\/media\/image[1-9]\d*\.(png|jpeg)$/.test(file))
  if (!originals.has(file)) originals.set(file,sha(regular(path.join(backup,path.basename(file)))))
  assert.equal(originals.get(file),original,'原图备份损坏')
}
const addedOriginals = new Map((added.length ? fs.readdirSync(addedBackup + '/originals') : []).map(n => [n.split('.')[0],n]))
for (const hash of new Set(added.map(p => p.original))) {
  assert(addedOriginals.has(hash), '缺少补录原图 ' + hash)
  assert.equal(sha(regular(addedBackup + '/originals/' + addedOriginals.get(hash))),hash,'补录原图备份损坏')
}
for (const obj of reg.objects) {
  const bytes = reg.readSource(obj)
  assert(bytes.equals(fromBackup(obj)), '无损成品备份不符 ' + obj.file)
  await inspectWebp(bytes,obj)
}
console.log(slug, '计划',key,'引用',reg.refs.length,'对象',reg.objects.length,
  '本次核对',pending.length,'沿用',old.size,'字节',pending.reduce((n,o) => n + o.bytes,0),'分批',groups.map(g => g.length))
function deposit(dir, value) {
  const hash = digest(value)
  const dest = root + 'media/' + dir + '/' + hash + '.json'
  if (!fs.existsSync(dest)) fs.writeFileSync(dest,canonical(value),{flag:'wx',flush:true})
  assert.deepEqual(evidence(dir,hash),value)
  return hash
}
if (!offline) {
  const common = execFileSync('git',['rev-parse','--path-format=absolute','--git-common-dir'],
    {cwd:repo,encoding:'utf8'}).trim()
  const state = location(repo,common,config)
  const unlock = lock(path.join(state.dir,'motherboard-' + slug + '.lock'))
  try {
    const log = path.join(state.store,'runs',slug + '-' + key + '-' + Date.now() + '.json')
    const progress = {}
    const record = (hash,created,time) => {
      assert(!Object.hasOwn(progress,hash))
      progress[hash] = {created,time}
      save(log,{operation,plan:key,progress})
      const n = Object.keys(progress).length
      if (n % 20 === 0) console.log('已通过双端核验', n)
    }
    const unchanged = () => assert.equal(digest(localPlan(collect(),slug,parent())),key,'图集或父清单已变动')
    unchanged()
    await transferBoards(repo,config,pending,fromBackup,operation === 'recheck',record)
    unchanged()
    const times = reg.objects.map(o => progress[o.sha256]?.time ?? old.get(o.sha256))
    const receipt = localReceipt(plan,reg.objects,times,undefined,reusedFrom)
    checkLocal(receipt,plan,reg,slug,parent(),true)
    deposit('plans',plan)
    const hash = deposit('receipts',receipt)
    save(log,{operation,plan:key,progress,receipt:hash})
    console.log('双端核验通过',pending.length,'沿用',old.size,'确认新建',Object.values(progress).filter(p => p.created).length,'候选收据',hash)
  } finally { unlock() }
}
