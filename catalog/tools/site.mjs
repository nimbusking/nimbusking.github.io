import fs from 'node:fs'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { root, sha } from './data.mjs'
import { addPost, articleSource, checkArticles } from './site-posts.mjs'
import { isMediaAdapter, inventory, checkSnapshot, compareBlog, postRoute, sizes } from './site-snapshot.mjs'

const repo = root + '../'
const git = (...args) => execFileSync('git', args, { cwd: repo, encoding: 'utf8', maxBuffer: 8e6 })
const head = git('rev-parse', 'HEAD').trim()
const commit = ref => git('rev-parse', '--verify', '--end-of-options', ref + '^{commit}').trim()
const sourceRef = commit(process.env.CATALOG_BASE || 'HEAD')
const changed = git('diff', '--name-only', '-z', sourceRef, '--').split('\0').filter(Boolean)
const config = '_config.yml', about = 'source/about/index.md', theme = '_config.next.yml'
const catalogPath = (k) =>
  /^(?:catalog\/|source\/(?:motherboard|hedt)\/|\.github\/workflows\/catalog-check\.yml$|openspec\/changes\/add-motherboard-catalog\/)/.test(k)
// The initial local dry run may only have untracked catalog files. After integration,
// ordinary edits to shared files should still run the paired builds.
const initial = !git('ls-tree', '--name-only', sourceRef, '--', 'source/motherboard').trim()
// These checks validate the blog as well. Updating shared checks and docs
// alongside the blog doesn't change the catalog, its inputs or its workflow.
const sharedFiles = new Set([
  'catalog/README.md',
  'catalog/tools/site.mjs', 'catalog/tools/site-posts.mjs', 'catalog/tools/site-snapshot.mjs',
  'catalog/tests/site.test.mjs', 'catalog/tests/site.spec.ts',
])
const catalogChange = initial || changed.some(k => catalogPath(k) && !sharedFiles.has(k))
if (catalogChange)
  assert.deepEqual(
    changed.filter(
      (k) => !catalogPath(k) && !isMediaAdapter(k) && !k.startsWith('openspec/') && ![config, about, theme].includes(k),
    ),
    [],
    '请单独提交主板变更',
  )
const txt = (p) => fs.readFileSync(p, 'utf8')
const replacements = {
  [config]: /  - 'motherboard\/static\/\*\*\/\*'\r?\n/g,
  [theme]: /^  主板参数查询: \/motherboard\/ \|\| fa fa-microchip\r?\n/gm,
}
const stripped = {}
for (const [p, re] of Object.entries(replacements)) {
  const full = txt(repo + p)
  assert.equal(full.match(re)?.length, 1, p)
  stripped[p] = full.replace(re, '')
  if (catalogChange) {
    const before = git('show', sourceRef + ':' + p)
    const former = full.replace("  - 'hedt/static/**/*'\r\n", '')
    assert([full, stripped[p], former].includes(before), '存在额外修改 ' + p)
  }
}
// During the move, the only allowed About edit is deleting the old trailing link.
if (catalogChange && changed.includes(about)) {
  const before = git('show', sourceRef + ':' + about)
  assert.equal(sha(before.replace(/\r?\n\r?\n\[主板参数查询\]\(\/motherboard\/\)\r?\n$/, '')), sha(txt(repo + about)), about)
}
const work = path.resolve(process.env.CATALOG_SITE_WORK || root + '.work') + '/'
const deps = fs.existsSync(repo + 'node_modules/hexo') ? repo + 'node_modules' : root + '.work/root/node_modules'
const cp = (src, dest, filter) => fs.cpSync(src, dest, { recursive: true, preserveTimestamps: true, verbatimSymlinks: true, filter })
const withPost = process.argv.includes('--with-post')
const preview = process.argv.includes('--preview')
const manifest = root + (preview ? '.work/gap/preview.json' : 'release.json')
const releaseBytes = fs.readFileSync(manifest)
const release = JSON.parse(releaseBytes)

