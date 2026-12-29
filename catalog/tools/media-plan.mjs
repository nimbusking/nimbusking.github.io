import { info } from '../src/platforms.ts'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { root, sha, read, buildData, buildOriginal, platforms } from './data.mjs'

export const base = 'https://img.nimbusk.cc/mb/full/'
export const cacheControl = 'public, max-age=14400, s-maxage=86400, no-transform'
const hex = /^[a-f0-9]{64}$/
const commit = /^[a-f0-9]{40}$/
const short = (hash) => hash.slice(0, 24) + '.webp'
const byHash = (a, b) => a.sha256 < b.sha256 ? -1 : a.sha256 === b.sha256 ? 0 : 1
export function canonical(v) {
  return JSON.stringify(v, (_, x) => x && typeof x === 'object' && !Array.isArray(x)
    ? Object.fromEntries(Object.keys(x).sort().map(k => [k, x[k]])) : x)
}
export const digest = obj => sha(canonical(obj))

export function regular(name) {
  const f = path.resolve(root,name)
  const stat = fs.lstatSync(f)
  assert(stat.isFile() && stat.nlink === 1 && fs.realpathSync(f) === f, '不是独立普通文件 ' + name)
  return fs.readFileSync(f)
}

export function policy() {
  const p = read('media/policy')
  assert(p.version === 1 && ['retain','retire'].includes(p.legacy))
  assert(p.revokedRelations.every(x => /^[a-z0-9-]+-\d{6}:(board|rear_io)$/.test(x)))
  assert(p.revokedHashes.every(x => hex.test(x)))
  if (p.legacy === 'retire') assert(/^https:\/\/github\.com\/nimbusking\/nimbusking\.github\.io\/issues\/\d+$/.test(p.retirementApproval),
    '回收前须登记旧链处置审批')
  return p
}

export function register(map, hash) {
  assert(hex.test(hash))
  const name = short(hash)
  assert(!map.has(name) || map.get(name) === hash, '短名冲突 ' + name)
  map.set(name, hash)
}

export function legacyIndex(hashes = new Map()) {
  const bytes = regular('media/legacy.json')
  assert.equal(sha(bytes), '6e2092c5badf3f149702c1f92aa3cfbe6add7dae67a56bd89af788dafa1af5f3', '旧链基准被改写')
  const legacy = JSON.parse(bytes)
  for (const hash of [...legacy.thumb, ...legacy.large]) register(hashes, hash)
  return legacy
}

export function sourceFile(slug, file) {
  assert(Object.hasOwn(platforms, slug) && /^[0-9a-f]{24}\.webp$/.test(file))
  const pool = platforms[slug].adapter
  assert(/^[a-z0-9-]+$/.test(pool) && Object.hasOwn(platforms, pool))
  return 'platforms/' + pool + '/images/' + file
}

export function inspectVariant(bytes, pic, large) {
  assert.equal(sha(bytes), pic.sha256, '审核图字节不符 ' + pic.file)
  assert(bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.readUInt32LE(4) === bytes.length - 8 &&
    bytes.toString('ascii', 8, 12) === 'WEBP', 'WebP 格式错误')
  const codec = bytes.toString('ascii', 12, 16)
  let w, h
  // 新图可用有损压缩，须在图集清单里标明 lossy。未标明的仍须无损。
  if (large) assert(pic.lossless === false ? ['VP8 ', 'VP8X'].includes(codec) : codec === 'VP8L', '详情图压缩方式与清单不符')
  if (codec === 'VP8L') {
    assert.equal(bytes[20], 47)
    const bits = bytes.readUInt32LE(21)
    w = (bits & 16383) + 1
    h = ((bits >>> 14) & 16383) + 1
  } else if (codec === 'VP8X') {
    w = bytes.readUIntLE(24, 3) + 1
    h = bytes.readUIntLE(27, 3) + 1
  } else {
    assert.equal(codec, 'VP8 ')
    w = bytes.readUInt16LE(26) & 16383
    h = bytes.readUInt16LE(28) & 16383
  }
  assert(w === pic.w && h === pic.h, '图片宽高不符 ' + pic.file)
}

// 补录参数可以单独更正。图片只取决于编号对应哪款主板，所以只锁定型号身份。
// 图片清单、编号表和排除名单不在此列，仍按整个文件锁定。
const addedText = /^platforms\/[a-z0-9-]+\/added\/(?!(?:media|identities|excluded)\.json$)[a-z0-9-]+\.json$/
export function identityDigest(bytes) {
  const data = JSON.parse(bytes)
  const pick = r => ['brand','model','chipset','memory_type'].map(k => r?.[k] ?? null)
  return digest(Array.isArray(data) ? data.map(pick)
    : Object.entries(data).map(([key,r]) => [key,r.ids,r.vendorIndex ?? null,pick(r.values)]))
}

