// Trusted inputs are supplied by the plan/approval gate. This module never reads credentials
// from disk or the process environment, modifies a manifest, deletes, or overwrites an object.
import { spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import { setTimeout as delay } from 'node:timers/promises'
import { BASE, CACHE_CONTROL, PREFIX, issueSession, s3Transport, httpsRequest } from './media-transfer-s3.mjs'
export { CACHE_CONTROL }

class TransferError extends Error {}
function check(ok, message) {
  if (!ok) throw new TransferError(message)
}
const digest = (s) => typeof s === 'string' && /^[0-9a-f]{64}$/.test(s)
const integer = (n) => Number.isSafeInteger(n) && n > 0
function checkImage(obj) {
  check(digest(obj.sha256) && digest(obj.rgbaSha256), '缺少完整图片摘要')
  check(integer(obj.w) && integer(obj.h) && obj.w * obj.h <= 16_777_216 &&
    integer(obj.bytes) && obj.bytes >= 26 && obj.bytes <= 16_777_216, '图片尺寸或字节越界')
}

// Match codec.py's RGBA8 digest, including RGB for fully transparent pixels. Stream output
// to bound memory, and force the WebP coder so a file cannot select another delegate.
function decode(bytes, pixels, command) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, ['-limit', 'thread', '1', 'webp:-', '-depth', '8', 'rgba:-'], {
      env: { PATH: process.env.PATH }, timeout: 30000, killSignal: 'SIGKILL', stdio: ['pipe', 'pipe', 'ignore'],
    })
    let length = 0, alpha = false
    const rgba = createHash('sha256')
    child.on('error', reject)
    child.stdin.on('error', () => reject(new TransferError('WebP 解码输入失败')))
    child.stdout.on('data', (data) => {
      if (!alpha) {
        for (let i = 3 - length % 4; i < data.length; i += 4) {
          if (data[i] !== 255) { alpha = true; break }
        }
      }
      length += data.length
      if (length > pixels * 4) child.kill('SIGKILL')
      else rgba.update(data)
    })
    child.on('close', (code) => {
      if (code !== 0 || length !== pixels * 4) return reject(new TransferError('WebP 解码失败'))
      resolve({ alpha, rgba: rgba.digest('hex') })
    })
    child.stdin.end(bytes)
  })
}

// 有损大图只允许 VP8，带透明通道时为 VP8X + ALPH + VP8。不接受元数据和动画。
function inspectLossy(bytes, expected) {
  const chunks = []
  let at = 12
  while (at + 8 <= bytes.length) {
    const size = bytes.readUInt32LE(at + 4)
    chunks.push([bytes.toString('latin1', at, at + 4), at + 8, size])
    at += 8 + size + size % 2
  }
  const names = chunks.map(c => c[0]).join('|')
  check(at === bytes.length && ['VP8 ', 'VP8X|ALPH|VP8 '].includes(names), '要求无元数据、单帧有损 VP8')
  const [, start, size] = chunks.at(-1)
  check(size >= 10 && bytes.readUIntBE(start + 3, 3) === 0x9d012a &&
    (bytes.readUInt16LE(start + 6) & 0x3fff) === expected.w &&
    (bytes.readUInt16LE(start + 8) & 0x3fff) === expected.h, 'VP8 尺寸不符')
  if (chunks.length === 3) {
    const x = chunks[0][1]
    check(chunks[0][2] === 10 && bytes[x] === 0x10 && bytes.readUIntLE(x + 4, 3) + 1 === expected.w &&
      bytes.readUIntLE(x + 7, 3) + 1 === expected.h, 'VP8X 标记或尺寸不符')
  }
}

