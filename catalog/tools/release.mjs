import { build } from 'vite'
import vue from '@vitejs/plugin-vue'
import fs from 'node:fs'
import path from 'node:path'
import { parseArgs } from 'node:util'
import assert from 'node:assert/strict'
import { root, read, platforms, buildData, sha } from './data.mjs'
import { engine, valid } from '../src/catalog.ts'

const {
  values: { platform, media, check },
} = parseArgs({
  options: {
    check: { type: 'boolean' },
    platform: { type: 'string' },
    media: { type: 'string' },
  },
})
const live = path.resolve(root, '../source/motherboard')
const exists = fs.existsSync,
  file = root + 'release.json'
const old = exists(file) ? read('release') : null
const modes = { ...old?.modes }
if (!check) {
  assert(
    Object.hasOwn(platforms, platform) && ['off', 'approved'].includes(media),
    '请指定 --platform 和 --media',
  )
  modes[platform] = media
} else assert(old && !media && !platform, '缺少当前发布清单')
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
    Object.keys({ ...r.previous, ...r.current }).sort(),
    '快照文件缺失或未登记',
  )
  for (const [k, d] of Object.entries({ ...r.previous, ...r.current }))
    assert.deepEqual(files[k], d, '摘要不符 ' + k)
  const size = (re) => Object.entries(files).reduce((n, [k, v]) => n + (re.test(k) ? v.bytes : 0), 0)
  assert(size(/\.webp$/) <= 600000000, '图集超限')
  for (const [k, v] of Object.entries(files)) {
    if (k.endsWith('.json')) assert(v.bytes <= 2500000 && k.endsWith(v.sha256.slice(0, 16) + '.json'))
    if (k.endsWith('.webp')) assert(k.endsWith(v.sha256.slice(0, 24) + '.webp'))
    if (k.endsWith('.md')) {
      const page = fs.readFileSync(path.join(dir, k), 'utf8')
      for (const [, key] of page.matchAll(/(?:href|src)="\/motherboard\/(static\/[^"]+)"/g))
        assert(r.current[key], key)
    }
  }
}
if (old) validate(live, old)
else assert(!exists(live), '发现无清单的主板目录')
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
for (const slug of Object.keys(modes).sort()) {
  assert(['off', 'approved'].includes(modes[slug]))
  const imageHashes = new Map()
  const content = buildData(slug, modes[slug] === 'approved', imageHashes)
  const data = valid(JSON.parse(content), slug)
  engine(data)
  const json = 'data/' + slug + '.' + sha(content).slice(0, 16) + '.json'
  inputs[slug] = data.source.sha256
  save(output + '/' + json, content)
  for (const b of data.boards)
    for (const m of Object.values(b.media || {}))
      for (const pic of [m.thumb, m.large]) {
        const src = root + 'platforms/' + slug + '/images/' + pic.file
        const bytes = fs.readFileSync(src)
        assert(
          !fs.lstatSync(src).isSymbolicLink() &&
            sha(bytes) === imageHashes.get(pic.file) &&
            bytes.toString('ascii', 8, 12) === 'WEBP' &&
            pic.w > 0 &&
            pic.h > 0,
        )
        if (pic === m.large) {
          assert(bytes.toString('ascii', 12, 16) === 'VP8L' && bytes[20] === 0x2f, '详情图必须无损')
          const size = bytes.readUInt32LE(21)
          assert.equal((size & 0x3fff) + 1, pic.w)
          assert.equal(((size >>> 14) & 0x3fff) + 1, pic.h)
        }
        const destination = output + '/images/' + pic.file
        if (!exists(destination)) save(destination, bytes)
      }
  const { name, description } = platforms[slug]
  save(
    dir + '/' + slug + '/index.md',
    template('page', {
      slug,
      name,
      json,
      entry: entry.file,
      style: entry.css[0],
      author: data.source.attribution,
      date: data.source.asOf,
    }),
  )
  entries.push(
    '**[' +
      name +
      ' 主板参数查询](/motherboard/' +
      slug +
      '/)**  \n' +
      description +
      ' · ' +
      data.boards.length +
      ' 款  \n来源为 ' +
      data.source.attribution +
      '，原表于 ' +
      data.source.asOf +
      ' 停更。',
  )
}
save(dir + '/index.md', template('index', { entries: entries.join('\n\n') }))
const current = scan(dir)
const previous = {}
const same = old && JSON.stringify(current) === JSON.stringify(old.current)
if (old)
  for (const [k, v] of Object.entries(same ? old.previous : old.current)) {
    if (current[k] || !k.startsWith('static/') || k.endsWith('.webp')) continue
    if (k.endsWith('.json')) {
      const payload = JSON.parse(fs.readFileSync(live + '/' + k))
      if (
        payload.boards.some((b) =>
          Object.values(b.media || {}).some((m) =>
            [m.large, m.thumb].some((p) => !current['static/images/' + p.file]),
          ),
        )
      )
        continue
    }
    previous[k] = v
    save(dir + '/' + k, fs.readFileSync(live + '/' + k))
  }
const release = { modes, inputs, current, previous }
validate(dir, release)
if (check) assert.deepEqual(release, old, '请同步子项目与发布快照')
else if (!same || JSON.stringify(old) !== JSON.stringify(release)) {
  save(tmp + '/release.json', JSON.stringify(release, null, 2) + '\n')
  if (old) fs.renameSync(live, tmp + '/backup')
  try {
    fs.renameSync(dir, live)
    validate(live, release)
    fs.renameSync(tmp + '/release.json', file)
  } catch (error) {
    if (exists(live)) fs.renameSync(live, tmp + '/failed')
    if (old) fs.renameSync(tmp + '/backup', live)
    throw error
  }
}
fs.rmSync(tmp, { recursive: true, force: true })
console.log(
  check ? '重建与快照一致' : '快照已同步',
  modes,
  Object.keys(current).length,
  '份当前文件',
  Object.keys(previous).length,
  '份兼容文件',
)
