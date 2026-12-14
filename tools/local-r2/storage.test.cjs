'use strict'

const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')
const { createHash } = require('node:crypto')
const { setTimeout: delay } = require('node:timers/promises')
const { describe, transfer, audit } = require('./storage.cjs')
const { files: history } = require('../post-media/downloads.json')

const config = {
  account_id_env: 'R2_ACCOUNT_ID', access_key_id_env: 'R2_ACCESS_KEY_ID',
  secret_access_key_env: 'R2_SECRET_ACCESS_KEY', credentials_file_env: 'R2_CREDENTIALS_FILE',
  bucket: 'nimbusk-media', public_base: 'https://img.nimbusk.cc/', image_prefix: 'posts/v1/', download_prefix: 'files/v2/',
  image_max_mib: 32, download_max_mib: 64, concurrency: 3, max_attempts: 4, request_timeout_ms: 30000,
}
const env = {
  R2_ACCOUNT_ID: 'a'.repeat(32), R2_ACCESS_KEY_ID: 'b'.repeat(32), R2_SECRET_ACCESS_KEY: 'c'.repeat(64),
}
const sha = bytes => createHash('sha256').update(bytes).digest('hex')
const cache = 'public, max-age=14400, s-maxage=86400, no-transform'
const binary = 'application/octet-stream'
const object = (file, bytes, mime) => ({
  ...describe({ path: file, bytes, hash: sha(bytes), mime, ext: path.extname(file).slice(1) }), bytes, queries: [],
})
const gif = object('图.gif', Buffer.from('R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==', 'base64'), 'image/gif')
const csv = file => object(file, Buffer.from('name,number\nexample,1\n'), binary)
const missing = { status: 404, body: Buffer.from('<?xml version="1.0"?><Error><Code>NoSuchKey</Code></Error>') }
const success = (o = gif, headers = {}) => ({
  status: 200, body: o.bytes, headers: {
    'content-type': o.mime, 'content-length': String(o.size), 'cache-control': cache,
    ...(o.disposition && { 'content-disposition': o.disposition }), ...headers,
  },
})
const run = (request, opts = {}) => transfer(opts.root || __dirname, { ...config, ...opts.config }, opts.plans || [gif],
  opts.record || (() => {}), { env: opts.env || env, request, sleep: opts.sleep || (() => {}) })
const claims = req => JSON.parse(Buffer.from(
  Buffer.from(req.headers['x-amz-security-token'], 'base64').toString().split('.')[1], 'base64url'))

test('B1 只接受单一来源的完整凭据，拒绝仓库内、宽权限及链接文件，异常不含敏感值', async t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'r2-credentials-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  const root = path.join(dir, 'repo'), file = path.join(dir, 'private')
  fs.mkdirSync(root)
  const data = Object.entries(env).map(pair => pair.join('=')).join('\r\n') + '\r\n'
  fs.writeFileSync(file, data, { mode: 0o600 })
  const link = path.join(dir, 'symlink')
  fs.symlinkSync(file, link)
  const inside = path.join(root, 'file')
  fs.copyFileSync(file, inside)
  const fromFile = { R2_CREDENTIALS_FILE: file }
  let count = 0
  const never = () => { count++ }
  const refuse = variables => assert.rejects(run(never, { root, env: variables }),
    err => /凭据/.test(err.message) && !Object.values(env).some(s => err.message.includes(s)))
  await run(() => success(), { root, env: fromFile })
  for (const input of [
    {}, { ...env, ...fromFile }, { R2_ACCOUNT_ID: env.R2_ACCOUNT_ID, ...fromFile },
    { ...env, R2_ACCESS_KEY_ID: '' }, { ...env, R2_ACCOUNT_ID: env.R2_ACCOUNT_ID + '.invalid' },
    { ...env, R2_SECRET_ACCESS_KEY: env.R2_SECRET_ACCESS_KEY + '\n' },
    { R2_CREDENTIALS_FILE: link }, { R2_CREDENTIALS_FILE: inside }, { R2_CREDENTIALS_FILE: 'private' },
  ]) await refuse(input)
  fs.chmodSync(file, 0o644)
  await refuse(fromFile)
  fs.chmodSync(file, 0o600)
  for (const invalid of [data + data, data.trimEnd() + ' ', data + 'EXTRA=1', data.replace('R2_ACCOUNT_ID=', 'export R2_ACCOUNT_ID=')]) {
    fs.writeFileSync(file, invalid)
    await refuse(fromFile)
  }
  fs.writeFileSync(file, data)
  fs.linkSync(file, file + '-hard')
  await refuse(fromFile)
  for (const change of [
    { public_base: config.public_base + '?x=' }, { public_base: 'https://img.nimbusk.cc:443/' },
    { bucket: 'other' }, { image_prefix: 'mb/full/' }, { download_prefix: 'files/v1/' },
    { concurrency: 5 }, { max_attempts: 0 }, { request_timeout_ms: 90000 },
  ]) await assert.rejects(run(never, { config: change }))
  await run(never, { env: {}, plans: [] })
  assert.equal(count, 0)
})

