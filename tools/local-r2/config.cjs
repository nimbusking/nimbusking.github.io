'use strict'
const fs = require('node:fs')
const path = require('node:path')
const { ensure, sha } = require('./state.cjs')

const destination = {
  bucket: 'nimbusk-media', public_base: 'https://img.nimbusk.cc/',
  image_prefix: 'posts/v1/', download_prefix: 'files/v2/'
}
const limits = {
  image_max_mib: [1,32], download_max_mib: [1,64], concurrency: [1,4],
  request_timeout_ms: [1000,60000], max_attempts: [1,4]
}
const variableKeys = ['account_id_env','access_key_id_env','secret_access_key_env','credentials_file_env','state_dir_env']

function validate(site) {
  const config = site.local_r2
  ensure(site.source_dir === 'source' && config && typeof config === 'object', '需要 source/ 与根 local_r2 配置')
  ensure(Object.entries(destination).every(([k,v]) => config[k] === v), '目标不在核准的 R2 组合内')
  for (const [k,[lo,hi]] of Object.entries(limits)) {
    ensure(Number.isInteger(config[k]) && config[k] >= lo && config[k] <= hi, k + ' 超出允许的整数范围')
  }
  const names = variableKeys.map(k => config[k])
  ensure(new Set(names).size === names.length && names.every(v => typeof v === 'string' && /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(v)),
    '请指定不同的环境变量名')
  const keys = new Set(['enable', ...Object.keys(destination), ...Object.keys(limits), ...variableKeys])
  ensure(Object.keys(config).every(k => keys.has(k)), 'local_r2 含未定义字段，禁止在配置中填写凭据')
  return { ...config }
}

function readSite(root, local) {
  const read = name => {
    try { return require('yaml').parse(fs.readFileSync(path.join(root, name), 'utf8')) }
    catch { throw new Error('无法读取配置 ' + name) }
  }
  const site = read('_config.yml')
  if (local && fs.existsSync(path.join(root, '_config.r2.local.yml'))) {
    const override = read('_config.r2.local.yml')
    const config = { ...site.local_r2, ...override?.local_r2 }
    Object.assign(site, override, { local_r2: config })
  }
  return site
}

// Include both inputs to Hexo's merge. The generated file alone misses an edit during upload.
function fingerprint(hexo, root) {
  const files = (hexo.env.args.config || '_config.yml').split(',').map(s => path.resolve(root, s.trim()))
  const inputs = [...new Set(files.concat(hexo.config_path))].map(file => sha(fs.readFileSync(file)))
  return sha(JSON.stringify([inputs, validate(hexo.config), hexo.config.abbrlink]))
}

module.exports = { validate, readSite, fingerprint }
