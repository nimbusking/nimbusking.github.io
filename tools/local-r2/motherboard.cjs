'use strict'

// Only imported by the explicit catalog command. The Hexo scanner never
// constructs these targets or imports the catalog's image decoder.
const { check, pool, base, motherboardSigner, retireSigner } = require('./transfer.cjs')
const { discover, ensureStored, verify } = require('./storage.cjs')
const mib = 1024 * 1024

function batches(config, objects) {
  check(objects.length > 0, '主板图集为空')
  const seen = new Set()
  const groups = []
  let group = [], bytes = 0
  for (const obj of objects) {
    check(/^[a-f0-9]{64}$/.test(obj.sha256) && obj.key === 'mb/full/' + obj.sha256 + '.webp' &&
      obj.file === obj.sha256.slice(0,24) + '.webp' && typeof obj.lossless === 'boolean' && obj.mime === 'image/webp' &&
      obj.format === 'webp' && !seen.has(obj.file), '主板大图路径、格式或短名异常')
    check(Number.isSafeInteger(obj.bytes) && obj.bytes >= 26 &&
      obj.bytes <= Math.min(16,config.image_max_mib) * mib &&
      [obj.w,obj.h].every(n => Number.isSafeInteger(n) && n > 0 && n <= 16384) && obj.w * obj.h <= 16 * mib, '主板大图超限')
    seen.add(obj.file)
    if (group.length === 100 || bytes + obj.bytes > 256 * mib) {
      groups.push(group)
      group = []
      bytes = 0
    }
    group.push(obj)
    bytes += obj.bytes
  }
  groups.push(group)
  return groups
}

async function transferBoards(root, config, objects, readSource, readOnly, record, options = {}) {
  check(config.enable === true && typeof readOnly === 'boolean', '本机图集通道未开启')
  check(options.request || !(process.env.CI || process.env.GITHUB_ACTIONS), 'CI 禁止主板图床操作')
  const groups = batches(config,objects)
  const { inspectWebp } = await import('../../catalog/tools/media-transfer.mjs')
  for (const group of groups) {
    const plans = []
    for (const obj of group) {
      const bytes = readSource(obj)
      await inspectWebp(bytes,obj)
      plans.push(Object.freeze({ key:obj.key, size:obj.bytes, bytes, hash:obj.sha256, mime:obj.mime,
        readOnly, expected:obj }))
    }
    await pool(config, plans, options, async (o, call, pause, sign) => {
      const send = (method,allowed) => call(method, () => ({
        ...sign(o,method), captureWebp:method === 'GET'
      }),allowed)
      const { created, state } = await ensureStored(o,config,send,pause)
      async function checkImage(response) {
        verify(response,o)
        await inspectWebp(response.body,o.expected)
      }
      await checkImage(state.response ?? await send('GET'))
      await checkImage(await call('公开端', () => ({
        url:base + o.key, method:'GET', bytes:o.size, captureWebp:true, headers:{'accept-encoding':'identity'}
      })))
      record(o.hash, created, new Date().toISOString())
    }, () => motherboardSigner(root,config,options.env || process.env,plans,readOnly))
  }
}

// Delete replaced images one by one. An object that is already missing counts
// as done. Each deletion is confirmed by a fresh lookup before it is recorded.
async function retireBoards(root, config, objects, record, options = {}) {
  check(config.enable === true, '本机图集通道未开启')
  check(options.request || !(process.env.CI || process.env.GITHUB_ACTIONS), 'CI 禁止主板图床操作')
  for (let i = 0; i < objects.length; i += 100) {
    const plans = objects.slice(i, i + 100).map(o => Object.freeze({ key:'mb/full/' + o.sha256 + '.webp',
      hash:o.sha256, size:o.bytes, mime:'image/webp' }))
    await pool(config, plans, options, async (o, call, pause, sign) => {
      const send = (method,allowed) => call(method, () => sign(o,method), allowed)
      const present = (await discover(send)).present
      if (present) {
        await send('DELETE', [200,204])
        check(!(await discover(send)).present, '删除后对象仍存在')
      }
      record(o.hash, present, new Date().toISOString())
    }, () => retireSigner(root,config,options.env || process.env,plans))
  }
}

module.exports = { retireBoards, batches, transferBoards }