test('B1–B3 同图多次只创建一次，逐对象隔离临时读写权限，公开回读不带认证', async t => {
  t.mock.timers.enable({ apis: ['Date'], now: Date.UTC(2024, 0, 1) })
  const requests = [], evidence = []
  await run(req => {
    requests.push(req)
    if (requests.length <= 2) return missing
    return success()
  }, {
    plans: [gif, { ...gif, queries: ['?v=2'] }, { ...gif, queries: ['?v=2', '?version=abc'] }],
    record: (o, phase, details) => evidence.push({ key: o.key, phase, details }),
  })
  assert.deepEqual(requests.map(r => r.method), ['HEAD', 'GET', 'PUT', 'GET', 'GET', 'GET', 'GET'])
  // Independent HMAC vectors computed with Python's hashlib, using only the synthetic inputs above.
  assert.deepEqual(requests.slice(0, 3).map(req => req.headers.authorization.split('Signature=')[1]), [
    '0ae1eda954eebefa6cb84e999f0d8b7e4a0825637e7292fbbfe20ecdae5cebff',
    'f8a939b1f30d067d90cf6b985fd9f1f01426248a02acff6e4e95c11351a3b479',
    'd09a121b822a7e06b82cc22302ec682da41a62eccd9f38c339dd41373fc0efcd',
  ])
  for (const req of requests.slice(0, 4)) {
    const token = claims(req)
    assert.deepEqual(token.paths, { prefixPaths: [], objectPaths: [gif.key] })
    assert.deepEqual(token.actions, req.method === 'PUT' ? ['PutObject'] : ['HeadObject', 'GetObject'])
    assert.equal(token.exp - token.iat, 1800)
    assert.equal(token.bucket, config.bucket)
    assert.equal(req.url, 'https://' + env.R2_ACCOUNT_ID + '.r2.cloudflarestorage.com/nimbusk-media/' + gif.key)
    assert(req.timeout > 0 && req.timeout <= 30000)
  }
  const put = requests[2]
  assert.deepEqual(put.body, gif.bytes)
  assert.equal(put.headers['if-none-match'], '*')
  assert.equal(put.headers['x-amz-content-sha256'], gif.hash)
  assert.match(put.headers.authorization, /SignedHeaders=.*;if-none-match;/)
  assert.deepEqual(requests.slice(4).map(r => r.url), ['', '?v=2', '?version=abc'].map(q => config.public_base + gif.key + q))
  for (const req of requests.slice(4)) assert.deepEqual(req.headers, { 'accept-encoding': 'identity' })
  assert.deepEqual(evidence.map(e => e.phase), ['created', 'origin', 'public'])
  assert.equal(evidence[2].details.variants, 3)
  for (const s of [...Object.values(env), '?v=', 'jwt/', 'authorization']) assert(!JSON.stringify(evidence).includes(s))
})

