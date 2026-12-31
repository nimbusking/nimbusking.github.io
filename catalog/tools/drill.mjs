import assert from 'node:assert/strict'
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
import { root, sha } from './data.mjs'

// Exercise release failure and rollback against disposable copies. No Excel or imported candidates.
fs.mkdirSync(root + '.work', { recursive: true })
const temp = fs.mkdtempSync(root + '.work/drill-') + '/'
const local = temp + 'catalog/',
  live = temp + 'source/motherboard/'
fs.mkdirSync(local)
for (const k of ['tools', 'src', 'templates', 'platforms', 'power', 'split', 'nominal', 'facts', 'hedt', 'media', 'package.json', 'package-lock.json', 'release.json', 'tsconfig.json'])
  fs.cpSync(root + k, local + k, { recursive: true })
fs.cpSync(root + '../tools/local-r2',temp + 'tools/local-r2',{ recursive:true })
fs.symlinkSync(root + 'node_modules', local + 'node_modules', 'dir')
fs.cpSync(root + '../source/motherboard', live, { recursive: true })
const manifest = () => JSON.parse(fs.readFileSync(local + 'release.json'))
const run = (...args) =>
  execFileSync(process.execPath, ['tools/release.mjs', ...args], { cwd: local, stdio: 'pipe' })
const rel = (slug, mode, ...args) => run('--platform', slug, '--media', mode, ...args)
const check = () => run('--check')
const find = (ext,slug) => Object.keys(manifest().current).find(k =>
  k.endsWith(ext) && (!slug || k.startsWith('static/data/'+slug+'.')))