export async function inspectWebp(bytes, expected) {
  checkImage(expected)
  check(Buffer.isBuffer(bytes) && bytes.length === expected.bytes, 'WebP 字节数不符')
  check(createHash('sha256').update(bytes).digest('hex') === expected.sha256, 'WebP SHA-256 不符')
  check(bytes.toString('latin1', 0, 4) === 'RIFF' && bytes.readUInt32LE(4) === bytes.length - 8 &&
    bytes.toString('latin1', 8, 12) === 'WEBP', 'WebP 格式错误')
  if (expected.lossless === false) inspectLossy(bytes, expected)
  else {
    const chunk = bytes.readUInt32LE(16)
    check(bytes.toString('latin1', 12, 16) === 'VP8L' && bytes[20] === 0x2f &&
      chunk + 20 + chunk % 2 === bytes.length && (!(chunk % 2) || bytes.at(-1) === 0),
      '要求无元数据、单帧无损 VP8L')
    const bits = bytes.readUInt32LE(21)
    check(!(bits >>> 29) && (bits & 0x3fff) + 1 === expected.w &&
      ((bits >>> 14) & 0x3fff) + 1 === expected.h, 'VP8L 尺寸或版本不符')
  }
  const result = await decode(bytes, expected.w * expected.h, 'magick').catch((err) => {
    if (err.code === 'ENOENT') return decode(bytes, expected.w * expected.h, 'convert')
    throw err
  })
  check(result.rgba === expected.rgbaSha256, 'RGBA8 像素不符')
  check(expected.alpha === undefined || result.alpha === expected.alpha, '透明度不符')
  return { alpha: result.alpha }
}

const objectFields = new Set(['file', 'sha256', 'w', 'h', 'bytes', 'rgbaSha256', 'alpha', 'format', 'mime', 'key', 'lossless'])
function batchInputs(objects) {
  check(Array.isArray(objects) && objects.length > 0, '空媒体计划')
  const files = new Set()
  return objects.map((input) => {
    const obj = Object.freeze({ ...input })
    checkImage(obj)
    check(Object.keys(obj).every(key => objectFields.has(key)), '非核准对象字段')
    check(obj.format === 'webp' && obj.mime === 'image/webp' && typeof obj.lossless === 'boolean' &&
      typeof obj.alpha === 'boolean' && obj.key === PREFIX + obj.sha256 + '.webp' &&
      obj.file === obj.sha256.slice(0, 24) + '.webp', '未核准的对象路径或格式')
    check(!files.has(obj.file), '同键重复或短名冲突')
    files.add(obj.file)
    return obj
  })
}

const directives = (s) => s.toLowerCase().split(',').map((d) => d.trim()).sort().join(',')
async function verifyResponse({ headers, body }, obj) {
  check(headers?.['content-type']?.toLowerCase() === 'image/webp', '响应 MIME 不符')
  check(headers['content-encoding'] === undefined || headers['content-encoding'] === 'identity', '响应存在编码转换')
  check(headers['content-length'] === undefined || headers['content-length'] === String(obj.bytes), 'Content-Length 不符')
  check(typeof headers['cache-control'] === 'string' &&
    directives(headers['cache-control']) === directives(CACHE_CONTROL), 'Cache-Control 不符')
  await inspectWebp(body, obj)
}

// Only expose bounded evidence for the anonymous response. Never include a raw Ray ID,
// cookies or arbitrary server-provided values in a checkpoint.
function observation(headers = {}) {
  const state = headers['cf-cache-status']
  const age = headers.age
  return {
    observedAtUtc: new Date().toISOString(),
    cacheStatus: /^(?:HIT|MISS|EXPIRED|STALE|BYPASS|REVALIDATED|UPDATING|DYNAMIC|NONE)$/.test(state) ? state : null,
    ageSeconds: /^\d{1,10}$/.test(age) ? Number(age) : null,
    edge: /-([A-Z]{3})$/.exec(headers['cf-ray'])?.[1] ?? null,
  }
}

function retryDelay(value, attempt) {
  if (value && /^\d+$/.test(value)) return Number(value) * 1000
  if (value && Number.isFinite(Date.parse(value))) return Math.max(0, Date.parse(value) - Date.now())
  return 1000 * (2 ** attempt) + Math.floor(Math.random() * 500)
}

