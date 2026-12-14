'use strict'

const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { createHash, randomUUID } = require('node:crypto')

const sha = bytes => createHash('sha256').update(bytes).digest('hex')
const stat = file => fs.lstatSync(file, { throwIfNoEntry: false })
const digest = /^[a-f0-9]{64}$/
function ensure(ok, reason) {
  if (!ok) throw new Error(reason)
}
function syncDir(dir) {
  const fd = fs.openSync(dir, 'r')
  try { fs.fsyncSync(fd) } finally { fs.closeSync(fd) }
}

function privateDir(dir, create = true) {
  if (!stat(dir) && create) {
    const first = fs.mkdirSync(dir, { mode: 0o700, recursive: true })
    if (first) {
      for (let d = dir; d !== path.dirname(first); d = path.dirname(d)) syncDir(path.dirname(d))
    }
  }
  const info = stat(dir)
  if (!info && !create) return
  ensure(info?.isDirectory() && info.uid === process.getuid() && !(info.mode & 0o077) &&
    fs.realpathSync(dir) === dir, '状态目录必须归当前用户独占，权限 0700，禁止符号链接')
}

function readPrivate(file) {
  const info = stat(file)
  ensure(info?.isFile() && info.nlink === 1 && !(info.mode & 0o077) && info.uid === process.getuid() &&
    fs.realpathSync(file) === file, '备份或日志缺失、权限不安全或路径异常')
  return fs.readFileSync(file)
}

// The caller supplies the last possible conflict check, immediately before rename.
function atomic(file, bytes, mode = 0o600, beforeRename, oldTime, temporaryName) {
  const dir = path.dirname(file)
  const tmp = path.join(dir, temporaryName || '.local-r2-' + randomUUID() + '.tmp')
  const fd = fs.openSync(tmp, 'wx', 0o600)
  try {
    try {
      fs.writeFileSync(fd, bytes)
      fs.fchmodSync(fd, mode & 0o777)
      if (oldTime !== undefined && fs.fstatSync(fd).mtime.getTime() === oldTime) {
        const next = new Date(oldTime + 1000)
        fs.futimesSync(fd, next, next)
        ensure(fs.fstatSync(fd).mtime.getTime() !== oldTime, '无法区分原稿修改时间')
      }
      fs.fsyncSync(fd)
    } finally { fs.closeSync(fd) }
    beforeRename?.()
    fs.renameSync(tmp, file)
    syncDir(dir)
    ensure(fs.readFileSync(file).equals(bytes), '落盘回读不一致')
  } finally {
    if (stat(tmp)) fs.unlinkSync(tmp)
  }
}

function save(file, data) {
  const bytes = Buffer.from(JSON.stringify(data) + '\n')
  atomic(file, bytes)
}
function load(file) {
  if (!stat(file)) return null
  try {
    const value = JSON.parse(readPrivate(file))
    ensure(value && typeof value === 'object', '无效记录')
    return value
  } catch { throw new Error(path.basename(file) + ' 记录损坏或权限不安全，请人工核查') }
}

function started(pid) {
  if (process.platform !== 'linux') return null
  const data = fs.readFileSync('/proc/' + pid + '/stat', 'utf8')
  return fs.readFileSync('/proc/sys/kernel/random/boot_id', 'utf8').trim() + ':' +
    data.slice(data.lastIndexOf(')') + 2).split(' ')[19]
}
function lock(file) {
  const owner = { host: os.hostname(), pid: process.pid, start: started(process.pid), token: randomUUID() }
  const acquire = () => {
    try {
      fs.writeFileSync(file, JSON.stringify(owner), { flag: 'wx', mode: 0o600, flush: true })
      syncDir(path.dirname(file))
      return true
    } catch (err) {
      if (err.code !== 'EEXIST') throw err
      return false
    }
  }
  const busy = '工作树或排除文件已有进程持锁，无法确认已退出时请人工核查'
  if (!acquire()) {
    // Serialize reclamation too. A fresh lock can never be removed based on a stale read.
    const guard = file + '.reclaim'
    try { fs.mkdirSync(guard, 0o700) } catch { throw new Error(busy) }
    try {
      const old = load(file)
      ensure(old?.host === owner.host && Number.isSafeInteger(old.pid) && old.pid > 0 && old.token, busy)
      let gone = false
      try {
        process.kill(old.pid, 0)
        gone = Boolean(old.start && owner.start && started(old.pid) !== old.start)
      } catch (error) { gone = error.code === 'ESRCH' }
      ensure(gone && load(file)?.token === old.token, busy)
      fs.unlinkSync(file)
      ensure(acquire(), busy)
    } finally { fs.rmdirSync(guard) }
  }
  return () => {
    ensure(load(file)?.token === owner.token, busy)
    fs.unlinkSync(file)
    syncDir(path.dirname(file))
  }
}

function location(root, common, config, create = true) {
  const base = process.env[config.state_dir_env] ??
    path.join(process.env.XDG_STATE_HOME || path.join(os.homedir(), '.local/state'), 'nimbusk/hexo-r2')
  ensure(path.isAbsolute(base) && path.resolve(base) === base &&
    [root,common].every(p => path.relative(p, base).startsWith('..' + path.sep)), '状态目录必须为仓库外绝对路径')
  for (let p = base; p !== path.dirname(p); p = path.dirname(p)) {
    ensure(!stat(p)?.isSymbolicLink() && !stat(path.join(p, '.git'))?.isFile() && !stat(path.join(p, '.git','HEAD')), '状态目录不得经过符号链接或位于仓库内')
  }
  const id = sha(JSON.stringify([common, root]))
  const target = sha(JSON.stringify([config.bucket, config.public_base, config.image_prefix, config.download_prefix]))
  const dir = path.join(base, id)
  const store = path.join(dir, target)
  for (const p of [base,dir,store,path.join(store,'blobs'),path.join(store,'runs')]) privateDir(p, create)
  return { id, dir, store, target }
}

function blob(state, hash, bytes) {
  ensure(digest.test(hash), '无效备份摘要')
  const file = path.join(state.store, 'blobs', hash)
  if (bytes && !stat(file)) {
    ensure(sha(bytes) === hash, '备份来源摘要不符')
    // Only publish complete bytes. Never replace an existing immutable blob.
    const tmp = file + '.' + randomUUID()
    const fd = fs.openSync(tmp, 'wx', 0o600)
    try {
      fs.writeFileSync(fd, bytes)
      fs.fsyncSync(fd)
      fs.linkSync(tmp, file)
    } finally {
      fs.closeSync(fd)
      fs.unlinkSync(tmp)
    }
    syncDir(path.dirname(file))
  }
  const actual = readPrivate(file)
  ensure(sha(actual) === hash && (!bytes || actual.equals(bytes)), '备份长度或摘要不符，请核对备份')
  return actual
}

module.exports = { sha, stat, ensure, syncDir, privateDir, atomic, save, load, lock, location, blob }
