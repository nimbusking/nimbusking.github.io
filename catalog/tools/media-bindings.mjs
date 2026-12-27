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

export function localReceipt(plan, objects, times, verifiedAtUtc = new Date().toISOString(), reusedFrom) {
  return {schema:2, ...(reusedFrom && {reusedFrom}), issuer:'local-r2', slug:plan.slug, base, planSha256:digest(plan),
    parentReleaseSha256:plan.parentReleaseSha256, status:'verified', verifiedAtUtc,
    verifiedObjects:objects.length, times,
    objects:objects.map(obj => ({...obj, https:true, redirects:0, status:200,
      cacheControl, publicVerified:true, storeVerified:true}))}
}

// 文件名就是内容摘要，图床对象不可覆盖。逐张核对过的旧图沿用原记录和原时间，
// 每次只核对新增的图片，并随机抽查部分旧图。
export const sampleSize = 30
const evidenced = ({https,redirects,status,cacheControl:cache,publicVerified,storeVerified,...obj}) => {
  assert(https === true && redirects === 0 && status === 200 && cache === cacheControl &&
    publicVerified === true && storeVerified === true, '旧凭证中的图片未通过双端核验')
  return obj
}

// 返回旧凭证中内容、尺寸和大小均一致的图片及其核对时间。
export function reusable(key, slug, objects) {
  const prior = evidence('receipts', key)
  assert(prior.issuer === 'local-r2' && prior.schema === 2 && prior.status === 'verified' && prior.slug === slug &&
    prior.base === base && prior.times?.length === prior.objects.length, '旧凭证不能沿用')
  const known = new Map(prior.objects.map((obj,i) => [obj.sha256,{obj:digest(evidenced(obj)),time:prior.times[i]}]))
  return new Map(objects.filter(obj => known.get(obj.sha256)?.obj === digest(obj))
    .map(obj => [obj.sha256,known.get(obj.sha256).time]))
}

// 本次实际核对过的图片，即没有沿用旧时间的图片。
export function freshObjects(receipt, objects) {
  if (!receipt.reusedFrom) return objects
  const old = reusable(receipt.reusedFrom,receipt.slug,objects)
  return objects.filter((obj,i) => old.get(obj.sha256) !== receipt.times[i])
}

// Only the two pre-audit plans need their original text inputs reconstructed.
// New activations and subsequent plans still bind every JSON file verbatim.
const preAudit = {
  am5: 'c38cb722f66cc7eb773ea890f0be414cdc6dfaf228215f375850cc02b768355d',
  lga1851: 'ed62cf5cecdef853d5f3eda4f801424497451306074c8ae0479af2f14f327cab'
}

// 2026-12-26 的三份凭证没有单列型号身份。这里按当时的原文件补记，左边是原文件摘要。
const identityLocks = {
  // lga1700/added/records.json
  '2b57b0ea59ced9f759bdb8c34581e5135df0bc8114eb19a8f425ec00a0a125af': '2d15efcf6f9fe54efb6cfeb0d42e5cb4df8cb896e1ec2ff2c29ea8c762a746b0',
  // am5/added/records.json
  '47cbe26af0f2f44a5d3a457a1b9b4830271479d8ebe9a296f38d98f38a2de1c1': 'd55406038a0b5dc1816ecb555b974b84e4d64d036a0fdfa054c1f22d6081cfce',
  // lga1851/added/erying.json
  '1095541c6de5c5b24f85c4a65842579f8731afb3d1d37d27139cf129caa6fe74': '40f3a99c86dccd7963dc78e3f0a5e5fba89816aee2c2827764ea247df514bca0',
  // lga1851/added/galaxy.json
  '6435e67df550be922d5db52acde10c4ab25b1a8465b8270d503d4305ceb02d28': '9aaae3f87e51b782d3fad0fe4b80a14aba7f2c0d36d86eb8a2dcf95106c33b80',
  // lga1851/added/gigabyte.json
  '4aee5f364d5747b2d0e3aad5148181899617dc38603c702fee0c94991fa1311c': '65448faec8ade070f89d08ac2b51fbf304ec362681c22e74a15d11e8778cfa13',
  // lga1851/added/maxsun.json
  '8cbd8aeb41a9e9231e568a09a4619777199afc2d52541304c28aebce56de3729': '6fccaaadebdb7484b098510b42ca96d7d3d0d403c9290a848e8f310cbca1c54e',
  // lga1851/added/msi.json
  '763b51470bd2cf9acba029d31137bf5635cddf0e2af6761dbb6be18cf3776d43': '9ed8851d0d0073cc7881a5b90e257fa49f2b6ab0dbe8e8b9180cc0277d9b59d8',
  // lga1851/added/onda.json
  'd5cb54b1826aefc881b898f7c4752b463a49b64509a710464dda38af17be1b1d': '908b78e60d9129f3c9df9e2a07edf093adf8efb8b31e7a5d56b2560141935fec',
  // lga1851/added/records.json
  '3fdc771cd8caef5266c00958640fbff52d2fc26a03d74f0eb48281c5ed45743a': '2a2dafcc8114c245cd7dcbc4d13c9a997eda6b8a199b5272fce8fa519a452504',
  // lga1851/added/supermicro.json
  '3e618f27734bd5dce5ef896cd8dec084d469485460ec5af64621a45c837bd8e9': '1aa6823cba8a6c0f145ebc8ea94d6b346faf420eeb77fe3df2a940d3ebef17be'
}

