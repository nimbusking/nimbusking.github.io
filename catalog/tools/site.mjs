import fs from 'node:fs'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { root, read, sha } from './data.mjs'

const repo = root + '../'
const git = (...args) => execFileSync('git', args, { cwd: repo, encoding: 'utf8', maxBuffer: 8e6 })
const head = git('rev-parse', 'HEAD').trim(),
  templateRef = process.env.CATALOG_TEMPLATE || 'origin/customer_config'
const template = git('show', templateRef + ':post-meta.njk')
const sourceRef = process.env.CATALOG_BASE || 'HEAD'
const changed = git('diff', '--name-only', '-z', sourceRef, '--').split('\0').filter(Boolean)
const catalogPath = (k) =>
  /^(?:catalog\/|source\/motherboard\/|\.github\/workflows\/catalog-check\.yml$|openspec\/changes\/add-motherboard-catalog\/)/.test(k)
// The initial local dry run may only have untracked catalog files. After integration,
// ordinary edits to the two shared files should still run the paired builds.
const initial = !git('ls-tree', '--name-only', sourceRef, '--', 'source/motherboard').trim()
const catalogChange = initial || changed.some(catalogPath)
if (catalogChange)
  assert.deepEqual(
    changed.filter(
      (k) => !catalogPath(k) && !k.startsWith('openspec/') && !['_config.yml', 'source/about/index.md'].includes(k),
    ),
    [],
    '请单独提交主板变更',
  )
const txt = (p) => fs.readFileSync(p, 'utf8')
const config = '_config.yml',
  about = 'source/about/index.md'
