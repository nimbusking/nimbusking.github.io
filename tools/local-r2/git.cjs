'use strict'

const fs = require('node:fs')
const path = require('node:path')
const { spawnSync } = require('node:child_process')
const { lock, atomic, save, load, sha } = require('./state.cjs')

const decode = bytes => new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes)
const nul = bytes => bytes.length ? decode(bytes).slice(0, -1).split('\0') : []
const relative = item => item.path

function git(root, args, input, statuses = [0]) {
  const result = spawnSync('git', ['--no-optional-locks', '-c', 'core.fsmonitor=false', ...args], {
    cwd: root, input, maxBuffer: 64 << 20,
    env: { ...process.env, GIT_NO_LAZY_FETCH: '1', GIT_TERMINAL_PROMPT: '0' }
  })
  // stderr can include arguments or local configuration. Never include it in build logs.
  if (result.error || !statuses.includes(result.status)) {
    throw new Error(`Git ${args[0]} 失败，请核查工作树、索引及权限`)
  }
  return result.stdout
}

function gitInfo(root) {
  const [commonDir, exclude, top, ...extra] = decode(git(root, [
    'rev-parse', '--path-format=absolute', '--git-common-dir', '--git-path', 'info/exclude', '--show-toplevel'
  ])).slice(0, -1).split('\n')
  const common = fs.realpathSync(commonDir)
  if (!top || extra.length || fs.realpathSync(root) !== fs.realpathSync(top)) {
    throw new Error('必须在真实 Git 工作树根目录运行')
  }
  if (exclude !== path.join(common, 'info/exclude')) throw new Error('Git 公共 info/exclude 必须为普通文件，禁止符号链接')
  return { common, exclude }
}

// Compare object IDs and modes directly. No refresh, staging, filters or worktree diff.
function indexView(root) {
  const view = new Map()
  const records = nul(git(root, ['ls-files', '--stage', '-z']))
  for (const record of records) {
    const split = record.indexOf('\t')
    const [mode, oid, stage] = record.slice(0, split).split(' ')
    const name = record.slice(split + 1)
    view.set(name, stage === '0' ? { mode, oid } : null)
  }
  return view
}

function headView(root) {
  const head = decode(git(root, ['rev-parse', '--verify', '--quiet', 'HEAD'], undefined, [0, 1])).trim()
  const view = new Map()
  if (!head) {
    git(root, ['symbolic-ref', '--quiet', 'HEAD']) // Only allow an unborn branch.
    return view
  }
  for (const record of nul(git(root, ['ls-tree', '-rz', '--full-tree', head]))) {
    const split = record.indexOf('\t')
    const [mode, , oid] = record.slice(0, split).split(' ')
    view.set(record.slice(split + 1), { mode, oid })
  }
  return view
}

function preflight(root, docs, files) {
  gitInfo(root)
  const head = headView(root)
  const index = indexView(root)
  const errors = []
  const snapshot = []
  for (const { path: name } of files) {
    if (head.has(name) || index.has(name)) errors.push(`原件已跟踪、已暂存或有冲突 ${name}`)
  }
  for (const { path: name } of docs) {
    const current = index.get(name)
    if (current === null || JSON.stringify(current) !== JSON.stringify(head.get(name))) {
      errors.push(`原稿已暂存或有冲突 ${name}`)
    }
    snapshot.push([name, current])
    const file = path.join(root, name)
    const stat = fs.lstatSync(file, { throwIfNoEntry: false })
    if (!stat?.isFile() || stat.nlink !== 1 || !(stat.mode & 0o222) ||
        !(fs.statSync(path.dirname(file)).mode & 0o222)) errors.push(`原稿不可写 ${name}`)
  }
  if (errors.length) throw new Error(errors.join('\n'))
  return sha(JSON.stringify(snapshot))
}