// A checkpoint records attempts, never success for the whole batch. Restart by recomputing
// the plan, then HEAD and verify every existing object again. No checkpoint skips a read.
async function runBatch(objects, { planSha256, onProgress, sleep = delay }, concurrency, transfer) {
  check(Number.isInteger(concurrency) && concurrency >= 1 && concurrency <= 4, '并发数必须在 1 到 4 之间')
  const deadline = Date.now() + 25 * 60_000
  let next = 0, remaining = 10_000, failure
  const results = []
  const worker = async () => {
    while (!failure && next < objects.length) {
      const index = next++
      const obj = objects[index]
      let attempt = 0, status = 0
      const report = async (stage, details) => {
        if (onProgress) await onProgress({ planSha256, sha256: obj.sha256, stage, attempt, status, ...details })
      }
      const call = async (stage, allowed, send) => {
        for (attempt = 1; attempt <= 4; attempt++) {
          const left = deadline - Date.now()
          check(!failure && left > 0 && remaining-- > 0, '批次已停止或超过上限')
          let response
          try {
            response = await send(Math.min(30_000, left))
          } catch {
            response = { status: 0 } // Never expose SDK, socket or signed request details.
          }
          status = response.status
          await report(stage, stage === 'public' ? observation(response.headers) : undefined)
          if (allowed.includes(status)) return response
          const transient = status === 0 || status === 429 || (status >= 500 && status <= 599)
          check(transient && attempt < 4, stage + ' 请求失败，状态 ' + status)
          const ms = retryDelay(response.headers?.['retry-after'], attempt)
          check(ms < deadline - Date.now(), '重试超出本批时间限制')
          await sleep(ms)
        }
      }
      try {
        results[index] = await transfer(obj, call, report)
        check(Date.now() < deadline, '超过本批时间限制')
      } catch (err) {
        const reason = err instanceof TransferError ? err.message : '媒体校验或进度保存失败'
        failure ??= new TransferError(obj.sha256 + ' ' + reason)
        await report('failed').catch(() => {})
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(objects.length, concurrency) }, worker))
  if (failure) throw failure
  return results
}

export async function uploadObjects(objects, options) {
  const { env, readSource, request, planSha256 } = options
  check(digest(planSha256) && typeof readSource === 'function', '缺少受审计划或核准源')
  check(options.verifyOnly === undefined || typeof options.verifyOnly === 'boolean', '只读标记错误')
  const plan = batchInputs(objects)
  const session = issueSession(env, Date.now(), options.verifyOnly)
  const concurrency = Number(env.MEDIA_CONCURRENCY ?? 4)
  const transport = s3Transport(session, request)
  try {
    return await runBatch(plan, options, concurrency, async (obj, call, report) => {
      const source = await readSource(obj)
      await inspectWebp(source, obj)
      const send = (method, body) => (timeout) => transport.send({
        method, body, timeout, sha256: obj.sha256, bytes: obj.bytes,
      })
      const head = await call('head', [200, 404], send('HEAD'))
      let created = false
      if (head.status === 404) {
        check(!options.verifyOnly, '只读复验发现源对象缺失')
        // A lost PUT response can arrive late. Every retry is still If-None-Match: *.
        const put = await call('put', [200, 412], send('PUT', source))
        created = put.status === 200
      }
      const stored = await call('get', [200], send('GET'))
      await verifyResponse(stored, obj)
      await report('stored')
      return { sha256: obj.sha256, stored: true, created }
    })
  } finally {
    transport.close()
  }
}

export async function verifyPublic(objects, options = {}) {
  const { request = httpsRequest, concurrency = 4 } = options
  return runBatch(batchInputs(objects), options, concurrency, async (obj, call, report) => {
    const response = await call('public', [200], (timeout) => request({
      method: 'GET', url: BASE + obj.sha256 + '.webp', bytes: obj.bytes, timeout,
      headers: { accept: 'image/avif,image/webp,image/*,*/*;q=0.8', 'accept-encoding': 'identity' },
    }))
    await verifyResponse(response, obj)
    await report('verified')
    return { ...obj, https: true, status: 200, redirects: 0, publicVerified: true, cacheControl: CACHE_CONTROL }
  })
}
