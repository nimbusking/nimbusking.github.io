'use strict'

const path = require('node:path')
const fs = require('node:fs')
const { randomUUID } = require('node:crypto')
const { ensure, sha, blob, load, save, stat, privateDir, syncDir } = require('./state.cjs')
const { scan, readSafe } = require('./plan.cjs')
const { parse } = require('./parser.cjs')
const storage = require('./storage.cjs')
const base = 'https://img.nimbusk.cc/'

function plan(root, site) {
  const result = scan(root, site)
  const objects = new Map(), paths = new Map()
  for (const file of result.files) {
    const policy = storage.describe(file)
    const { key } = policy
    if (objects.has(key)) ensure(JSON.stringify(objects.get(key).policy) === JSON.stringify(policy), '同键响应策略冲突')
    else objects.set(key, { policy, queries: new Set() })
    paths.set(file.path, key)
    file.key = key
  }
  ensure(objects.size <= 100, '不同对象超过 100，请分批处理\n' + [...paths.keys()].join('\n'))
  for (const doc of result.docs) {
    for (const ref of doc.refs) {
      ref.key = paths.get(ref.path)
      objects.get(ref.key).queries.add(ref.query)
    }
  }
  return { ...result, objects: [...objects.values()].map(({ policy, queries }) => ({ ...policy, queries: [...queries] })) }
}

// Offsets always refer to the immutable input. Never search for a URL in the replacement text.
function rewrite(before, edits, omit = -1) {
  const chunks = []
  let end = before.length
  for (let i = edits.length - 1; i >= 0; i--) {
    const e = edits[i]
    ensure(e.start >= 0 && e.end > e.start && e.end <= end &&
      sha(before.subarray(e.start, e.end)) === e.original, '替换区间与原稿不匹配')
    if (i === omit) continue
    chunks.push(before.subarray(e.end, end), Buffer.from(base + e.key))
    end = e.start
  }
  chunks.push(before.subarray(0, end))
  const after = Buffer.concat(chunks.reverse())
  const targets = new Map(parse(after.toString()).targets.map(t => [t.start, t]))
  let offset = 0
  for (const [i,e] of edits.entries()) {
    if (i === omit) continue
    const pos = e.start + offset
    const url = base + e.key
    const item = targets.get(after.toString('utf8', 0, pos).length)
    ensure(item?.kind === e.kind && item.url.startsWith(url) && sha(item.url.slice(url.length)) === e.suffix, '写回后解析未命中原位置')
    offset += Buffer.byteLength(url) - (e.end - e.start)
  }
  return after
}

const view = data => data.toString().replace(/^\uFEFF/, '').replace(/\r\n/g, '\n')
function withId(bytes, source) {
  if (!source.startsWith('source/_posts/')) return
  // Use the exact serializer loaded by hexo-abbrlink, which differs from Hexo's own version.
  const plugin = require('node:module').createRequire(require.resolve('hexo-abbrlink'))
  const front = plugin('hexo-front-matter')
  let post
  try { post = front.parse(view(bytes)) } catch { throw new Error('无法按 abbrlink 版本解析 ' + source) }
  if (post.abbrlink || (post.layout && post.layout !== 'post')) return
  ensure(post.title, '自动补写 abbrlink 需要文章标题 ' + source)
  post.abbrlink = (plugin('./lib/crc32').str(String(post.title)) >>> 0).toString(16)
  return Buffer.from('---\n' + front.stringify(post))
}

function prepare(doc) {
  const edits = doc.refs.map(({ start,end,path,key,kind,suffix,line,column }) => ({
    start,end,path,key,kind,line,column,original: sha(doc.bytes.subarray(start,end)),suffix: sha(suffix)
  }))
  const after = rewrite(doc.bytes, edits)
  const generated = withId(after, doc.path)
  return { path: doc.path, before: doc.hash, after: sha(after), generated: generated && sha(generated), edits }
}

function journalPath(state, id) {
  ensure(typeof id === 'string' && /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(id), '批次号无效')
  return path.join(state.store, 'runs', id, 'journal.json')
}
const activeFile = state => path.join(state.dir, 'active.json')
function persist(state, run) {
  save(journalPath(state, run.id), { ...run, checksum: sha(JSON.stringify(run)) })
}
function readRun(state, id) {
  const saved = load(journalPath(state, id))
  ensure(saved, '找不到批次日志，请检查工作树及状态目录')
  const { checksum, ...run } = saved
  ensure(run.version === 1 && run.id === id && run.target === state.target && checksum === sha(JSON.stringify(run)),
    '批次版本或摘要异常，请核查备份')
  return run
}
function active(state) {
  const ref = load(activeFile(state))
  if (!ref) return
  ensure(ref.version === 1 && ref.target === state.target, '未完成批次目标或版本已变化，请先核查')
  return readRun(state, ref.id)
}
function finish(state, run, phase = 'complete') {
  run.phase = phase
  persist(state, run)
  fs.unlinkSync(activeFile(state))
  syncDir(state.dir)
}

function recover(root, state, previous) {
  const pending = []
  if (!previous || previous.phase === 'complete') return pending
  for (const doc of previous.docs) {
    if (!doc.intent) continue
    // A hard stop between fsync and rename can leave a draft in the source
    // tree. Only remove this batch's named, byte-confirmed temporary file.
    if (doc.temp) {
      ensure(/^\.local-r2-[0-9a-f-]{36}\.tmp$/.test(doc.temp), '临时文件记录无效')
      const file = path.posix.join(path.posix.dirname(doc.path), doc.temp)
      const target = path.join(root, file)
      if (stat(target)) {
        ensure(sha(readSafe(root, file)) === doc.after, '写回临时文件内容异常，请核查 ' + file)
        fs.unlinkSync(target)
        syncDir(path.dirname(target))
      }
    }
    let actual
    try { actual = sha(readSafe(root, doc.path)) } catch { /* A deleted file is a conflict too. */ }
    if (actual && actual === doc.before) continue
    ensure(actual && (actual === doc.after || actual === doc.generated),
      doc.path + ' 与写前、写后版本均不符，保留现状。请运行 npm run r2:restore -- ' + previous.id + ' 比较备份')
    blob(state, doc.before)
    pending.push({ ...doc, written: true, recovered: true })
  }
  return pending
}

function begin(state, batch, pending, fingerprint, previous) {
  const id = randomUUID()
  const run = {
    version: 1, id, target: state.target, fingerprint, time: new Date().toISOString(), phase: 'planned',
    previous: previous?.id, docs: [...pending, ...batch.docs.map(prepare)],
    files: batch.files.map(({ path, hash, key }) => ({ path, hash, key })), evidence: {}
  }
  // Keep the export complete after an interrupted write. These records never feed transfer().
  for (const doc of pending) {
    for (const edit of doc.edits) {
      const file = previous.files.find(f => f.path === edit.path && f.key === edit.key)
      ensure(file, '上次写回的备份记录缺失')
      if (!run.files.some(f => f.path === file.path && f.hash === file.hash)) run.files.push(file)
    }
  }
  privateDir(path.dirname(journalPath(state, id)))
  for (const input of [...batch.docs,...batch.files]) blob(state, input.hash, input.bytes)
  persist(state, run)
  save(activeFile(state), { version: 1, target: state.target, id })
  return run
}

module.exports = { plan, base, rewrite, withId, view, active, begin, persist, readRun, recover, finish }
