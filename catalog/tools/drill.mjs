import assert from 'node:assert/strict'
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
import { root, read, sha } from './data.mjs'

// Exercise release failure and rollback against disposable copies. No Excel or imported candidates.
fs.mkdirSync(root + '.work', { recursive: true })
const temp = fs.mkdtempSync(root + '.work/drill-') + '/'
const local = temp + 'catalog/',
  live = temp + 'source/motherboard/'
fs.mkdirSync(local)
for (const k of ['tools', 'src', 'templates', 'platforms', 'media', 'package.json', 'package-lock.json', 'release.json', 'tsconfig.json'])
  fs.cpSync(root + k, local + k, { recursive: true })
fs.symlinkSync(root + 'node_modules', local + 'node_modules', 'dir')
fs.cpSync(root + '../source/motherboard', live, { recursive: true })
const manifest = () => JSON.parse(fs.readFileSync(local + 'release.json'))
const run = (...args) =>
  execFileSync(process.execPath, ['tools/release.mjs', ...args], { cwd: local, stdio: 'pipe' })
const rel = (mode) => run('--platform', 'lga1700', '--media', mode)
const check = () => run('--check')
const find = (ext) => Object.keys(manifest().current).find((k) => k.endsWith(ext))
const backup = sha(fs.readFileSync(local + 'release.json'))
try {
  check()
  for (const ext of ['.js', '.json']) {
    const name = live + find(ext)
    fs.renameSync(name, temp + 'missing')
    assert.throws(check, /快照文件缺失/)
    assert.throws(() => rel('off'), /快照文件缺失/)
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
  const originalReceipt = manifest().receiptSha256
  const path = local + 'platforms/lga1700/media.json'
  const m = JSON.parse(fs.readFileSync(path))
  const hasOriginals = m.items.every(item => fs.existsSync(local + 'platforms/lga1700/images/' + item.large.file))
  rel('off')
  const text = find('.json')
  check()
  const policyPath = local + 'media/policy.json'
  const originalPolicy = JSON.parse(fs.readFileSync(policyPath))
  const {registry, makePlan, digest, canonical, receiptHeader, cacheControl} = await import(local+'tools/media-plan.mjs')
  // The records below exist only in this disposable copy. They are never valid
  // for activation: there is no corresponding trusted GitHub run.
  function simulate(delivery) {
    const reg = registry(['lga1700'], originalReceipt)
    const plan = makePlan(reg, { toolCommit:'1'.repeat(40), inputCommit:'2'.repeat(40),
      parentReleaseSha256:sha(fs.readFileSync(local+'release.json')),delivery })
    const receipt = { ...receiptHeader(plan), run:1, attempt:1, verifiedAtUtc:new Date().toISOString(),
      objects:reg.objects.map(o => ({ ...o, https:true,
        status:200,redirects:0,cacheControl,storeVerified:true,publicVerified:true })) }
    for (const [dir,object] of [['plans',plan],['receipts',receipt]]) {
      const folder = local+'media/'+dir+'/'
      fs.mkdirSync(folder,{recursive:true})
      fs.writeFileSync(folder+digest(object)+'.json',canonical(object))
    }
    return digest(receipt)
  }
  function activate(mode, key) {
    run('--platform','lga1700','--media','approved','--delivery',mode,'--receipt',key)
  }
  function publish() {
    if (hasOriginals) rel('approved')
    else activate('remote', simulate('remote'))
  }
  if (!hasOriginals) {
    // A receipt can rebuild the external URLs, never replace local or dual bytes.
    const before = sha(fs.readFileSync(local + 'release.json'))
    assert.throws(() => rel('approved'), /ENOENT/)
    assert.throws(() => activate('dual', originalReceipt), /ENOENT/)
    assert.equal(sha(fs.readFileSync(local + 'release.json')), before)
    check()
  }
  publish()
  assert(find('.webp'))
  check()
  if (!hasOriginals) {
    const record = local + 'media/receipts/' + manifest().receiptSha256 + '.json'
    fs.renameSync(record, record + '.hold')
    assert.throws(check, /ENOENT/)
    fs.renameSync(record + '.hold', record)
  }
  assert.throws(() => activate('dual','0'.repeat(64)))
  if (originalPolicy.legacy === 'retain') {
    const dual = simulate('dual')
    activate('dual',dual)
    check()
    const full = read('platforms/lga1700/media').items[0].large.file
    assert(fs.existsSync(live+'static/images/'+full))
    assert.throws(() => activate('remote',dual))
    const record = local+'media/receipts/'+dual+'.json'
    fs.renameSync(record,record+'.hold')
    assert.throws(check)
    fs.renameSync(record+'.hold',record)
    fs.writeFileSync(policyPath, JSON.stringify({...originalPolicy, legacy:'retire',
      retirementApproval:'https://github.com/nimbusking/nimbusking.github.io/issues/1'}))
    activate('remote',simulate('remote'))
    check()
    assert(!fs.existsSync(live+'static/images/'+full))
    assert.equal(Object.keys(manifest().current).filter(f => f.endsWith('.webp')).length,857)
    // Restore the original frozen app dependencies from the independent source copy.
    fs.renameSync(live,temp+'remote-site')
    fs.cpSync(root+'../source/motherboard',live,{recursive:true})
    fs.writeFileSync(local+'release.json',fs.readFileSync(root+'release.json'))
    fs.writeFileSync(policyPath,fs.readFileSync(root+'media/policy.json'))
    rel('approved')
  }
  // Remove one shared and one unique reference. Preserve any files still in use.
  const uses = (v) => m.items.filter((other) => other.large.file === v.large.file).length
  function withdraw(shared) {
    const index = m.items.findIndex((v) => (uses(v) > 1) === shared)
    assert(index >= 0)
    const [item] = m.items.splice(index, 1)
    const { ref, file, original } = item
    m.omitted.push({ ref, file, original, reason: '撤回演练' })
    return item
  }
  const removed = withdraw(false)
  const shared = withdraw(true)
  fs.writeFileSync(policyPath,JSON.stringify({...originalPolicy,
    revokedHashes:[...originalPolicy.revokedHashes, removed.large.sha256, removed.thumb.sha256],
    revokedRelations:[...originalPolicy.revokedRelations, shared.target+':'+shared.role]}))
  assert.throws(check,/已撤/)
  fs.writeFileSync(path, JSON.stringify(m))
  publish()
  check()
  const data = fs.readFileSync(live + find('.json'), 'utf8')
  for (const p of [removed.thumb, removed.large]) {
    assert(!fs.existsSync(live + 'static/images/' + p.file))
    assert(!JSON.stringify(manifest()).includes(p.file))
    assert(!data.includes(p.sha256))
  }
  assert(fs.existsSync(live + 'static/images/' + shared.thumb.file))
  assert.equal(fs.existsSync(live + 'static/images/' + shared.large.file), hasOriginals)
  assert(data.includes(hasOriginals ? shared.large.file : shared.large.sha256))
  const tool = local + 'tools/release.mjs'
  const program = fs.readFileSync(tool, 'utf8')
  assert(program.includes('600000000'))
  fs.writeFileSync(tool, program.replace('600000000', '1'))
  assert.throws(check, /图集超限/)
  fs.writeFileSync(tool, program)
  rel('off')
  assert.equal(find('.json'), text)
  assert(!JSON.stringify([manifest().current,manifest().previous]).includes('.webp'))
  check()
  assert.equal(sha(fs.readFileSync(root + 'release.json')), backup)
  console.log('中断恢复、撤回、预算与无图回退演练通过', hasOriginals ? '含本地大图' : '仅远程大图')
} finally {
  fs.rmSync(temp, { recursive: true, force: true })
}
