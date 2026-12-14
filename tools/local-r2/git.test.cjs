'use strict'
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { spawnSync } = require('node:child_process')
const test = require('node:test')
const { fixture } = require('./fixture.cjs')
const { gitInfo, preflight, protect, verify, release, check, unprotected } = require('./git.cjs')

const post = 'source/_posts/a.md'
const asset = 'source/_posts/a/test.png'
const docs = [{ path: post }]
const files = [{ path: asset }]
const index = root => fs.readFileSync(path.join(root, '.git/index'))

function setup(t) {
  const site = fixture(t)
  site.write(asset, 'local')
  const state = { id: '1'.repeat(64), dir: path.join(site.dir, 'state') }
  fs.mkdirSync(state.dir, { mode: 0o700 })
  return { ...site, state, exclude: gitInfo(site.root).exclude }
}

test('C1 保护暂存内容，按涉及路径拒绝已暂存、已跟踪和暂存删除的原件', t => {
  const { root, write, git } = setup(t)
  const initial = preflight(root, docs, files)
  write('another.md', 'staged')
  git('add', 'another.md')
  const before = index(root)
  assert.equal(preflight(root, docs, files), initial)
  assert.deepEqual(index(root), before)
  git('add', asset)
  assert.throws(() => preflight(root, docs, files), /已跟踪/)
  git('commit', '-qm', 'track')
  assert.throws(() => preflight(root, docs, files), /test\.png/)
  git('rm', '--cached', asset)
  const deleted = index(root)
  assert.throws(() => preflight(root, docs, files), /test\.png/)
  assert.deepEqual(index(root), deleted)
})

test('C1 阻断部分暂存、合并冲突、只读原稿，不改动索引', t => {
  const { root, write, git } = setup(t)
  fs.chmodSync(path.join(root, post), 0o444)
  assert.throws(() => preflight(root, docs, files), /不可写/)
  fs.chmodSync(path.join(root, post), 0o644)
  write(post, 'stage')
  git('add', post)
  write(post, 'worktree')
  const before = index(root)
  assert.throws(() => preflight(root, docs, files), /原稿已暂存/)
  assert.deepEqual(index(root), before)
  const oid = git('rev-parse', 'HEAD:' + post)
  const conflict = spawnSync('git', ['update-index', '--index-info'], {
    cwd: root, input: `0 ${'0'.repeat(oid.length)}\t${post}\n100644 ${oid} 2\t${post}\n`
  })
  assert.equal(conflict.status, 0)
  assert.ok(git('ls-files', '-u'))
  assert.throws(() => preflight(root, docs, files), /冲突/)
})

test('C2 精确排除特殊字符，保留用户规则、换行和近似名', t => {
  const { root, state, write, git, exclude } = setup(t)
  const before = '# user\r\n/' + asset + '\r\n# keep'
  fs.writeFileSync(exclude, before)
  const special = 'source/_posts/a/!# 图 [1]*?.png '
  const similar = 'source/_posts/a/!# 图 10.png '
  write(special, 'file')
  write(similar, 'other')
  const all = [...files, { path: special }]
  assert.deepEqual(unprotected(root, all), [special])
  const snapshot = index(root)
  protect(root, state, all)
  const once = fs.readFileSync(exclude, 'utf8')
  protect(root, state, all)
  assert.ok(once.startsWith(before + '\r\n'))
  assert.equal(fs.readFileSync(exclude, 'utf8'), once)
  assert.deepEqual(index(root), snapshot)
  assert.deepEqual(unprotected(root, [...all, { path: similar }]), [similar])
  assert.throws(() => release(root, state, asset), /不属于/)
  release(root, state, special)
  assert.equal(fs.readFileSync(exclude, 'utf8'), before)
  assert.ok(git('ls-files', '--others', '--exclude-standard'))
})

test('C2 使用优先级更高的否定规则时阻断，修复后可安全重跑', t => {
  const { root, state, write, exclude } = setup(t)
  write('.gitignore', '!/' + asset + '\n')
  assert.throws(() => protect(root, state, files), /排除未生效/)
  write('.gitignore', '')
  protect(root, state, files)
  const original = fs.readFileSync(exclude, 'utf8')
  fs.writeFileSync(exclude, original.replace('BEGIN', 'BEGIN-BROKEN'))
  assert.throws(() => verify(root, state, files), /损坏/)
  assert.throws(() => protect(root, state, files), /损坏/)
  fs.unlinkSync(exclude)
  fs.symlinkSync(path.join(root, post), exclude)
  assert.throws(() => protect(root, state, files), /普通文件/)
})

test('C2 公共 Git 目录只维护一条规则，分工作树释放', t => {
  const { root, dir, state, git, exclude } = setup(t)
  const second = path.join(dir, 'copy')
  git('worktree', 'add', '-q', '--detach', second)
  const other = { dir: path.join(dir, 'state2'), id: '2'.repeat(64) }
  fs.mkdirSync(other.dir, { mode: 0o700 })
  fs.mkdirSync(path.dirname(path.join(second, asset)), { recursive: true })
  fs.writeFileSync(path.join(second, asset), 'another file')
  assert.equal(gitInfo(second).exclude, exclude)
  protect(root, state, files)
  protect(second, other, files)
  const before = fs.readFileSync(exclude, 'utf8')
  assert.equal(before.split('\n/' + asset + '\n').length, 2)
  release(root, state, asset)
  verify(second, other, files)
  release(second, other, asset)
  assert.deepEqual(unprotected(root, files), [asset])
})

