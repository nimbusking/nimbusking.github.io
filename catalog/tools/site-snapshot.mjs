import { upcoming } from './upcoming.mjs'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { platforms, sha, platformJsonLimit } from './data.mjs'
import { candidates, isPostAssetURL } from './site-posts.mjs'

// Only these files share a review range with the catalog. The article
// scanner, Hexo hook, credentials configuration and deployment stay outside.
const adapterFiles = new Set(['transfer.cjs','storage.cjs','motherboard.cjs','motherboard.test.cjs','README.md']
  .map(file => 'tools/local-r2/' + file))
export const isMediaAdapter = file => adapterFiles.has(file)

const prefix = 'motherboard/'
const txt = file => fs.readFileSync(file, 'utf8')
export const postRoute = /^post\/[^/]+\.html$/
export const routes = (release) => {
  const expected = {}
  for (const group of [release.current, release.previous, release.legacy || {}]) {
    for (const [key, info] of Object.entries(group)) {
      const dest = prefix + key.replace(/\.md$/, '.html')
      assert(!expected[dest], '重复清单路径 ' + key)
      expected[dest] = info
    }
  }
  return expected
}

export function inventory(dir) {
  const files = {}
  for (const rel of fs.readdirSync(dir, { recursive: true }).sort()) {
    const file = dir + rel, stat = fs.lstatSync(file)
    if (stat.isDirectory()) continue
    assert(stat.isFile() && stat.nlink === 1 && !/(?:\.xlsx?|\.pem|\.key|(?:^|\/)\.env(?:\..*)?)$/i.test(rel), rel)
    const data = fs.readFileSync(file)
    if (rel.endsWith('.html') && !rel.startsWith(prefix) && !rel.startsWith('hedt/')) {
      const html = data.toString()
      assert(!/\bid\s*=\s*["']mb-catalog["']|\/motherboard\/static\//i.test(html), rel)
      // Include lazy-loading attributes and excerpts on the home page and pagination.
      const attributes = /\b(src|href|srcset|data-target)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>"']+))/gi
      for (const [, attr, double, single, bare] of html.matchAll(attributes)) {
        const value = (double ?? single ?? bare).trim()
        if (!/img\.nimbusk\.cc/i.test(value)) continue
        for (const url of /^srcset$/i.test(attr) ? candidates(value) : [value]) {
          if (URL.parse(url, 'https://nimbusk.cc/')?.hostname === 'img.nimbusk.cc')
            assert(isPostAssetURL(url, /^src/i.test(attr)), '非文章图床资源 ' + rel)
        }
      }
    }
    files[rel] = { sha: sha(data), bytes: data.length }
  }
  return files
}

export function sizes(files, release) {
  let bytes = 0, siteWebp = 0, catalogWebp = 0, scriptStyle = 0
  for (const [key, file] of Object.entries(files)) {
    bytes += file.bytes
    if (/\.webp$/i.test(key)) siteWebp += file.bytes
    if (!key.startsWith(prefix)) continue
    if (key.endsWith('.webp')) catalogWebp += file.bytes
    if (key.endsWith('.json')) assert(file.bytes <= platformJsonLimit(key), '平台 JSON 超限 ' + key)
    if (/\.(?:css|js)$/.test(key) && release.current[key.slice(prefix.length)]) scriptStyle += file.bytes
  }
  assert(bytes <= 900000000, '站点超限')
  assert(catalogWebp <= 600000000, '图集超限')
  assert(scriptStyle <= 500000, '当前脚本与样式超限')
  return { total: Object.keys(files).length, bytes, siteWebp, catalogWebp, scriptStyle }
}

export function checkSnapshot(output, files, release) {
  const expected = routes(release)
  const actual = Object.keys(files).filter(k => k.startsWith(prefix))
  assert.deepEqual(actual.sort(), Object.keys(expected).sort(), '新增路由不匹配')
  for (const [key, info] of Object.entries(expected)) {
    if (!key.endsWith('.html')) {
      assert.deepEqual(files[key], { sha: info.sha256, bytes: info.bytes }, '静态成品不符 ' + key)
      if (key.endsWith('.json')) assert(key.endsWith('.' + info.sha256.slice(0, 16) + '.json'), key)
      if (key.endsWith('.webp')) assert(key.endsWith('/' + info.sha256.slice(0, 24) + '.webp'), key)
      continue
    }
    const original = output + '../source/' + key.replace(/\.html$/, '.md')
    assert.equal(sha(fs.readFileSync(original)), info.sha256, '主板入口源文件变化 ' + key)
    const html = txt(output + key)
    if (key === 'motherboard/index.html') {
      assert(!html.includes('mb-catalog'))
      for (const slug in release.modes) assert(html.includes('href="/motherboard/' + slug + '/"'), slug)
    } else if (key === 'motherboard/' + upcoming.slug + '/index.html') {
      // 预告页只有名单，不加载查询程序。
      assert(!html.includes('mb-catalog') && !html.includes('/motherboard/static/') && html.includes('class="mb-upcoming"'), key)
    } else {
      assert(html.includes('id="mb-catalog"') && html.includes('<script type="module"'), key)
      const refs = [...html.matchAll(/(?:src|href)="\/motherboard\/(static\/[^"]+)"/g)].map(m => m[1])
      assert.equal(refs.length, 3, key)
      for (const ref of refs) assert(release.current[ref], '入口必须指向当前清单 ' + ref)
      const slug = key.split('/')[1]
      assert(Object.hasOwn(platforms,slug) && Object.hasOwn(release.modes,slug), '未登记平台 ' + slug)
      assert(refs.some(ref => ref.startsWith('static/data/' + slug + '.')), '平台数据错误 ' + key)
      assert(refs.some(ref => ref.endsWith('.js')) && refs.some(ref => ref.endsWith('.css')), key)
    }
  }
  assert.equal(txt(output + 'about/index.html').match(/href="\/motherboard\/"/g)?.length, 1, '简介正文入口重复')
  assert.equal(txt(output + 'CNAME').trim(), 'nimbusk.cc')
  return sizes(files, release)
}

// Preserve the original A/B exceptions. Only A lacks the exact NexT menu item.
// C/D have the complete menu and must also agree on order and surrounding HTML.
const menuItem = '<li class="menu-item menu-item-主板参数查询"><a href="/motherboard/" rel="section"><i class="fa fa-microchip fa-fw"></i>主板参数查询</a></li>'
const sortLines = block => block.trimEnd().split('\n').sort().join('\n') + '\n'
const tags = html => html
  .replace(/(?:^<meta property="article:tag" content="[^"]+">\n)+/gm, sortLines)
  .replace(/(<div class="post-tags">\n)((?: +<a href="\/tags\/[^"]+" rel="tag"># [^<]+<\/a>\n)+)( +<\/div>)/g,
    (_, start, links, end) => start + sortLines(links) + end)
const css = text => text.replace(
  /(\.links-of-author a::before\s*\{\s*background:\s*)#[0-9a-f]{3}(?:[0-9a-f]{3})?;/, '$1#000000;',
)
const sorted = text => JSON.stringify(JSON.parse(text).map(entry => {
  entry.tags?.sort()
  return entry
}).sort((x, y) => x.url.localeCompare(y.url)))

export function compareBlog(a, b, withMenu) {
  const blog = files => Object.keys(files).filter(k => !k.startsWith(prefix)).sort()
  const keys = blog(a.files)
  assert.deepEqual(blog(b.files), keys, '原站路由变化')
  let menus = 0
  const reordered = []
  for (const key of keys) {
    if (key === 'css/main.css' || key === 'search.json') {
      const normalize = key === 'css/main.css' ? css : sorted
      assert.equal(sha(normalize(txt(a.output + key))), sha(normalize(txt(b.output + key))), key)
    } else if (key.endsWith('.html')) {
      const before = txt(a.output + key), html = txt(b.output + key)
      let after = html
      if (before.includes('<ul class="main-menu menu">')) {
        assert.equal(html.split(menuItem).length, 2, key + ' 主板菜单缺失或重复')
        if (!withMenu) after = html.replace(menuItem, '')
        menus++
      }
      if (before !== after && postRoute.test(key)) {
        assert.equal(sha(tags(before)), sha(tags(after)), '文章内容变化 ' + key)
        reordered.push(key)
      } else assert.equal(sha(before), sha(after), '旧站页面变化 ' + key)
    } else assert.deepEqual(a.files[key], b.files[key], '旧站文件变化 ' + key)
  }
  assert(menus > 0, '没有找到 NexT 菜单')
  return { menus, reordered }
}
