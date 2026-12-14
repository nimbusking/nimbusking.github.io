'use strict'

const path = require('node:path')
const fs = require('node:fs')
const { text } = require('node:stream/consumers')
const { parse: html } = require('parse5')
const { sha, ensure } = require('./state.cjs')
const { base, view } = require('./batch.cjs')
const { readSafe } = require('./plan.cjs')
const { parse } = require('./parser.cjs')

// A target in an example, navigation, or a share tag cannot satisfy a body check.
function inspect(markup, fragment = false) {
  const shares = [], body = [], entries = new Map()
  function walk(node, inside, entry) {
    if (['pre','code','style','script','textarea'].includes(node.tagName)) return
    const attrs = Object.fromEntries((node.attrs || []).map(a => [a.name, a.value]))
    if (node.tagName === 'article') entry = []
    if (attrs.itemprop === 'mainEntityOfPage' && entry) entries.set(attrs.href, entry)
    if (attrs.class?.split(/\s+/).includes('post-body')) inside = true
    if (node.tagName === 'meta' && (attrs.property === 'og:image' || attrs.name === 'twitter:image'))
      shares.push([attrs.name || attrs.property, attrs.content])
    if (inside && ['img','source','a'].includes(node.tagName)) {
      for (const key of ['src','data-src','srcset','data-srcset','href','data-target']) {
        if (!attrs[key]) continue
        const urls = key.endsWith('srcset') ? attrs[key].split(/\s+/).map(s => s.replace(/,+$/, '')) : [attrs[key]]
        for (const url of urls) {
          if (url.startsWith(base)) {
            const target = (node.tagName === 'a' ? 'link ' : 'image ') + url
            body.push(target)
            entry?.push(target)
          }
        }
      }
    }
    for (const child of node.childNodes || []) walk(child, inside, entry)
  }
  walk(html(markup), fragment)
  return { shares, body, entries }
}

function covers(actual, required) {
  if (!actual) return false
  const counts = new Map()
  for (const target of actual) counts.set(target, (counts.get(target) || 0) + 1)
  return required.every(target => {
    const left = counts.get(target)
    if (!left) return false
    counts.set(target, left - 1)
    return true
  })
}

function verification(hexo, root, run) {
  const documents = []
  const requirements = new Map()
  const modelFor = doc => hexo.model(doc.path.startsWith('source/_posts/') ? 'Post' : 'Page')
    .findOne({ source: doc.path.slice(7) })

  function verifySource(doc) {
    const bytes = readSafe(root, doc.path)
    const hash = sha(bytes)
    ensure(hash === doc.after || hash === doc.generated, '原稿写回后发生冲突 ' + doc.path)
    return bytes
  }
  function models() {
    for (const doc of run.docs) {
      const model = modelFor(doc)
      const bytes = verifySource(doc)
      ensure(model && model.raw === view(bytes), 'Hexo 模型仍旧，请 clean 后重新生成 ' + doc.path)
      const { targets } = parse(bytes.toString())
      const urls = doc.edits.map(e => {
        const index = targets.findIndex(t => t.kind === e.kind && t.url.startsWith(base + e.key) &&
          sha(t.url.slice((base + e.key).length)) === e.suffix)
        ensure(index >= 0, '模型目标缺失 ' + doc.path)
        const [t] = targets.splice(index, 1)
        if (e.kind !== 'body') {
          const field = model[e.kind] || (e.kind === 'photo' && model.photos)
          ensure([].concat(field || []).includes(t.url), 'Hexo 图片字段不一致 ' + doc.path)
        }
        return t
      })
      documents.push({ doc, urls })
    }
  }

  async function routes() {
    ensure(documents.length === run.docs.length, '模型尚未核对')
    const cache = new Map()
    async function read(route) {
      if (!cache.has(route)) {
        const stream = hexo.route.get(route)
        ensure(stream, '缺少路由 ' + route)
        cache.set(route, inspect(await text(stream)))
      }
      return cache.get(route)
    }
    async function requireRoute(route, assertion) {
      assertion(await read(route))
      if (!requirements.has(route)) requirements.set(route, [])
      requirements.get(route).push(assertion)
    }
    for (const { doc, urls } of documents) {
      const model = modelFor(doc)
      doc.final = sha(verifySource(doc))
      ensure(!doc.generated || doc.final === doc.generated, '未确认 abbrlink 补写 ' + doc.path)
      const route = hexo.route.format(model.path)
      ensure(!route.split('/').includes('..') && route, '无效文章路由')
      const theme = hexo.theme.config
      // NexT lazyload renames src to data-src. When both on a single img
      // are identical, the browser exposes only one effective attribute.
      const expected = urls.filter(t => t.kind === 'body' && !(theme.lazyload && t.sameImage))
        .map(t => (t.image ? 'image ' : 'link ') + t.url)
      const rendered = inspect(model.content || '', true).body
      ensure(covers(rendered, expected), '渲染正文缺少换链目标 ' + doc.path)
      // Match the site's Open Graph helper: explicit photos win over inline img sources.
      const photos = model.photos?.length ? [].concat(model.photos) :
        [...(model.content || '').matchAll(/<img [^>]*src=['"]([^'"]+)[^>]*>/gi)].map(m => m[1])
      const share = photos.filter(v => !v.startsWith('data:')).map(v => new URL(v, model.permalink).href)
      await requireRoute(route, output => {
        ensure(covers(output.body, rendered.filter(v => expected.includes(v))), '正文输出缺少换链目标 ' + route)
        if (theme.open_graph?.enable) {
          for (const url of share.filter(v => urls.some(t => new URL(t.url).href === v))) {
            ensure(output.shares.some(([k,v]) => k === 'og:image' && v === url), '分享图未更新 ' + route)
            if (share[0] === url && !theme.open_graph.options?.twitter_image)
              ensure(output.shares.some(([k,v]) => k === 'twitter:image' && v === url), '分享卡片未更新 ' + route)
          }
        }
      })
      if (!doc.path.startsWith('source/_posts/') || (model.description && theme.excerpt_description)) continue
      const excerpt = inspect(model.excerpt || model.content, true).body.filter(v => expected.includes(v))
      if (!excerpt.length) continue
      const pages = hexo.route.list().filter(k => /^(?:page\/\d+\/)?index\.html$/.test(k))
      let found = false
      for (const page of pages) {
        if (!(await read(page)).entries.has(model.permalink)) continue
        await requireRoute(page, output => {
          const values = output.entries.get(model.permalink)
          ensure(covers(values, excerpt), '文章摘要未更新 ' + page)
        })
        found = true
        break
      }
      ensure(found, '未找到文章摘要所在分页 ' + route)
    }
  }

  function disk() {
    ensure(requirements.size > 0, '缺少已核对路由')
    for (const [route, checks] of requirements) {
      const file = path.join(hexo.public_dir, route)
      ensure(fs.statSync(file, { throwIfNoEntry: false })?.isFile(), '磁盘输出缺失 ' + route)
      const output = inspect(fs.readFileSync(file, 'utf8'))
      for (const check of checks) check(output)
    }
    for (const doc of run.docs) ensure(sha(verifySource(doc)) === doc.final, '生成期间原稿变化 ' + doc.path)
  }

  return { models, routes, disk }
}

module.exports = { verification }