test('B2 下载名以 NFC 摘要隔离，严格匹配冻结清单后才有历史只读资格', async () => {
  const first = csv("物价 (1)'*.csv")
  const second = csv('另一份.csv')
  assert.equal(first.hash, second.hash)
  assert.notEqual(first.key, second.key)
  assert.equal(first.key, 'files/v2/' + first.hash + '/' + sha(first.name) + '.csv')
  assert.equal(csv('e\u0301.csv').key, csv('é.csv').key)
  assert.match(first.disposition, /%20%281%29%27%2A\.csv$/)
  for (const name of ['bad\u202e.csv', 'bad\n.csv', 'bad\\path.csv']) assert.throws(() => csv(name))
  const puts = []
  const seen = new Set()
  await run(req => {
    const obj = req.url.endsWith(first.key) ? first : second
    if (req.method === 'PUT') {
      puts.push(req)
      seen.add(obj.key)
    }
    return seen.has(obj.key) ? success(obj) : missing
  }, { plans: [first, second] })
  assert.equal(puts.length, 2)
  assert.deepEqual(puts.map(r => r.headers['content-disposition']).sort(), [first.disposition, second.disposition].sort())
  for (const req of puts) assert.match(req.headers.authorization, /SignedHeaders=.*;content-disposition;/)
  const old = history[0]
  const matching = { path: old.file, hash: old.sha256, bytes: { length: old.bytes }, mime: binary, ext: 'pdf' }
  assert.equal(describe(matching).key, old.key)
  assert(describe(matching).readOnly)
  for (const changed of [{ path: 'new.pdf' }, { hash: sha('other') }, { bytes: { length: old.bytes + 1 } }]) {
    assert.match(describe({ ...matching, ...changed }).key, /^files\/v2\//)
  }
})

test('B2 历史键缺失时停止，存在时只读验真，不回退到 v2', async t => {
  // Synthetic in-memory row, never edits the historical manifest on disk.
  const sample = csv('历史.csv')
  history.push({ file: sample.name, bytes: sample.size, sha256: sample.hash, key: 'files/v1/' + sample.hash + '.csv' })
  t.after(() => history.pop())
  const legacy = csv(sample.name)
  assert(legacy.readOnly)
  const requests = []
  await assert.rejects(run(req => { requests.push(req); return missing }, { plans: [legacy] }), /只读历史/)
  await run(req => { requests.push(req); return success(legacy) }, { plans: [legacy] })
  assert.deepEqual(requests.map(r => r.method), ['HEAD', 'GET', 'HEAD', 'GET', 'GET'])
  assert(requests.every(req => req.url.endsWith(legacy.key)))
})

test('B2 伪造对象路径、备份内容、元数据或签名查询时，整批零请求', async () => {
  let calls = 0
  for (const fields of [
    { key: 'mb/full/' + gif.hash + '.webp' }, { key: history[0].key }, { mime: 'image/png' },
    { hash: sha('other') }, { readOnly: true }, { size: gif.size + 1 }, { bytes: Buffer.from('x') },
    { disposition: 'attachment' }, { queries: ['?signature=private'] }, { queries: ['?v=1#x'] },
  ]) await assert.rejects(run(() => { calls++ }, { plans: [gif, { ...gif, ...fields }] }))
  assert.equal(calls, 0)
})

test('B3 HEAD 404 必须用 GET 确认 NoSuchKey，拒绝桶错误、未知响应和权限错误', async () => {
  for (const probe of [
    { status: 404 }, { ...missing, body: Buffer.from('<Error><Code>NoSuchBucket</Code></Error>') },
    { ...missing, body: Buffer.from('<html>NoSuchKey</html>') }, { status: 403 },
  ]) {
    const methods = []
    await assert.rejects(run(req => { methods.push(req.method); return req.method === 'HEAD' ? missing : probe }))
    assert.deepEqual(methods, ['HEAD', 'GET'])
  }
})

test('B3 双客户端条件竞争与写响应丢失先重查，重跑不重复新建', async () => {
  for (const conflict of [409, 412]) {
    let exists = false, created = 0
    const methods = []
    const device = () => run(req => {
      methods.push(req.method)
      if (req.method !== 'PUT') return exists ? success() : missing
      if (exists) return { status: conflict }
      exists = true
      created++
      return success()
    })
    await Promise.all([device(), device()])
    assert.equal(created, 1)
    assert.equal(methods.filter(m => m === 'PUT').length, 2)
    assert.equal(methods.filter(m => m === 'HEAD').length, 3)
  }
  const methods = []
  let exists = false
  const send = req => {
    methods.push(req.method)
    if (req.method !== 'PUT') return exists ? success() : missing
    exists = true
    throw new Error(env.R2_SECRET_ACCESS_KEY)
  }
  await run(send, { config: { max_attempts: 1 } })
  await run(send)
  assert.deepEqual(methods, ['HEAD', 'GET', 'PUT', 'HEAD', 'GET', 'GET', 'HEAD', 'GET', 'GET'])
  methods.length = 0
  await assert.rejects(run(req => {
    methods.push(req.method)
    return req.method === 'PUT' ? { status: 503 } : missing
  }, { config: { max_attempts: 2 } }), /次数/)
  assert.deepEqual(methods, ['HEAD', 'GET', 'PUT', 'HEAD', 'GET', 'PUT', 'HEAD', 'GET'])
})

test('B4 公开缓存失败只重读公开端，有界退避、Retry-After、认证和 TLS 立即终止', async () => {
  const waits = []
  const errors = [{ status: 404 }, { status: 429, headers: { 'retry-after': '3' } }, { status: 502 }]
  let signed = 0
  await run(req => {
    if (req.headers.authorization) { signed++; return success() }
    return errors.shift() || success()
  }, { sleep: ms => waits.push(ms) })
  assert.equal(signed, 2)
  assert(waits[0] >= 1000 && waits[0] < 1500)
  assert.equal(waits[1], 3000)
  assert(waits[2] >= 4000 && waits[2] < 4500)
  for (const status of [301, 401, 403, 408, 429, 500, 503, 'ETIMEDOUT', 'ERR_TLS_CERT_ALTNAME_INVALID']) {
    let calls = 0
    await assert.rejects(run(() => {
      calls++
      if (typeof status === 'string') throw Object.assign(new Error(env.R2_SECRET_ACCESS_KEY), { code: status })
      return { status, headers: { location: 'https://other.test/' } }
    }), err => !err.message.includes(env.R2_SECRET_ACCESS_KEY))
    assert.equal(calls, [301, 401, 403, 'ERR_TLS_CERT_ALTNAME_INVALID'].includes(status) ? 1 : 4)
  }
  await assert.rejects(run(() => ({ status: 429, headers: { 'retry-after': '1500' } })), /时限/)
})

test('B4 三个并发任务达到上限后等待，失败时取消未启动请求并等在途任务退出', async () => {
  const plans = Array.from({ length: 8 }, (_, i) => csv(i + '.csv'))
  let active = 0, peak = 0, calls = 0
  const request = async req => {
    peak = Math.max(peak, ++active)
    calls++
    await delay(2)
    active--
    return success(plans.find(o => req.url.endsWith(o.key)))
  }
  await run(request, { plans })
  assert.equal(peak, 3)
  assert.equal(active, 0)
  calls = 0
  await assert.rejects(run(req => req.url.endsWith(plans[0].key) ? { status: 403 } : request(req), { plans }))
  assert.equal(active, 0)
  assert.equal(calls, 2)
})

test('B5 两端及查询变体分别验证完整字节、状态码、类型、缓存和下载名', async () => {
  const sample = { ...csv('示例.csv'), queries: ['?v=1'] }
  for (const failAt of [2, 3, 4]) {
    for (const bad of [
      { status: 206 }, { status: 301 }, success(sample, { 'content-encoding': 'gzip' }),
      success(sample, { 'content-type': 'text/html' }), success(sample, { 'content-length': '1' }),
      success(sample, { 'content-range': 'bytes 0-1/2' }), success(sample, { 'cache-control': 'public' }),
      success(sample, { 'content-disposition': csv('另一个.csv').disposition }),
      success(sample, { 'content-disposition': "attachment; filename*=UTF-8''%xx" }),
      { ...success(sample), body: Buffer.from('<html>') }, { ...success(sample), body: Buffer.alloc(sample.size) },
    ]) {
      let calls = 0
      await assert.rejects(run(() => ++calls === failAt ? bad : success(sample), { plans: [sample] }))
      assert.equal(calls, failAt)
    }
  }
})

test('只读审计只访问批准的公开地址，核对 SHA-256 和下载名，不读凭据', async () => {
  const sample = csv('审核.csv')
  const url = config.public_base + sample.key
  const calls = []
  const request = req => { calls.push(req); return success(sample) }
  assert.equal(await audit([url + '#view', url, url + '?v=1#x'], config, { request }), 2)
  assert.deepEqual(calls.map(r => r.url), [url, url + '?v=1'])
  assert(calls.every(req => req.method === 'GET' && !req.headers.authorization))
  await assert.rejects(audit([url], config, { request: () => success(csv('wrong.csv')) }), /下载/)
  for (const bad of [url + '?v=1?private', url + '?sig=1', url.replace('v2/', 'v1/'), url.replace('.csv', '.exe'),
    url.replace('https://', 'http://'), url.replace('.cc/', '.cc:443/'), config.public_base + 'mb/full/x.webp']) {
    await assert.rejects(audit([url, bad], config, { request }))
  }
  assert.equal(calls.length, 2)
})

test('B1 签名入口本身拒绝列桶、删除、历史写入、主板和未授权路径', () => {
  const sign = require('./transfer.cjs').signer(__dirname, config, env)
  for (const key of [history[0].key, 'files/v1/' + gif.hash + '.pdf', 'mb/full/' + gif.hash + '.webp',
    gif.key + '?sig=2', '../' + gif.key, '']) {
    for (const method of ['PUT', 'HEAD', 'GET']) assert.throws(() => sign({ ...gif, key }, method), /授权/)
  }
  assert.throws(() => sign({ ...gif, key: history[0].key, readOnly: true }, 'PUT'), /授权/)
  for (const method of ['DELETE', 'POST', 'LIST']) assert.throws(() => sign(gif, method), /授权/)
})

test('B3 在 HEAD 与缺失探测 GET 之间出现的对象只读一次，错误内容拒绝复用', async () => {
  const calls = []
  await run(req => {
    calls.push(req.method)
    return req.method === 'HEAD' ? missing : success()
  })
  assert.deepEqual(calls, ['HEAD', 'GET', 'GET'])
  await assert.rejects(run(req => req.method === 'HEAD' ? missing : { ...success(), body: Buffer.alloc(gif.size) }), /SHA-256/)
})

test('B4/B5 原生 HTTPS 客户端流式验真、限制长度、拒绝重定向和重复头', async t => {
  const { EventEmitter } = require('node:events')
  const { Readable } = require('node:stream')
  const calls = []
  let output = success()
  t.mock.method(require('node:https'), 'request', (url, options, cb) => {
    calls.push(options)
    const req = new EventEmitter()
    req.end = () => {
      const { body, status, headers, headersDistinct } = output
      const res = Readable.from([body.subarray(0, 3), body.subarray(3)])
      cb(Object.assign(res, { statusCode: status, headers, headersDistinct }))
    }
    return req
  })
  if (process.env.CI || process.env.GITHUB_ACTIONS) {
    await assert.rejects(run(), /CI/)
    assert.equal(calls.length, 0)
    return
  }
  await run()
  assert.deepEqual(calls.map(c => c.method), ['HEAD', 'GET', 'GET'])
  for (const options of calls) {
    assert.equal(options.minVersion, 'TLSv1.2')
    assert.equal(options.agent, false)
    assert(options.rejectUnauthorized)
    assert(options.signal instanceof AbortSignal)
  }
  for (const invalid of [
    { status: 301, headers: { location: 'https://elsewhere.test/' } },
    { body: Buffer.concat([gif.bytes, gif.bytes]) }, { body: gif.bytes.subarray(0, 3) },
    { headersDistinct: { 'content-type': ['image/gif', 'text/html'] } },
  ]) {
    output = { ...success(), ...invalid }
    calls.length = 0
    await assert.rejects(audit([config.public_base + gif.key], config))
    assert.equal(calls.length, 1)
  }
})
