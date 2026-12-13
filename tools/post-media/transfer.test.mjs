import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { setTimeout as delay } from 'node:timers/promises'
import { storeImages, verifyPublic } from './transfer.mjs'

const env = {
  R2_ACCOUNT_ID: 'a'.repeat(32), R2_ACCESS_KEY_ID: 'b'.repeat(32), R2_SECRET_ACCESS_KEY: 'c'.repeat(64),
}
const cache = 'public, max-age=14400, s-maxage=86400, no-transform'
const raw = Buffer.from('R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==', 'base64')
const hash = bytes => createHash('sha256').update(bytes).digest('hex')
const image = (body, ext = 'gif') => ({ sha256: hash(body), bytes: body.length, ext })
const gif = image(raw)
const response = (body = raw, mime = 'image/gif') => ({
  status: 200, body, headers: { 'content-type': mime, 'content-length': String(body.length), 'cache-control': cache },
})
const sleep = async () => {}
const store = (request, options = {}) =>
  storeImages([gif], { env, readSource: () => raw, request, sleep, ...options })
const read = (request, options = {}) => verifyPublic([gif], { request, sleep, ...options })
const claims = req => JSON.parse(Buffer.from(
  Buffer.from(req.headers['x-amz-security-token'], 'base64').toString().split('.')[1], 'base64url'))

test('文章图只签固定桶和 posts/v1/，条件头与独立 Python HMAC 向量一致', async t => {
  t.mock.method(Date, 'now', () => Date.UTC(2024, 0, 1))
  const calls = [], progress = []
  const results = await store(req => {
    calls.push(req)
    return req.method === 'HEAD' ? { status: 404 } : response()
  }, { onProgress: e => progress.push(e) })
  assert.deepEqual(results, [{ sha256: gif.sha256, created: true }])
  assert.deepEqual(progress, ['head', 'put', 'get'].map((stage, i) => ({
    sha256: gif.sha256, stage, status: i ? 200 : 404, attempt: 1,
  })))
  const host = env.R2_ACCOUNT_ID + '.r2.cloudflarestorage.com'
  assert.deepEqual(claims(calls[0]), {
    bucket: 'nimbusk-media', actions: ['PutObject', 'HeadObject', 'GetObject'],
    paths: { prefixPaths: ['posts/v1/'], objectPaths: [] }, sub: env.R2_ACCOUNT_ID, iss: env.R2_ACCESS_KEY_ID,
    aud: host, iat: 1704067200, exp: 1704069000,
  })
  assert.deepEqual(calls.map(r => r.method), ['HEAD', 'PUT', 'GET'])
  for (const req of calls) {
    assert.equal(req.url, 'https://' + host + '/nimbusk-media/posts/v1/' + gif.sha256 + '.gif')
    assert.ok(req.timeout > 0 && req.timeout <= 30000)
  }
  assert.deepEqual(calls.map(r => r.headers.authorization.split('Signature=')[1]), [
    '0b80e40ef3a75a02270efbc67f02487b4fa0015f7399e4b751ea6838d3452818',
    'd7aa500c42d8c2bf3b7316fc6e99f466a0a044e60b9878f59c3de085af402cf1',
    '18a6bc1cd0eac924ed2ff389e4689d8f215e40a194475a432e3eb9f7efe7b3e2',
  ])
})

test('四种格式传原字节，公开回读没有鉴权信息，原文件后缀不能决定 MIME', async () => {
  // Format detection here checks signatures. Full decoding belongs to the review stage.
  for (const [ext, mime, body] of [
    ['gif', 'image/gif', raw],
    ['jpg', 'image/jpeg', Buffer.from('ffd8ffe00002ffd9', 'hex')],
    ['png', 'image/png', Buffer.from('89504e470d0a1a0a', 'hex')],
    ['webp', 'image/webp', Buffer.from('UklGRiAAAABXRUJQVlA4TBMAAAAvAQAAEA8wZPs///Mf0qhARP8DAA==', 'base64')],
  ]) {
    const obj = { ...image(body, ext), mime, path: '原文.jpg' }
    const writes = [], reads = []
    await storeImages([obj], { env, sleep, readSource: item => {
      assert.equal(item.path, obj.path)
      return body
    }, request: req => {
      if (req.method === 'PUT') writes.push(req)
      return req.method === 'HEAD' ? { status: 404 } : response(body, mime)
    } })
    assert.equal(writes.length, 1)
    assert.equal(writes[0].headers['content-type'], mime)
    assert.equal(writes[0].headers['if-none-match'], '*')
    assert.deepEqual(writes[0].body, body)
    const verified = await verifyPublic([obj], { request: req => {
      reads.push(req)
      return response(body, mime)
    }, sleep })
    assert.deepEqual(verified, [{ sha256: obj.sha256, status: 200 }])
    assert.equal(reads.length, 1)
    assert.equal(reads[0].url, 'https://img.nimbusk.cc/posts/v1/' + obj.sha256 + '.' + ext)
    assert.equal(reads[0].method, 'GET')
    assert.deepEqual(Object.keys(reads[0].headers).sort(), ['accept', 'accept-encoding'])
    assert.equal(reads[0].headers['accept-encoding'], 'identity')
  }
})

