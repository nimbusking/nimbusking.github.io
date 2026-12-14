'use strict'

const { parse: markdown, preprocess, postprocess } = require('micromark')
const { normalizeIdentifier } = require('micromark-util-normalize-identifier')
const { parseFragment } = require('parse5')
const yaml = require('yaml')

function problem(text, index, message) {
  const prefix = text.slice(0, index)
  const line = prefix.split('\n').length
  const column = [...prefix.slice(prefix.lastIndexOf('\n') + 1)].length + 1
  throw new Error(line + ':' + column + ' ' + message)
}

// Split before tokenizing so Markdown never sees a YAML title or a field example.
function front(text, accept = () => true) {
  const bom = Number(text.startsWith('\uFEFF'))
  const raw = text.slice(bom)
  const match = /^(-{3,}|;{3,})\r?\n([\s\S]*?)^\1[ \t]*(?:\r?\n|$)/m.exec(raw)
  const old = match?.index === 0 ? match : null
  const plain = !old && !/^(-{3,}|;{3,})/.test(raw) && /^([\s\S]+?)\r?\n(-{3,}|;{3,})[ \t]*(?:\r?\n|$)/.exec(raw)
  if (!old && !plain) return { meta: {}, start: bom, targets: [] }
  const start = bom + (old || plain)[0].length
  const base = old ? bom + raw.indexOf('\n') + 1 : bom
  const content = old ? old[2] : plain[1]
  if ((old ? old[1] : plain[2]).startsWith(';')) problem(text, base, '请将 JSON front matter 改为 YAML')
  // The site also has lone CRs and legacy tab-indented lists. Map the
  // indentation view back to the original string, including quoted fields.
  const positions = []
  let doc
  for (const width of [2, 4]) {
    positions.length = 0
    const normalized = content.replace(/\r(?!\n)/g, '\n').replace(/^\t+/gm, (tabs, index) => {
      for (let i = 0; i < tabs.length * (width - 1); i++) positions.push(index + positions.length)
      return ' '.repeat(tabs.length * width)
    })
    doc = yaml.parseDocument(normalized, { prettyErrors: false })
    if (!doc.errors.length || !positions.length) break
  }
  const original = pos => base + pos - positions.filter(index => index < pos).length
  if (doc.errors.length) problem(text, original(doc.errors[0].pos[0]), 'front matter 无法安全解析')
  if (!doc.contents) return { meta: {}, start, targets: [] }
  if (!yaml.isMap(doc.contents)) problem(text, base, 'front matter 须为 YAML 映射')
  let meta
  try { meta = doc.toJS({ maxAliasCount: 20 }) } catch { problem(text, base, '不支持复杂 YAML 引用') }
  if (!accept(meta)) return null
  const targets = []
  for (const { key, value } of doc.contents.items) {
    const kind = key?.value
    if (kind === '<<') problem(text, original(key.range[0]), '不支持 YAML 合并键')
    if (!['cover', 'thumbnail', 'banner', 'photo', 'photos'].includes(kind) || value == null) continue
    for (const node of yaml.isSeq(value) ? value.items : [value]) {
      if (yaml.isScalar(node) && !node.value) continue
      const offset = original(node?.range?.[0] ?? key.range[0])
      // hexo-abbrlink's serializer can wrap one long, already remote URL
      // in a >- block. It is useful for model checks, never for local edits.
      if (yaml.isScalar(node) && ['BLOCK_FOLDED', 'BLOCK_LITERAL'].includes(node.type) &&
          /^(?:https?:)?\/\/\S+$/i.test(node.value)) {
        const raw = text.slice(offset, original(node.range[1]))
        const index = raw.indexOf(node.value, raw.indexOf('\n') + 1)
        if (index >= 0) {
          const start = offset + index
          targets.push({ start, end: start + node.value.length, kind, url: node.value, image: true })
          continue
        }
      }
      if (!yaml.isScalar(node) || typeof node.value !== 'string' || node.anchor || node.tag ||
          !['PLAIN', 'QUOTE_SINGLE', 'QUOTE_DOUBLE'].includes(node.type)) {
        problem(text, offset, '图片字段只支持单行字符串或简单列表')
      }
      const pad = Number(node.type !== 'PLAIN')
      const start = offset + pad
      const end = original(node.range[1]) - pad
      if (text.slice(start, end) !== node.value || /[\r\n]|\{%|\{\{/.test(node.value)) {
        problem(text, start, '不支持转义或复杂图片字段')
      }
      targets.push({ start, end, kind, url: node.value, image: true })
    }
  }
  return { meta, start, targets }
}

const blank = s => s.replace(/[^\r\n]/g, ' ')

// Hexo handles code blocks and tags before Markdown. A list continuation can
// indent a closing fence differently, as in learning-redis.md between two gp's.
function literals(body) {
  const fences = body.replace(/^ {0,3}(`{3,}|~{3,})[^\r\n]*\r?\n[\s\S]*?^ {0,3}\1[`~]*[ \t]*\r?$/gm, blank)
  if (!/\{%\s*(?:raw|codeblock)\b|<!--|<(?:pre|code|script|style|textarea)\b/i.test(fences)) return fences
  const code = codeRanges(fences)
  // Don't turn a real link following an inline literal into indented code.
  const protect = (value, group, index, text) => {
    if (code.some(t => t.start.offset <= index && t.end.offset > index)) return value
    const following = text.slice(index + value.length)
    return /^[ \t]*\S/.test(following) ? value.replace(/[^\r\n]/g, 'x') : blank(value)
  }
  return fences.replace(/\{%\s*(raw|codeblock)\b[^%]*%\}[\s\S]*?\{%\s*end\1\s*%\}/gi, protect)
    .replace(/<!--[\s\S]*?-->|<(pre|code|script|style|textarea)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, protect)
}

// Follow the HTML candidate tokenizer: commas in data URLs belong to the URL,
// while descriptors end at a comma outside parentheses.
function *candidates(value) {
  let i = 0
  while (i < value.length) {
    while (/[\s,]/.test(value[i])) i++
    const start = i
    while (i < value.length && !/\s/.test(value[i])) i++
    let end = i
    while (value[end - 1] === ',') end--
    if (end > start) yield [start, end]
    if (end < i) continue
    let depth = 0
    while (i < value.length) {
      const c = value[i++]
      if (c === '(') depth++
      if (c === ')' && depth) depth--
      if (c === ',' && !depth) break
    }
  }
}

function html(raw, offset, add, fail) {
  const root = parseFragment(raw, {
    sourceCodeLocationInfo: true,
    onParseError(error) {
      if (error.code === 'duplicate-attribute' && /<(?:img|source|a)\b/i.test(raw)) {
        fail(offset + error.startOffset, 'HTML 属性重复')
      }
    }
  })
  const visit = node => {
    const name = node.tagName
    if (['pre', 'code', 'script', 'style', 'textarea'].includes(name)) return
    if (['img', 'source', 'a'].includes(name)) {
      for (const attr of node.attrs) {
        const set = ['srcset', 'data-srcset'].includes(attr.name)
        if (name === 'a' ? !['href', 'data-target'].includes(attr.name)
          : !set && attr.name !== 'src' && !(name === 'img' && attr.name === 'data-src')) continue
        const pos = node.sourceCodeLocation.attrs[attr.name]
        const source = raw.slice(pos.startOffset, pos.endOffset)
        const prefix = /^[^\s=]+\s*=\s*(["']?)/.exec(source)
        if (!prefix) continue
        const start = pos.startOffset + prefix[0].length
        const value = raw.slice(start, pos.endOffset - prefix[1].length)
        for (const [a, b] of set ? candidates(value) : [[0, value.length]]) {
          const sameImage = name === 'img' && attr.name === 'src' &&
            node.attrs.some(other => other.name === 'data-src' && other.value === attr.value)
          add(offset + start + a, offset + start + b, name !== 'a', sameImage)
        }
      }
    }
    for (const child of node.childNodes || []) visit(child)
  }
  visit(root)
}

function tokenize(body) {
  return postprocess(markdown().document().write(preprocess()(body, 'utf8', true)))
}

function codeRanges(body) {
  return tokenize(body).filter(([phase, t]) => phase === 'enter' &&
    ['codeFenced', 'codeText', 'codeIndented'].includes(t.type)).map(([, t]) => t)
}

function block(text, body, offset, targets) {
  const add = (a, b, image, sameImage = false) => {
    const start = offset + a
    const end = offset + b
    if (end > start) targets.push({ start, end, image, sameImage, kind: 'body', url: text.slice(start, end) })
  }
  const definitions = new Map()
  const uses = new Map()
  const stack = []
  const protectedRanges = []
  for (const [event, token] of tokenize(body)) {
    const { type } = token
    const a = token.start.offset
    const b = token.end.offset
    if (event === 'exit') {
      if (!['image', 'link', 'definition'].includes(type)) continue
      const { dest, image, label, inline } = stack.pop()
      if (type === 'definition') {
        if (!definitions.has(label)) definitions.set(label, [])
        definitions.get(label).push(dest)
      } else if (dest) add(...dest, image)
      else if (label && !inline) {
        if (!uses.has(label)) uses.set(label, new Set())
        uses.get(label).add(image)
      }
      continue
    }
    const current = stack.at(-1)
    if (['image', 'link', 'definition'].includes(type)) stack.push({ image: type === 'image' })
    else if (type === 'htmlText' || type === 'htmlFlow') {
      html(body.slice(a, b), a, add, (pos, reason) => problem(text, offset + pos, reason))
    }
    else if (['codeFenced', 'codeText', 'codeIndented'].includes(type)) protectedRanges.push([a, b])
    else if (current && ['labelText', 'referenceString', 'definitionLabelString'].includes(type)) {
      current.label = normalizeIdentifier(body.slice(a, b))
    } else if (type === 'resource' && current) current.inline = true
    else if (type === 'resourceDestinationString' || type === 'definitionDestinationString') current.dest = [a, b]
  }
  for (const [label, types] of uses) {
    const list = definitions.get(label)
    if (!list?.length) continue
    if (list.length !== 1 || types.size !== 1) problem(text, offset + (list[0]?.[0] || 0), '引用定义重复或用途冲突')
    if (list[0]) add(...list[0], ...types)
  }
  const unsupported = /\{%[\s\S]*?%\}|\{\{[\s\S]*?\}\}|\burl\(\s*['"]?[^)]+?\)/gi
  for (const match of body.matchAll(unsupported)) {
    if (protectedRanges.some(([a, b]) => match.index >= a && match.index < b)) continue
    if (/^\{%\s*asset_(?:img|path|link)\s+['"]?(?:https?:|\/\/|data:)/i.test(match[0])) continue
    const params = match[0].replace(/https?:\/\/[^\s"'<>]+/gi, '')
    if (/\basset_(?:img|path|link)\b/i.test(params) ||
        /\.(?:jpe?g|png|gif|webp|pdf|zip|7z|xmind|mmap|csv|exe|dll|svg)\b/i.test(params)) {
      problem(text, offset + match.index, '模板或 CSS 中的本地资源请改用普通 Markdown')
    }
  }
}

function parse(text, header = front(text)) {
  const { meta, start, targets } = header
  const raw = literals(text.slice(start))
  let outer = raw
  if (/\{%\s*gp\b/.test(raw)) {
    const code = codeRanges(raw)
    outer = raw.replace(/\{%\s*gp\b[^%]*%\}([\s\S]*?)\{%\s*endgp\s*%\}/g, (all, inner, index) => {
      if (code.some(t => t.start.offset <= index && t.end.offset > index)) return all
      block(text, inner, start + index + all.indexOf('%}') + 2, targets)
      return blank(all)
    })
  }
  block(text, outer, start, targets)
  targets.sort((a, b) => a.start - b.start)
  for (let i = 1; i < targets.length; i++) {
    if (targets[i].start < targets[i - 1].end) problem(text, targets[i].start, '引用区间重叠')
  }
  return { meta, targets }
}

module.exports = { parse, front }
