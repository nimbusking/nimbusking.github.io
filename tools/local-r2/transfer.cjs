'use strict'

const fs = require('node:fs')
const path = require('node:path')
const https = require('node:https')
const { createHash, createHmac } = require('node:crypto')
const { setTimeout: delay } = require('node:timers/promises')

const bucket = 'nimbusk-media'
const base = 'https://img.nimbusk.cc/'
const cache = 'public, max-age=14400, s-maxage=86400, no-transform'
const sha = data => createHash('sha256').update(data).digest('hex')
const mac = (key, data) => createHmac('sha256', key).update(data).digest()
const encode = data => Buffer.from(JSON.stringify(data)).toString('base64url')

class Failure extends Error {}
function check(ok, message) {
  if (!ok) throw new Failure(message)
}

function privateFile(root, file) {
  let fd
  try {
    if (!path.isAbsolute(file) || path.resolve(file) !== file || file.split(path.sep).includes('.git') ||
        fs.realpathSync(file) !== file ||
        !path.relative(fs.realpathSync(root), file).startsWith('..' + path.sep)) throw new Error()
    const stat = fs.lstatSync(file)
    if (!stat.isFile() || stat.nlink !== 1 || stat.uid !== process.getuid() ||
        ![0o400, 0o600].includes(stat.mode & 0o7777) || stat.size > 4096) throw new Error()
    fd = fs.openSync(file, fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW | fs.constants.O_NONBLOCK)
    const unchanged = now => {
      if (stat.dev !== now.dev || stat.ino !== now.ino || stat.ctimeMs !== now.ctimeMs ||
          stat.mode !== now.mode || stat.size !== now.size) throw new Error()
    }
    unchanged(fs.fstatSync(fd))
    const data = Buffer.alloc(stat.size)
    if (fs.readSync(fd, data) !== data.length) throw new Error()
    unchanged(fs.fstatSync(fd))
    unchanged(fs.lstatSync(file))
    if (fs.realpathSync(file) !== file) throw new Error()
    return data.toString('utf8')
  } catch {
    throw new Failure('R2 凭据文件须为仓库外当前用户独占的普通文件（权限 0600 或 0400）')
  } finally {
    if (fd !== undefined) fs.closeSync(fd)
  }
}

function credentials(root, config, env) {
  const names = [config.account_id_env, config.access_key_id_env, config.secret_access_key_env]
  const fileKey = config.credentials_file_env
  check(new Set([...names, fileKey]).size === 4 &&
    [...names, fileKey].every(name => typeof name === 'string' && /^[A-Za-z_][A-Za-z0-9_]*$/.test(name)),
    'R2 凭据变量名无效')
  const file = env[fileKey]
  let values = names.map(name => env[name])
  if (file !== undefined) {
    check(values.every(v => v === undefined), '不得混用 R2 环境变量与凭据文件')
    const source = privateFile(root, file)
    const entries = new Map()
    for (const line of source.replace(/\r?\n$/, '').split(/\r?\n/)) {
      const [key, value, ...extra] = line.split('=')
      check(names.includes(key) && !entries.has(key) && !extra.length, 'R2 凭据文件格式异常或键重复')
      entries.set(key, value)
    }
    values = names.map(name => entries.get(name))
  }
  check(values.every((v, i) => typeof v === 'string' && v.length === (i === 2 ? 64 : 32) && /^[a-f0-9]+$/.test(v)),
    'R2 凭据缺失或格式无效')
  return { account: values[0], id: values[1], parent: values[2] }
}

function signer(root, config, env) {
  const identity = credentials(root,config,env)
  return (object,method) => signed(identity,object,method,false)
}

// No profile or prefix switch on the article signer. The motherboard
// client can only access exact keys from its already validated batch.
function motherboardSigner(root, config, env, objects, readOnly) {
  check(config.enable === true, '本机上传未开启')
  const allowed = new Set(objects)
  const identity = credentials(root,config,env)
  return (object,method) => {
    check(allowed.has(object) && (!readOnly || method !== 'PUT'), '图集对象或操作未获准')
    return signed(identity,object,method,true)
  }
}

