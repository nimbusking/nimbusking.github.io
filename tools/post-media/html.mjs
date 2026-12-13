import assert from 'node:assert/strict'

const origin = 'https://nimbusk.cc'
const inert = new Set(['pre', 'code', 'samp', 'kbd', 'script', 'style', 'textarea', 'title', 'template'])
const sets = new Set(['srcset', 'data-srcset', 'imagesrcset'])
const urlAttrs = new Set(['href', 'src', 'data-src', 'data-target', 'data-original', 'data-lazy-src',
  'data-fancybox-src', 'data-thumb', 'poster', 'content', ...sets])

// Preserve original quotes, whitespace, entities and descriptors. A comma
// inside a srcset URL (notably a data URL) is not a candidate separator.
function spans(text, multiple) {
  if (!multiple) {
    const start = text.length - text.trimStart().length
    return [{ start, text: text.trim() }]
  }
  const tokens = []
  let pos = 0
  while (pos < text.length) {
    while (pos < text.length && /[\s,]/.test(text[pos])) pos++
    const start = pos
    while (pos < text.length && !/\s/.test(text[pos])) pos++
    const token = text.slice(start, pos)
    if (!token) break
    tokens.push({ start, text: token.replace(/,+$/, '') })
    if (!token.endsWith(',')) {
      const end = text.indexOf(',', pos)
      pos = end < 0 ? text.length : end + 1
    }
  }
  return tokens
}

function local(raw, base) {
  if (!raw || /^(?:#|data:|javascript:|mailto:|tel:)/i.test(raw)) return
  const url = URL.parse(raw, base)
  if (!url || url.origin !== origin || url.username || url.password) return
  try {
    const path = url.pathname.slice(1).split('/').map(decodeURIComponent).join('/')
    const unsafe = /\\|%(?:2f|5c|00)|(?:^|\/)(?:\.|%2e){2}(?:\/|$)/i.test(raw.split(/[?#]/, 1)[0])
    return { path, unsafe }
  } catch {
    // An invalid escape has no exact decoded key. Never guess via basename.
    return
  }
}

function allowed(tag, attrs, attr) {
  if (attr === 'content') return tag === 'meta' &&
    /^(?:og:image|twitter:image)(?::(?:url|secure_url))?$/i.test(attrs.property || attrs.name)
  if (attr === 'href') return (tag === 'a' && !Object.hasOwn(attrs, 'download')) ||
    (tag === 'link' && (attrs.rel === 'image_src' || attrs.as === 'image'))
  if (attr === 'poster') return tag === 'video'
  if (attr === 'imagesrcset') return tag === 'link' && attrs.as === 'image'
  if (attr === 'data-target') return true
  return tag === 'img' || tag === 'source' || (tag === 'a' && attr.startsWith('data-')) ||
    (Object.hasOwn(attrs, 'data-fancybox') && attr.startsWith('data-'))
}

// htmlparser2 7 gives attribute name and end offsets in the original HTML.
// Only the path range is spliced. No global replacement or HTML serialization.
export function rewrite(html, page, urls, Parser) {
  const base = new URL('/' + page, origin)
  const index = /^(?:page\/\d+\/)?index\.html$/.test(page)
  const blocked = new Set(), pending = [], articles = []
  let skip = 0, fields
  const parser = new Parser({
    onopentagname() { fields = [] },
    onattribute(attr, value, quote) {
      if (skip || !value || !(urlAttrs.has(attr) || attr === 'style')) return
      const head = html.slice(parser.startIndex, parser.endIndex).match(/^[^\s=]+\s*=\s*["']?/)
      if (!head) return
      const start = parser.startIndex + head[0].length
      const raw = html.slice(start, parser.endIndex)
      fields.push({ attr, value, start, raw })
    },
    onopentag(tag, attrs, implied) {
      if (inert.has(tag)) skip++
      if (skip || implied) return
      if (tag === 'article') articles.push(new Set())
      const owner = articles.at(-1)
      if (owner && ((tag === 'link' && attrs.itemprop === 'mainEntityOfPage') ||
          (tag === 'a' && attrs.class?.split(/\s+/).includes('post-title-link')))) {
        const id = local(attrs.href, base)?.path.match(/^post\/([0-9a-f]+)\.html$/)?.[1]
        owner.add(id)
      }
      for (const field of fields) {
        const { attr, value, raw, start } = field
        if (attr === 'content' && !allowed(tag, attrs, attr)) continue
        if (attr === 'style') {
          for (const [, url] of value.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
            const key = local(url, base)?.path
            if (urls.has(key)) blocked.add(key)
          }
          continue
        }
        const multi = sets.has(attr)
        const tokens = spans(value, multi), original = spans(raw, multi)
        const ambiguous = original.length !== tokens.length ||
          fields.filter(f => f.attr === attr).length > 1 || !allowed(tag, attrs, attr)
        for (const [i, token] of tokens.entries()) {
          const found = local(token.text, base)
          if (!found) continue
          let { path, unsafe } = found
          // NexT excerpts may contain the article-relative "id/name" on
          // /page/N/. Only resolve this within the owning article below.
          let correction
          if (!urls.has(path) && index && /^[a-f0-9]+\//.test(token.text)) {
            const target = local(token.text, origin + '/post/')
            path = target?.path
            correction = token.text.split('/', 1)[0]
          }
          if (!urls.has(path)) continue
          const source = original[i]
          const suffix = token.text.search(/[?#]/)
          const cut = suffix < 0 ? source?.text.length : source?.text.search(/\?|(?<!&)#/)
          if (unsafe || ambiguous || !cut || cut < 0) {
            blocked.add(path)
            continue
          }
          const dest = urls.get(path)
          assert(/^https:\/\/img\.nimbusk\.cc\/[\w./-]+$/.test(dest) && new URL(dest).href === dest,
            '图片目标未核准 ' + path)
          pending.push({ path, attr, dest, owner, correction, start: start + source.start, length: cut })
        }
      }
    },
    onclosetag(tag) {
      if (!skip && tag === 'article') articles.pop()
      if (inert.has(tag)) skip--
    },
  })
  parser.end(html)
  for (const { path, owner, correction } of pending) {
    if (correction && !(owner?.size === 1 && owner.has(correction))) blocked.add(path)
  }
  const hits = [], repairs = [], chunks = []
  let cursor = 0
  for (const { path, attr, dest, start, length, correction } of pending) {
    if (blocked.has(path)) continue
    assert(start >= cursor && start + length <= html.length, '图片属性范围异常')
    chunks.push(html.slice(cursor, start), dest)
    cursor = start + length
    const hit = { path, attr }
    hits.push(hit)
    if (correction) repairs.push(hit)
  }
  chunks.push(html.slice(cursor))
  return { html: chunks.join(''), hits, repairs, blocked: [...blocked] }
}
