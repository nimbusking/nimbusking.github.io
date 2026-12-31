import fs from 'node:fs'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { buildData, sha, platforms } from './data.mjs'
import { bindings, checkTransition } from './media-bindings.mjs'
import { evidence, legacyIndex, policy } from './media-plan.mjs'
import { valid } from '../src/catalog.ts'
import { sizes, routes } from './site-snapshot.mjs'
import { checkSite } from './site.mjs'

// Both sites use the same live blog tree, dependencies, language, timestamps
// and menu. Read only the reviewed motherboard snapshot from the previous ref.
function baseline({ git, sourceRef, temp }) {
  const content = git('show', sourceRef + ':catalog/release.json')
  const release = JSON.parse(content)
  const listed = git('ls-tree', '-rz', sourceRef, '--', 'source/motherboard').split('\0').filter(Boolean)
  const keys = listed.map(line => {
    assert(/^100644 blob [a-f0-9]+\tsource\/motherboard\/[a-zA-Z0-9_./-]+$/.test(line), '基线快照含非普通文件')
    return line.split('\t')[1].slice('source/'.length).replace(/\.md$/, '.html')
  })
  assert.deepEqual(keys.sort(), Object.keys(routes(release)).sort(), '基线与提交文件不一致')
  const archive = temp + 'before.tar'
  git('archive', '--format=tar', '--output=' + archive, sourceRef, 'source/motherboard')
  execFileSync('tar', ['-xf', archive, '-C', temp])
  fs.unlinkSync(archive)
  return { release, hash: sha(content), snapshot: temp + 'source/motherboard' }
}

const delivery = (release, slug) => !Object.hasOwn(release.modes,slug) ? null : release.delivery?.[slug] ?? (release.modes[slug] === 'off' ? 'none' : 'local')
const imageKey = hash => 'motherboard/static/images/' + hash.slice(0, 24) + '.webp'

function compareData(before, after, changed) {
  const audit = {}
  for (const slug in before.release.modes) assert(Object.hasOwn(after.release.modes, slug), '平台意外消失 ' + slug)
  for (const [slug, mode] of Object.entries(after.release.modes)) {
    const from = delivery(before.release, slug), to = delivery(after.release, slug)
    const current = after.current.get(slug)
    const previous = before.current.get(slug)
    const checked = buildData(slug, mode === 'approved', new Map(), to)
    assert.equal(current?.hash, sha(checked), '成品数据与核准输入不符 ' + slug)
    const updates = changed.filter(k => k === 'catalog/power/' + slug + '.json' || k === 'catalog/split/' + slug + '.json' || k === 'catalog/nominal/' + slug + '.json' ||
      k === 'catalog/nominal/' + slug + '-reviews.json' || k === 'catalog/facts/' + slug + '.json' || k === 'catalog/facts/unconfirmed.json' ||
      k.startsWith('catalog/platforms/' + slug + '/') && k.endsWith('.json'))
    const migration = from !== to
    const result = { from: previous ? from : null, to, boards: current.data.boards.length, references: current.references, updates }
    if (previous) {
      // A content update has to come from an actual reviewed input. During
      // migrations no other change may hide behind a new delivery schema.
      const onlyImages = updates.length > 0 && updates.every(k => /\/media(?:-policy)?\.json$/.test(k))
      if (migration || !updates.length || onlyImages) {
        const noMedia = [from, to].includes('none') || (!migration && onlyImages)
        const project = data => {
          if (!noMedia) return data
          return { ...data, boards: data.boards.map(({ media, ...row }) => row) }
        }
        assert.deepEqual(project(previous.data), project(current.data), '交付切换改变了主板内容 ' + slug)
      }
    } else assert(Object.hasOwn(platforms,slug) && platforms[slug].adapter === slug, '未登记新增平台 ' + slug)
    audit[slug] = result
  }
  return audit
}

function inspect(run, release, candidate) {
  const current = new Map(), objects = new Map()
  const receipts = new Map()
  const live = bindings(release), prior = bindings(release.previousDependencies || {})
  const expected = new Set()
  for (const b of Object.values(live))
    for (const obj of evidence('receipts', b.receiptSha256).objects) expected.add(obj.sha256)
  function lookup(key, hash) {
    if (!receipts.has(key)) {
      const record = evidence('receipts', key)
      assert.equal(record.status, 'verified')
      receipts.set(key, new Map(record.objects.map(o => [o.sha256, o])))
    }
    return receipts.get(key).get(hash)
  }
  for (const key of Object.keys(routes(release)).filter(k => k.endsWith('.json'))) {
    const relative = key.slice('motherboard/'.length)
    const primary = Boolean(release.current[relative])
    const slug = relative.split('/').at(-1).split('.')[0]
    const data = valid(JSON.parse(fs.readFileSync(run.output + key)), slug, true)
    const schema = data.schemaVersion
    delete data.schemaVersion
    let references = 0
    for (const row of data.boards) {
      for (const media of Object.values(row.media || {})) {
        references++
        for (const kind of ['thumb', 'large']) {
          const variant = media[kind]
          const { w, h } = variant
          let hash
          if (variant.source === 'r2-v1') {
            hash = variant.sha256
            const obj = lookup((primary ? live : prior)[slug].receiptSha256, hash)
            assert(obj?.publicVerified && obj.storeVerified && obj.w === w && obj.h === h, '外图缺少有效回读记录 ' + key)
            if (primary) objects.set(hash, obj.bytes)
          } else {
            const route = 'motherboard/static/images/' + variant.file
            hash = run.files[route]?.sha
            assert(hash && (!variant.sha256 || variant.sha256 === hash), '图片依赖丢失 ' + route)
          }
          media[kind] = { w, h, sha256: hash }
        }
      }
    }
    if (primary) {
      assert(!current.has(slug), '当前平台数据重复 ' + slug)
      const mode = delivery(release, slug)
      assert.equal(schema, ['dual', 'remote'].includes(mode) ? 2 : 1, key)
      if (mode === 'none') assert.equal(references, 0, key)
      current.set(slug, { data, references, hash: run.files[key].sha })
    }
  }
  assert.deepEqual([...current.keys()].sort(), Object.keys(release.modes).sort(), '当前平台清单错误')
  if (candidate) assert.deepEqual(new Set(objects.keys()),expected)
  return { release, current, objects }
}

