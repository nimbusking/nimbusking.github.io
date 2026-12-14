'use strict'
const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const { randomUUID } = require('node:crypto')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const test = require('node:test')
const { atomic, blob, load, location, lock, save, sha } = require('./state.cjs')

function sandbox(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'r2-state-'))
  const root = path.join(dir, 'site')
  const common = path.join(root, '.git')
  fs.mkdirSync(common, { recursive: true })
  fs.writeFileSync(path.join(common, 'HEAD'), 'ref: refs/heads/main\n')
  const env = 'TEST_R2_STATE_' + randomUUID().replaceAll('-', '')
  const base = path.join(dir, 'state')
  process.env[env] = base
  t.after(() => {
    delete process.env[env]
    fs.rmSync(dir, { recursive: true, force: true })
  })
  return { dir, root, common, base, env, config: { state_dir_env: env, bucket: 'fixture' } }
}

test('3.1 只读查询不创建状态。按公共目录、工作树和目标隔离，跨目标共用进程锁', t => {
  const { root, common, base, dir, config } = sandbox(t)
  const preview = location(root, common, config, false)
  assert.equal(fs.existsSync(base), false)
  const state = location(root, common, config)
  assert.deepEqual(preview, state)
  for (const p of [base, state.dir, state.store, path.join(state.store, 'runs'), path.join(state.store, 'blobs')]) {
    assert.equal(fs.statSync(p).mode & 0o777, 0o700)
  }
  const other = location(root, common, { ...config, bucket: 'other' })
  assert.equal(other.dir, state.dir)
  assert.notEqual(other.store, state.store)
  assert.notEqual(location(path.join(dir, 'checkout'), common, config).dir, state.dir)
  assert.notEqual(location(root, path.join(dir, 'other-repo'), config).dir, state.dir)
  fs.chmodSync(base, 0o755)
  assert.throws(() => location(root, common, config), /0700|权限/)
})

test('3.1 禁止仓库内、相对、符号链接及其他仓库内的状态路径', t => {
  const { root, common, base, dir, env, config } = sandbox(t)
  fs.mkdirSync(base, { mode: 0o700 })
  const alias = path.join(dir, 'alias')
  fs.symlinkSync(base, alias)
  const repo = path.join(dir, 'another')
  fs.mkdirSync(path.join(repo, '.git'), { recursive: true })
  fs.writeFileSync(path.join(repo, '.git/HEAD'), 'ref: refs/heads/main\n')
  for (const bad of ['relative', root, common, path.join(root, 'source/state'), path.join(alias, 'store'), path.join(repo, 'store')]) {
    process.env[env] = bad
    assert.throws(() => location(root, common, config), /仓库|符号链接/)
  }
  assert.deepEqual(fs.readdirSync(base), [])
})

test('3.1 不可变备份按摘要去重，拒绝损坏、硬链接与越界路径', t => {
  const { root, common, config } = sandbox(t)
  const state = location(root, common, config)
  const bytes = Buffer.from('原稿\r\n😀')
  const hash = sha(bytes)
  const file = path.join(state.store, 'blobs', hash)
  assert.throws(() => blob(state, '../other', bytes), /摘要/)
  assert.throws(() => blob(state, sha('wrong'), bytes), /摘要/)
  assert.deepEqual(blob(state, hash, bytes), bytes)
  const stat = fs.statSync(file)
  assert.equal(stat.mode & 0o777, 0o600)
  assert.deepEqual(blob(state, hash, bytes), bytes)
  assert.equal(fs.statSync(file).ino, stat.ino)
  fs.linkSync(file, file + '.alias')
  assert.throws(() => blob(state, hash), /备份/)
  fs.unlinkSync(file + '.alias')
  fs.writeFileSync(file, Buffer.alloc(bytes.length))
  assert.throws(() => blob(state, hash, bytes), /摘要/)
  assert.deepEqual(fs.readFileSync(file), Buffer.alloc(bytes.length))
})

test('C5 原子写入前发现并发编辑保留新原文，日志损坏、权限宽松或链接均拒绝', t => {
  const { dir } = sandbox(t)
  const file = path.join(dir, 'journal.json')
  assert.equal(load(file), null)
  save(file, { state: 'planned' })
  assert.deepEqual(load(file), { state: 'planned' })
  assert.equal(fs.statSync(file).mode & 0o777, 0o600)
  assert.throws(() => atomic(file, Buffer.from('{}'), 0o600, () => {
    fs.writeFileSync(file, 'edited')
    throw new Error('conflict')
  }), /conflict/)
  assert.equal(fs.readFileSync(file, 'utf8'), 'edited')
  assert.throws(() => load(file), /记录损坏/)
  save(file, { state: 'written' })
  fs.chmodSync(file, 0o644)
  assert.throws(() => load(file), /权限/)
  fs.chmodSync(file, 0o600)
  fs.symlinkSync(file, file + '.alias')
  assert.throws(() => load(file + '.alias'), /权限/)
  assert.ok(!fs.readdirSync(dir).some(name => name.endsWith('.tmp')))
})

test('C5 模拟容量不足和只读文件系统，部分写入不能成为有效备份或替换旧日志', t => {
  const { root, common, config } = sandbox(t)
  const state = location(root, common, config)
  const journal = path.join(state.dir, 'journal.json')
  const bytes = Buffer.from('original')
  const hash = sha(bytes)
  save(journal, { stage: 'planned' })
  const write = fs.writeFileSync
  for (const code of ['ENOSPC', 'EROFS']) {
    const mock = t.mock.method(fs, 'writeFileSync', (target, data, ...options) => {
      if (code === 'ENOSPC') write(target, data.subarray(0, 1), ...options)
      throw Object.assign(new Error(code), { code })
    })
    try {
      assert.throws(() => blob(state, hash, bytes), { code })
      assert.throws(() => save(journal, { stage: 'verified' }), { code })
    } finally { mock.mock.restore() }
    assert.deepEqual(fs.readdirSync(path.join(state.store, 'blobs')), [])
    assert.deepEqual(load(journal), { stage: 'planned' })
  }
  assert.deepEqual(blob(state, hash, bytes), bytes)
})

test('C5 活跃进程锁不可抢占，进程中断后可回收，未知主机或损坏记录保持原状', t => {
  const { dir } = sandbox(t)
  const file = path.join(dir, 'lock')
  const child = source => spawnSync(process.execPath, ['-e', `
    const { lock } = require(${JSON.stringify(require.resolve('./state.cjs'))})
    const file = ${JSON.stringify(file)}
    ${source}
  `], { env: {}, cwd: dir, encoding: 'utf8' })
  const release = lock(file)
  const owner = load(file)
  const blocked = child('lock(file)')
  assert.notEqual(blocked.status, 0)
  assert.match(blocked.stderr, /持锁/)
  assert.deepEqual(load(file), owner)
  release()
  assert.equal(load(file), null)
  const killed = child('lock(file); process.kill(process.pid, "SIGKILL")')
  assert.equal(killed.signal, 'SIGKILL', killed.stderr)
  assert.notEqual(load(file).pid, owner.pid)
  lock(file)()
  assert.equal(load(file), null)
  const foreign = { ...owner, host: owner.host + '.other' }
  save(file, foreign)
  fs.utimesSync(file, 0, 0)
  assert.throws(() => lock(file), /持锁/)
  assert.deepEqual(load(file), foreign)
  fs.writeFileSync(file, '{')
  assert.throws(() => lock(file), /损坏/)
  assert.equal(fs.readFileSync(file, 'utf8'), '{')
})