// Only for replaced motherboard images. The caller must prove that no page
// uses them and that a verified local backup exists.
function retireSigner(root, config, env, objects) {
  check(config.enable === true, '本机上传未开启')
  const allowed = new Set(objects)
  const identity = credentials(root,config,env)
  return (object,method) => {
    check(allowed.has(object) && ['HEAD','GET','DELETE'].includes(method), '图集对象或操作未获准')
    return signed(identity,object,method,true,true)
  }
}

// Follow tools/post-media/transfer.mjs, but scope each temporary JWT to
// one validated object. A read cannot use the token issued for a PUT.
function signed({ account, id, parent }, o, method, motherboard, retire = false) {
  const put = method === 'PUT'
  const writable = /^posts\/v1\/[a-f0-9]{64}\.(?:jpg|png|webp|gif)$/.test(o.key) ||
    /^files\/v2\/[a-f0-9]{64}\/[a-f0-9]{64}\.(?:pdf|zip|7z|xmind|mmap|csv)$/.test(o.key)
  const legacy = !put && o.readOnly && require('../post-media/downloads.json').files.some(row => row.key === o.key)
  const allowed = motherboard
    ? /^[a-f0-9]{64}$/.test(o.hash) && o.key === 'mb/full/' + o.hash + '.webp' &&
      o.mime === 'image/webp' && !o.disposition && !(o.readOnly && put)
    : (writable && !o.readOnly) || legacy
  check((['HEAD', 'GET', 'PUT'].includes(method) || (retire && motherboard && method === 'DELETE')) && allowed, '拒绝未授权的存储操作')
  const host = account + '.r2.cloudflarestorage.com'
  const now = new Date()
  const iat = Math.floor(now.getTime() / 1000)
  const data = encode({ alg: 'HS256', typ: 'JWT' }) + '.' + encode({
    bucket, actions: put ? ['PutObject'] : method === 'DELETE' ? ['DeleteObject'] : ['HeadObject', 'GetObject'],
    paths: { prefixPaths: [], objectPaths: [o.key] }, sub: account, iss: id, aud: host, iat, exp: iat + 1800,
  })
  const jwt = data + '.' + mac(parent, data).toString('base64url')
  const date = now.toISOString().replace(/[-:]|\.\d{3}/g, '')
  const route = '/' + bucket + '/' + o.key
  const headers = {
    host, 'x-amz-content-sha256': put ? o.hash : sha(''),
    'x-amz-date': date, 'x-amz-security-token': Buffer.from('jwt/' + jwt).toString('base64'),
  }
  if (put) {
    check(o.bytes.length === o.size && sha(o.bytes) === o.hash, '备份内容与上传计划不符')
    Object.assign(headers, {
      'content-type': o.mime, 'content-length': String(o.size),
      'cache-control': cache, 'if-none-match': '*',
    })
    if (o.disposition) headers['content-disposition'] = o.disposition
  }
  const keys = Object.keys(headers).sort()
  const list = keys.join(';')
  const lines = keys.map(k => k + ':' + headers[k] + '\n').join('')
  const hash = sha([method, route, '', lines, list, headers['x-amz-content-sha256']].join('\n'))
  const scope = date.slice(0, 8) + '/auto/s3/aws4_request'
  const key = scope.split('/').reduce(mac, 'AWS4' + sha(jwt))
  const signature = mac(key, ['AWS4-HMAC-SHA256', date, scope, hash].join('\n')).toString('hex')
  headers.authorization = 'AWS4-HMAC-SHA256 Credential=' + id + '/' + scope +
    ', SignedHeaders=' + list + ', Signature=' + signature
  return { method, url: 'https://' + host + route, headers, body: put ? o.bytes : undefined, bytes: o.size }
}

