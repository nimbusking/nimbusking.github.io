import { gzipSync } from 'node:zlib'
import { info } from '../src/platforms.ts'
import { build } from 'vite'
import vue from '@vitejs/plugin-vue'
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { root, platforms, buildData, sha } from './data.mjs'
import { sourceFile, regular, inspectVariant } from './media-plan.mjs'
import { valid } from '../src/catalog.ts'
import { directory, sourceNote, escapeHTML } from './directory.mjs'
import { upcoming, page } from './upcoming.mjs'

const exists = fs.existsSync
export const save = (p, s) => {
  fs.mkdirSync(path.dirname(p), { recursive: true })
  fs.writeFileSync(p, s)
}
const template = (name, args) =>
  fs.readFileSync(root + 'templates/' + name + '.md', 'utf8').replace(/\{\{(\w+)\}\}/g, (_, k) => {
    assert(args[k], k)
    return args[k]
  })
export function scan(folder) {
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
export async function snapshot(modes, delivery) {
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
  for (const slug of Object.keys(modes).sort(
    (a, b) => Number(!!info[b].local) - Number(!!info[a].local) || a.localeCompare(b),
  )) {
    assert(['off', 'approved'].includes(modes[slug]))
    const raw = buildData(slug, modes[slug] === 'approved', imageHashes, delivery[slug])
    const data = valid(JSON.parse(raw), slug, true)
    const content = raw
    if (info[slug].processors) assert(gzipSync(content).length <= 400000, '平台压缩数据超限 ' + slug)
    entries.push(data)
    const json = 'data/' + slug + '.' + sha(content).slice(0, 16) + '.json'
    inputs[slug] = data.source.sha256
    save(output + '/' + json, content)
    for (const b of data.boards)
      for (const m of Object.values(b.media || {}))
        for (const pic of [m.thumb, m.large]) {
          if (pic.source === 'r2-v1') continue // verified by the registry and the pinned receipt
          const bytes = regular(sourceFile(slug, pic.file))
          inspectVariant(bytes, { ...pic, sha256: imageHashes.get(pic.file) }, pic === m.large)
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
  save(dir + '/' + upcoming.slug + '/index.md', template('upcoming', page()))
  const code = regular('templates/sponsor.webp')
  const sponsor = sha(code).slice(0, 24) + '.webp'
  save(output + '/images/' + sponsor, code)
  save(dir + '/index.md', template('index', { ...directory(entries), sponsor }))
  const current = scan(dir)

  return { current, inputs, dir, tmp }
}
