'use strict'

const path = require('node:path').posix
const { files: history } = require('../post-media/downloads.json')
const { checkFormat, downloads } = require('./formats.cjs')
const { validQuery } = require('./plan.cjs')
const { base, cache, check, sha, signer, pool } = require('./transfer.cjs')

const imageTypes = { jpg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp' }
const binary = 'application/octet-stream'
const mib = 1024 * 1024
const directives = text => text.toLowerCase().split(',').map(v => v.trim()).sort().join(',')

function filename(value, ext) {
  check(typeof value === 'string' && value.isWellFormed() &&
    !/[\\/\p{Cc}\p{Bidi_Control}]/u.test(value) && path.extname(value).slice(1).toLowerCase() === ext,
    '下载文件名不安全或后缀不符')
  return value.normalize('NFC')
}

function describe({ path: file, hash, bytes, mime, ext }) {
  const size = bytes.length
  const image = Object.hasOwn(imageTypes, ext)
  check(/^[a-f0-9]{64}$/.test(hash) && Number.isSafeInteger(size) && size > 0 &&
    size <= (image ? 32 : 64) * mib, '对象摘要或大小无效')
  check(image ? mime === imageTypes[ext] : downloads.has(ext) && mime === binary, '不支持的对象类型')
  const common = { hash, size, mime, ext }
  if (image) return { ...common, key: 'posts/v1/' + hash + '.' + ext, readOnly: false }

  const name = filename(path.basename(file), ext)
  const legacy = 'files/v1/' + hash + '.' + ext
  const readOnly = history.some(entry => entry.key === legacy && entry.sha256 === hash && entry.bytes === size &&
    path.basename(entry.file).normalize('NFC') === name)
  const key = readOnly ? legacy : 'files/v2/' + hash + '/' + sha(name) + '.' + ext
  const encoded = encodeURIComponent(name).replace(/['()*]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase())
  return { ...common, key, readOnly, name, disposition: "attachment; filename*=UTF-8''" + encoded }
}

// Recompute the policy from the verified backup. Refuse hand-edited keys,
// metadata conflicts or unvalidated bodies before creating any session.
function prepare(objects, config) {
  const byKey = new Map(), unique = new Set()
  let total = 0
  for (const o of objects) {
    check(Buffer.isBuffer(o.bytes) && sha(o.bytes) === o.hash, '备份内容与摘要不符')
    const format = checkFormat(o.bytes, o.ext)
    const expected = describe({ path: o.name || '', hash: o.hash, bytes: o.bytes, ...format })
    for (const field of ['key', 'hash', 'size', 'mime', 'ext', 'readOnly', 'name', 'disposition']) {
      check(o[field] === expected[field], '对象键或响应策略冲突')
    }
    const limit = o.mime === binary ? config.download_max_mib : config.image_max_mib
    check(o.size <= limit * mib, '对象大小超过配置上限')
    if (!unique.has(o.hash)) total += o.size
    unique.add(o.hash)
    if (!byKey.has(o.key)) byKey.set(o.key, { ...expected, bytes: o.bytes, queries: new Set(['']) })
    check(byKey.size <= 100 && total <= 256 * mib, '批次对象数量或容量超限')
    for (const query of o.queries || []) {
      check(typeof query === 'string' && validQuery(query), '不允许的公开查询参数')
      byKey.get(o.key).queries.add(query)
    }
  }
  return [...byKey.values()].map(o => Object.freeze({ ...o, queries: Object.freeze([...o.queries]) }))
}

function verify(response, o) {
  const { headers = {}, body } = response
  const size = Buffer.isBuffer(body) ? body.length : response.size
  const digest = Buffer.isBuffer(body) ? sha(body) : response.hash
  check(size > 0 && size <= (o.size ?? o.limit) && (o.size === undefined || size === o.size) &&
    digest === o.hash, '内容长度或 SHA-256 不符')
  check(headers['content-length'] === undefined || headers['content-length'] === String(size), 'Content-Length 不符')
  check(headers['content-range'] === undefined &&
    (headers['content-encoding'] === undefined || headers['content-encoding'] === 'identity'), '禁止分段或编码转换')
  check(headers['content-type']?.toLowerCase() === o.mime, '响应 MIME 不符')
  check(typeof headers['cache-control'] === 'string' &&
    directives(headers['cache-control']) === directives(cache), 'Cache-Control 不符')
  const disposition = headers['content-disposition']
  if (o.mime === binary) {
    const match = /^attachment\s*;\s*filename\*=UTF-8''([^;\s]+)$/i.exec(disposition)
    let decoded
    try { if (match) decoded = decodeURIComponent(match[1]) } catch { /* reject below */ }
    check(decoded && filename(decoded, o.ext) === decoded && (o.name ? decoded === o.name : sha(decoded) === o.nameHash),
      '下载响应文件名不符')
  } else check(disposition === undefined || /^inline$/i.test(disposition), '图片不可内联显示')
  return { hash: digest, size, mime: o.mime, cache, ...(o.name && { nameHash: sha(o.name) }) }
}

async function readPublic(o, query, call) {
  const response = await call('公开端', () => ({
    url: base + o.key + query, method: 'GET', bytes: o.size ?? o.limit,
    headers: { 'accept-encoding': 'identity' },
  }))
  return verify(response, o)
}

async function discover(send) {
  const head = await send('HEAD', [200, 404])
  if (head.status === 200) return { present: true }
  const probe = await send('GET', [200, 404])
  if (probe.status === 200) return { present: true, response: probe } // Created between HEAD and GET.
  const xml = Buffer.isBuffer(probe.body) && probe.body.length <= 8192 ? probe.body.toString('utf8').trim() : ''
  check(/^(?:<\?xml [^>]*\?>\s*)?<Error>\s*<Code>NoSuchKey<\/Code>[\s\S]*<\/Error>$/.test(xml) &&
    xml.match(/<Code>/g)?.length === 1, '无法确认对象缺失，拒绝写入')
  return { present: false }
}

async function ensureStored(o,config,send,pause) {
  let created = false, writes = 0
  let state = await discover(send)
  while (!state.present) {
    check(!o.readOnly, '只读历史对象缺失，请核查历史清单与备份')
    check(writes < config.max_attempts, '条件新建次数已达上限')
    const response = await send('PUT', [200, 409, 412])
    writes++
    if (response.status === 200) {
      created = true
      break
    }
    if (response.status !== 409 && response.status !== 412 && writes < config.max_attempts)
      await pause(response, writes)
    // Race, timeout or dropped reply. Always rediscover before another PUT.
    state = await discover(send)
  }
  return { created, writes, state }
}

async function transfer(root, config, objects, record, options = {}) {
  const plans = prepare(objects, config)
  check(!plans.length || typeof record === 'function', '缺少事务记录回调')
  await pool(config, plans, options, async (o, call, pause, sign) => {
    const send = (method, allowed) => call(method, () => sign(o, method), allowed)
    const evidence = (phase, details = {}) => record(o, phase, { time: new Date().toISOString(), ...details })
    const { created, writes, state } = await ensureStored(o,config,send,pause)
    evidence(created ? 'created' : 'reused', { writes })
    evidence('origin', verify(state.response ?? await send('GET'), o))
    let verified
    for (const query of o.queries) verified = await readPublic(o, query, call)
    evidence('public', { ...verified, variants: o.queries.length })
  }, () => signer(root, config, options.env || process.env))
}

function auditTarget(url) {
  check(typeof url === 'string' && url.startsWith(base), '审计地址不在允许域内')
  const target = url.slice(base.length).split('#', 1)[0]
  const key = target.split('?', 1)[0]
  const query = target.slice(key.length)
  check(validQuery(query), '无效的审计查询参数')
  const image = /^posts\/v1\/([a-f0-9]{64})\.(jpg|png|gif|webp)$/.exec(key)
  if (image) return { key, query, hash: image[1], mime: imageTypes[image[2]], limit: 32 * mib }
  const legacy = history.find(entry => entry.key === key)
  if (legacy) return {
    key, query, hash: legacy.sha256, mime: binary, size: legacy.bytes, ext: path.extname(key).slice(1),
    name: path.basename(legacy.file).normalize('NFC'),
  }
  const named = /^files\/v2\/([a-f0-9]{64})\/([a-f0-9]{64})\.(\w+)$/.exec(key)
  check(named && downloads.has(named[3]), '审计对象未获准')
  return { key, query, hash: named[1], nameHash: named[2], ext: named[3], mime: binary, limit: 64 * mib }
}

async function audit(urls, config, options = {}) {
  const unique = new Map()
  for (const url of urls) {
    const target = auditTarget(url)
    unique.set(target.key + target.query, target)
  }
  await pool(config, [...unique.values()], options, (o, call) => readPublic(o, o.query, call))
  return unique.size
}

module.exports = { describe, transfer, audit, discover, ensureStored, verify }
