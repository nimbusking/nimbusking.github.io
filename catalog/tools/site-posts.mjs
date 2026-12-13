import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { createRequire } from 'node:module'
import { sha } from './data.mjs'

// The exception register is scoped to the referring article and target, not an
// entire extension, directory or host. Empty references do not orphan a file.
const known = new Map([
  ['6fac06a2/6fac06a2/40.png', 'L1'],
  ['b7d5f78e/b7d5f78e/PixPin_2025-09-12_15-49-02', 'L2'],
  ['1458180/145818e1/set_root_password.jpg', 'L3'],
  ['1458180/145818e1/2021-05-08_165324.png', 'L4'],
  ['109c2b6b/109c2b6b\\A_critique_of_ANSI_SQL_isolation_levels.pdf', 'L5'],
  ['d7ba81a7/d7ba81a7/logfile.log', 'L6'],
  ['a4b1030a/a4b1030a/winsdksetup.exe', 'T1'],
  ['d7ba81a7/d7ba81a7/hsdis-amd64.dll', 'T2'],
])
const site = 'https://nimbusk.cc/'
const read = file => fs.readFileSync(file, 'utf8')
// Existing PNGs with JPEG suffixes are byte-pinned separately from the L/T
// reference issues. Signatures are a local check, not HTTP Content-Type proof.
const pngAsJpg = new Map([
  ['post/9848073c/linear-strcture-storage-sample.jpg', '1b5c833c4294ca3714fe9e79c901efa66de479ca833adec1024d95c122529377'],
  ['post/109c2b6b/mcvv版本链迭代过程.jpg', '332f26a94bbaf78c1f82a41af51c6a4d1fa6239b0f7fe0b28dd9d1d5dfafaa84'],
  ['post/35e48191/SHOW_INDEX_STATUS.jpg', '92658d2a830f36a5f640cdeab4fbd3c4fc1afc5db78edbcc7faa757ddf5c0559'],
  ['post/35e48191/EXPLAIN_SQL1.jpg', 'e56d3c73accc7a6fbff402e8b5b77d1c0072341cf9e3b58d348a6f314c5636a7'],
  ['post/35e48191/EXPLAIN_SQL2.jpg', '868790c4591b7c8373b4f135d53d5864531c8090c0cca7f6663f2aab0c633890'],
])
const signatures = {
  jpg: 'ffd8ff', jpeg: 'ffd8ff', png: '89504e470d0a1a0a', gif: '47494638', pdf: '255044462d',
  zip: '504b', mmap: '504b', xmind: '504b', '7z': '377abcaf271c', exe: '4d5a', dll: '4d5a',
}
export function checkSignature(route, data) {
  const format = path.extname(route).slice(1).toLowerCase()
  const header = data.toString('hex', 0, 12)
  if (pngAsJpg.has(route) && pngAsJpg.get(route) === sha(data)) return 'png'
  if (Object.hasOwn(signatures, format)) assert(header.startsWith(signatures[format]), '附件签名异常 ' + route)
  if (format === 'webp') assert(/^52494646.{8}57454250$/.test(header), 'WebP 签名异常 ' + route)
}

// Read the independent input before Hexo or hexo-abbrlink can modify its copy.
export function articleSource(dir) {
  const require = createRequire(dir + 'package.json')
  const front = require('hexo-front-matter')
  const crc32 = require('hexo-abbrlink/lib/crc32')
  const files = fs.readdirSync(dir + 'source/_posts/', { recursive: true, withFileTypes: true })
  const posts = new Map(), folders = new Map(), attachments = new Map()
  const resources = [], signatureExceptions = []
  for (const entry of files) {
    const file = path.join(entry.parentPath, entry.name)
    if (entry.isDirectory()) continue
    assert(entry.isFile() && fs.statSync(file).nlink === 1, file)
    if (!entry.name.endsWith('.md')) {
      resources.push(file)
      continue
    }
    const post = front.parse(read(file).replace(/\r\n?/g, '\n').replace(/\t/g, '    '))
    const id = String(post.abbrlink || (crc32.str(post.title) >>> 0).toString(16))
    assert(/^[a-f0-9]+$/.test(id) && !posts.has(id), '无效或重复 abbrlink ' + entry.name)
    const folder = file.slice(0, -3)
    folders.set(folder, id)
    if (post.published !== false) posts.set(id, { comments: post.comments !== false, title: post.title })
  }
  const used = new Set()
  for (const file of resources) {
    let folder = path.dirname(file)
    while (!folders.has(folder) && folder.startsWith(dir + 'source/_posts/')) folder = path.dirname(folder)
    const id = folders.get(folder)
    assert(id, '附件缺同名文章 ' + file)
    if (!posts.has(id)) continue
    const url = 'post/' + id + '/' + path.relative(folder, file)
    assert(!attachments.has(url), url)
    const data = fs.readFileSync(file)
    if (checkSignature(url, data)) signatureExceptions.push(url)
    attachments.set(url, { sha: sha(data), bytes: data.length })
    used.add(id)
  }
  return { posts, attachments, folders: used.size, signatureExceptions: signatureExceptions.sort(), Parser: require('htmlparser2').Parser }
}