function oldLinks(files, release) {
  const pins = legacyIndex(), rules = policy()
  const disabled = new Set(rules.revokedHashes)
  const retired = []
  assert.equal(release.legacyPolicy || 'retain', rules.legacy)
  for (const hash of [...pins.thumb, ...pins.large]) {
    const key = imageKey(hash)
    if (disabled.has(hash)) assert(!files[key], '撤回文件仍可读取 ' + key)
    else if (rules.legacy === 'retain') assert.equal(files[key]?.sha, hash, '旧图依赖缺失 ' + key)
    if (!files[key]) retired.push(key)
  }
  for (const [path, hash] of Object.entries(pins.static)) {
    const key = 'motherboard/' + path
    if (files[key]) assert.equal(files[key].sha, hash, '旧应用内容错误 ' + key)
    else {
      assert(release.retiredLegacy?.includes(path), '未登记旧应用退役 ' + key)
      retired.push(key)
    }
  }
  return { policy: rules.legacy, retired }
}

function archiveSize(run) {
  const dest = run.output + '../pages.tar'
  execFileSync('tar', ['-cf', dest, '-C', run.output, '.'])
  const size = fs.statSync(dest).size
  fs.unlinkSync(dest)
  return size
}

function compare({ before, a, b, release, changed }) {
  const old = inspect(a, before.release, false)
  const next = inspect(b, release, true)
  const platforms = compareData(old, next, changed)
  const legacy = oldLinks(b.files, release)
  const changes = []
  let removedImages = 0, otherDelta = 0
  for (const key of [...new Set([...Object.keys(a.files), ...Object.keys(b.files)])].sort()) {
    const from = a.files[key], to = b.files[key]
    if (from?.sha === to?.sha) continue
    const delta = (to?.bytes || 0) - (from?.bytes || 0)
    if (key.startsWith('motherboard/static/images/') && !to) removedImages -= delta
    else otherDelta += delta
    changes.push({ key, from: from ?? null, to: to ?? null, delta })
  }
  const prior = sizes(a.files, before.release)
  const saved = prior.bytes - sizes(b.files, release).bytes
  assert.equal(saved, removedImages - otherDelta, '逐项容量差无法解释')
  return {
    previousRelease: before.hash, prior, platforms, changes, legacy, removedImages, otherDelta, saved,
    remoteObjects: next.objects.size, remoteBytes: [...next.objects.values()].reduce((n, v) => n + v, 0),
    tarBytes: [archiveSize(a), archiveSize(b)],
  }
}

// Content-addressed historical evidence and local receipts are verified offline.
const release = JSON.parse(fs.readFileSync(new URL('../release.json',import.meta.url)))
const ref = process.env.CATALOG_BASE || 'HEAD'
assert(/^(?:HEAD|[a-f0-9]{40})$/.test(ref))
const atBase = name => execFileSync('git',['show',ref+':catalog/'+name+'.json'],{maxBuffer:8e6})
const before = atBase('release')
const baselineRelease = JSON.parse(before)
checkTransition(release,baselineRelease,sha(before))
// A rotation may drop unsafe dependencies, but cannot substitute evidence
// for a retained platform or introduce an unrelated previous payload.
const unchanged = sha(before) === sha(fs.readFileSync(new URL('../release.json',import.meta.url)))
const previous = unchanged ? baselineRelease.previousDependencies : baselineRelease
const pins = bindings(previous)
for (const [slug,binding] of Object.entries(bindings(release.previousDependencies || {})))
  assert.deepEqual(binding,pins[slug],'前版图集凭证与基线不符 ' + slug)
const allowed = new Set(unchanged ? previous.files : Object.keys(previous.current))
for (const key of release.previousDependencies?.files || [])
  assert(allowed.has(key),'前版文件并非来自对应基线 ' + key)
const oldPolicy = JSON.parse(atBase('media/policy')), rules = policy()
for (const k of ['revokedHashes','revokedRelations'])
  assert(oldPolicy[k].every(v => rules[k].includes(v)), '撤权清单不可缩减')
checkSite({ baseline, compare })