// Each build starts with just the production blog inputs. In particular it
// cannot use a database, public tree or previous abbrlink rewrite from its peer.
function generate(dir, snapshot, stage) {
  const started = Date.now()
  fs.mkdirSync(dir)
  // The four site icons shadow NexT defaults. With fewer post assets, the two
  // builds can register these routes in opposite orders. Use the site's files
  // in both fixtures and still compare every output byte.
  const icons = ['apple-touch-icon-next.png', 'avatar.gif', 'favicon-16x16-next.png', 'favicon-32x32-next.png']
  const defaults = new Set(icons.filter(name => fs.existsSync(repo + 'source/images/' + name))
    .map(name => path.resolve(deps, 'hexo-theme-next/source/images', name)))
  cp(deps, dir + 'node_modules', src => !defaults.has(path.resolve(src)))
  assert(fs.realpathSync(dir + 'node_modules/.bin/hexo').startsWith(dir + 'node_modules/'), 'Hexo 必须来自博客副本')
  for (const name of ['package.json', 'package-lock.json', config, theme, '_config.landscape.yml', 'themes', 'scaffolds', 'source']) {
    cp(repo + name, dir + name, src => !src.endsWith('/source/motherboard'))
  }
  if (snapshot) cp(snapshot, dir + 'source/motherboard')
  else for (const p in stripped) {
    fs.writeFileSync(dir + p, stripped[p])
    const st = fs.statSync(repo + p)
    fs.utimesSync(dir + p, st.atime, st.mtime)
  }
  const fixture = stage ? addPost(dir, stage) : null
  const input = articleSource(dir)
  const log = fs.openSync(dir + 'build.log', 'w')
  try {
    // Competing source/404.html and source/404/index.md must be compared in full.
    const env = { PATH: process.env.PATH, HOME: dir, UV_THREADPOOL_SIZE: '1', npm_config_offline: 'true' }
    for (const key of ['TZ', 'LANG', 'LC_ALL']) if (process.env[key]) env[key] = process.env[key]
    execFileSync('npm', ['run', 'build'], { cwd: dir, stdio: ['ignore', log, log], env })
  } finally {
    fs.closeSync(log)
  }
  const output = dir + 'public/', files = inventory(output)
  const articles = checkArticles(output, files, input, fixture)
  return { output, files, articles, fixture, elapsedMs: Date.now() - started }
}

function exercisePost(temp, initial) {
  const { id, original } = initial.fixture
  const key = 'post/' + id + '/' + original
  const replace = generate(temp + 'replace/', repo + 'source/motherboard', 'replace')
  checkSnapshot(replace.output, replace.files, release)
  assert.notEqual(initial.files[key].sha, replace.files[key].sha, '同名替换未生效')
  const rename = generate(temp + 'rename/', repo + 'source/motherboard', 'rename')
  checkSnapshot(rename.output, rename.files, release)
  const alias = 'post/' + id + '/' + rename.fixture.image
  assert.deepEqual(rename.files[key], replace.files[key], '原名未保留')
  assert.deepEqual(rename.files[alias], replace.files[key], '新名附件变化')
  assert.equal(rename.articles.attachments, initial.articles.attachments + 1)
  return { original: initial.files[key], replacement: replace.files[key], alias, retained: rename.files[key] }
}