const backup = sha(fs.readFileSync(local + 'release.json'))
try {
  check()
  for (const ext of ['.js', '.json']) {
    const name = live + find(ext)
    fs.renameSync(name, temp + 'missing')
    assert.throws(check, /快照文件缺失/)
    assert.throws(() => rel('am5','off'), /快照文件缺失/)
    assert.equal(sha(fs.readFileSync(local + 'release.json')), backup)
    fs.renameSync(temp + 'missing', name)
  }
  check()
  // Simulate interruption after the old snapshot was moved, before the new one is installed.
  const abandoned = fs.mkdtempSync(local + '.work/snapshot-')
  fs.writeFileSync(local + '.work/release.pending', JSON.stringify({tmp:abandoned, previousHash:backup}))
  fs.renameSync(live,abandoned + '/backup')
  assert.throws(check,/未完成切换/)
  run('--recover')
  check()
  const { bindings, localPlan, localReceipt } = await import(local+'tools/media-bindings.mjs')
  const {registry,digest,canonical} = await import(local+'tools/media-plan.mjs')
  const original = bindings(manifest())
  const policyPath = local + 'media/policy.json'
  const rules = JSON.parse(fs.readFileSync(policyPath))
  assert.throws(()=>rel('am5','approved','--delivery','local'),/AM5 仅交付/)
  assert.throws(()=>rel('lga1851','approved','--delivery','local'),/LGA1851 仅交付/)
  const unexpected = live + 'static/assets/unexpected.txt'
  fs.writeFileSync(unexpected,'unknown')
  assert.throws(check,/未登记/)
  fs.renameSync(unexpected,temp+'unexpected.txt')
  // Change only the directory. Neither active receipt may need renewal.
  fs.appendFileSync(local+'templates/index.md','\n<!-- 目录演练 -->\n')
  const first = Object.keys(manifest().modes)[0]
  rel(first,manifest().modes[first],'--delivery',manifest().delivery[first])
  check()
  assert.deepEqual(bindings(manifest()),original)

  // Simulate only in the disposable copy, with no credentials, network or Excel.
  function simulate(slug, priorKey) {
    const added = fs.existsSync(local+'platforms/'+slug+'/added/media.json')
    const reg = registry([slug],priorKey,{added})
    const parent = sha(fs.readFileSync(local+'release.json'))
    const plan = localPlan(reg,slug,parent)
    const receipt = localReceipt(plan,reg.objects,reg.objects.map(()=>new Date().toISOString()))
    for (const [dir,object] of [['plans',plan],['receipts',receipt]]) {
      const folder = local+'media/'+dir+'/'
      fs.writeFileSync(folder+digest(object)+'.json',canonical(object))
    }
    const key = digest(receipt)
    const proof = local+'.work/public-'+key+'.json'
    const activate = () => rel(slug,'approved','--delivery','remote','--receipt',key)
    assert.throws(activate,/public-/)
    fs.writeFileSync(proof,JSON.stringify({slug,receipt:key,parent,checked:new Date().toISOString()}))
    activate()
  }

  // Withdraw a unique image globally and just one relationship for a
  // shared image. The other platform must retain its own receipt.
  for (const slug of ['lga1851','am5','lga1700']) {
    if (!original[slug]) continue
    const key = original[slug].receiptSha256
    const record = local+'media/receipts/'+key+'.json'
    fs.renameSync(record,record+'.hold')
    assert.throws(check,/ENOENT/)
    fs.renameSync(record+'.hold',record)
    const before = sha(fs.readFileSync(local+'release.json'))
    const wrong = original[slug === 'am5' ? 'lga1700' : 'am5']?.receiptSha256 ?? '0'.repeat(64)
    assert.throws(()=>rel(slug,'approved','--delivery','remote','--receipt',wrong))
    assert.throws(()=>rel(slug,'approved','--delivery','dual','--receipt',key))
    assert.equal(sha(fs.readFileSync(local+'release.json')),before)

    const path = local+'platforms/'+slug+'/media.json'
    const m = JSON.parse(fs.readFileSync(path))
    if (m.items.some(item=>!fs.existsSync(local+'platforms/'+slug+'/images/'+item.large.file)))
      assert.throws(()=>rel(slug,'approved'),/ENOENT|仅交付/)
    const oldJSON = find('.json',slug)
    function withdraw(shared) {
      const index = m.items.findIndex(v =>
        (m.items.filter(other=>other.large.file===v.large.file).length>1) === shared)
      assert(index>=0)
      const [item] = m.items.splice(index,1)
      const {target,thumb,large,rgba,...placement} = item
      m.omitted.push(slug === 'lga1851' ? {target,role:item.role,reason:'撤回演练'} : {...placement,reason:'撤回演练'})
      return item
    }
    const removed = withdraw(false), shared = withdraw(true)
    rules.revokedHashes.push(removed.large.sha256,removed.thumb.sha256)
    rules.revokedRelations.push(shared.target+':'+shared.role)
    fs.writeFileSync(policyPath,JSON.stringify(rules))
    assert.throws(check,/已撤/)
    fs.writeFileSync(path,JSON.stringify(m))
    simulate(slug,key)
    check()
    const data = fs.readFileSync(live + find('.json',slug),'utf8')
    assert(!fs.existsSync(live+oldJSON))
    for (const p of [removed.thumb,removed.large]) {
      assert(!fs.existsSync(live+'static/images/'+p.file))
      assert(!JSON.stringify(manifest()).includes(p.file))
      assert(!data.includes(p.sha256))
    }
    assert(fs.existsSync(live+'static/images/'+shared.thumb.file))
    assert(data.includes(shared.large.sha256))
    assert(!JSON.parse(data).boards.find(b=>b.id===shared.target).media?.[shared.role])
    const tool = local+'tools/release.mjs'
    const program = fs.readFileSync(tool,'utf8')
    assert(program.includes('600000000'))
    fs.writeFileSync(tool,program.replace('600000000','1'))
    assert.throws(check,/图集超限/)
    fs.writeFileSync(tool,program)

    rel(slug,'off')
    check()
    const text = find('.json',slug)
    const remaining = bindings(manifest())
    assert(!remaining[slug])
    if (slug === 'am5' && original.lga1700) {
      assert.deepEqual(remaining.lga1700,original.lga1700)
      assert(find('.webp'))
    }
    assert.throws(()=>rel(slug,'approved','--delivery','remote','--receipt',key))
    simulate(slug,key)
    check()
    rel(slug,'off')
    assert.equal(find('.json',slug),text)
    check()
  }
  if (Object.values(manifest().modes).every(mode=>mode==='off'))
    assert(!JSON.stringify([manifest().current,manifest().previous]).includes('.webp'))
  assert.equal(sha(fs.readFileSync(root+'release.json')),backup)
  console.log('中断恢复、单平台撤图、预算、重新启用及无图回退演练通过',Object.keys(original))
} finally {
  fs.rmSync(temp, { recursive: true, force: true })
}
