import { Readable } from 'node:stream'
import { EventEmitter } from 'node:events'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { setTimeout as wait } from 'node:timers/promises'
import { CACHE_CONTROL, inspectWebp, uploadObjects, verifyPublic } from '../tools/media-transfer.mjs'
import { issueSession, signedRequest, httpsRequest, s3Transport } from '../tools/media-transfer-s3.mjs'

// Synthetic fixture: the first fully transparent pixel still has a nonzero red component.
const bytes = Buffer.from('UklGRiAAAABXRUJQVlA4TBMAAAAvAQAAEA8wZPs///Mf0qhARP8DAA==', 'base64')
const sha = (value) => createHash('sha256').update(value).digest('hex')
const file = (hash) => ({
  sha256: hash, file: hash.slice(0, 24) + '.webp', key: 'mb/full/' + hash + '.webp',
})
const sample = {
  ...file(sha(bytes)), bytes: bytes.length, w: 2, h: 1, alpha: true, lossless: true,
  rgbaSha256: sha(Buffer.from([255, 0, 0, 0, 0, 100, 255, 255])), format: 'webp', mime: 'image/webp',
}
const planSha256 = sha('offline plan')
const env = {
  R2_BUCKET: 'nimbusk-media', R2_ACCOUNT_ID: 'a'.repeat(32), R2_ACCESS_KEY_ID: 'b'.repeat(32),
  R2_SECRET_ACCESS_KEY: 'c'.repeat(64), MEDIA_PREFIX: 'mb/full/', MEDIA_PUBLIC_BASE: 'https://img.nimbusk.cc/mb/full/',
}
const headers = {
  'content-type': 'image/webp', 'content-length': String(bytes.length), 'cache-control': CACHE_CONTROL,
}
const good = { status: 200, headers, body: bytes }
const sleep = async () => {}
const send = (request, other = {}) =>
  uploadObjects([sample], { env, planSha256, readSource: () => bytes, request, sleep, ...other })
const check = (response) => verifyPublic([sample], { request: async () => response, sleep })

test('O2 透明像素的 RGB、摘要、VP8L、尺寸和透明度必须逐一匹配', async () => {
  assert.deepEqual(await inspectWebp(bytes, { ...sample, alpha: undefined }), { alpha: true })
  for (const change of [
    { rgbaSha256: sha(Buffer.from([0, 0, 0, 0, 0, 100, 255, 255])) },
    { w: 1 }, { h: 0 }, { alpha: false }, { sha256: sha('different') }, { bytes: bytes.length + 1 },
  ]) await assert.rejects(inspectWebp(bytes, { ...sample, ...change }))
  for (const index of [0, 4, 15, 16, 20, 24, 39]) {
    const damaged = Buffer.from(bytes)
    damaged[index] ^= 0x80
    await assert.rejects(inspectWebp(damaged, { ...sample, sha256: sha(damaged) }))
  }
})

