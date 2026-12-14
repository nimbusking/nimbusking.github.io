import assert from 'node:assert/strict'
import fs from 'node:fs'
import { sha } from './data.mjs'
import { evidence, legacyIndex, register } from './media-plan.mjs'

import { bindings } from './media-bindings.mjs'

export const physical = r => ({ ...r.legacy, ...r.previous, ...r.current })
const img = name => 'static/images/' + name
const filename = hash => hash.slice(0,24) + '.webp'

// Keep logical dependencies apart from physical ownership. A file shared with
// current need not be copied twice, but may be needed after the next rotation.
export function preserve({ old, live, dir, current, same, delivery, rules, save }) {
  const previous = {}, legacy = {}, hashes = new Map(), pins = legacyIndex(hashes)
  const historical = physical(old)
  const blocked = new Set(rules.revokedHashes)
  const dependencies = same ? old.previousDependencies : {
    files: Object.keys(old.current).filter(k => /^static\/(assets|data)\//.test(k)),
    bindings: bindings(old),
  }
  const previousDependencies = { files:[], bindings:{} }
  const priorObjects = new Map()
  const priorBindings = bindings(dependencies)
  for (const [slug,binding] of Object.entries(priorBindings)) {
    const e = evidence('receipts',binding.receiptSha256)
    assert.equal(binding.issuer,e.schema === 1 ? 'actions-v1' : 'local-r2','前版凭证类型不符')
    assert.equal(e.status,'verified')
    assert.equal(e.planSha256,binding.planSha256)
    assert.equal(e.parentReleaseSha256,binding.parentReleaseSha256)
    assert.equal(e.slug ?? 'lga1700',slug)
    assert.equal(evidence('plans',e.planSha256).delivery,binding.delivery)
    priorObjects.set(slug,new Map(e.objects.map(obj => [obj.sha256,obj])))
  }
  for (const [k,d] of Object.entries(current)) {
    if (k.endsWith('.webp')) register(hashes,d.sha256)
    if (k.startsWith('static/') && historical[k] && k !== 'static/assets/vue-license.txt')
      assert.deepEqual(d,historical[k],'散列路径内容冲突 ' + k)
  }
  function restore(k, hash, owner) {
    assert(historical[k] && historical[k].sha256 === hash, '历史依赖缺失 ' + k)
    if (k.endsWith('.webp')) register(hashes,hash)
    if (current[k] || previous[k] || legacy[k]) return
    owner[k] = historical[k]
    save(dir + '/' + k,fs.readFileSync(live + '/' + k))
  }
  function keep(k, hash, owner) {
    assert(historical[k]?.sha256 === hash, '未登记历史文件 ' + k)
    if (k.endsWith('.json')) {
      const data = JSON.parse(fs.readFileSync(live + '/' + k))
      const local = new Set()
      let remote = false
      for (const b of data.boards) for (const [role, p] of Object.entries(b.media || {})) {
        if (rules.revokedRelations.includes(b.id + ':' + role)) return false
        if (owner === previous && delivery[data.platform] === 'none') return false
        for (const v of [p.thumb,p.large]) {
          if (v.source === 'r2-v1') {
            if (blocked.has(v.sha256) || delivery[data.platform] === 'local') return false
            const obj = priorObjects.get(data.platform)?.get(v.sha256)
            assert(obj?.publicVerified && obj.storeVerified && obj.w === v.w && obj.h === v.h, '前版外图未验真')
            remote = true
          } else {
            assert(/^[a-f0-9]{24}\.webp$/.test(v.file))
            const key = img(v.file)
            const d = historical[key]
            assert(d && (!v.sha256 || d.sha256 === v.sha256), '旧数据缺少站内图片 ' + key)
            if (blocked.has(d.sha256)) return false
            local.add(key)
          }
        }
      }
      if (remote) previousDependencies.bindings[data.platform] = priorBindings[data.platform]
      for (const key of local) restore(key,historical[key].sha256,owner)
    }
    restore(k,hash,owner)
    return true
  }
  for (const k of dependencies.files) {
    assert(/^static\/(assets|data)\/[\w.-]+$/.test(k) && historical[k])
    if (keep(k,historical[k].sha256,previous)) previousDependencies.files.push(k)
  }
  if (rules.legacy === 'retain') {
    for (const h of [...pins.thumb, ...pins.large]) {
      if (!blocked.has(h)) restore(img(filename(h)),h,legacy)
    }
    // Retired JSON may not be recreated by rolling back a different object.
    for (const [k,hash] of Object.entries(pins.static)) {
      if (old.retiredLegacy?.includes(k)) continue
      keep(k,hash,legacy)
    }
  }
  const retiredLegacy = Object.keys(pins.static).filter(k => !(current[k] || previous[k] || legacy[k]))
  if (rules.legacy === 'retire') {
    assert(Object.values(delivery).every(m => m !== 'dual'), '双份仍需旧图')
    for (const h of pins.large) {
      const k = img(filename(h))
      assert(!previous[k], '上一版仍依赖旧图，先发布双份版本')
    }
  }
  return { previous, legacy, previousDependencies, retiredLegacy }
}

// Fail closed on an interrupted swap. Recovery never deletes an unknown directory.
export function installSnapshot({root, live, dir, file, tmp, validate, release, previousHash}) {
  const journal = root + '.work/release.pending'
  fs.writeFileSync(tmp + '/release.json', JSON.stringify(release,null,2)+'\n')
  fs.writeFileSync(journal, JSON.stringify({tmp,previousHash}), {flag:'wx'})
  try {
    assert.equal(sha(fs.readFileSync(file)),previousHash,'并发改动了旧清单')
    fs.renameSync(live,tmp + '/backup')
    try {
      fs.renameSync(dir,live)
      validate(live,release)
      fs.renameSync(tmp + '/release.json',file)
    } catch (e) {
      if (fs.existsSync(live)) fs.renameSync(live,tmp + '/failed')
      fs.renameSync(tmp + '/backup',live)
      throw e
    }
  } finally {
    if (fs.existsSync(live)) fs.unlinkSync(journal)
  }
}

export function recover({root,live,file,validate}) {
  const journal = root + '.work/release.pending'
  const {tmp,previousHash} = JSON.parse(fs.readFileSync(journal))
  assert(tmp.startsWith(root+'.work/') && /^snapshot-[\w-]+$/.test(tmp.slice((root+'.work/').length)))
  const bytes = fs.readFileSync(file)
  const release = JSON.parse(bytes)
  if (sha(bytes) === previousHash && fs.existsSync(tmp+'/backup')) {
    validate(tmp+'/backup',release)
    if (fs.existsSync(live)) fs.renameSync(live,tmp+'/interrupted')
    fs.renameSync(tmp+'/backup',live)
  }
  validate(live,release)
  fs.unlinkSync(journal)
}
