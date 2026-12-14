'use strict'
const fs = require('node:fs')
const path = require('node:path')
const { ensure, stat, syncDir, location, lock, blob, sha, atomic, privateDir } = require('./state.cjs')
const { plan, rewrite, withId, readRun, active, finish } = require('./batch.cjs')
const { validate, readSite } = require('./config.cjs')
const { readSafe } = require('./plan.cjs')
const { audit } = require('./storage.cjs')
const git = require('./git.cjs')

function exportRun(state, run) {
  const dir = fs.mkdtempSync(path.join(state.store, 'export-' + run.id + '-'))
  const write = (folder, name, bytes) => {
    const output = path.resolve(dir, folder, name)
    ensure(output.startsWith(dir + path.sep + folder + '/source/'), '导出路径不安全')
    privateDir(path.dirname(output))
    atomic(output, bytes)
  }
  for (const file of run.files) {
    // A recovered document and a newly planned one may refer to different
    // versions of the same path. Keep both versions available for comparison.
    const multiple = run.files.some(other => other.path === file.path && other.hash !== file.hash)
    write(multiple ? 'originals-' + file.hash : 'originals', file.path, blob(state, file.hash))
  }
  for (const doc of run.docs) {
    const before = blob(state, doc.before)
    const after = rewrite(before, doc.edits)
    ensure(sha(after) === doc.after, '重建原稿校验失败')
    write('before', doc.path, before)
    write('after', doc.path, after)
    if (doc.generated) write('generated', doc.path, withId(after, doc.path))
    doc.edits.forEach((e,i) => console.log(doc.path + ':' + e.line + ':' + e.column, '区间', i + 1, e.path, e.key))
  }
  console.log('已导出至', dir, '。可用 git diff --no-index 对比 before 与 after。')
}

function restore(root, state, [id, action, name, position, ...extra]) {
  const unlock = lock(path.join(state.dir, 'lock'))
  try {
    const run = readRun(state, id)
    const current = active(state)
    if (!action) return exportRun(state, run)
    ensure(!extra.length, '恢复参数过多')
    if (action === '--keep-current') {
      ensure(current?.id === id && !name, '只能确认当前待核查批次')
      exportRun(state, run)
      finish(state, run, 'kept-current')
      console.log('已保留当前原稿，下次生成将按最新内容重新规划')
      return
    }
    ensure(!current, '有未完成的批次，请先复核')
    if (action === '--undo') {
      const doc = run.docs.find(d => d.path === name)
      const index = Number(position) - 1
      ensure(doc?.written && Number.isInteger(index) && doc.edits[index], '请选择已写回的文档和区间序号')
      const original = readSafe(root, name)
      const hash = sha(original)
      ensure(hash === doc.after || hash === doc.generated, '原稿已有修改，请导出后人工合并')
      const edit = doc.edits[index]
      const asset = readSafe(root, edit.path)
      const fileRecord = run.files.find(f => f.path === edit.path && f.key === edit.key)
      ensure(fileRecord?.hash === sha(asset), '请先取回匹配的本地原件')
      let output = rewrite(blob(state, doc.before), doc.edits, index)
      if (hash === doc.generated) output = withId(output, name)
      ensure(output, '未能重建补写 ID 后的原稿')
      const file = path.join(root, name)
      const info = stat(file)
      const indexHash = git.preflight(root, [doc], [])
      atomic(file, output, info.mode, () => {
        ensure(indexHash === git.preflight(root, [doc], []) && sha(readSafe(root, name)) === hash, '恢复冲突')
      }, info.mtime.getTime())
    } else {
      const matches = run.files.filter(f => f.path === name)
      ensure(matches.length <= 1, '原件有多个版本，请先导出并按摘要核对')
      const [file] = matches
      ensure(file && !position, '请指定批次中的原件相对路径')
      if (action === '--original') {
        const bytes = blob(state, file.hash)
        git.preflight(root, [], [file])
        const dest = path.join(root, name)
        ensure(name.startsWith('source/') && !name.split('/').includes('..') && !stat(dest), '原件已存在或路径无效')
        let parent = root
        for (const part of name.split('/').slice(0,-1)) {
          parent = path.join(parent, part)
          if (!stat(parent)) fs.mkdirSync(parent, { mode: 0o700 })
          ensure(stat(parent).isDirectory(), '原件目录存在链接')
        }
        git.protect(root, state, [file])
        fs.writeFileSync(dest, bytes, { mode: 0o600, flag: 'wx', flush: true })
        syncDir(path.dirname(dest))
        ensure(sha(readSafe(root, name)) === file.hash, '恢复回读失败')
      } else if (action === '--release') {
        ensure(sha(readSafe(root, name)) === file.hash, '原件已变化，请人工核查')
        git.preflight(root, [], [file])
        git.release(root, state, name)
        console.log('仅释放本工作树占用，请检查 git check-ignore 和拟提交原件')
      } else throw new Error('不支持的恢复操作')
    }
    console.log('已处理', name)
  } finally { unlock() }
}

async function execute(command, root, args) {
  if (command === 'check') {
    const { common } = git.gitInfo(root)
    const checked = git.check(root, site => location(root, common,
      { state_dir_env: site.local_r2?.state_dir_env || 'HEXO_R2_STATE_DIR' }, false))
    console.log('索引检查通过，已扫描', checked.scanned, '份文档')
    return
  }
  const site = readSite(root, true)
  const config = validate(site)
  if (command === 'restore') {
    const { common } = git.gitInfo(root)
    return restore(root, location(root, common, config, false), args)
  }
  if (command === 'audit') {
    const urls = args.length ? args : require('./plan.cjs').scan(root, site, undefined, true).remote
    console.log('公开端已核验', await audit(urls, config), '个地址')
    return
  }
  ensure(command === 'plan', '未知命令')
  const batch = plan(root, site)
  console.log('离线预览，扫描', batch.scanned, '份文档，候选原件', batch.files.length, '个，不同对象', batch.objects.length, '个')
  const unprotected = git.unprotected(root, batch.files)
  for (const doc of batch.docs) {
    for (const ref of doc.refs) console.log(doc.path + ':' + ref.line + ':' + ref.column, ref.path, ref.key)
  }
  const sizes = new Map()
  for (const file of batch.files) {
    console.log(file.path, file.bytes.length, '字节', unprotected.includes(file.path) ? '尚未保护' : '已忽略')
    sizes.set(file.hash, file.bytes.length)
  }
  console.log('去重原始字节', [...sizes.values()].reduce((a,b) => a+b, 0), '。文件、元数据及下载名将公开，无法离线确定新建数。')
  git.preflight(root, batch.docs, batch.files)
}

module.exports = { execute }
