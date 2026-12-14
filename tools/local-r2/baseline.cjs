// Match catalog/tools/site.mjs: build both fixtures with UV_THREADPOOL_SIZE=1,
// identical source mtimes and the same NexT template. Compare both 404 inputs in full.
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const { createHash } = require('node:crypto')

// Two clean builds of the same input can reorder tags. The two undated pages
// use the checkout birth time and NexT generates a random sidebar dot color.
function normalize(name, bytes) {
  if (name === 'css/main.css') return bytes.toString()
    .replace(/(\.links-of-author a::before \{\n +background: )#[a-f0-9]+;/, '$1COLOR;')
  if (/^motherboard\/(?:lga1700\/)?index\.html$/.test(name)) return bytes.toString()
    .replace(/(<meta property="article:published_time" content=")[\dT:.Z-]+">/, '$1DATE">')
  if (name.startsWith('post/') && name.endsWith('.html')) return bytes.toString()
    .replace(/(?:^<meta property="article:tag" .+>\n)+|(?:^ +<a href="\/tags\/.+ rel="tag">.+<\/a>\n)+/gm,
      group => group.trimEnd().split('\n').sort().join('\n') + '\n')
  return bytes
}

function snapshot(root) {
  const files = dir => fs.readdirSync(path.join(root, dir), { recursive: true }).sort()
  const read = name => fs.readFileSync(path.join(root, name), 'utf8')
  const hash = s => createHash('sha256').update(s).digest('hex')
  const md = files('source').filter(s => /\.md$/.test(s))
  const docs = md.map(name => read('source/' + name))
  const urls = text => text.match(/https:\/\/img\.nimbusk\.cc\/(?:posts|files)\/v1\/[a-f0-9]{64}\.\w+/g) || []
  const links = docs.flatMap(urls)
  const paths = files('public').filter(name => fs.statSync(path.join(root, 'public', name)).isFile())
  const output = paths.filter(s => s.endsWith('.html'))
  const search = JSON.parse(read('public/search.json')).sort((a,b) => a.url.localeCompare(b.url))
  for (const entry of search) entry.tags?.sort()
  const artifacts = paths.map(name => [name, hash(name === 'search.json' ? JSON.stringify(search) :
    normalize(name, fs.readFileSync(path.join(root, 'public', name))))])
  const media = output.map(name => [name, urls(read('public/' + name))])
  const history = ['approved', 'downloads', 'receipt', 'release'].map(s => read('tools/post-media/' + s + '.json'))
  const counts = [md.length, md.filter(s => s.startsWith('_posts/')).length, docs.filter(s => s.includes('\r\n')).length,
    ...['posts','files'].flatMap(type => {
      const a = links.filter(v => v.includes('/' + type + '/'))
      return [a.length, new Set(a).size]
    }), JSON.parse(history[0]).images.length, JSON.parse(history[1]).files.length,
    output.filter(s => s.startsWith('post/')).length, search.length, new Set(media.flatMap(([, a]) => a)).size]
  console.log('原稿、文章、CRLF、图片、下载、历史清单、路由、搜索、输出对象', counts.join(' '))
  assert.deepEqual(counts, [123,116,41,635,632,13,13,642,18,116,116,645])
  return { md, docs: docs.map(hash), history: history.map(hash), media, artifacts, workflow: hash(read('.github/workflows/autodeploy.yml')) }
}
const [base, ...builds] = process.argv.slice(2)
const expected = snapshot(base)
for (const dir of builds) assert.deepEqual(snapshot(dir), expected)
