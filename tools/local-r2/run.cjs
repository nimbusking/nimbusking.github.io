'use strict'

const fs = require('node:fs')
const { randomUUID } = require('node:crypto')
const path = require('node:path')
const { ensure, sha, lock, atomic, location, blob } = require('./state.cjs')
const { validate, fingerprint } = require('./config.cjs')
const { readSafe } = require('./plan.cjs')
const { plan, active, recover, begin, persist, finish, rewrite, view } = require('./batch.cjs')
const { verification } = require('./verify.cjs')
const git = require('./git.cjs')
const storage = require('./storage.cjs')

function summary(batch, run) {
  const evidence = Object.values(run?.evidence || {})
  const count = key => evidence.filter(item => item[key]).length
  const refs = batch.docs.reduce((total,d) => total + d.refs.length, 0)
  return 'local-r2 批次 ' + (run?.id || '无') + '，扫描 ' + batch.scanned + '，引用 ' + refs +
    '，对象 ' + batch.objects.length + '，新建 ' + count('created') + '，复用 ' + count('reused') +
    '，双端通过 ' + count('public') + '，写回 ' + (run?.docs.filter(d => d.written && !d.recovered).length || 0) +
    '，跳过远端 ' + batch.remote.length + '，待重试 ' + (batch.objects.length - count('public'))
}

async function start(hexo) {
  const root = fs.realpathSync(hexo.base_dir)
  const config = validate(hexo.config)
  const { common } = git.gitInfo(root)
  const state = location(root, common, config)
  const unlock = lock(path.join(state.dir, 'lock'))
  let released = false
  const interrupted = () => { process.exitCode = 130 }
  function release() {
    if (released) return
    released = true
    process.off('exit', release)
    process.off('SIGINT', interrupted)
    unlock()
  }
  process.once('exit', release)
  let batch, run
  let stage = '恢复'
  try {
    const previous = active(state)
    if (previous) git.protect(root, state, [])
    const pending = recover(root, state, previous)
    const originalConfig = fingerprint(hexo, root)
    stage = '预检'
    batch = plan(root, hexo.config)
    if (!pending.length && !batch.docs.length) {
      if (previous) finish(state, previous, 'superseded')
      hexo.log.info(summary(batch) + '，冲突 0，无需联网')
      hexo.once('exit', release)
      return
    }
    const { docs, files, objects } = batch
    const affected = [...pending, ...docs]
    const initialIndex = git.preflight(root, affected, files)
    if (affected.some(d => d.path.startsWith('source/_posts/'))) {
      const link = hexo.config.abbrlink
      ensure(!link?.force && link?.alg === 'crc32' && link?.rep === 'hex' &&
        !link.auto_date && !link.auto_title && !link.auto_category?.enable,
        '需要本站 CRC32 十六进制 abbrlink 配置，请关闭强制重写和额外的自动字段')
    }
    stage = '备份'
    run = begin(state, batch, pending, originalConfig, previous)
    stage = 'Git 排除'
    git.protect(root, state, files)

    function confirm() {
      ensure(originalConfig === fingerprint(hexo, root), '生成期间配置已变化')
      ensure(initialIndex === git.preflight(root, affected, files), '生成期间索引已变化')
      git.verify(root, state, files)
    }
    function unchanged(file, expected) {
      ensure(sha(readSafe(root, file.path)) === expected, '检测到并发修改 ' + file.path)
    }
    confirm()
    for (const item of [...docs, ...files]) unchanged(item, item.hash)
    run.phase = 'protected'
    persist(state, run)
    stage = '传输与核验'
    if (objects.length) {
      const copies = new Map()
      for (const object of objects) {
        if (!copies.has(object.hash)) copies.set(object.hash, blob(state, object.hash))
        object.bytes = copies.get(object.hash)
      }
      await storage.transfer(root, config, objects, ({ key }, phase, data) => {
        run.evidence[key] ??= {}
        run.evidence[key][phase] = data
        persist(state, run)
      })
      ensure(objects.every(o => run.evidence[o.key]?.origin?.hash === o.hash && run.evidence[o.key]?.public?.hash === o.hash),
        '双端核验未完成')
    }
    stage = '写回复核'
    confirm()
    for (const input of [...docs,...files]) unchanged(input, input.hash)
    run.phase = 'verified'
    persist(state, run)
    for (const doc of run.docs) {
      if (doc.recovered) continue
      const file = path.join(root, doc.path)
      const info = fs.statSync(file)
      const after = rewrite(blob(state, doc.before), doc.edits)
      ensure(sha(after) === doc.after, '写回计划发生变化')
      doc.intent = true
      doc.temp = '.local-r2-' + randomUUID() + '.tmp'
      persist(state, run)
      atomic(file, after, info.mode, () => {
        confirm()
        for (const input of files) if (doc.edits.some(e => e.path === input.path)) unchanged(input, input.hash)
        unchanged(doc, doc.before)
      }, info.mtime.getTime(), doc.temp)
      doc.written = true
      persist(state, run)
    }

    run.phase = 'written'
    persist(state, run)
    hexo.log.info(summary(batch, run) + '，冲突 0，等待生成复核')
    const verify = verification(hexo, root, run)
    const filter = hexo.extend.filter
    // The CLI's default catches some write stream failures. Fail explicitly for this batch.
    hexo.env.args.bail = true
    // hexo-cli also calls exit() without an error on SIGINT.
    process.once('SIGINT', interrupted)
    filter.register('before_generate', verify.models, 1)
    // hexo-abbrlink writes missing IDs at priority 15 using the cached raw
    // model. Refuse to let it overwrite an edit made since the model check.
    filter.register('before_post_render', model => {
      const doc = run.docs.find(d => d.path === 'source/' + model.source)
      if (doc && !model.abbrlink && model.layout === 'post') {
        confirm()
        const bytes = readSafe(root, doc.path)
        ensure(sha(bytes) === doc.after && model.raw === view(bytes), '检测到并发修改 ' + doc.path)
        ensure(doc.generated, '无法核对 abbrlink 自动写入 ' + doc.path)
      }
    }, 14)
    filter.register('after_generate', async () => {
      await verify.routes()
      run.phase = 'routes'
      persist(state, run)
    }, 99)
    let outputOK = false
    filter.register('before_exit', () => {
      if (run.phase !== 'routes') return
      try {
        verify.disk()
        outputOK = true
      } catch (error) {
        hexo.log.error('local-r2 生成待复核，建议 clean 后重跑。' + error.message)
        process.exitCode = 2
      }
    }, 1000)
    hexo.once('exit', error => {
      try {
        if (error || !outputOK || process.exitCode) {
          process.exitCode = 2
          hexo.log.error('local-r2 已换链，生成待复核。请修复后重跑批次 ' + run.id)
        } else {
          finish(state, run)
          hexo.log.info('local-r2 模型、路由与磁盘已核对，完成批次 ' + run.id)
        }
      } finally { release() }
    })
  } catch (error) {
    try {
      if (batch) {
        hexo.log.error(summary(batch, run) + '，阻断 1')
        const names = batch.files.map(f => f.path)
        if (names.length && (!run || run.phase === 'planned')) hexo.log.error('尚未确认保护，请勿暂存\n' + names.join('\n'))
      }
      if (run) {
        run.failedAt = stage
        persist(state, run)
      }
    } finally { release() }
    throw new Error('local-r2 ' + stage + '失败，修复后重跑。' + (error.code || error.message))
  }
}

module.exports = { start }
