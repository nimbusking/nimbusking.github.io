'use strict'
const fs = require('node:fs')
const path = require('node:path')
const { spawnSync } = require('node:child_process')

async function main([command, ...args]) {
  const root = fs.realpathSync(process.cwd())
  if (command === 'local') {
    const names = ['_config.yml', '_config.r2.local.yml']
    for (const name of names) {
      if (!fs.lstatSync(name, { throwIfNoEntry: false })?.isFile()) throw new Error('需要普通配置文件 ' + name)
    }
    const result = spawnSync(process.execPath, [path.join(root, 'node_modules/hexo/bin/hexo'),
      'generate', '--config', names.join(',')], { stdio: 'inherit' })
    process.exitCode = result.status ?? 1
    return
  }
  if ((process.env.CI || process.env.GITHUB_ACTIONS) && !['plan','check'].includes(command))
    throw new Error('CI 禁止此操作')
  await require('./commands.cjs').execute(command, root, args)
}

main(process.argv.slice(2)).catch(error => {
  console.error('local-r2:', error.message)
  process.exitCode = 1
})