// Build from reviewed target IDs, never from loose files or workbook anchor order.
export function registry(slugs, remoteReceiptSha256, { staged = false, added = false } = {}) {
  const rules = policy(), hashes = new Map(), pictures = new Map(), refs = [], routes = new Map()
  const files = new Set(['platforms/index.json','media/policy.json','media/legacy.json','package.json','package-lock.json'])
  legacyIndex(hashes)
  // Only remote snapshots can omit originals. Reconstruct the object list
  // from approved relationships, borrowing only length and alpha from the
  // content-addressed receipt. The caller binds it to the complete plan.
  const archived = new Map()
  if (remoteReceiptSha256) {
    const record = evidence('receipts', remoteReceiptSha256)
    assert(record.status === 'verified' && record.base === base, '外图验真记录无效')
    for (const obj of record.objects) archived.set(obj.sha256, obj)
  }
  for (const slug of [...slugs].sort()) {
    ;(added ? buildData : buildOriginal)(slug, true, hashes)
    const folder = 'platforms/' + slug + '/'
    for (const name of fs.readdirSync(root + folder).filter(n => n.endsWith('.json'))) files.add(folder + name)
    const items = read(folder+'media').items
    if (added && ['am5','lga1700','lga1851'].includes(slug)) {
      for(const name of fs.readdirSync(root+folder+'added').filter(n=>n.endsWith('.json')))
        files.add(folder+'added/'+name)
      const records=read(folder+'added/records')
      for(const p of read(folder+'added/media')) {
        if (!Object.hasOwn(records,p.target)) {
          items.push({...p,added:true})
          continue
        }
        for(const [profile,n] of Object.entries(records[p.target].ids))
          items.push({...p,profile,target:slug+'-'+String(n).padStart(6,'0'),added:true})
      }
    }
    for (const item of items) {
      const id = item.target + ':' + item.role
      assert(!rules.revokedRelations.includes(id), '已撤关系 ' + id)
      for (const [variant, pic] of [['thumb',item.thumb],['large',item.large]]) {
        register(hashes, pic.sha256)
        assert(!rules.revokedHashes.includes(pic.sha256), '已撤内容 ' + pic.file)
        const name = item.added && variant === 'large' && staged ? '.work/gap/images/'+pic.file : staged && variant === 'large'
          ? '.work/' + slug + '/images/' + pic.file : sourceFile(slug, pic.file)
        if (variant === 'thumb') {
          inspectVariant(regular(name), pic, false)
          continue
        }
        const obj = { ...pic, format:'webp', mime:'image/webp',
          key: 'mb/full/' + pic.sha256 + '.webp', rgbaSha256: item.rgba, lossless:item.lossy !== true }
        if (remoteReceiptSha256 && !(item.added && staged) && !fs.lstatSync(root + name, { throwIfNoEntry:false })) {
          const known = archived.get(pic.sha256)
          assert(known && Number.isSafeInteger(known.bytes) && known.bytes >= 26 && known.bytes <= 16_777_216 &&
            typeof known.alpha === 'boolean', '缺少已核准大图 ' + pic.file)
          obj.bytes = known.bytes
          obj.alpha = known.alpha
          checkObject(known, obj)
        } else {
          const bytes = regular(name)
          inspectVariant(bytes, obj, true)
          obj.bytes = bytes.length
          obj.alpha = obj.lossless ? Boolean(bytes[24] & 16) : bytes.toString('latin1', 12, 16) === 'VP8X' && Boolean(bytes[20] & 16)
          routes.set(pic.sha256, name)
        }
        if (pictures.has(pic.sha256)) assert.deepEqual(pictures.get(pic.sha256), obj, '共图元数据不一致')
        pictures.set(pic.sha256, obj)
      }
      refs.push({ slug, ...(item.profile && {profile:item.profile}), target:item.target, role:item.role, ref:item.ref, original:item.original,
        thumb:item.thumb.sha256, large:item.large.sha256 })
    }
  }
  refs.sort((a,b) => (a.target + a.role) < (b.target + b.role) ? -1 : 1)
  const objects = [...pictures.values()].sort(byHash)
  const inputs = [...files].sort().map(path => {
    const b = regular(path)
    return { path, bytes:b.length, sha256:sha(b),
      ...(addedText.test(path) && {identitySha256:identityDigest(b)}) }
  })
  const original = [...slugs].find(slug => info[slug].local)
  const initial = inputs.find(i => i.path === 'platforms/' + original + '/media.json')
  if (!added && slugs.length === 1 && initial?.sha256 === '9ba4cc044efcde0786d0f5481fff8b3f7c987019d7c1d4a4180bfe00b9ff4b5d') {
    assert.equal(objects.length,857)
    assert.equal(refs.length,954)
    assert.equal(objects.reduce((n,v) => n+v.bytes,0),531771098)
  }
  assert(objects.length > 0)
  const localObjects = objects.filter(obj => routes.has(obj.sha256))
  return { inputs, refs, objects, localObjects, readSource(obj) {
    assert(routes.has(obj.sha256), '缺少大图原件 ' + obj.file)
    return regular(routes.get(obj.sha256))
  } }
}

