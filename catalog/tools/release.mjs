import { gzipSync } from "node:zlib"
import { info } from '../src/platforms.ts'
import { build } from 'vite'
import vue from '@vitejs/plugin-vue'
import fs from 'node:fs'
import path from 'node:path'
import { parseArgs } from 'node:util'
import assert from 'node:assert/strict'
import { root, read, platforms, buildData, sha } from './data.mjs'
import { policy, digest, sourceFile, regular, inspectVariant } from './media-plan.mjs'
import { preserve, physical, installSnapshot, recover } from './media-history.mjs'
import { valid } from '../src/catalog.ts'
import { bindings, candidateBinding, checkPlatform } from './media-bindings.mjs'
import { directory, sourceNote, escapeHTML } from './directory.mjs'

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
if (!check) {
  assert(
    Object.hasOwn(platforms, platform) && ['off', 'approved'].includes(media),
    '请指定 --platform 和 --media',
  )
  modes[platform] = media
  delivery[platform] = target || (media === 'approved' ? 'local' : 'none')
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
  const fresh = slug === platform && Boolean(receipt)
  const binding = ['remote','dual'].includes(mode)
    ? fresh ? candidateBinding(receipt,previousHash) : previousBindings[slug]
    : undefined
  checkPlatform(slug,mode,binding,fresh)
  if (fresh) {
    const proof = JSON.parse(regular('.work/public-' + receipt + '.json'))
    const time = Date.parse(proof.checked)
    assert(proof.receipt === receipt && proof.parent === previousHash && proof.slug === slug &&
      time <= Date.now() && time >= Date.now() - 86400000, '请对当前候选执行公开复验')
  }
  if (binding) verified[slug] = binding
}
if (rules.legacy === 'retire' && old.legacyPolicy !== 'retire')
  assert(target === 'remote' && old.delivery?.[platform] === 'dual' && receipt, '必须先经过双份观察和单独审批')
const save = (p, s) => {
  fs.mkdirSync(path.dirname(p), { recursive: true })
  fs.writeFileSync(p, s)
}
const template = (name, args) =>
  fs.readFileSync(root + 'templates/' + name + '.md', 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => {
    assert(args[k], k)
    return args[k]
  })
function scan(folder) {
  const files = {}
  if (!exists(folder)) return files
  assert(!fs.lstatSync(folder).isSymbolicLink())
  for (const k of fs.readdirSync(folder, { recursive: true }).sort()) {
    const p = path.join(folder, k),
      st = fs.lstatSync(p)
    if (st.isDirectory()) continue
    assert(
      st.isFile() &&
        st.nlink === 1 &&
        /^(?:index\.md|[a-z0-9-]+\/index\.md|static\/(?:assets|images|data)\/[\w.-]+\.(?:js|css|json|webp|txt))$/.test(
          k,
        ),
      k,
    )
    files[k] = { bytes: st.size, sha256: sha(fs.readFileSync(p)) }
  }
  return files
}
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
    if (k.endsWith('.json')) assert(v.bytes <= 2600000 && k.endsWith(v.sha256.slice(0, 16) + '.json'))
    if (k.endsWith('.webp')) assert(k.endsWith(v.sha256.slice(0, 24) + '.webp'))
    if (k.endsWith('.md')) {
      const page = fs.readFileSync(path.join(dir, k), 'utf8')
      for (const [, key] of page.matchAll(/(?:href|src)="\/motherboard\/(static\/[^"]+)"/g))
        assert(r.current[key], key)
    }
  }
}
validate(live, old)
fs.mkdirSync(root + '.work', { recursive: true })
const tmp = fs.mkdtempSync(root + '.work/snapshot-'),
  dir = tmp + '/site',
  output = dir + '/static'
await build({
  configFile: false,
  root,
  base: '/motherboard/static/',
  plugins: [vue()],
  publicDir: false,
  build: { outDir: output, manifest: true, target: 'es2020', rollupOptions: { input: root + 'src/main.ts' } },
})
const manifest = JSON.parse(fs.readFileSync(output + '/.vite/manifest.json'))
const entry = manifest['src/main.ts']
assert(entry.isEntry && entry.css.length === 1 && !entry.imports && !entry.dynamicImports)
fs.renameSync(output + '/.vite', tmp + '/vite')
assert(fs.statSync(output + '/' + entry.file).size + fs.statSync(output + '/' + entry.css[0]).size <= 500000)
save(output + '/assets/vue-license.txt', fs.readFileSync(root + 'node_modules/vue/LICENSE'))
const entries = [],
  inputs = {}
const imageHashes = new Map()
for (const slug of Object.keys(modes).sort((a,b) => Number(!!info[b].local) - Number(!!info[a].local) || a.localeCompare(b))) {
  assert(['off', 'approved'].includes(modes[slug]))
  const content = buildData(slug, modes[slug] === 'approved', imageHashes, delivery[slug])
  const data = valid(JSON.parse(content), slug, true)
  if (info[slug].processors) assert(gzipSync(content).length <= 400000, "平台压缩数据超限 " + slug)
  entries.push(data)
  const json = 'data/' + slug + '.' + sha(content).slice(0, 16) + '.json'
  inputs[slug] = data.source.sha256
  save(output + '/' + json, content)
  for (const b of data.boards)
    for (const m of Object.values(b.media || {}))
      for (const pic of [m.thumb, m.large]) {
        if (pic.source === 'r2-v1') continue // verified by the registry and the pinned receipt
        const bytes = regular(sourceFile(slug,pic.file))
        inspectVariant(bytes,{...pic,sha256:imageHashes.get(pic.file)},pic === m.large)
        const destination = output + '/images/' + pic.file
        if (!exists(destination)) save(destination, bytes)
      }
  const { name } = platforms[slug]
  save(
    dir + '/' + slug + '/index.md',
    template('page', {
      slug,
      name: escapeHTML(name),
      json,
      entry: entry.file,
      style: entry.css[0],
      source: sourceNote(data),
    }),
  )
}
save(dir + '/index.md', template('index', directory(entries)))
const current = scan(dir)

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
