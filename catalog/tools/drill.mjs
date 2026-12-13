import assert from 'node:assert/strict'
import fs from 'node:fs'
import { execFileSync } from 'node:child_process'
import { root, read, sha } from './data.mjs'

// Exercise release failure and rollback against disposable copies. No Excel or imported candidates.
fs.mkdirSync(root + '.work', { recursive: true })
const temp = fs.mkdtempSync(root + '.work/drill-') + '/'
const local = temp + 'catalog/',
  live = temp + 'source/motherboard/'
fs.mkdirSync(local)
for (const k of ['tools', 'src', 'templates', 'platforms', 'package.json', 'release.json', 'tsconfig.json'])
  fs.cpSync(root + k, local + k, { recursive: true })
fs.symlinkSync(root + 'node_modules', local + 'node_modules', 'dir')
fs.cpSync(root + '../source/motherboard', live, { recursive: true })
const manifest = () => JSON.parse(fs.readFileSync(local + 'release.json'))
const run = (...args) =>
  execFileSync(process.execPath, ['tools/release.mjs', ...args], { cwd: local, stdio: 'pipe' })
const rel = (mode) => run('--platform', 'lga1700', '--media', mode)
const check = () => run('--check')
const find = (ext) => Object.keys(manifest().current).find((k) => k.endsWith(ext))
const backup = sha(fs.readFileSync(local + 'release.json'))
try {
  check()
  for (const ext of ['.js', '.json']) {
    const name = live + find(ext)
    fs.renameSync(name, temp + 'missing')
    assert.throws(check, /快照文件缺失/)
    assert.throws(() => rel('off'), /快照文件缺失/)
    assert.equal(sha(fs.readFileSync(local + 'release.json')), backup)
    fs.renameSync(temp + 'missing', name)
  }
  check()
  rel('off')
  const text = find('.json')
  rel('approved')
  assert(find('.webp'))
  const path = local + 'platforms/lga1700/media.json'
  const m = JSON.parse(fs.readFileSync(path))
  // Remove one shared and one unique reference. Preserve any files still in use.
  const uses = (v) => m.items.filter((other) => other.large.file === v.large.file).length
  function withdraw(shared) {
    const index = m.items.findIndex((v) => (uses(v) > 1) === shared)
    assert(index >= 0)
    const [item] = m.items.splice(index, 1)
    const { ref, file, original } = item
    m.omitted.push({ ref, file, original, reason: '撤回演练' })
    return item
  }
  const removed = withdraw(false)
  const shared = withdraw(true)
  fs.writeFileSync(path, JSON.stringify(m))
  rel('approved')
  for (const p of [removed.thumb, removed.large]) {
    assert(!fs.existsSync(live + 'static/images/' + p.file))
    assert(!JSON.stringify(manifest()).includes(p.file))
  }
  for (const p of [shared.thumb, shared.large]) assert(fs.existsSync(live + 'static/images/' + p.file))
  const tool = local + 'tools/release.mjs'
  const program = fs.readFileSync(tool, 'utf8')
  assert(program.includes('600000000'))
  fs.writeFileSync(tool, program.replace('600000000', '1'))
  assert.throws(check, /图集超限/)
  fs.writeFileSync(tool, program)
  rel('off')
  assert.equal(find('.json'), text)
  assert(!JSON.stringify(manifest()).includes('.webp'))
  check()
  assert.equal(sha(fs.readFileSync(root + 'release.json')), backup)
  console.log('缺模块、缺数据、单图撤回、图集超限及无图回退均通过', read('release').modes)
} finally {
  fs.rmSync(temp, { recursive: true, force: true })
}