// srcset URLs may themselves contain commas (notably data URLs). Read the URL
// token first and consume the descriptor up to the next candidate separator.
export function candidates(value) {
  const urls = []
  let pos = 0
  while (pos < value.length) {
    while (pos < value.length && /[\s,]/.test(value[pos])) pos++
    const start = pos
    while (pos < value.length && !/\s/.test(value[pos])) pos++
    const token = value.slice(start, pos)
    if (!token) break
    urls.push(token.replace(/,+$/, ''))
    if (!token.endsWith(',')) {
      const comma = value.indexOf(',', pos)
      pos = comma < 0 ? value.length : comma + 1
    }
  }
  return urls
}

export function assetRoute(value, page) {
  if (!value || /^(?:data:|mailto:|tel:|javascript:|#)/i.test(value)) return
  const url = URL.parse(value, site + page)
  if (!url) return // Unparseable external prose links are outside the attachment namespace.
  assert(url.hostname !== 'img.nimbusk.cc', '文章不应调用图片域名 ' + page)
  if (url.origin !== site.slice(0, -1) || !url.pathname.startsWith('/post/')) return
  if (!/^\/post\/[^/]+(?:\/|%5C).+/i.test(url.pathname)) return
  return url.pathname.slice(1).split('/').map(part => {
    const decoded = decodeURIComponent(part)
    assert(!decoded.includes('/') && !decoded.includes('\0'), '附件路径分隔符 ' + page)
    return decoded
  }).join('/')
}

function references(Parser, html, page, visit) {
  let skip = 0
  const excluded = new Set(['pre', 'code', 'script', 'style', 'textarea'])
  new Parser({
    onopentag(name, attrs) {
      if (excluded.has(name)) skip++
      if (skip) return
      for (const key of ['src', 'data-src', 'href', 'data-target', 'srcset', 'data-srcset', 'content']) {
        if (!attrs[key]) continue
        const meta = attrs.property || attrs.name
        if (key === 'content' && !(name === 'meta' && /^(?:og:image|twitter:image)(?::url)?$/.test(meta))) continue
        const values = key.endsWith('srcset') ? candidates(attrs[key]) : [attrs[key]]
        for (const value of values) {
          const route = assetRoute(value, page)
          if (route) visit(route, name, key === 'content' ? meta : key)
        }
      }
    },
    onclosetag(name) { if (excluded.has(name)) skip-- },
  }).end(html)
}

export function checkArticles(output, files, input, fixture) {
  const { posts, attachments, folders, Parser } = input
  const search = JSON.parse(read(output + 'search.json'))
  const pages = [...posts.keys()].map(id => 'post/' + id + '.html')
  const expected = [...pages, ...attachments.keys()].sort()
  assert.deepEqual(Object.keys(files).filter(k => k.startsWith('post/')).sort(), expected, '文章与附件路由不匹配')
  assert.deepEqual(search.map(entry => entry.url).sort(), pages.map(k => '/' + k).sort(), '搜索路由不匹配')
  for (const [key, info] of attachments) assert.deepEqual(files[key], info, '附件字节不符 ' + key)
  const direct = new Set(), exceptions = new Set(), fixtureRefs = new Set(), observed = new Set()
  let comments = 0
  for (const entry of search) {
    const page = entry.url.slice(1), id = page.slice(5, -5)
    const post = posts.get(id)
    const html = read(output + page)
    assert.equal(entry.title, post.title, '搜索标题变化 ' + page)
    assert(html.includes('rel="canonical" href="' + site + page + '"'), '永久链接错误 ' + page)
    const config = JSON.parse(html.match(/<script class="next-config" data-name="gitalk" type="application\/json">(.+?)<\/script>/)?.[1] || '{}')
    assert.equal(config.repo, 'blog_comments', page)
    assert.equal(config.path_md5, createHash('md5').update(entry.url).digest('hex'), '评论 ID 变化 ' + page)
    assert.equal(html.includes('class="comments gitalk-container"'), post.comments, '评论开关变化 ' + page)
    if (post.comments) comments++
    const visit = (route, tag, attr) => {
      const image = tag === 'img' || tag === 'source'
      if (!attachments.has(route) || (image && !/\.(?:gif|png|webp|jpe?g|svg|avif)$/i.test(route))) {
        const exception = known.get(id + '/' + route.slice(5))
        assert(exception, '未登记附件异常 ' + page + ' ' + attr + ' → ' + route)
        const instance = [exception, tag, attr].join('/')
        assert(!observed.has(instance), '历史附件异常新增重复引用 ' + instance)
        observed.add(instance)
        exceptions.add(exception)
      }
      if ((tag === 'a' && attr === 'href') || (image && ['src', 'data-src'].includes(attr))) direct.add(route)
      if (fixture?.id === id) fixtureRefs.add(attr + ':' + route)
    }
    references(Parser, html, page, visit)
    if (entry.content?.includes('<')) references(Parser, entry.content, page, visit)
  }
  if (fixture) {
    for (const [file, attrs] of [
      [fixture.image, ['data-src', 'srcset', 'data-srcset', 'og:image', 'twitter:image']],
      [fixture.pdf, ['href', 'data-target']],
    ]) {
      for (const key of attrs) assert(fixtureRefs.has(key + ':post/' + fixture.id + '/' + file), '夹具引用失效 ' + key)
    }
  }
  return {
    posts: posts.size, search: search.length, folders, attachments: attachments.size, comments,
    signatureExceptions: input.signatureExceptions,
    exceptions: [...exceptions].sort(), unmatched: [...attachments.keys()].filter(k => !direct.has(k)).sort(),
  }
}

// All changes stay inside disposable, root-only blog builds. Keep the previous
// filename as a real file during the rename exercise, including its new bytes.
export function addPost(dir, stage = 'add') {
  const posts = dir + 'source/_posts/'
  const ids = new Set(fs.readdirSync(posts, { recursive: true }).filter(f => f.endsWith('.md'))
    .map(f => read(posts + f).match(/^abbrlink:\s*['"]?([0-9a-f]+)/m)?.[1]))
  let suffix = 0, slug, id
  do {
    id = (0xdeadf00d + suffix).toString(16)
    slug = 'test-catalog-isolation' + (suffix++ || '')
  } while (ids.has(id) || fs.existsSync(posts + slug) || fs.existsSync(posts + slug + '.md'))
  const folder = posts + slug + '/'
  fs.mkdirSync(folder)
  const original = '试读 样图.png', pdf = '试读 文档.pdf'
  const image = stage === 'rename' ? '改名 样图.png' : original
  const png = dir + 'source/images/favicon-' + (stage === 'add' ? '16x16' : '32x32') + '-next.png'
  fs.copyFileSync(png, folder + original)
  if (stage === 'rename') fs.copyFileSync(png, folder + image)
  fs.copyFileSync(posts + 'scala-akka-index/the-reactive-manifesto-2.0.pdf', folder + pdf)
  const url = id + '/' + encodeURIComponent(image)
  const download = id + '/' + encodeURIComponent(pdf)
  const source = [
    '---', 'title: 隔离测试文章', 'date: 2026-01-02 10:00:00', 'abbrlink: ' + id, '---', '',
    '只存在于对照副本。', '', '![中文样图](' + url + ')', '',
    '<picture><source srcset="' + url + ' 1x, /post/' + url + ' 2x" data-srcset="' + url + ' 320w"></picture>',
    '<a href="' + download + '#page=1" data-target="/post/' + download + '?read=1&amp;lang=zh" download>文档</a>', '',
  ]
  fs.writeFileSync(posts + slug + '.md', source.join('\n'))
  fs.utimesSync(posts + slug + '.md', 1767400000, 1767400000)
  return { image, pdf, id, original }
}