const replacements = {
  [config]: /  - 'motherboard\/static\/\*\*\/\*'\r?\n/g,
  [about]: /\r?\n\r?\n\[主板参数查询\]\(\/motherboard\/\)\r?\n/g,
}
const stripped = {}
for (const [p, re] of Object.entries(replacements)) {
  const full = txt(repo + p)
  assert.equal(full.match(re)?.length, 1, p)
  // If the introduction has grown past the link, retain the paragraph break
  // so the following Markdown does not get folded into the preceding list.
  stripped[p] = full.replace(re, (line, offset) =>
    p === about && offset + line.length < full.length ? line.slice(0, line.indexOf('[')) : '',
  )
  if (catalogChange) {
    const before = git('show', sourceRef + ':' + p)
    assert(before === full || before === stripped[p], '存在额外修改 ' + p)
  }
}
const work = root + '.work/'
fs.mkdirSync(work, { recursive: true })
const temp = fs.mkdtempSync(work + 'paired-') + '/'
const deps = fs.existsSync(repo + 'node_modules/hexo') ? repo + 'node_modules' : work + 'root/node_modules'
const cp = (a, b) => fs.cpSync(a, b, { recursive: true, preserveTimestamps: true })
cp(deps, temp + 'node_modules')
fs.writeFileSync(temp + 'node_modules/hexo-theme-next/layout/_partials/post/post-meta.njk', template)
const output = temp + 'public/'
function inventory(dir) {
  const map = {}
  for (const rel of fs.readdirSync(dir, { recursive: true }).sort()) {
    const name = dir + rel,
      stat = fs.lstatSync(name)
    if (stat.isDirectory()) continue
    assert(stat.isFile() && stat.nlink === 1 && !/\.xlsx$/i.test(rel), rel)
    const data = fs.readFileSync(name)
    if (rel.endsWith('.html') && !rel.startsWith('motherboard/') && rel !== 'about/index.html')
      assert(!/id="mb-catalog"|\/motherboard\/static\//.test(data.toString()), rel)
    map[rel] = { sha: sha(data), bytes: data.length }
  }
  return map
}
function generate(withCatalog) {
  for (const name of [
    'package.json',
    'package-lock.json',
    config,
    '_config.next.yml',
    '_config.landscape.yml',
    'themes',
    'scaffolds',
    'source',
  ]) {
    fs.cpSync(repo + name, temp + name, {
      recursive: true,
      preserveTimestamps: true,
      filter: (src) => withCatalog || !src.endsWith('/source/motherboard'),
    })
  }
  if (!withCatalog)
    for (const p in stripped) {
      fs.writeFileSync(temp + p, stripped[p])
      const st = fs.statSync(repo + p)
      fs.utimesSync(temp + p, st.atime, st.mtime)
    }
  if (process.argv.includes('--with-post')) {
    const fixture = temp + 'source/_posts/test-catalog-isolation.md'
    assert(!fs.existsSync(fixture))
    fs.writeFileSync(
      fixture,
      '---\ntitle: 隔离测试文章\ndate: 2026-01-02 10:00:00\nabbrlink: deadf00d\n---\n\n只存在于对照副本。\n',
    )
    fs.utimesSync(fixture, 1767400000, 1767400000)
  }
  const next = temp + '_config.next.yml'
  fs.writeFileSync(
    next,
    txt(next)
      .replaceAll('GITALK_CLIENT_ID', 'test-client')
      .replaceAll('GITALK_CLIENT_SECRET', 'test-placeholder'),
  )
  const log = fs.openSync(temp + (withCatalog ? 'B' : 'A') + '.log', 'w')
  try {
    // Serialize file reads in both copies. Existing source/404.html and source/404/index.md
    // compete for the same route. Do not mask any changes to the resulting 404 page.
    execFileSync('npm', ['run', 'build'], {
      cwd: temp, stdio: ['ignore', log, log], env: { ...process.env, UV_THREADPOOL_SIZE: '1' },
    })
  } finally {
    fs.closeSync(log)
  }
  return inventory(output)
}
const release = read('release')
const expected = Object.fromEntries(
  Object.entries({ ...release.previous, ...release.current }).map(([path, info]) => [
    'motherboard/' + path.replace(/\.md$/, '.html'),
    path.endsWith('.md') ? null : info.sha256,
  ]),
)
function compare(a, b) {
  const diff = Object.keys(a).filter((k) => k !== 'about/index.html' && a[k].sha !== b[k]?.sha)
  if (diff.length) throw Error('旧站文件变化 ' + diff.slice(0, 10).join(', '))
  assert.deepEqual(
    Object.keys(b)
      .filter((k) => !a[k])
      .sort(),
    Object.keys(expected).sort(),
    '新增路由不匹配',
  )
  for (const [k, v] of Object.entries(expected)) if (v) assert.equal(b[k]?.sha, v, k)
  assert(Object.values(b).reduce((n, f) => n + f.bytes, 0) <= 900000000, '站点超限')
}
console.log('隔离构建', temp)
const a = generate(false)
assert(!Object.keys(a).some((k) => k.startsWith('motherboard/')))
fs.renameSync(output, temp + 'baseline')
fs.renameSync(temp + 'db.json', temp + 'baseline.db.json')
fs.renameSync(temp + 'source', temp + 'baseline-source')
const b = generate(true)
// NexT randomizes this one bullet color. Hexo's search generator enumerates concurrent reads.
const css = (dir) =>
  txt(dir + 'css/main.css').replace(
    /(\.links-of-author a::before\s*\{\s*background:\s*)#[0-9a-f]{3}(?:[0-9a-f]{3})?;/,
    '$1#000000;',
  )
const sorted = (dir) => JSON.parse(txt(dir + 'search.json')).map(entry => {
  entry.tags?.sort()
  return entry
}).sort((x, y) => x.url.localeCompare(y.url))
assert.equal(sha(css(temp + 'baseline/')), sha(css(output)), '主题样式差异')
assert.equal(sha(JSON.stringify(sorted(temp + 'baseline/'))),sha(JSON.stringify(sorted(output))), '搜索条目变化')
const normalized = { ...a, 'css/main.css': b['css/main.css'], 'search.json': b['search.json'] }
// Concurrent taxonomy insertion may permute tag siblings. Restrict this to exact NexT tags.
const sortLines=block=>block.trimEnd().split('\n').sort().join('\n')+'\n'
const tags=html=>html
  .replace(/(?:^<meta property="article:tag" content="[^"]+">\n)+/gm,sortLines)
  .replace(/(<div class="post-tags">\n)((?: +<a href="\/tags\/[^"]+" rel="tag"># [^<]+<\/a>\n)+)( +<\/div>)/g,
    (_,start,links,end)=>start+sortLines(links)+end)
const reordered=[]
for(const path of Object.keys(a)){
  if(!/^post\/[^/]+\.html$/.test(path)||a[path].sha===b[path]?.sha)continue
  assert.equal(sha(tags(txt(temp+'baseline/'+path))),sha(tags(txt(output+path))),path+' 文章内容变化')
  reordered.push(path)
  normalized[path]=b[path]
}
console.log('仅标签次序变化',reordered)
compare(normalized, b)
const page = txt(output + 'about/index.html')
assert.equal(page.match(/href="\/motherboard\/"/g)?.length, 1)
const before = txt(temp + 'baseline/about/index.html')
const clean = (s) =>
  s.replace(/<p><a href="\/motherboard\/">主板参数查询<\/a><\/p>\s*/, '').replace(/>\s+</g, '><')
assert(clean(page) === clean(before), '简介页出现预期之外的差异')
assert.equal(txt(output + 'CNAME').trim(), 'nimbusk.cc')
const search = JSON.parse(txt(output + 'search.json'))
  .map((x) => x.url)
  .sort()
const posts = Object.keys(a).filter((k) => /^post\/[^/]+\.html$/.test(k))
assert.deepEqual(posts.map((k) => '/' + k).sort(), search)
const md = temp + 'source/_posts/'
const paths = fs
  .readdirSync(md, { recursive: true })
  .filter((k) => k.endsWith('.md'))
  .map((k) => {
    const id = txt(md + k).match(/^abbrlink:\s*['"]?([0-9a-f]+)['"]?\s*$/m)?.[1]
    assert(id, k)
    return 'post/' + id + '.html'
  })
assert.deepEqual(paths.sort(), posts.sort())
for (const [k, d] of Object.entries(expected))
  if (!d) {
    const html = txt(output + k)
    if (k === 'motherboard/index.html') assert(!html.includes('mb-catalog'))
    else {
      assert(html.includes('id="mb-catalog"') && html.includes('<script type="module"'))
      const refs = [...html.matchAll(/(?:src|href)="\/(motherboard\/static\/[^"]+)"/g)]
      assert.equal(refs.length, 3)
      for (const [, ref] of refs) assert(expected[ref], ref)
    }
  }
const broken = { ...b, [posts[0]]: { sha: 'invalid' } }
assert.throws(() => compare(normalized, broken), /旧站文件变化/)
const missing = { ...b }
delete missing[Object.keys(expected).find((k) => k.endsWith('.json'))]
assert.throws(() => compare(normalized, missing), /新增路由不匹配/)
const report = {
  head,
  template: git('rev-parse', templateRef).trim(),
  templateHash: sha(template),
  node: process.version,
  npm: execFileSync('npm', ['--version'], { encoding: 'utf8' }).trim(),
  versions: Object.fromEntries(
    ['hexo', 'hexo-theme-next'].map((pkg) => [
      pkg,
      JSON.parse(txt(temp + 'node_modules/' + pkg + '/package.json')).version,
    ]),
  ),
  release: sha(txt(root + 'release.json')),
  posts: posts.length,
  search: search.length,
  baseline: Object.keys(a).length,
  total: Object.keys(b).length,
  bytes: Object.values(b).reduce((n, f) => n + f.bytes, 0),
  searchHash: b['search.json'].sha,
  negativeChecks: 2,
}
console.log(report)
const reportSuffix = process.argv.includes('--with-post') ? '-with-post.json' : '.json'
fs.writeFileSync(work + 'site' + reportSuffix, JSON.stringify(report, null, 2))
fs.writeFileSync(work + 'hashes' + reportSuffix, JSON.stringify({ a, b }))
if (process.argv.includes('--with-post')) {
  assert(posts.includes('post/deadf00d.html'))
  fs.rmSync(temp, { recursive: true, force: true })
  process.exit(0)
}
const previous = work + 'site'
if (fs.existsSync(previous)) fs.renameSync(previous, temp + 'old-output')
fs.renameSync(output, previous)
fs.rmSync(temp, { recursive: true, force: true })
