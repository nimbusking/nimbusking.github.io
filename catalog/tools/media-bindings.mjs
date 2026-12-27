import assert from 'node:assert/strict'
import { platforms, sha } from './data.mjs'
import { base, cacheControl, digest, evidence, originalOverrideInput, registry, verifyBinding, regular } from './media-plan.mjs'

const hex = /^[a-f0-9]{64}$/
const utc = value => {
  const ms = Date.parse(value)
  assert(Number.isFinite(ms) && new Date(ms).toISOString() === value, '无效验真时间')
  return ms
}

// Read the pre-AM5 manifest without editing or re-signing either archived receipt.
export function bindings(release) {
  if (release.bindings) return release.bindings
  if (!release.receiptSha256) return {}
  const receiptSha256 = release.receiptSha256
  const receipt = evidence('receipts', receiptSha256)
  return {lga1700: {issuer:'actions-v1', delivery: release.delivery?.lga1700 ?? 'dual',
    receiptSha256, planSha256:release.planSha256 ?? receipt.planSha256,
    parentReleaseSha256:release.parentReleaseSha256 ?? receipt.parentReleaseSha256}}
}

export function toolDigest() {
  const files = ['media-bindings.mjs','media-plan.mjs','local-media.mjs','media-transfer.mjs']
    .map(n => 'tools/' + n)
  for (const file of ['config','storage','transfer','motherboard','state'])
    files.push('../tools/local-r2/' + file + '.cjs')
  return digest(files.map(file => [file,sha(regular(file))]))
}

export function localPlan(reg, slug, parentReleaseSha256, toolSha256 = toolDigest()) {
  assert(hex.test(parentReleaseSha256) && hex.test(toolSha256))
  assert(Object.hasOwn(platforms,slug) && platforms[slug].adapter === slug)
  assert(reg.refs.length > 0 && reg.refs.every(r => r.slug === slug))
  const inputs = reg.inputs.filter(i => i.path.startsWith('platforms/' + slug + '/'))
  return {schema:2, issuer:'local-r2', slug, delivery:'remote', base, parentReleaseSha256, toolSha256,
    inputs, platformSha256:digest(platforms[slug]), relationsSha256:digest(reg.refs),
    objectsSha256:digest(reg.objects), expectedObjects:reg.objects.length, expectedReferences:reg.refs.length}
}

export function localReceipt(plan, objects, times, verifiedAtUtc = new Date().toISOString()) {
  return {schema:2, issuer:'local-r2', slug:plan.slug, base, planSha256:digest(plan),
    parentReleaseSha256:plan.parentReleaseSha256, status:'verified', verifiedAtUtc,
    verifiedObjects:objects.length, times,
    objects:objects.map(obj => ({...obj, https:true, redirects:0, status:200,
      cacheControl, publicVerified:true, storeVerified:true}))}
}

// Only the two pre-audit plans need their original text inputs reconstructed.
// New activations and subsequent plans still bind every JSON file verbatim.
const preAudit = {
  am5: 'c38cb722f66cc7eb773ea890f0be414cdc6dfaf228215f375850cc02b768355d',
  lga1851: 'ed62cf5cecdef853d5f3eda4f801424497451306074c8ae0479af2f14f327cab'
}

export function checkLocal(receipt, plan, reg, slug, parent, fresh) {
  const current = localPlan(reg, slug, parent, fresh ? toolDigest() : plan.toolSha256)
  if (!fresh && digest(plan) === preAudit[slug]) {
    const path = 'platforms/' + slug + '/overrides.json'
    if (slug === 'lga1851') current.inputs = current.inputs.filter(i => i.path !== path)
    else current.inputs = current.inputs.map(i => i.path === path ? originalOverrideInput(i) : i)
  }
  assert.deepEqual(plan, current, '本机图集计划与输入不符')
  const { times, verifiedAtUtc } = receipt
  const finish = utc(verifiedAtUtc)
  assert(Array.isArray(times) && times.length === reg.objects.length && times.length > 0)
  const now = Date.now()
  for (const time of times) {
    const verified = utc(time)
    assert(verified <= finish && (!fresh || (finish <= now && now - verified <= 86400000)), '本机收据过期或时间异常')
  }
  assert.deepEqual(receipt, localReceipt(plan,reg.objects,times,verifiedAtUtc), '未通过双端图像验真')
}

export function candidateBinding(key, parent) {
  const receipt = evidence('receipts', key)
  assert(receipt.issuer === 'local-r2' && receipt.schema === 2, '新激活需要本机插件收据')
  return { issuer:'local-r2', delivery:'remote', receiptSha256:key, planSha256:receipt.planSha256,
    parentReleaseSha256:parent }
}

export function checkPlatform(slug, delivery, binding, fresh = false) {
  const remote = ['remote','dual'].includes(delivery)
  assert(remote === Boolean(binding), '平台交付方式与验真证据不匹配 ' + slug)
  assert(remote || delivery === 'local')
  const added = remote && evidence('plans',binding.planSha256).inputs.some(i=>i.path.endsWith('/added/media.json'))
  const reg = registry([slug], delivery === 'remote' ? binding.receiptSha256 : undefined,{added})
  if (!remote) return reg
  assert.equal(binding.delivery,delivery)
  if (binding.issuer === 'actions-v1') {
    assert.equal(slug,'lga1700')
    verifyBinding(reg,binding,delivery,fresh)
  } else {
    assert.deepEqual(binding,candidateBinding(binding.receiptSha256,binding.parentReleaseSha256))
    checkLocal(evidence('receipts',binding.receiptSha256),evidence('plans',binding.planSha256),
      reg,slug,binding.parentReleaseSha256,fresh)
  }
  return reg
}

// Compare the activation to the reviewed base commit, independent of the
// snapshot parent used to rotate local pages.
export function checkTransition(release, before, beforeHash) {
  const prior = bindings(before), current = bindings(release)
  for (const [slug,binding] of Object.entries(current)) {
    const fresh = !prior[slug] || digest(prior[slug]) !== digest(binding)
    if (fresh) {
      assert.equal(binding.parentReleaseSha256,beforeHash,'验真后发布基线已更新')
      assert.equal(release.parentReleaseSha256,beforeHash,'快照父清单不匹配')
    }
    checkPlatform(slug,release.delivery[slug],binding,fresh)
  }
}