function matches(root, paths) {
  const map = new Map()
  if (!paths.length) return map
  // Unlike ls-files, check-ignore rejects literal pathspec magic. stdin is a list of
  // individual paths (always rooted at source/), never a set of glob expressions.
  const rows = nul(git(root, ['check-ignore', '-v', '-z', '--non-matching', '--stdin'],
    paths.join('\0') + '\0', [0, 1]))
  for (let i = 0; i < rows.length; i += 4) {
    const [source, , pattern, name] = rows.slice(i, i + 4)
    if (!pattern.startsWith('!') && source) map.set(name, { source, pattern })
  }
  if (rows.length !== paths.length * 4) throw new Error('Git 返回的排除记录不完整')
  return map
}

function unprotected(root, files) {
  const paths = files.map(relative)
  const ignored = matches(root, paths)
  return paths.filter(name => !ignored.has(name))
}

function rule(name) {
  if (typeof name !== 'string' || !name.startsWith('source/') || /[\x00-\x1f\x7f\\]/.test(name) ||
      name.split('/').some(part => !part || part === '.' || part === '..')) {
    throw new Error('无法安全表示 Git 排除路径')
  }
  return '/' + name.replace(/[!*?#\[\] ]/g, '\\$&')
}

const marker = '# local-r2 '
const owner = /^[a-f0-9]{64}$/
const corrupt = () => { throw new Error('Git 本地排除记录或标记损坏，请核查 info/exclude 和 exclusions.json') }

// Keep one literal rule per path and all of its worktree owners alongside it.
// Round-trip validation catches edits to the rule, its marker or the owner list.
function block(entries, eol, pad) {
  if (!entries.size) return ''
  let body = ''
  for (const [name, owners] of entries) {
    if (!owners.size || [...owners].some(id => !owner.test(id))) corrupt()
    body += marker + JSON.stringify([name, ...owners]) + eol + rule(name) + eol
  }
  return `${pad ? eol : ''}${marker}BEGIN v1 ${+pad} ${sha(+pad + body)}${eol}${body}${marker}END${eol}`
}

function readExclude(file) {
  const stat = fs.lstatSync(file, { throwIfNoEntry: false })
  if (stat && (!stat.isFile() || stat.nlink !== 1)) throw new Error('Git info/exclude 必须为普通文件')
  const text = stat ? decode(fs.readFileSync(file)) : ''
  const entries = new Map()
  const start = text.search(/^# local-r2 /m)
  let eol = text.includes('\r\n') ? '\r\n' : '\n'
  let pad = !!text && !text.endsWith('\n')
  let before = text
  let after = ''
  if (start >= 0) {
    const header = /^# local-r2 BEGIN v1 ([01]) [a-f0-9]{64}(\r?\n)/.exec(text.slice(start))
    if (!header) corrupt()
    pad = header[1] === '1'
    eol = header[2]
    const lines = text.slice(start).split(eol)
    for (let i = 1; lines[i] !== marker + 'END'; i += 2) {
      if (!lines[i]?.startsWith(marker + '[')) corrupt()
      let entry
      try { entry = JSON.parse(lines[i].slice(marker.length)) } catch { corrupt() }
      entries.set(entry[0], new Set(entry.slice(1)))
    }
    before = text.slice(0, start - (pad ? eol.length : 0))
    const original = block(entries, eol, pad)
    after = text.slice(before.length + original.length)
    if (!original || before + original + after !== text || /^# local-r2 /m.test(after)) corrupt()
  }
  return {
    entries, text, stat,
    render: () => before + (entries.size ? block(entries, eol, pad) : pad && after ? eol : '') + after
  }
}

function exclusionFile(root, create = false) {
  const { exclude } = gitInfo(root)
  const info = path.dirname(exclude)
  if (create && !fs.existsSync(info)) fs.mkdirSync(info, { mode: 0o700 })
  const stat = fs.lstatSync(info, { throwIfNoEntry: false })
  if (stat && !stat.isDirectory()) throw new Error('Git info 目录不允许符号链接')
  return exclude
}

function ledger(state, current) {
  const file = path.join(state.dir, 'exclusions.json')
  const saved = load(file) ?? { version: 1, records: [] }
  if (saved.version !== 1 || !owner.test(state.id)) corrupt()
  const owned = new Set([...current.entries].filter(([, ids]) => ids.has(state.id)).map(([name]) => name))
  function valid(records) {
    if (!Array.isArray(records)) corrupt()
    const names = new Set()
    for (const item of records) {
      rule(item.path)
      if (names.has(item.path) || (item.user && !(item.user.source && item.user.pattern))) corrupt()
      names.add(item.path)
    }
    const plugin = records.filter(item => !item.user).map(relative)
    return owned.size === plugin.length && plugin.every(name => owned.has(name))
  }
  // If killed after rename, another worktree might already have edited its own
  // entries. Reconcile this owner's intended set, never replay a stale file.
  let records = saved.records
  if (saved.pending && valid(saved.pending)) records = saved.pending
  else if (!valid(records)) corrupt()
  return { file, records, pending: !!saved.pending }
}

function update(root, state, files, remove) {
  const file = exclusionFile(root, true)
  const unlock = lock(file + '.lock')
  try {
    const current = readExclude(file)
    const local = ledger(state, current)
    const next = new Map(local.records.map(item => [item.path, item]))
    if (remove) {
      if (!next.has(remove) || next.get(remove).user) throw new Error(`不属于本工作树的插件排除项 ${remove}`)
      const owners = current.entries.get(remove)
      owners.delete(state.id)
      if (!owners.size) current.entries.delete(remove)
      next.delete(remove)
    } else {
      const ignored = matches(root, files.map(relative))
      for (const { path: name } of files) {
        const pattern = rule(name)
        // A user can remove or replace their own rule between builds. Only
        // existing plugin entries are authoritative across these changes.
        if (next.has(name) && !next.get(name).user) continue
        const hit = ignored.get(name)
        if (hit && !(current.entries.has(name) && hit.pattern === pattern && path.resolve(root, hit.source) === file)) {
          next.set(name, { path: name, user: hit })
          continue
        }
        if (!current.entries.has(name)) current.entries.set(name, new Set())
        current.entries.get(name).add(state.id)
        next.set(name, { path: name })
      }
    }
    const records = [...next.values()]
    const text = current.render()
    if (text !== current.text) {
      if (current.stat && !(current.stat.mode & 0o222)) throw new Error('Git info/exclude 为只读文件')
      save(local.file, { version: 1, records: local.records, pending: records })
      atomic(file, Buffer.from(text), (current.stat?.mode ?? 0o600) & 0o777, () => {
        const actual = readExclude(exclusionFile(root))
        if (current.text !== actual.text || current.stat?.ino !== actual.stat?.ino) {
          throw new Error('Git info/exclude 被并发修改')
        }
      })
    }
    if (local.pending || JSON.stringify(records) !== JSON.stringify(local.records)) save(local.file, { version: 1, records })
  } finally { unlock() }
}

function verify(root, state, files) {
  if (!files.length) return
  const file = exclusionFile(root)
  const current = readExclude(file)
  const local = ledger(state, current)
  const ignored = matches(root, files.map(relative))
  const visible = new Set(nul(git(root, ['--literal-pathspecs', 'ls-files', '--others',
    '--exclude-standard', '-z', '--', ...files.map(relative)])))
  for (const { path: name } of files) {
    const hit = ignored.get(name)
    const entry = local.records.find(item => item.path === name)
    if (!entry || !hit || visible.has(name) || (entry.user ?
      entry.user.source !== hit.source || entry.user.pattern !== hit.pattern :
      path.resolve(root, hit.source) !== file || hit.pattern !== rule(name))) {
      throw new Error(`Git 排除未生效或来源已变化，请先处理否定规则及暂存冲突 ${name}`)
    }
  }
}

function protect(root, state, files) {
  update(root, state, files)
  verify(root, state, files)
}

function release(root, state, name) {
  rule(name)
  update(root, state, [], name)
}

// Batch by object ID so spaces, colons or newlines in indexed paths cannot
// influence the object selector. Do not read a single worktree document here.
function blobs(root, entries) {
  const data = git(root, ['cat-file', '--batch'], entries.map(([, item]) => item.oid + '\n').join(''))
  const result = new Map()
  let pos = 0
  for (const [name, item] of entries) {
    const end = data.indexOf(10, pos)
    const [oid, type, length] = data.toString('ascii', pos, end).split(' ')
    if (oid !== item.oid || type !== 'blob' || !/^\d+$/.test(length)) throw new Error(`无法读取索引 ${name}`)
    pos = end + 1
    result.set(name, data.subarray(pos, pos + Number(length)))
    pos += Number(length) + 1
  }
  if (pos !== data.length) throw new Error('索引内容不完整')
  return result
}

function check(root, stateOrCallback) {
  const file = exclusionFile(root)
  const index = indexView(root)
  const staged = new Set(nul(git(root, ['diff', '--cached', '--no-renames', '--no-ext-diff',
    '--ita-invisible-in-index', '--name-only', '-z'])))
  const head = headView(root)
  const sources = new Map()
  const read = []
  for (const [name, item] of index) {
    if (!item) throw new Error(`索引存在冲突 ${name}`)
    if (/(?:^|\/)\.local-r2-[0-9a-f-]+\.tmp$/.test(name) || /^(?:_config\.r2\.local|_multiconfig)\.ya?ml$/i.test(name) ||
        /(?:^|\/)(?:\.env(?:\..*)?|.*credentials?(?:[._ -].*)?|exclusions\.json|journal\.json)$/i.test(name)) {
      throw new Error(`索引包含本机配置、凭据或状态文件 ${name}`)
    }
    if (!head.has(name) && !staged.has(name)) continue // intent-to-add has no commit content
    const source = name.startsWith('source/')
    const document = source && /\.(?:md|markdown)$/i.test(name)
    const config = name === '_config.yml'
    if (!/^100(?:644|755)$/.test(item.mode)) {
      if (document || config) throw new Error(`索引不是普通文件 ${name}`)
      continue
    }
    if (source) sources.set(name, null)
    if (config || document || (staged.has(name) && /\.(?:ya?ml|json|txt|ini|env|conf)$/i.test(name))) {
      read.push([name, item])
    }
  }
  const content = blobs(root, read)
  for (const [name, bytes] of content) {
    if (sources.has(name) && /\.(?:md|markdown)$/i.test(name)) sources.set(name, bytes)
    if (/^\s*["']?(?:R2_|AWS_)?(?:ACCOUNT_ID|ACCESS_KEY_ID|SECRET_ACCESS_KEY)["']?\s*[:=]\s*["']?[\da-f]{32,64}\b/im.test(bytes.toString())) {
      throw new Error(`索引可能包含 R2 凭据 ${name}`)
    }
  }
  let config
  try {
    config = require('yaml').parse(decode(content.get('_config.yml') ?? Buffer.alloc(0)),
      { merge: true, logLevel: 'error' }) || {}
  } catch { throw new Error('索引中的 _config.yml 无法解析') }
  if (config.local_r2?.enable === true) throw new Error('索引中的 _config.yml 开启了 local_r2')
  if (Object.keys(config.local_r2 ?? {}).some(key => /^(?:account_id|access_key_id|secret_access_key|credentials_file)$/i.test(key))) {
    throw new Error('索引中的 _config.yml 不允许写入 R2 凭据或私有文件路径')
  }
  const state = typeof stateOrCallback === 'function' ? stateOrCallback(config) : stateOrCallback
  const current = readExclude(file)
  const local = ledger(state, current)
  for (const name of [...current.entries.keys(), ...local.records.map(relative)]) {
    if (index.has(name)) throw new Error(`索引包含已保护原件 ${name}`)
  }
  const result = require('./plan.cjs').scan(root, config, sources)
  if (JSON.stringify([...index]) !== JSON.stringify([...indexView(root)])) throw new Error('检查期间索引已变化')
  return result
}

module.exports = { gitInfo, preflight, protect, verify, release, check, unprotected }