// Native HTTPS leaves redirects and encoded responses untouched. Bound error
// XML separately. Never retain an error body or request headers as evidence.
function request({ method, url, headers, body, bytes, timeout, captureWebp }) {
  return new Promise((resolve, reject) => {
    const req = https.request(url, {
      method, headers, agent: false, signal: AbortSignal.timeout(timeout),
      rejectUnauthorized: true, minVersion: 'TLSv1.2',
    }, async res => {
      const status = res.statusCode
      const result = { status, headers: res.headers }
      const errorXML = status === 404 && method === 'GET' && headers.authorization
      if (method !== 'GET' || (status !== 200 && !errorXML)) {
        resolve(result)
        res.destroy()
        return
      }
      if (['content-type', 'content-disposition', 'content-length'].some(name => res.headersDistinct?.[name]?.length > 1)) {
        resolve(result)
        res.destroy()
        return
      }
      const hash = createHash('sha256')
      const chunks = []
      let size = 0
      try {
        for await (const chunk of res) {
          size += chunk.length
          if (size > (errorXML ? 8192 : bytes)) {
            resolve(result) // No digest or error code. Validation fails closed.
            return
          }
          if (errorXML || captureWebp) chunks.push(chunk)
          else hash.update(chunk)
        }
        if (errorXML || captureWebp) result.body = Buffer.concat(chunks)
        else Object.assign(result, { size, hash: hash.digest('hex') })
        resolve(result)
      } catch (error) {
        reject(error)
      }
    })
    req.on('error', reject)
    req.end(body)
  })
}

function retryDelay(value, attempt) {
  if (value && /^\d+$/.test(value)) return Number(value) * 1000
  if (value && Number.isFinite(Date.parse(value))) return Math.max(0, Date.parse(value) - Date.now())
  return 1000 * 2 ** (attempt - 1) + Math.floor(Math.random() * 500)
}

function transient(status) {
  return status === 0 || status === 408 || status === 429 || (status >= 500 && status < 600)
}

async function pool(config, objects, options, task, setup) {
  const { concurrency, request_timeout_ms: timeout, max_attempts: attempts } = config
  check(config.bucket === bucket && config.public_base === base &&
    config.image_prefix === 'posts/v1/' && config.download_prefix === 'files/v2/', 'R2 目标与核准策略不符')
  check([[concurrency, 1, 4], [timeout, 1000, 60000], [attempts, 1, 4]].every(([n, lo, hi]) =>
    Number.isInteger(n) && n >= lo && n <= hi), 'R2 传输参数不合法')
  const send = options.request || request
  check(options.request || !(process.env.CI || process.env.GITHUB_ACTIONS), 'CI 禁止 R2 联网')
  check(options.request || !/(?:HTTP|TLS|\*)/i.test(process.env.NODE_DEBUG || ''), '请先关闭 HTTP/TLS 调试日志')
  const session = objects.length && setup?.()
  const deadline = Date.now() + 20 * 60000
  const stop = new AbortController()
  let next = 0, failure

  async function pause(response, attempt) {
    const ms = retryDelay(response.headers?.['retry-after'], attempt)
    check(!failure && ms < deadline - Date.now(), '重试超过批次时限')
    if (options.sleep) await options.sleep(ms)
    else await delay(ms, undefined, { signal: stop.signal })
  }

  async function call(stage, build, allowed = [200]) {
    for (let attempt = 1; ; attempt++) {
      const req = build()
      const left = deadline - Date.now()
      check(!failure && left > 0, '批次已停止或超时')
      let response
      try {
        response = await send({ ...req, timeout: Math.min(left, timeout) })
      } catch (error) {
        // Socket errors may embed signed headers or account identifiers.
        check(!/CERT|TLS|SSL|SELF_SIGNED|UNABLE_TO_VERIFY|ISSUER/.test(error?.code), 'TLS 证书校验失败')
        response = { status: 0 }
      }
      check(Date.now() < deadline, '批次超时')
      const status = response?.status
      check(Number.isInteger(status), '传输响应无效')
      if (allowed.includes(status)) return response
      const retry = transient(status) || (stage === '公开端' && status === 404)
      // A failed PUT may already have committed. The caller must first
      // do another HEAD and, for ambiguous 404s, verify the S3 error code.
      if (stage === 'PUT' && retry) return response
      check(retry && attempt < attempts, stage + ' 请求失败 ' + status)
      await pause(response, attempt)
    }
  }

  async function worker() {
    while (!failure && next < objects.length) {
      const o = objects[next++]
      try {
        await task(o, call, pause, session)
      } catch (error) {
        failure ??= new Error(o.key + ' ' + (error instanceof Failure ? error.message : '传输、核验或记录失败'))
        stop.abort()
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(objects.length, concurrency) }, worker))
  if (failure) throw failure
}

module.exports = { base, cache, check, sha, signer, motherboardSigner, retireSigner, pool }
