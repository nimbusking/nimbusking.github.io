// Test-only preload for disposable CLI fixtures. No hook or environment override in production.
'use strict'
const fs = require('node:fs')
const path = require('node:path')
const { randomBytes } = require('node:crypto')
const dir = process.env.FIXTURE_STORE
if (!dir || !fs.statSync(dir).isDirectory()) throw new Error('Missing isolated store')
const storage = require(path.resolve('tools/local-r2/storage.cjs'))
const { transfer } = storage
const phase = process.env.FIXTURE_FAULT
const kill = point => {
  if (phase === point) process.kill(process.pid, 'SIGKILL')
}
const env = {
  R2_ACCOUNT_ID: randomBytes(16).toString('hex'), R2_ACCESS_KEY_ID: randomBytes(16).toString('hex'),
  R2_SECRET_ACCESS_KEY: randomBytes(32).toString('hex')
}

async function request({ url, method, body, headers }) {
  const parsed = new URL(url)
  const pub = parsed.hostname === 'img.nimbusk.cc'
  const key = parsed.pathname.replace(/^\/(nimbusk-media\/)?/, '')
  const file = path.join(dir, key.replaceAll('/', '-'))
  fs.appendFileSync(path.join(dir, 'calls'), [pub ? 'public' : 'api', method, key, headers['if-none-match'] || '-'].join(' ') + '\n')
  if (method === 'PUT') {
    if (pub || headers['if-none-match'] !== '*' || fs.existsSync(file)) throw Error('unsafe write')
    const response = {}
    for (const name of ['content-length','content-type','cache-control','content-disposition']) response[name] = headers[name]
    fs.writeFileSync(file, JSON.stringify({ headers: response, bytes: body.toString('base64') }), { flag: 'wx' })
    kill('put')
    return { status: 200 }
  }
  if (!fs.existsSync(file)) return { status: 404, body: Buffer.from('<Error><Code>NoSuchKey</Code></Error>') }
  if (pub && phase === 'bad-download' && key.startsWith('files/')) return { status: 403 }
  const data = JSON.parse(fs.readFileSync(file))
  return { status: 200, headers: data.headers, body: Buffer.from(data.bytes, 'base64') }
}

storage.transfer = async (root, config, objects, record) => {
  await transfer(root, config, objects, record, { request, env, sleep: async () => {} })
  kill('verified')
  if (phase === 'config') fs.appendFileSync('_config.yml', '\n# changed\n')
  if (phase === 'source') fs.appendFileSync('source/_posts/a.md', '\nnew edits\n')
  if (phase === 'asset') { const file = 'source/_posts/a/a.gif'; const b = fs.readFileSync(file); b[13]++; fs.writeFileSync(file, b) }
  if (phase === 'index') require('node:child_process').execFileSync('git', ['add','source/_posts/a.md'])
}

const rename = fs.renameSync
fs.renameSync = (from, to) => {
  if (to.endsWith('/_posts/a.md')) kill('temp')
  rename(from, to)
  if (to.endsWith('/_posts/a.md')) kill('renamed')
  if (to.endsWith('/journal.json')) {
    const record = JSON.parse(fs.readFileSync(to))
    if (record.phase === 'routes') kill('routes')
    if (record.docs.some(d => d.intent && !d.written)) kill('intent')
    if (record.docs.filter(d => d.written).length === 1) kill('between')
  }
}
const asyncWrite = fs.promises.writeFile
fs.promises.writeFile = async (file, ...args) => {
  if (typeof file === 'string' && file.endsWith('/public/post/deadf00d.html')) kill('output')
  return asyncWrite(file, ...args)
}
// hexo-fs 5（Hexo 8）改用回调式 writeFile
const callbackWrite = fs.writeFile
fs.writeFile = (file, ...args) => {
  if (typeof file === 'string' && file.endsWith('/public/post/deadf00d.html')) kill('output')
  return callbackWrite(file, ...args)
}
const write = fs.writeFileSync
fs.writeFileSync = (file, ...args) => {
  const result = write(file, ...args)
  if (typeof file === 'string' && file.endsWith('/_posts/b.md')) kill('abbrlink')
  return result
}