function negatives(a, b) {
  const entry = Object.keys(b.files).find(k => postRoute.test(k))
  const file = b.output + entry, original = fs.readFileSync(file)
  try {
    fs.appendFileSync(file, '意外正文变化')
    assert.throws(() => compareBlog(a, b, false), /文章内容变化/)
  } finally {
    fs.writeFileSync(file, original)
  }
  const missing = { ...b.files }
  delete missing[Object.keys(missing).find(k => k.startsWith('motherboard/static/data/'))]
  assert.throws(() => checkSnapshot(b.output, missing, release), /新增路由不匹配/)
  // A clean checkout can have no local article attachments after the R2 migration.
  const asset = Object.keys(b.files).find(k => /^post\/[^/]+\//.test(k)) ?? 'images/favicon-16x16-next.png'
  assert(b.files[asset] && a.files[asset], '缺少静态文件对照样本')
  assert.throws(() => compareBlog(a, { ...b, files: { ...b.files, [asset]: { sha: 'invalid' } } }, false), /旧站文件变化/)
  assert.throws(() => sizes({ test: { bytes: 900000001 } }, release), /站点超限/)
}

export function checkSite(media) {
  fs.mkdirSync(work, { recursive: true })
  const temp = fs.mkdtempSync(work + (media ? 'media-' : 'paired-')) + '/'
  console.log('隔离构建', temp)
  // Retain a failed build with its logs, but never promote it to E2E input.
  const before = media?.baseline({ git, sourceRef, temp })
  const stage = withPost ? 'add' : null
  const a = generate(temp + (media ? 'C/' : 'A/'), before?.snapshot, stage)
  if (media) checkSnapshot(a.output, a.files, before.release)
  else assert(!Object.keys(a.files).some(k => k.startsWith('motherboard/')))
  const b = generate(temp + (media ? 'D/' : 'B/'), preview ? release.dir : repo + 'source/motherboard', stage)
  const capacity = checkSnapshot(b.output, b.files, release)
  // HEDT 两次构建都带着，这里只核对静态文件原样输出、入口页齐全。
  const hedt = repo + 'source/hedt/'
  for (const k of fs.readdirSync(hedt, { recursive: true })) {
    if (fs.statSync(hedt + k).isDirectory()) continue
    const out = b.files['hedt/' + k.replace(/\.md$/, '.html')]
    assert(out && (k.endsWith('.md') ? txt(b.output + 'hedt/' + k.replace(/\.md$/, '.html')).includes(k === 'index.md' ? '/hedt/x99/' : 'id="mb-catalog"')
      : out.sha === sha(fs.readFileSync(hedt + k))), 'HEDT 输出不符 ' + k)
  }
  const comparison = compareBlog(a, b, Boolean(media))
  assert.deepEqual(a.articles, b.articles)
  if (!media) negatives(a, b)
  const suffix = (media ? '-media' : '') + (withPost ? '-with-post' : '') + '.json'
  const report = {
    head, base: sourceRef, node: process.version,
    npm: execFileSync('npm', ['--version'], { encoding: 'utf8' }).trim(),
    versions: Object.fromEntries(['hexo', 'hexo-theme-next'].map(pkg =>
      [pkg, JSON.parse(txt(deps + '/' + pkg + '/package.json')).version])),
    release: sha(releaseBytes),
    baseline: Object.keys(a.files).length, searchHash: b.files['search.json'].sha,
    ...capacity, ...comparison, ...b.articles, elapsedMs: [a.elapsedMs, b.elapsedMs],
    ...(media ? media.compare({ before, a, b, release, changed }) : { negativeChecks: 4 }),
  }
  if (withPost && !media) report.fixture = exercisePost(temp, b)
  assert.equal(sha(fs.readFileSync(manifest)), report.release, '构建期间发布清单已变更，请复验')
  console.log({ ...report, unmatched: report.unmatched.length, ...(media ? { changes: report.changes.length } : {}) })
  fs.writeFileSync(work + 'site' + suffix, JSON.stringify(report, null, 2))
  fs.writeFileSync(work + 'hashes' + suffix, JSON.stringify(media ? { c: a.files, d: b.files } : { a: a.files, b: b.files }))
  if (!media && !withPost) {
    const previous = work + 'site'
    if (fs.existsSync(previous)) fs.renameSync(previous, temp + 'old-output')
    fs.renameSync(b.output, previous)
  }
  fs.rmSync(temp, { recursive: true, force: true })
}

if (process.argv[1] === fileURLToPath(import.meta.url)) checkSite()