test('P1 限单桶单前缀短会话，签名和条件头与离线独立向量一致', () => {
  // Synthetic vectors computed with Python hmac and hashlib, never production keys.
  const now = Date.UTC(2024, 0, 1)
  const session = issueSession(env, now)
  const token = Buffer.from(session.sessionToken, 'base64').toString()
  assert.match(token, /^jwt\//)
  const claims = JSON.parse(Buffer.from(token.split('.')[1], 'base64url'))
  assert.deepEqual(claims, {
    bucket: env.R2_BUCKET, actions: ['PutObject', 'HeadObject', 'GetObject'],
    paths: { prefixPaths: ['mb/full/'], objectPaths: [] }, sub: env.R2_ACCOUNT_ID,
    iss: env.R2_ACCESS_KEY_ID, aud: env.R2_ACCOUNT_ID + '.r2.cloudflarestorage.com',
    iat: now / 1000, exp: now / 1000 + 1800,
  })
  const body = Buffer.from('check-sigv4')
  const op = { sha256: sha(body), bytes: body.length }
  for (const [method, expected] of Object.entries({
    GET: '333badde3baec8bdcc63bd438cc53fc46822b61f3926524f321e6ac853786b3c',
    HEAD: '8fdb7cedee357bd864f79cf7ddc11437a042f5fad3841dad09351c0e2ba3b868',
    PUT: 'acbcaca06983a2e3595f7142a764e831c2225e2aa1a289e3413f133d9db9297f',
  })) {
    const req = signedRequest(session, { ...op, method, body: method === 'PUT' ? body : undefined }, now)
    assert.equal(req.url, 'https://' + session.host + '/nimbusk-media/mb/full/' + sha(body) + '.webp')
    assert.equal(req.headers.authorization.split('Signature=')[1], expected)
    assert.equal(req.headers['if-none-match'], method === 'PUT' ? '*' : undefined)
  }
  const readOnly = issueSession(env, now, true)
  const readToken = Buffer.from(readOnly.sessionToken, 'base64').toString()
  const readClaims = JSON.parse(Buffer.from(readToken.split('.')[1], 'base64url'))
  assert.deepEqual(readClaims.actions, ['HeadObject','GetObject'])
  assert.throws(() => signedRequest(readOnly, { ...op, method: 'PUT', body }, now))
  assert.throws(() => signedRequest(session, { ...op, method: 'DELETE' }, now))
  assert.throws(() => signedRequest(session, { ...op, method: 'GET' }, now + 1800_000), /过期/)
  assert.throws(() => signedRequest(session, { ...op, method: 'PUT', body: Buffer.from('corrupt') }, now))
})

test('有损大图须标明，且只收单帧、无元数据、像素相符的 VP8', async () => {
  const magick = (...args) => execFileSync('magick', args, { maxBuffer: 1 << 24 })
  for (const [alpha, color] of [[false, 'gradient:red-blue'], [true, 'gradient:red-none']]) {
    const make = (...extra) => magick('-size', '40x30', color, ...extra, '-quality', '95', 'webp:-')
    const body = make('-strip')
    const pic = { sha256: sha(body), bytes: body.length, w: 40, h: 30, alpha, lossless: false,
      rgbaSha256: sha(execFileSync('magick', ['webp:-', '-depth', '8', 'rgba:-'], { input: body })) }
    assert.deepEqual(await inspectWebp(body, pic), { alpha })
    for (const change of [{ lossless: true }, { lossless: undefined }, { w: 41 }, { h: 29 }, { alpha: !alpha }, { rgbaSha256: sha('x') }])
      await assert.rejects(inspectWebp(body, { ...pic, ...change }))
    const tail = Buffer.concat([body, Buffer.from('EXIF\x04\0\0\0abcd', 'latin1')])
    tail.writeUInt32LE(tail.length - 8, 4)
    await assert.rejects(inspectWebp(tail, { ...pic, sha256: sha(tail), bytes: tail.length }), /无元数据/)
  }
  await assert.rejects(inspectWebp(bytes, { ...sample, lossless: false }))
})

test('P1 缺授权、目标错误、路径注入、短名碰撞及非核准源在写入前阻断', async () => {
  let requests = 0
  const request = () => { requests++; return good }
  for (const key of Object.keys(env)) await assert.rejects(send(request, { env: { ...env, [key]: '' } }))
  await assert.rejects(send(request, { env: { ...env, MEDIA_CONCURRENCY: '5' } }))
  await assert.rejects(send(request, { planSha256: '' }))
  await assert.rejects(send(request, { readSource: () => Buffer.from('invalid') }))
  const collision = file(sample.sha256.slice(0, 24) + '0'.repeat(40))
  for (const change of [{ key: '../other.webp' }, { file: '/other' }, { alpha: null }, { url: 'https://example.org' },
    { format: 'png' }, { mime: 'text/html' }, { lossless: undefined }]) {
    await assert.rejects(verifyPublic([{ ...sample, ...change }], { request }))
  }
  for (const objects of [[], [sample, sample], [sample, { ...sample, ...collision }]]) {
    await assert.rejects(verifyPublic(objects, { request }))
  }
  assert.equal(requests, 0)
})

test('P2 仅复验时缺失立即失败，已有对象只发 HEAD 与 GET', async () => {
  for (const exists of [true, false]) {
    const calls = []
    const op = send(({ method }) => {
      calls.push(method)
      return exists ? good : { status: 404 }
    }, { verifyOnly: true })
    if (exists) await op
    else await assert.rejects(op, /只读复验/)
    assert.deepEqual(calls, exists ? ['HEAD', 'GET'] : ['HEAD'])
  }
})

test('P2 超时后原操作迟到，条件重试 412 仍须逐字节读源站', async () => {
  const calls = [], progress = [], sleeps = []
  const result = await send(({ method, headers, body, timeout }) => {
    calls.push({ method, condition: headers['if-none-match'], body, timeout })
    if (method === 'HEAD') return { status: 404 }
    if (method === 'GET') return good
    if (calls.length === 2) throw new Error('secret failure ' + env.R2_SECRET_ACCESS_KEY)
    return { status: 412 }
  }, { onProgress: (item) => progress.push(item), sleep: (ms) => sleeps.push(ms) })
  assert.deepEqual(calls.map(c => c.method), ['HEAD', 'PUT', 'PUT', 'GET'])
  for (const c of calls.slice(1, 3)) {
    assert.equal(c.condition, '*')
    assert.deepEqual(c.body, bytes)
    assert.equal(c.timeout, 30000)
  }
  assert(sleeps[0] >= 2000 && sleeps[0] < 2500)
  assert.deepEqual(result, [{ sha256: sample.sha256, stored: true, created: false }])
  assert.deepEqual(progress.map(p => p.stage), ['head', 'put', 'put', 'get', 'stored'])
  assert.deepEqual(progress[2], { planSha256, sha256: sample.sha256, stage: 'put', attempt: 2, status: 412 })
  assert(!JSON.stringify(progress).includes(env.R2_SECRET_ACCESS_KEY))
})

test('P2 并发写者只新增一次，同一计划重跑跳过 PUT 并复核已有字节', async () => {
  let exists = false, heads = 0, writes = 0, reads = 0
  let release
  const pending = new Promise(resolve => { release = resolve })
  const request = async ({ method, headers }) => {
    if (method === 'HEAD') {
      const status = exists ? 200 : 404
      if (++heads === 2) release()
      await pending
      return { status }
    }
    if (method === 'PUT') {
      if (headers['if-none-match'] !== '*') return { status: 403 }
      if (exists) return { status: 412 }
      exists = true
      writes++
      return { status: 200 }
    }
    reads++
    return good
  }
  const results = await Promise.all([send(request), send(request)])
  await send(request)
  assert.equal(results.flat().filter(v => v.created).length, 1)
  assert.deepEqual({ writes, heads, reads }, { writes: 1, heads: 3, reads: 3 })
})

test('P2 同键错内容、403、409、重试耗尽、预算不足均停止，进度不带机密', async () => {
  for (const status of [403, 409, 500, 0]) {
    const progress = [], methods = []
    const operation = send(({ method }) => {
      methods.push(method)
      if (!status) throw new Error('private ' + env.R2_SECRET_ACCESS_KEY)
      return { status, body: 'private ' + env.R2_SECRET_ACCESS_KEY }
    }, { onProgress: item => progress.push(item) })
    await assert.rejects(operation, err => err.message.includes(sample.sha256) &&
      !err.message.includes('private') && !err.message.includes(env.R2_SECRET_ACCESS_KEY))
    assert.equal(progress.at(-1).stage, 'failed')
    assert.deepEqual(methods, Array(status === 500 || status === 0 ? 4 : 1).fill('HEAD'))
  }
  await assert.rejects(send(() => ({ status: 429, headers: { 'retry-after': '3600' } })), /时间/)
  for (const exists of [true, false]) {
    await assert.rejects(send(({ method }) => {
      if (method === 'HEAD') return { status: exists ? 200 : 404 }
      if (method === 'PUT') return { status: 412 }
      return { ...good, body: Buffer.alloc(bytes.length) }
    }), /SHA-256/)
  }
})

test('P3 匿名回读仅访问固定域名，429/5xx 按 Retry-After 和退避重试', async () => {
  const requests = [], sleeps = []
  const result = await verifyPublic([sample], {
    request: req => {
      requests.push(req)
      return [{ status: 429, headers: { 'retry-after': '7' } }, { status: 503 }, good][requests.length - 1]
    },
    sleep: ms => sleeps.push(ms),
  })
  assert.equal(sleeps[0], 7000)
  assert(sleeps[1] >= 4000 && sleeps[1] < 4500)
  for (const r of requests) {
    assert.equal(r.url, 'https://img.nimbusk.cc/' + sample.key)
    assert.equal(r.method, 'GET')
    assert.deepEqual(Object.keys(r.headers), ['accept', 'accept-encoding'])
  }
  assert.deepEqual(result, [{ ...sample, https: true, status: 200, redirects: 0, publicVerified: true, cacheControl: CACHE_CONTROL }])
})

test('P3 拒绝重定向、错误状态、HTML 伪 200、改码、截断和政策不一致', async () => {
  for (const status of [201, 206, 301, 302, 304, 307, 308, 403, 404]) {
    await assert.rejects(check({ ...good, status }), new RegExp(String(status)))
  }
  for (const [k, v] of [['content-type', 'text/html'], ['content-encoding', 'gzip'],
    ['cache-control', 'public, max-age=31536000'], ['content-length', '0']]) {
    await assert.rejects(check({ ...good, headers: { ...headers, [k]: v } }))
  }
  for (const body of [undefined, bytes.subarray(1), Buffer.alloc(bytes.length)]) {
    await assert.rejects(check({ ...good, body }))
  }
  const { 'content-length': omitted, ...other } = headers
  assert.equal((await check({ ...good, headers: other })).length, 1)
})

test('P3 并发上限、稳定顺序、批次中断及从头核对已存项', async () => {
  // Five distinct 1x1 opaque VP8L fixtures keep transport tests independent
  // of the archived originals and exercise the complete pixel decoder.
  const pixels = [
    ['ff0000ff', 'UklGRhwAAABXRUJQVlA4TA8AAAAvAAAAAAcQ/Y/+ByKi/wEA'],
    ['008000ff', 'UklGRhwAAABXRUJQVlA4TA8AAAAvAAAAAAdQwIj+ByKi/wEA'],
    ['0000ffff', 'UklGRhwAAABXRUJQVlA4TA8AAAAvAAAAAAcQ0f/+ByKi/wEA'],
    ['ffffffff', 'UklGRh4AAABXRUJQVlA4TBEAAAAvAAAAAAfQ//73v/+BiOh/AAA='],
    ['000000ff', 'UklGRhoAAABXRUJQVlA4TA4AAAAvAAAAAAcQEf0PRET/Aw=='],
  ]
  const sources = new Map()
  const objects = pixels.map(([rgba, encoded]) => {
    const body = Buffer.from(encoded, 'base64')
    const hash = sha(body)
    sources.set(hash, body)
    return { ...sample, ...file(hash), w: 1, h: 1, bytes: body.length,
      rgbaSha256: sha(Buffer.from(rgba, 'hex')), alpha: false }
  })
  let active = 0, peak = 0
  const request = async ({ url }) => {
    peak = Math.max(++active, peak)
    await wait(10)
    active--
    const body = sources.get(url.slice(-69, -5))
    return { status: 200, body, headers: { ...headers, 'content-length': String(body.length) } }
  }
  const results = await verifyPublic(objects, { request })
  assert.equal(peak, 4)
  assert.deepEqual(results.map(r => r.sha256), objects.map(o => o.sha256))
  const stored = new Set(), progress = []
  let fail = true
  const resume = () => uploadObjects(objects, {
    env: { ...env, MEDIA_CONCURRENCY: '1' }, planSha256,
    onProgress: p => progress.push(p), readSource: obj => sources.get(obj.sha256),
    request: ({ url, method }) => {
      const k = url.slice(-69, -5)
      if (method === 'HEAD') return { status: stored.has(k) ? 200 : 404 }
      if (method === 'PUT') {
        if (fail && stored.size === 1) return { status: 403 }
        stored.add(k)
        return { status: 200 }
      }
      return request({ url })
    },
  })
  await assert.rejects(resume(), /403/)
  assert.equal(stored.size, 1)
  assert.equal(progress.at(-1).stage, 'failed')
  fail = false
  const second = await resume()
  assert.deepEqual(second.map(s => s.created), [false, true, true, true, true])
  assert.equal(progress.filter(p => p.stage === 'get' && p.sha256 === objects[0].sha256).length, 2)
})

test('P3 HTTPS 传输层不跟随跳转、不透出错误内容、限制接收长度', async () => {
  const options = { method: 'GET', url: 'https://example.invalid/', bytes: sample.bytes, timeout: 30000 }
  const invoke = (statusCode, chunks) => {
    let calls = 0
    return httpsRequest(options, (url, init, callback) => {
      assert.equal(++calls, 1)
      assert.equal(url, options.url)
      assert.equal(init.rejectUnauthorized, true)
      assert.equal(init.minVersion, 'TLSv1.2')
      assert(init.signal instanceof AbortSignal)
      const stream = Object.assign(Readable.from(chunks), {
        statusCode, headers: { ...headers, location: 'https://other.invalid', 'x-secret': 'private' },
      })
      const req = new EventEmitter()
      req.end = () => callback(stream)
      return req
    })
  }
  assert.deepEqual(await invoke(200, [bytes.subarray(0, 10), bytes.subarray(10)]), good)
  assert.deepEqual(await invoke(200, [bytes, bytes]), { status: 200, headers })
  assert.deepEqual(await invoke(302, [Buffer.from('private')]), { status: 302, headers })
})

test('P1 独立传输进程在发出请求前拒绝无效操作与过期会话', async () => {
  const session = issueSession(env, 0, true)
  // Deliberately malformed host as a second fail-closed barrier. No socket is created.
  const transport = s3Transport({ ...session, host: ':' })
  try {
    for (const method of ['GET', 'DELETE']) {
      const response = await transport.send({ method, sha256: sample.sha256, timeout: 3000 })
      assert.deepEqual(response, { status: -1 })
    }
  } finally {
    transport.close()
  }
})

test('P3 公开回读仅记录受限缓存证据和机房，排除原始头', async () => {
  const records = []
  await verifyPublic([sample], {
    planSha256, onProgress: entry => records.push(entry),
    request: () => ({ ...good, headers: {
      ...headers, 'cf-cache-status': 'HIT', age: '43', 'cf-ray': 'private-FRA', cookie: 'private',
    } }),
  })
  const [item] = records
  assert.equal(item.stage, 'public')
  assert.equal(item.ageSeconds, 43)
  assert.equal(item.cacheStatus, 'HIT')
  assert.equal(item.edge, 'FRA')
  assert(Number.isFinite(Date.parse(item.observedAtUtc)))
  assert(!JSON.stringify(records).includes('private'))
})