test('C2 排除已写时进程中断，恢复按本工作树的意图对账，无重复规则', t => {
  const { root, state, exclude, env } = setup(t)
  const script = `
    const state = require(${JSON.stringify(require.resolve('./state.cjs'))})
    const real = state.save
    state.save = (name, data) => {
      if (name.endsWith('exclusions.json') && !data.pending) process.kill(process.pid, 'SIGKILL')
      real(name, data)
    }
    require(${JSON.stringify(require.resolve('./git.cjs'))}).protect(process.cwd(), ${JSON.stringify(state)}, ${JSON.stringify(files)})
  `
  const result = spawnSync(process.execPath, ['-e', script], { cwd: root, env })
  assert.equal(result.signal, 'SIGKILL', result.stderr.toString())
  const before = fs.readFileSync(exclude, 'utf8')
  assert.ok(before.includes('/' + asset))
  protect(root, state, files)
  assert.equal(fs.readFileSync(exclude, 'utf8'), before)
  assert.equal(JSON.parse(fs.readFileSync(path.join(state.dir, 'exclusions.json'))).pending, undefined)
})

test('C3 普通暂存忽略原件，强制加入被只读检查识别', t => {
  const { root, state, git, write } = setup(t)
  protect(root, state, files)
  write('unrelated', 'other')
  git('add', '-A')
  assert.equal(git('diff', '--cached', '--name-only'), 'unrelated')
  check(root, state)
  git('add', '-f', asset)
  const before = index(root)
  assert.throws(() => check(root, state), /已保护原件/)
  assert.deepEqual(index(root), before)
})

test('C3 索引独立于工作区，原生短链必须连同原件入库', t => {
  const { root, state, git, write, read } = setup(t)
  const original = read(post)
  write(post, original + '![i](deadf00d/test.png)\n')
  git('add', post)
  write(post, original)
  assert.throws(() => check(root, state), /test\.png|缺失|不存在|未入库/)
  git('add', '-N', asset)
  assert.throws(() => check(root, state), /test\.png|缺失|不存在|未入库/)
  git('add', asset)
  fs.unlinkSync(path.join(root, asset))
  const before = index(root)
  check(root, state)
  assert.deepEqual(index(root), before)
})

test('C3 识别已暂存的个人开关、敏感配置和合并产物', t => {
  const { root, state, git, write, read } = setup(t)
  const original = read('_config.yml')
  write('_config.yml', 'local_r2:\n  enable: true\n')
  git('add', '_config.yml')
  write('_config.yml', original)
  assert.throws(() => check(root, state), /开启/)
  git('add', '_config.yml')
  for (const name of ['_config.r2.local.yml', '_multiconfig.yml', 'credentials.txt', '.env']) {
    write(name, 'private')
    git('add', '-f', name)
    assert.throws(() => check(root, state), /本机配置/)
    git('rm', '--cached', name)
  }
})

test('C2 共享锁和排除文件并发编辑均阻断，重跑保留作者新增规则', t => {
  const { root, state, exclude } = setup(t)
  const { lock } = require('./state.cjs')
  const text = fs.readFileSync(exclude, 'utf8')
  const unlock = lock(exclude + '.lock')
  try {
    assert.throws(() => protect(root, state, files), /持锁/)
    assert.equal(fs.readFileSync(exclude, 'utf8'), text)
  } finally { unlock() }
  fs.chmodSync(exclude, 0o444)
  assert.throws(() => protect(root, state, files), /只读/)
  assert.equal(fs.readFileSync(exclude, 'utf8'), text)
  fs.chmodSync(exclude, 0o644)
  const edit = '# user added\n'
  const write = fs.writeFileSync
  const mock = t.mock.method(fs, 'writeFileSync', (name, data, ...args) => {
    write(name, data, ...args)
    if (Buffer.isBuffer(data) && data.includes('# local-r2 BEGIN')) write(exclude, text + edit)
  })
  try { assert.throws(() => protect(root, state, files), /并发修改/) }
  finally { mock.mock.restore() }
  assert.equal(fs.readFileSync(exclude, 'utf8'), text + edit)
  protect(root, state, files)
  assert.ok(fs.readFileSync(exclude, 'utf8').startsWith(text + edit))
  release(root, state, asset)
  assert.equal(fs.readFileSync(exclude, 'utf8'), text + edit)
})

test('C2 仅在用户规则撤销后补充本机精确排除', t => {
  const { root, state, write, exclude } = setup(t)
  const initial = fs.readFileSync(exclude, 'utf8')
  write('.gitignore', '/' + asset + '\n')
  protect(root, state, files)
  assert.equal(fs.readFileSync(exclude, 'utf8'), initial)
  write('.gitignore', '')
  assert.throws(() => verify(root, state, files), /排除未生效/)
  protect(root, state, files)
  assert.ok(fs.readFileSync(exclude, 'utf8').includes('/' + asset))
})

test('C3 按拟提交的环境变量名查找状态，禁止合并配置间接启用或写入私有字段', t => {
  const { root, state, git, write } = setup(t)
  const stage = text => {
    write('_config.yml', text)
    git('add', '_config.yml')
    write('_config.yml', 'not yaml: [')
  }
  stage('local_r2:\n  state_dir_env: CUSTOM_DIR\n')
  let used
  check(root, site => {
    used = site.local_r2.state_dir_env
    return state
  })
  assert.equal(used, 'CUSTOM_DIR')
  stage('defaults: &personal { enable: true }\nlocal_r2:\n  <<: *personal\n')
  assert.throws(() => check(root, state), /开启/)
  stage('local_r2:\n  secret_access_key: forbidden\n')
  assert.throws(() => check(root, state), /凭据/)
})
