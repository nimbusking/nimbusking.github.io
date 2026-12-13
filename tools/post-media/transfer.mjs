// Article bytes have a separate namespace and contract. Never pass a post
// pathname, file suffix supplied by Markdown, or arbitrary URL to the signer.
import { fork } from 'node:child_process'
import { createHash, createHmac } from 'node:crypto'
import { setTimeout as delay } from 'node:timers/promises'
import { httpsRequest, CACHE_CONTROL } from '../../catalog/tools/media-transfer-s3.mjs'

const bucket = 'nimbusk-media'
const prefix = 'posts/v1/'
const mime = Object.freeze({ jpg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp' })
const sha = value => createHash('sha256').update(value).digest('hex')
const mac = (key, value) => createHmac('sha256', key).update(value).digest()
const encode = obj => Buffer.from(JSON.stringify(obj)).toString('base64url')
const objectKey = o => prefix + o.sha256 + '.' + o.ext
const hex = (s, n) => typeof s === 'string' && s.length === n && /^[a-f0-9]+$/.test(s)
class TransferError extends Error {}
function check(ok, message) {
  if (!ok) throw new TransferError(message)
}

function prepare(images) {
  check(Array.isArray(images) && images.length > 0, '缺少待验图片')
  const seen = new Set()
  return images.map(image => {
    const o = Object.freeze({ ...image })
    check(hex(o.sha256, 64) && !seen.has(o.sha256), '摘要无效或重复')
    check(Number.isSafeInteger(o.bytes) && o.bytes > 0 && o.bytes <= 32 * 1024 * 1024, '图片字节数超限')
    check(typeof o.ext === 'string' && Object.hasOwn(mime, o.ext) &&
      (o.mime === undefined || o.mime === mime[o.ext]) &&
      (o.key === undefined || o.key === objectKey(o)), '不支持的图片格式或对象路径')
    seen.add(o.sha256)
    return o
  })
}

// This check complements format/dimension checks at approval time. Never
// decode/re-encode originals here: the byte digest covers every frame and all metadata.
function verifyBytes(buffer, o) {
  check(Buffer.isBuffer(buffer) && buffer.length === o.bytes && sha(buffer) === o.sha256, '字节长度或 SHA-256 不符')
  const signature = buffer.toString('hex', 0, 12)
  const valid = {
    jpg: signature.startsWith('ffd8ff'),
    png: signature.startsWith('89504e470d0a1a0a'),
    gif: /^(474946383761|474946383961)/.test(signature),
    webp: /^52494646.{8}57454250$/.test(signature) && buffer.readUInt32LE(4) === buffer.length - 8,
  }
  check(valid[o.ext], '图片签名与目标类型不一致')
}

const directives = value => value.toLowerCase().split(',').map(v => v.trim()).sort().join(',')
function verifyResponse({ headers, body }, o) {
  check(headers?.['content-type']?.toLowerCase() === mime[o.ext], '响应 MIME 不符')
  check(headers['content-encoding'] === undefined || headers['content-encoding'] === 'identity', '禁止编码转换')
  check(headers['content-length'] === undefined || headers['content-length'] === String(o.bytes), 'Content-Length 不符')
  check(typeof headers['cache-control'] === 'string' &&
    directives(headers['cache-control']) === directives(CACHE_CONTROL), 'Cache-Control 不符')
  verifyBytes(body, o)
}

// The catalog helper deliberately signs only mb/full/*.webp. Keep this SigV4
// surface closed over a different, fixed JWT scope, bucket, naming law and MIME table.
function signer(env, verifyOnly) {
  const { R2_ACCOUNT_ID: account, R2_ACCESS_KEY_ID: id, R2_SECRET_ACCESS_KEY: parent } = env || {}
  check(hex(account, 32) && hex(id, 32) && hex(parent, 64), 'R2 凭据缺失或无效')
  const host = account + '.r2.cloudflarestorage.com'
  const iat = Math.floor(Date.now() / 1000)
  const exp = iat + 1800
  const payload = encode({ alg: 'HS256', typ: 'JWT' }) + '.' + encode({
    bucket, actions: verifyOnly ? ['HeadObject', 'GetObject'] : ['PutObject', 'HeadObject', 'GetObject'],
    paths: { prefixPaths: [prefix], objectPaths: [] }, sub: account, iss: id, aud: host, iat, exp,
  })
  const jwt = payload + '.' + mac(parent, payload).toString('base64url')
  const token = Buffer.from('jwt/' + jwt).toString('base64')
  const secret = sha(jwt)
  return (o, method, body, timeout) => {
    const now = Date.now()
    check(now < exp * 1000, 'R2 会话过期')
    check(['GET', 'HEAD', 'PUT'].includes(method) && !(method === 'PUT' && verifyOnly), '拒绝未授权操作')
    const date = new Date(now).toISOString().replace(/[-:]|\.\d{3}/g, '')
    const path = '/' + bucket + '/' + objectKey(o)
    const headers = {
      host, 'x-amz-content-sha256': method === 'PUT' ? o.sha256 : sha(''),
      'x-amz-date': date, 'x-amz-security-token': token,
    }
    if (method === 'PUT') {
      verifyBytes(body, o)
      Object.assign(headers, {
        'content-type': mime[o.ext], 'content-length': String(o.bytes),
        'cache-control': CACHE_CONTROL, 'if-none-match': '*',
      })
    }
    const keys = Object.keys(headers).sort()
    const signed = keys.join(';')
    const lines = keys.map(k => k + ':' + headers[k] + '\n').join('')
    const hash = sha([method, path, '', lines, signed, headers['x-amz-content-sha256']].join('\n'))
    const scope = date.slice(0, 8) + '/auto/s3/aws4_request'
    const key = scope.split('/').reduce(mac, 'AWS4' + secret)
    const signature = mac(key, ['AWS4-HMAC-SHA256', date, scope, hash].join('\n')).toString('hex')
    headers.authorization = 'AWS4-HMAC-SHA256 Credential=' + id + '/' + scope +
      ', SignedHeaders=' + signed + ', Signature=' + signature
    return { method, url: 'https://' + host + path, headers, body, bytes: o.bytes, timeout }
  }
}

// Only a signed request reaches the subprocess. No parent signing key,
// inherited environment, stderr, preload hook, or user-provided destination.
function transport() {
  const child = fork(new URL('./transfer-worker.mjs', import.meta.url), [], {
    env: {}, execArgv: [], stdio: ['ignore', 'ignore', 'ignore', 'ipc'], serialization: 'advanced',
  })
  const pending = new Map()
  let serial = 0, closed = false
  function close() {
    if (closed) return
    closed = true
    for (const resolve of pending.values()) resolve({ status: -1 })
    pending.clear()
    child.kill()
  }
  child.on('error', close).on('exit', close).on('message', ({ id, response }) => {
    pending.get(id)?.(response)
    pending.delete(id)
  })
  return {
    close,
    send: req => new Promise(resolve => {
      if (closed) return resolve({ status: -1 })
      const id = ++serial
      const timer = setTimeout(close, req.timeout + 1000)
      pending.set(id, response => { clearTimeout(timer); resolve(response) })
      child.send({ id, req }, error => { if (error) close() })
    }),
  }
}

function retryAfter(value, attempt) {
  if (value && /^\d+$/.test(value)) return 1000 * Number(value)
  if (value && Number.isFinite(Date.parse(value))) return Math.max(0, Date.parse(value) - Date.now())
  return 1000 * 2 ** attempt + Math.floor(Math.random() * 500)
}

// Progress is diagnostic only. Restart with the same approved inputs and
// re-read existing keys on both origins. No checkpoint can skip verification.
async function batch(images, { onProgress, sleep = delay }, request, operation) {
  const deadline = Date.now() + 25 * 60000
  const results = []
  const workers = images.some(o => o.bytes > 8 * 1024 * 1024) ? 2 : 4
  let next = 0, remaining = 10000, failure
  async function worker() {
    while (!failure && next < images.length) {
      const index = next++
      const o = images[index]
      async function call(stage, allowed, build) {
        for (let attempt = 1; attempt <= 4; attempt++) {
          const left = deadline - Date.now()
          check(!failure && left > 0 && remaining-- > 0, '请求预算耗尽或批次停止')
          const req = build(Math.min(left, 30000))
          let response
          try {
            response = await request(req)
          } catch {
            response = { status: 0 } // A socket error may include signed URLs and headers.
          }
          const { status, headers } = response
          check(Number.isInteger(status), '无效响应')
          const event = { sha256: o.sha256, stage, attempt, status }
          const state = headers?.['cf-cache-status']
          if (stage === 'public' && typeof state === 'string' &&
              /^(HIT|MISS|EXPIRED|STALE|BYPASS|REVALIDATED|UPDATING|DYNAMIC|NONE)$/.test(state))
            event.cacheStatus = state
          await onProgress?.(event)
          if (allowed.includes(status)) return response
          const temporary = status === 0 || status === 429 || (status >= 500 && status < 600)
          check(temporary && attempt < 4, stage + ' 请求失败 ' + status)
          const ms = retryAfter(headers?.['retry-after'], attempt)
          check(ms < deadline - Date.now(), '重试超过批次时间')
          await sleep(ms)
        }
      }
      try {
        results[index] = await operation(o, call)
        check(Date.now() < deadline, '批次超时')
      } catch (error) {
        failure ??= new Error(o.sha256 + ' ' + (error instanceof TransferError ? error.message : '传输或核验失败'))
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(images.length, workers) }, worker))
  if (failure) throw failure
  return results
}

export async function storeImages(images, options = {}) {
  const { env, readSource, verifyOnly = false, request } = options
  const items = prepare(images)
  check(typeof readSource === 'function' && typeof verifyOnly === 'boolean', '缺少审核输入或权限模式错误')
  const sign = signer(env, verifyOnly)
  const channel = request ? { send: request, close() {} } : transport()
  try {
    return await batch(items, options, channel.send, async (o, call) => {
      const source = await readSource(o)
      verifyBytes(source, o)
      const head = await call('head', [200, 404], ms => sign(o, 'HEAD', undefined, ms))
      let created = false
      if (head.status === 404) {
        check(!verifyOnly, '只读复验中源对象缺失')
        const put = await call('put', [200, 412], ms => sign(o, 'PUT', source, ms))
        created = put.status === 200
      }
      const stored = await call('get', [200], ms => sign(o, 'GET', undefined, ms))
      verifyResponse(stored, o)
      return { sha256: o.sha256, created }
    })
  } finally {
    channel.close()
  }
}

export async function verifyPublic(images, options = {}) {
  const { request = httpsRequest } = options
  return batch(prepare(images), options, request, async (o, call) => {
    const result = await call('public', [200], timeout => ({
      url: 'https://img.nimbusk.cc/' + objectKey(o), method: 'GET', bytes: o.bytes, timeout,
      headers: { accept: 'image/avif,image/webp,image/*,*/*;q=0.8', 'accept-encoding': 'identity' },
    }))
    verifyResponse(result, o)
    return { sha256: o.sha256, status: 200 }
  })
}
