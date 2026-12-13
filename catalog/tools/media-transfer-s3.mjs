import { fork } from 'node:child_process'
import { createHash, createHmac } from 'node:crypto'
import { request } from 'node:https'

export const PREFIX = 'mb/full/'
export const BASE = 'https://img.nimbusk.cc/' + PREFIX
export const CACHE_CONTROL = 'public, max-age=14400, s-maxage=86400, no-transform'
const BUCKET = 'nimbusk-media'
const hash = (value) => createHash('sha256').update(value).digest('hex')
const mac = (key, value) => createHmac('sha256', key).update(value).digest()
const encode = (value) => Buffer.from(JSON.stringify(value)).toString('base64url')
const hex32 = (value) => typeof value === 'string' && /^[a-f0-9]{32}$/.test(value)

// https://developers.cloudflare.com/r2/examples/authenticate-r2-temp-credentials/
// R2 uses the literal parent secret, not its hex-decoded bytes. Never log any of these fields.
export function issueSession(env, now = Date.now(), verifyOnly = false) {
  if (!env || env.R2_BUCKET !== BUCKET || !hex32(env.R2_ACCOUNT_ID) ||
      env.MEDIA_PUBLIC_BASE !== BASE || env.MEDIA_PREFIX !== PREFIX)
    throw new Error('R2 目标与核准策略不符')
  const { R2_ACCESS_KEY_ID: accessKeyId, R2_SECRET_ACCESS_KEY: parent } = env
  if (!hex32(accessKeyId) || typeof parent !== 'string' || !/^[0-9a-f]{64}$/.test(parent))
    throw new Error('R2 写入凭据缺失或无效')
  const host = env.R2_ACCOUNT_ID + '.r2.cloudflarestorage.com'
  const iat = Math.floor(now / 1000), exp = iat + 1800
  const claims = {
    bucket: BUCKET, actions: verifyOnly ? ['HeadObject', 'GetObject'] : ['PutObject', 'HeadObject', 'GetObject'],
    paths: { prefixPaths: [PREFIX], objectPaths: [] },
    sub: env.R2_ACCOUNT_ID, iss: accessKeyId, aud: host, iat, exp,
  }
  const data = encode({ alg: 'HS256', typ: 'JWT' }) + '.' + encode(claims)
  const jwt = data + '.' + mac(parent, data).toString('base64url')
  return {
    host, accessKeyId, exp, verifyOnly,
    secretAccessKey: hash(jwt),
    sessionToken: Buffer.from('jwt/' + jwt).toString('base64'),
  }
}

// SigV4 is limited to fixed, already URI-safe path components. No query or custom endpoint.
export function signedRequest(session, { method, sha256, body, bytes, timeout }, now = Date.now()) {
  if (!['GET', 'HEAD', 'PUT'].includes(method) || (session.verifyOnly && method === 'PUT') ||
      typeof sha256 !== 'string' || !/^[0-9a-f]{64}$/.test(sha256) ||
      (method === 'PUT' ? !Buffer.isBuffer(body) || body.length !== bytes || hash(body) !== sha256 : body !== undefined))
    throw new Error('拒绝未核准的 S3 请求')
  if (now >= session.exp * 1000) throw new Error('R2 会话过期')
  const date = new Date(now).toISOString().replace(/[-:]|\.\d{3}/g, '')
  const day = date.slice(0, 8)
  const path = '/' + BUCKET + '/' + PREFIX + sha256 + '.webp'
  const headers = {
    host: session.host,
    'x-amz-content-sha256': method === 'PUT' ? sha256 : hash(''),
    'x-amz-date': date,
    'x-amz-security-token': session.sessionToken,
  }
  if (method === 'PUT') Object.assign(headers, {
    'content-length': String(bytes), 'content-type': 'image/webp',
    'cache-control': CACHE_CONTROL, 'if-none-match': '*',
  })
  const keys = Object.keys(headers).sort()
  const signed = keys.join(';')
  const canonical = keys.map((k) => k + ':' + headers[k] + '\n').join('')
  const digest = hash([method, path, '', canonical, signed, headers['x-amz-content-sha256']].join('\n'))
  const scope = day + '/auto/s3/aws4_request'
  const algorithm = 'AWS4-HMAC-SHA256'
  const key = scope.split('/').reduce(mac, 'AWS4' + session.secretAccessKey)
  const signature = mac(key, [algorithm, date, scope, digest].join('\n')).toString('hex')
  headers.authorization = algorithm + ' Credential=' + session.accessKeyId + '/' + scope +
    ', SignedHeaders=' + signed + ', Signature=' + signature
  return { method, url: 'https://' + session.host + path, body, bytes, headers, timeout }
}

// Native HTTPS does not follow redirects or decompress payloads. Never forward server error
// bodies, signatures, or exceptions to diagnostics. Bound every download by the approved size.
export function httpsRequest({ method, url, headers, body, bytes, timeout }, dispatch = request) {
  return new Promise((resolve) => {
    const req = dispatch(url, {
      method, headers, signal: AbortSignal.timeout(timeout), rejectUnauthorized: true, minVersion: 'TLSv1.2',
    }, async (res) => {
      const status = res.statusCode
      const received = {}
      for (const k of ['content-type', 'content-encoding', 'content-length', 'cache-control', 'retry-after',
        'cf-cache-status', 'age', 'cf-ray'])
        if (res.headers[k] !== undefined) received[k] = res.headers[k]
      if (status !== 200 || method !== 'GET') {
        resolve({ status, headers: received })
        res.destroy()
        return
      }
      const chunks = []
      let length = 0
      try {
        for await (const chunk of res) {
          length += chunk.length
          if (length > bytes) {
            resolve({ status, headers: received }) // Missing body fails final validation.
            return
          }
          chunks.push(chunk)
        }
        resolve({ status, headers: received, body: Buffer.concat(chunks) })
      } catch {
        resolve({ status: 0 })
      }
    })
    req.on('error', () => resolve({ status: 0 }))
    req.end(body)
  })
}

// Only temporary credentials cross IPC. Do not inherit the parent's environment, preload
// modules, CLI flags, or log streams. Offline tests supply an in-memory transport instead.
export function s3Transport(session, mockRequest) {
  if (mockRequest) return { send: (op) => mockRequest(signedRequest(session, op)), close() {} }
  const worker = fork(new URL('./media-transfer-worker.mjs', import.meta.url), [], {
    env: {}, execArgv: [], stdio: ['ignore', 'ignore', 'ignore', 'ipc'], serialization: 'advanced',
  })
  let next = 0, closed = false
  const pending = new Map()
  const stop = () => {
    if (closed) return
    closed = true
    for (const done of pending.values()) done({ status: -1 })
    pending.clear()
    worker.kill()
  }
  worker.on('error', stop).on('exit', stop).on('message', ({ id, result }) => {
    pending.get(id)?.(result)
    pending.delete(id)
  })
  worker.send({ session }, (error) => { if (error) stop() })
  return {
    send(op) {
      return new Promise((resolve) => {
        if (closed) return resolve({ status: -1 })
        const id = next++
        const timer = setTimeout(stop, op.timeout + 1000)
        pending.set(id, (result) => { clearTimeout(timer); resolve(result) })
        worker.send({ op, id }, (error) => { if (error) stop() })
      })
    },
    close: stop,
  }
}