test('缺少凭据、非法格式、越界尺寸、重复键或未核准字节一律不发请求', async () => {
  let requests = 0
  const request = () => { requests++; return response() }
  for (const key of Object.keys(env)) await assert.rejects(store(request, { env: { ...env, [key]: '' } }))
  for (const extra of [
    { ext: 'html' }, { ext: '../jpg' }, { ext: 'jpeg' }, { ext: 'jpg' }, { ext: '__proto__' },
    { bytes: 33554433 }, { bytes: 0 }, { sha256: gif.sha256.toUpperCase() }, { sha256: hash('bad') },
    { key: 'mb/full/' + gif.sha256 + '.webp' }, { mime: 'image/png' },
  ]) await assert.rejects(storeImages([{ ...gif, ...extra }], { env, readSource: () => raw, request, sleep }))
  await assert.rejects(verifyPublic([gif, gif], { request, sleep }))
  await assert.rejects(verifyPublic([], { request, sleep }))
  await assert.rejects(store(request, { readSource: () => { throw Error(env.R2_SECRET_ACCESS_KEY) } }),
    err => !err.message.includes(env.R2_SECRET_ACCESS_KEY))
  assert.equal(requests, 0)
})

test('已有键只读且必须逐字节复核，只读会话不含写权限', async () => {
  const calls = []
  const result = await store(req => { calls.push(req); return response() }, { verifyOnly: true })
  assert.deepEqual(result, [{ sha256: gif.sha256, created: false }])
  assert.deepEqual(calls.map(r => r.method), ['HEAD', 'GET'])
  assert.deepEqual(claims(calls[0]).actions, ['HeadObject', 'GetObject'])
  await assert.rejects(store(() => ({ status: 404 }), { verifyOnly: true }), /只读/)
  const seen = []
  await assert.rejects(store(req => { seen.push(req.method); return response(Buffer.alloc(raw.length)) }), /SHA-256/)
  assert.deepEqual(seen, ['HEAD', 'GET'])
})

test('丢失写响应后重试仍为条件新建，412 冲突后校验，重跑从已存在对象继续', async () => {
  let exists = false
  const calls = [], progress = []
  const request = req => {
    calls.push(req)
    if (req.method === 'HEAD') return { status: exists ? 200 : 404 }
    if (req.method === 'GET') return response()
    if (exists) return { status: 412 }
    exists = true
    throw Error(env.R2_SECRET_ACCESS_KEY)
  }
  const first = await store(request, { onProgress: ev => progress.push(ev) })
  assert.equal(first[0].created, false)
  assert.equal((await store(request))[0].created, false)
  assert.deepEqual(calls.map(req => req.method), ['HEAD', 'PUT', 'PUT', 'GET', 'HEAD', 'GET'])
  assert.ok(calls.slice(1, 3).every(req => req.headers['if-none-match'] === '*'))
  assert.deepEqual(progress.map(ev => ev.status), [404, 0, 412, 200])
  assert.ok(!JSON.stringify(progress).includes(env.R2_SECRET_ACCESS_KEY))
  await assert.rejects(store(req => ({ status: { HEAD: 404, PUT: 412, GET: 200 }[req.method] })), /MIME/)
})

test('公开回读拦截跳转、错误内容、类型与响应策略不匹配，重试限次且脱敏', async () => {
  for (const status of [301, 302, 206, 403, 404]) await assert.rejects(read(() => ({ status })), new RegExp(String(status)))
  for (const field of [
    { 'content-type': 'text/html' }, { 'content-encoding': 'gzip' },
    { 'content-length': '0' }, { 'cache-control': 'public' },
  ]) await assert.rejects(read(() => ({ ...response(), headers: { ...response().headers, ...field } })))
  await assert.rejects(read(() => response(Buffer.alloc(raw.length))), /SHA-256/)
  let attempt = 0
  const progress = [], delays = []
  await read(() => [
    { status: 429, headers: { 'retry-after': '2' } }, { status: 503 },
    { ...response(), headers: { ...response().headers, 'cf-cache-status': 'HIT', 'set-cookie': 'private' } },
  ][attempt++], { sleep: ms => delays.push(ms), onProgress: ev => progress.push(ev) })
  assert.equal(delays[0], 2000)
  assert.equal(progress.length, 3)
  assert.deepEqual(progress[2], { sha256: gif.sha256, stage: 'public', attempt: 3, status: 200, cacheStatus: 'HIT' })
  let retries = 0
  await assert.rejects(store(() => { retries++; throw Error(env.R2_SECRET_ACCESS_KEY) }),
    err => !err.message.includes(env.R2_SECRET_ACCESS_KEY))
  assert.equal(retries, 4)
  await assert.rejects(read(() => ({ status: 429, headers: { 'retry-after': '3000' } })), /时间/)
})

test('并发有界、结果按计划排序，部分失败不得签发整批结果', async () => {
  const bodies = Array.from({ length: 11 }, (_, i) => Buffer.concat([raw, Buffer.from([i])]))
  const images = bodies.map(b => image(b))
  let active = 0, peak = 0
  const request = async req => {
    const index = images.findIndex(obj => req.url.endsWith(obj.sha256 + '.gif'))
    peak = Math.max(peak, ++active)
    await delay(11 - index)
    active--
    return response(bodies[index])
  }
  const result = await verifyPublic(images, { request, sleep })
  assert.equal(peak, 4)
  assert.deepEqual(result.map(o => o.sha256), images.map(o => o.sha256))
  await assert.rejects(verifyPublic(images, { request: req =>
    req.url.includes(images[2].sha256) ? { status: 404 } : request(req), sleep }), /404/)
})