// 已启用的凭证只允许补录参数变化。型号身份一致时沿用原摘要，不必重新核对图片。
function keepText({identitySha256, ...item}, was) {
  const locked = was?.identitySha256 ?? identityLocks[was?.sha256]
  if (identitySha256 && identitySha256 === locked) return was
  return was?.identitySha256 ? {...item, identitySha256} : item
}

// 校订只改参数，不涉及图片。去掉凭证当天及之后的条目，余下部分须与当时的文件逐字节一致。
// 凭证当天的条目可能在签发前就已录入，所以再从末尾逐条去掉这类条目，找出当时的文件。
// 凭证早于校订文件时，文件中只能有这类条目。
export function keepOverrides(item, was, issued, bytes = regular(item.path)) {
  const data = JSON.parse(bytes)
  const later = e => /^\d{4}-\d{2}-\d{2}$/.test(e.reviewed) && e.reviewed >= issued
  const edits = data.edits.filter(e => !later(e))
  if (!was) return edits.length ? item : []
  const matches = edits => sha(JSON.stringify({...data, edits}, null, 2) + '\n') === was.sha256
  if (item.sha256 === was.sha256 || matches(edits)) return was
  for (let n = data.edits.length; n > 0 && later(data.edits[n - 1]); n--)
    if (matches(data.edits.slice(0, n - 1))) return was
  return item
}

export function checkLocal(receipt, plan, reg, slug, parent, fresh) {
  const current = localPlan(reg, slug, parent, fresh ? toolDigest() : plan.toolSha256)
  if (!fresh && digest(plan) === preAudit[slug]) {
    const path = 'platforms/' + slug + '/overrides.json'
    if (slug === 'lga1851') current.inputs = current.inputs.filter(i => i.path !== path)
    else current.inputs = current.inputs.map(i => i.path === path ? originalOverrideInput(i) : i)
  }
  if (!fresh) current.inputs = current.inputs.flatMap(item => item.path === 'platforms/' + slug + '/overrides.json'
    ? keepOverrides(item, plan.inputs.find(i => i.path === item.path), receipt.verifiedAtUtc.slice(0,10)) : item)
  if (!fresh) current.inputs = current.inputs.map(item => keepText(item, plan.inputs.find(i => i.path === item.path)))
  assert.deepEqual(plan, current, '本机图集计划与输入不符')
  const { times, verifiedAtUtc } = receipt
  const finish = utc(verifiedAtUtc)
  assert(Array.isArray(times) && times.length === reg.objects.length && times.length > 0)
  const now = Date.now()
  const checked = new Set(freshObjects(receipt,reg.objects))
  reg.objects.forEach((obj,i) => {
    const verified = utc(times[i])
    assert(verified <= finish && (!fresh || (finish <= now && (!checked.has(obj) || now - verified <= 86400000))), '本机收据过期或时间异常')
  })
  if (receipt.reusedFrom) {
    const old = reusable(receipt.reusedFrom,slug,reg.objects)
    const sampled = reg.objects.filter(obj => checked.has(obj) && old.has(obj.sha256)).length
    assert(sampled >= Math.min(sampleSize,old.size), '旧图抽查数量不足')
  }
  assert.deepEqual(receipt, localReceipt(plan,reg.objects,times,verifiedAtUtc,receipt.reusedFrom), '未通过双端图像验真')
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
