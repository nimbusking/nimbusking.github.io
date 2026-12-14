'use strict'
const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const { fixture, repo } = require('./fixture.cjs')

test('A1 A2 strict switch, missing override, CI priority, broken implementation fails locally', t => {
  const { hexo, write, run, read } = fixture(t)
  const yaml = read('_config.yml').replaceAll('\r', '')
  const cli = [repo + '/tools/local-r2/cli.cjs', 'local']
  assert.match(run(process.execPath, cli, {}, false), /_config.r2.local.yml/)
  for (const value of [null, '', 'false', '1', '"true"', '[]']) {
    write('_config.yml', value === null ? yaml.split('local_r2:')[0] : yaml.replace('local_r2:\n  enable: false', 'local_r2:\n  enable: ' + value))
    assert.doesNotMatch(hexo(['generate']), /Script load failed|Cannot find module/)
  }
  write('_config.yml', yaml)
  write('_config.r2.local.yml', 'local_r2:\n  enable: true\n')
  assert.match(run(process.execPath, cli, {}, false), /run\.cjs/)
  write('_config.yml', yaml.replace('local_r2:\n  enable: false','local_r2:\n  enable: true'))
  for (const key of ['CI', 'GITHUB_ACTIONS']) hexo(['g'], { [key]: 'false' })
  for (const cmd of ['g','gen','generate','GEN']) assert.match(hexo([cmd], {}, false), /run\.cjs/)
})

test('A3 real CLI and aliases, draft/help/watch/deploy/safe boundaries', t => {
  const { hexo, write, read } = fixture(t)
  write('_config.yml', read('_config.yml').replace(/local_r2:\s+enable: false/, 'local_r2:\n  enable: true'))
  for (const args of [['g','--help'],['de','-h'],['g','--draft'],['gen','--drafts'],['clean']]) hexo(args)
  for (const args of [['d'],['de'],['gen','-d'],['g','--watch','--deploy']])
    assert.match(hexo(args, {}, false), /禁止直接部署/)
  // Stop long-lived commands after all initialization filters, before the CLI dispatches.
  write('scripts/stop.js', "hexo.extend.filter.register('after_init', () => { throw Error('preview stopped') }, 100)")
  for (const args of [['s'],['server'],['g','-w'],['gen','--watch'],['new','title']])
    assert.match(hexo(args, {}, false), /preview stopped/)
  assert.doesNotMatch(fs.readFileSync(repo + '/scripts/local-r2.js', 'utf8'), /require\(.+\)[\s\S]+register\(/)
  assert.doesNotMatch(hexo(['g','--safe']), /run\.cjs|preview stopped/)
})

test('A1 configuration rejects target drift, secret fields, aliasing and invalid limits', () => {
  const { readSite, validate } = require('./config.cjs')
  const site = readSite(repo, false)
  assert.equal(validate(site).enable, false)
  for (const settings of [
    { public_base: 'https://img.nimbusk.cc:443/' }, { bucket: 'other' }, { image_prefix: 'mb/full/' },
    { download_prefix: 'files/v1/' }, { access_key_id_env: 'R2_ACCOUNT_ID' }, { credentials_file_env: './file' },
    { account_id: 'not permitted' }, { request_timeout_ms: 999 }, { request_timeout_ms: 60001 },
    { image_max_mib: 33 }, { download_max_mib: 65 }, { concurrency: '2' }, { max_attempts: 0 }
  ]) assert.throws(() => validate({ ...site, local_r2: { ...site.local_r2, ...settings } }))
})
