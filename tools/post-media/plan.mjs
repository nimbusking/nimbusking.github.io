import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'

export const folder = fileURLToPath(new URL('.', import.meta.url))
export const repo = 'nimbusking/nimbusking.github.io'
export const base = 'https://img.nimbusk.cc/posts/v1/'
export const hash = data => createHash('sha256').update(data).digest('hex')
export const imageURL = o => base + o.sha256 + '.' + o.ext
export const approved = fs.readFileSync(folder + 'approved.json')
export const digest = hash(approved)
export const { images, version } = JSON.parse(approved)
const validInt = n => Number.isSafeInteger(n) && n > 0
const paths = new Set()
const approvedHash = new Set()
assert.equal(version, 1)
assert(images.length > 0 && images.length <= 2000)
for (const o of images) {
  assert(/^[a-zA-Z0-9_-][\w.-]*$/.test(o.slug) &&
    /^post\/[a-f0-9]+\/[^/\\?#%\x00-\x1f]+\.(?:jpe?g|webp|gif|png)$/i.test(o.path))
  assert(!paths.has(o.path) && /^[a-f0-9]{64}$/.test(o.sha256))
  assert(['jpg','png','webp','gif'].includes(o.ext) && typeof o.referenced === 'boolean')
  assert([o.width,o.height,o.frames,o.bytes].every(validInt) && o.bytes <= 32 * 1024 * 1024)
  paths.add(o.path)
  approvedHash.add(o.sha256)
}
export const objects = [...new Map(images.map(o => [o.sha256, o])).values()]
export const bytes = objects.reduce((sum,o) => sum + o.bytes, 0)
assert(bytes < 500_000_000)
export function regular(file) {
  const st = fs.lstatSync(file)
  assert(st.isFile() && st.nlink === 1 && fs.realpathSync(file) === path.resolve(file), '路径必须是独立普通文件')
  return fs.readFileSync(file)
}
export const archive = process.env.POST_MEDIA_ARCHIVE
export function readSource(o) {
  assert(archive, '请将 POST_MEDIA_ARCHIVE 指向仓库外的文章备份目录')
  const file = path.join(archive,o.slug,path.basename(o.path))
  const body = regular(file)
  assert(body.length === o.bytes && hash(body) === o.sha256, '核准图片已变化')
  return body
}
export function verifySources({ requireFiles = true } = {}) {
  for (const o of images) {
    const md = regular('source/_posts/' + o.slug + '.md').toString('utf8')
    const front = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(md)?.[1]
    assert(front && !/^published:\s*false\s*$/im.test(front) &&
      /^abbrlink:\s*['"]?([a-f0-9]+)['"]?\s*$/m.exec(front)?.[1] === o.path.split('/')[1],
      '核准文章或 abbrlink 不匹配 ' + o.path)
    if (requireFiles || archive) readSource(o)
  }
}
export function checkReceipt(r, fresh = false) {
  assert(r.version === 1 && r.plan === digest && r.repo === repo && r.base === base &&
    validInt(r.run) && validInt(r.attempt) && /^[a-f0-9]{40}$/.test(r.commit))
  assert.equal(new Date(r.verifiedAt).toISOString(), r.verifiedAt)
  const age = Date.now() - Date.parse(r.verifiedAt)
  if (fresh) assert(age >= 0 && age <= 86400000, '首次切换要求 24 小时内的全量验真')
  assert.deepEqual(r.verified,objects.map(o => o.sha256))
  assert(r.bytes === bytes && r.verified.length === approvedHash.size)
}
