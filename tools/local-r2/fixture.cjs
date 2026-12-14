'use strict'
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const { spawnSync } = require('node:child_process')
const repo = path.resolve(__dirname, '../..')

function fixture(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hexo-r2-test-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  const root = path.join(dir, 'site')
  const env = { HOME: dir, PATH: process.env.PATH, HEXO_R2_STATE_DIR: path.join(dir, 'state') }
  function write(name, data) {
    const file = path.join(root, name)
    fs.mkdirSync(path.dirname(file), { recursive: true })
    fs.writeFileSync(file, data)
  }
  function run(command, args, extra, success = true) {
    const result = spawnSync(command, args, { cwd: root, env: { ...env, ...extra }, encoding: 'utf8', timeout: 45000 })
    const output = result.stdout + result.stderr
    if (result.error || result.signal || (result.status === 0) !== success)
      throw new Error([args, result.status, result.error, result.signal, output.slice(-3000)].join('\n'))
    return output
  }
  const git = (...args) => run('git', args).trim()
  const hexo = (args, ...opts) => run(process.execPath, [path.join(repo, 'node_modules/hexo/bin/hexo'), ...args], ...opts)
  write('source/_posts/a.md', '---\ntitle: A\nabbrlink: deadf00d\n---\nA\n')
  for (const name of ['package.json', '_config.yml', '_config.next.yml', '.gitignore', 'scripts'])
    fs.cpSync(path.join(repo, name), path.join(root, name), { recursive: true })
  fs.symlinkSync(path.join(repo, 'node_modules'), path.join(root, 'node_modules'), 'dir')
  git('init', '-q', '-b', 'main')
  git('config', 'user.name', 'Fixture')
  git('config', 'user.email', 'fixture@example.invalid')
  fs.appendFileSync(path.join(root, '.git/info/exclude'), '\n/node_modules\n')
  git('add', '-A')
  git('commit', '-qm', 'Initial')
  return { root, dir, env, write, run, git, hexo, read: name => fs.readFileSync(path.join(root, name), 'utf8') }
}

module.exports = { fixture, repo }
