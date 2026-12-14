import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { checkReceipt, hash, imageURL, images, regular } from './plan.mjs'
import { rewrite } from './html.mjs'

const { Parser } = createRequire((process.env.POST_MODULE_ROOT || process.cwd())+'/package.json')('htmlparser2')
const parse = (html,page,urls) => rewrite(html,page,urls,Parser)
const text = file => regular(file).toString('utf8')
const bytes = value => Buffer.byteLength(value)

// A release is a positive allowlist. The other files, including future
// attachments and images without a confirmed reference, stay on Pages.
export function prepare(input, output, receipt, {strict=false}={}) {
  checkReceipt(receipt,strict)
  return buildCandidate(input, output, images, strict)
}

export function buildCandidate(input, output, inventory, strict = false) {
  input = fs.realpathSync(input)
  output = path.resolve(output)
  assert(!fs.existsSync(output) && !output.startsWith(input + path.sep))
  const files = new Map()
  let original = 0
  for (const e of fs.readdirSync(input,{recursive:true,withFileTypes:true})) {
    if (e.isDirectory()) continue
    assert(e.isFile(), '成品含特殊文件')
    const file = path.join(e.parentPath,e.name)
    const size = fs.statSync(file).size
    files.set(path.relative(input,file),size)
    original += size
  }
  assert(files.has('index.html') && files.has('search.json'))
  const eligible = new Map()
  const fallback = []
  for (const o of inventory) {
    if (!o.referenced) continue
    if (files.get(o.path) !== o.bytes || hash(regular(path.join(input,o.path))) !== o.sha256) {
      fallback.push(o.path)
      continue
    }
    eligible.set(o.path,imageURL(o))
  }
  const pages = new Map()
  const direct = new Set(), blocked = new Set()
  for (const [name] of files) {
    if (!name.endsWith('.html')) continue
    const html = text(path.join(input,name))
    const result = parse(html,name,eligible)
    for (const key of result.blocked) blocked.add(key)
    for (const hit of result.hits) {
      if (name === hit.path.split('/').slice(0,2).join('/')+'.html' && hit.attr !== 'content')
        direct.add(hit.path)
    }
    if (result.hits.length) pages.set(name,html)
  }
  // Search currently contains text. Never retire a file still used by
  // search results if a future plugin starts emitting HTML in this field.
  for (const row of JSON.parse(text(path.join(input,'search.json')))) {
    const result = parse(row.content || '',row.url.replace(/^\//,''),eligible)
    for (const hit of result.hits) blocked.add(hit.path)
    for (const key of result.blocked) blocked.add(key)
  }
  for (const key of eligible.keys()) {
    if (blocked.has(key) || !direct.has(key)) {
      eligible.delete(key)
      fallback.push(key)
    }
  }
  if (strict) assert.deepEqual(fallback,[], '非预期的同源回落')
  const changed = new Map(), touched = new Set()
  let delta = 0, links = 0, repairs = 0
  for (const [page,html] of pages) {
    const result = parse(html,page,eligible)
    assert.equal(result.blocked.length,0)
    if (!result.hits.length) continue
    const again = parse(result.html,page,eligible)
    assert(!again.hits.length && !again.blocked.length, '残留旧引用')
    for (const hit of result.hits) touched.add(hit.path)
    links += result.hits.length
    repairs += result.repairs.length
    delta += bytes(result.html) - bytes(html)
    changed.set(page,result.html)
  }
  assert.deepEqual(touched,new Set(eligible.keys()))
  const removed = [...eligible.keys()].reduce((n,k) => n + files.get(k),0)
  const total = original + delta - removed
  assert(original <= 900_000_000 && total <= 900_000_000, '容量超限')
  // Never edit or delete from public. Only a fully written sibling
  // directory may be handed to the Pages upload action.
  fs.mkdirSync(output)
  for (const [name] of files) {
    if (eligible.has(name)) continue
    const dest = path.join(output,name)
    fs.mkdirSync(path.dirname(dest),{recursive:true})
    if (changed.has(name)) fs.writeFileSync(dest,changed.get(name),{flag:'wx'})
    else fs.copyFileSync(path.join(input,name),dest,fs.constants.COPYFILE_EXCL)
  }
  return { original, total, removed, delta, pages:changed.size, links, repairs,
    files:files.size-eligible.size, retired:eligible.size, fallback:fallback.length }
}