export function makePlan(reg, { toolCommit, inputCommit, parentReleaseSha256, delivery }, historical = false) {
  assert(commit.test(toolCommit) && commit.test(inputCommit) && hex.test(parentReleaseSha256))
  assert(['dual','remote'].includes(delivery))
  if (!historical) assert.equal(policy().legacy, delivery === 'remote' ? 'retire' : 'retain', '交付模式与旧链策略不符')
  return { schema:1, policyVersion:1, destination:'public-mb-v1', base, delivery, toolCommit, inputCommit,
    parentReleaseSha256, inputs:reg.inputs, relationsSha256:digest(reg.refs), objectsSha256:digest(reg.objects),
    expectedReferences: reg.refs.length, expectedObjects: reg.objects.length }
}

export function receiptHeader(plan) {
  const { inputs, objectsSha256, delivery, ...fields } = plan
  return { ...fields, planSha256:digest(plan), status:'verified', verifiedObjects:plan.expectedObjects }
}

function checkObject(result, obj) {
  assert.equal(result.alpha,obj.alpha,'透明度与核准对象不符')
  assert.deepEqual(result, { ...obj, https:true, redirects:0, status:200,
    cacheControl, publicVerified:true, storeVerified:true }, '未验真或对象不符 ' + obj.file)
}

export function checkReceipt(e, plan, objects, fresh = false) {
  const { run, attempt, verifiedAtUtc, objects:results, ...header } = e
  assert.deepEqual(header, receiptHeader(plan), '验真记录或发布基线不符')
  assert(Number.isSafeInteger(run) && run > 0 && Number.isSafeInteger(attempt) && attempt > 0)
  const time = Date.parse(verifiedAtUtc)
  assert(Number.isFinite(time) && new Date(time).toISOString() === verifiedAtUtc)
  if (fresh) assert(time <= Date.now() && Date.now()-time <= 86400000, '验真记录过期')
  assert(results.length === plan.expectedObjects && objects.length === results.length, '对象数不符')
  for (let i=0; i<objects.length; i++) checkObject(results[i],objects[i])
}

export function evidence(kind, hash) {
  assert(['plans','receipts'].includes(kind) && hex.test(hash))
  const bytes = regular('media/' + kind + '/' + hash + '.json')
  assert.equal(sha(bytes), hash, '清单文件摘要不符')
  const value = JSON.parse(bytes)
  assert(bytes.equals(Buffer.from(canonical(value))))
  return value
}

export function originalOverrides(bytes) {
  const over = JSON.parse(bytes)
  const edits = over.edits.filter(e => {
    if (!Object.hasOwn(e,'reviewed')) return true
    assert(/^\d{4}-\d{2}-\d{2}$/.test(e.reviewed), '校订缺少有效的复核日期')
    return false
  })
  return JSON.stringify({...over, edits}, null, 2)
}

export function originalOverrideInput(item) {
  const {path} = item
  const bytes = regular(path)
  assert.deepEqual(item, {path, bytes:bytes.length, sha256:sha(bytes)}, '校订文件已变化')
  assert(bytes.equals(Buffer.from(JSON.stringify(JSON.parse(bytes), null, 2) + '\n')), '校订文件格式与原版不符')
  const original = Buffer.from(originalOverrides(bytes) + '\n')
  return {path, bytes:original.length, sha256:sha(original)}
}

export function verifyBinding(reg, binding, delivery, fresh) {
  const plan = evidence('plans', binding.planSha256)
  const receipt = evidence('receipts', binding.receiptSha256)
  assert.equal(plan.delivery, delivery)
  assert.equal(plan.parentReleaseSha256, binding.parentReleaseSha256)
  assert(!fresh && frozen[delivery] === binding.receiptSha256, '归档收据不可用于新激活')
  const inputs = reg.inputs.map(item => {
    // Only project the three historical files. Each result must still match
    // the original SHA-256 inside the immutable plan bound by the receipt.
    let text
    if (item.path === 'platforms/index.json') text = JSON.stringify(Object.fromEntries(
      Object.entries(platforms).filter(([slug]) => info[slug].local)))
    else if (item.path === 'media/policy.json') text = JSON.stringify({
      version:1, legacy:delivery === 'dual' ? 'retain' : 'retire',
      retirementApproval:delivery === 'dual' ? null : 'https://github.com/nimbusking/nimbusking.github.io/issues/9',
      revokedRelations:[], revokedHashes:[]
    }, null, 2)
    // Text corrections added after the receipt carry their own review date.
    // Images and their targets live in media.json and stay bound as before.
    else if (item.path === 'platforms/lga1700/overrides.json') return originalOverrideInput(item)
    else return item
    const bytes = Buffer.from(text + '\n')
    return {path:item.path, bytes:bytes.length, sha256:sha(bytes)}
  })
  assert.deepEqual(plan, makePlan({...reg, inputs}, plan, true), '历史计划与当前 Intel 输入不一致')
  checkReceipt(receipt, plan, reg.objects, fresh)
  return receipt
}

const frozen = {
  remote: 'a918ebc2ea4d5ccb301b37a1371b85975fed6d98f62f7472477c0617197cc18b',
  dual: 'db09e97b502177d607bf113288abb3fe588e79aa4f3505ec4c59dfe560295c43'
}
