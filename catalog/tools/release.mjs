import {snapshot,save,scan} from './snapshot.mjs'
import { info } from '../src/platforms.ts'
import fs from 'node:fs'
import path from 'node:path'
import { parseArgs } from 'node:util'
import assert from 'node:assert/strict'
import { root, read, platforms, sha, platformJsonLimit } from './data.mjs'
import { policy, digest, regular } from './media-plan.mjs'
import { preserve, physical, installSnapshot, recover } from './media-history.mjs'
import { bindings, candidateBinding, checkPlatform } from './media-bindings.mjs'

const {
  values: { platform, media, check, delivery: target, receipt, recover: restore },
} = parseArgs({
  options: {
    check: { type: 'boolean' },
    recover: { type: 'boolean' },
    delivery: { type: 'string' },
    receipt: { type: 'string' },
    platform: { type: 'string' },
    media: { type: 'string' },
  },
})
const live = path.resolve(root, '../source/motherboard')
const exists = fs.existsSync,
  file = root + 'release.json'
if (restore) {
  assert(!check && !platform && !media && !target && !receipt)
  recover({ root, live, file, validate })
  process.exit(0)
}
assert(!exists(root + '.work/release.pending'), '存在未完成切换，请检查后使用 --recover')
const old = read('release')
const previousHash = sha(fs.readFileSync(file))
const modes = { ...old.modes }
const delivery = old.delivery ? {...old.delivery} : Object.fromEntries(Object.entries(modes).map(
  ([slug, m]) => [slug, m === 'approved' ? 'local' : 'none']))
const rules = policy()
// Receipts issued against one baseline may activate several platforms together.
const selected = platform?.split(',') ?? []
const keys = receipt?.split(',') ?? []
assert(new Set(selected).size === selected.length && (!keys.length || keys.length === selected.length), '平台与收据应一一对应')
const receipts = Object.fromEntries(keys.map((key,i) => [selected[i],key]))
if (!check) {
  assert(
    selected.length > 0 && selected.every(slug => Object.hasOwn(platforms, slug)) && ['off', 'approved'].includes(media),
    '请指定 --platform 和 --media',
  )
  for (const slug of selected) {
    modes[slug] = media
    delivery[slug] = target || (media === 'approved' ? 'local' : 'none')
  }
} else assert(!media && !platform && !target && !receipt, '检查模式禁止更改交付选项')
const previousBindings = bindings(old)
const verified = {}
assert(!receipt || (media === 'approved' && target === 'remote'), '只有外图模式接收新收据')
for (const slug of Object.keys(modes).sort()) {
  const mode = delivery[slug]
  if (modes[slug] === 'off') {
    assert.equal(mode,'none')
    continue
  }
  assert.equal(modes[slug],'approved')
  if (!info[slug].local) assert.equal(mode,'remote',info[slug].socket+' 仅交付已验真的远程大图')
  const fresh = Object.hasOwn(receipts,slug)
  const binding = ['remote','dual'].includes(mode)
    ? fresh ? candidateBinding(receipts[slug],previousHash) : previousBindings[slug]
    : undefined
  const reg=checkPlatform(slug,mode,binding,fresh)
  if (['am5','lga1700','lga1851'].includes(slug))
    assert(reg.inputs.some(i=>i.path.endsWith('/added/media.json')), '补录图片需要重新验真 '+slug)
  if (fresh) {
    const proof = JSON.parse(regular('.work/public-' + receipts[slug] + '.json'))
    const time = Date.parse(proof.checked)
    assert(proof.receipt === receipts[slug] && proof.parent === previousHash && proof.slug === slug &&
      time <= Date.now() && time >= Date.now() - 86400000, '请对当前候选执行公开复验')
  }
  if (binding) verified[slug] = binding
}
if (rules.legacy === 'retire' && old.legacyPolicy !== 'retire')
  assert(target === 'remote' && selected.every(slug => old.delivery?.[slug] === 'dual') && receipt, '必须先经过双份观察和单独审批')
function validate(dir, r) {
  const files = scan(dir)
  assert.deepEqual(
    Object.keys(files).sort(),
    Object.keys(physical(r)).sort(),
    '快照文件缺失或未登记',
  )
  for (const [k, d] of Object.entries(physical(r)))
    assert.deepEqual(files[k], d, '摘要不符 ' + k)
  const size = (re) => Object.entries(files).reduce((n, [k, v]) => n + (re.test(k) ? v.bytes : 0), 0)
  assert(size(/\.webp$/) <= 600000000, '图集超限')
  for (const [k, v] of Object.entries(files)) {
    if (k.endsWith('.json')) assert(v.bytes <= platformJsonLimit(k) && k.endsWith(v.sha256.slice(0, 16) + '.json'))
    if (k.endsWith('.webp')) assert(k.endsWith(v.sha256.slice(0, 24) + '.webp'))
    if (k.endsWith('.md')) {
      const page = fs.readFileSync(path.join(dir, k), 'utf8')
      for (const [, key] of page.matchAll(/(?:href|src)="\/motherboard\/(static\/[^"]+)"/g))
        assert(r.current[key], key)
    }
  }
}
validate(live, old)
const {current, inputs, dir, tmp} = await snapshot(modes, delivery)
const core = {modes, inputs, delivery, bindings:verified, legacyPolicy:rules.legacy, withdrawalsSha256:digest(rules), current}
const same = Object.keys(core).every(k => digest(core[k]) === digest(old[k] ?? null))
const history = preserve({old, live, dir, current, same, delivery, rules, save})
const release = { ...core, parentReleaseSha256:same ? old.parentReleaseSha256 : previousHash, ...history }
validate(dir,release)
if (check || same) assert.deepEqual(release,old,'请同步子项目与发布快照')
else installSnapshot({root, live, dir, file, tmp, validate, release, previousHash})
fs.rmSync(tmp, { recursive:true, force:true })
console.log(check ? '重建与快照一致' : '快照已同步',delivery,
  Object.keys(current).length,'份当前文件',Object.keys(history.previous).length,'份兼容文件',
  Object.keys(history.legacy).length,'份受保护的历史文件')
