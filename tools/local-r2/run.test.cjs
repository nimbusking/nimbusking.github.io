'use strict'
const test = require('node:test')
const assert = require('node:assert/strict')
const path = require('node:path')
const fs = require('node:fs')
const { spawnSync } = require('node:child_process')
const { fixture, repo } = require('./fixture.cjs')
const { sha } = require('./state.cjs')
const gif = Buffer.from('R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==', 'base64')
const other = Buffer.from(gif)
other[13] = 112
const image = 'https://img.nimbusk.cc/posts/v1/' + sha(gif) + '.gif'
const post = 'source/_posts/a.md'
const asset = 'source/_posts/a/a.gif'
const article = '\uFEFF---\r\ntitle: A\r\nabbrlink: deadf00d\r\ncover: "a.gif" # keep\r\n---\r\n图😀 ![A](deadf00d/a.gif?v=2#abc "title")\r\n\r\n`![A](a.gif)`\r\n'
const second = 'source/_posts/b.md'
const fresh = '\uFEFF---\r\ntitle: New\r\nphotos: [b.gif]\r\n---\r\n![B](b.gif)\r\n'
const page = 'source/about/index.md'
const attachment = 'source/about/assets/文 件.pdf'
const pdf = '%PDF-1.4\n1 0 obj\n<< /Type /Catalog >>\nendobj\n%%EOF\n'
const local = '_config.r2.local.yml'
const generate = ['g','--config','_config.yml,' + local]
const count = (s, regexp) => (s.match(regexp) || []).length

function site(t) {
  const f = fixture(t)
  const { root, dir, env, write, run, read } = f
  const store = path.join(dir, 'store')
  fs.mkdirSync(store)
  for (const p of ['local-r2', 'post-media/downloads.json'])
    fs.cpSync(repo + '/tools/' + p, root + '/tools/' + p, { recursive: true })
  write(local, 'local_r2:\n  enable: true\n')
  write(post, article)
  write(asset, gif)
  write('source/_posts/a/extra.csv', 'unreferenced,1')
  const inject = { FIXTURE_STORE: store, NODE_OPTIONS: '--require=./tools/local-r2/mock.cjs' }
  return Object.assign(f, {
    inject, store,
    index: () => sha(fs.readFileSync(root + '/.git/index')),
    calls: () => fs.existsSync(store + '/calls') ? fs.readFileSync(store + '/calls', 'utf8') : '',
    cli: (args, success = true) => run(process.execPath, ['tools/local-r2/cli.cjs', ...args], {}, success),
    build: (fault = '', success = !fault) => f.hexo(generate, { ...inject, FIXTURE_FAULT: fault }, success),
    crash(point) {
      const result = spawnSync(process.execPath, [repo + '/node_modules/hexo/bin/hexo', ...generate],
        { env: { ...env, ...inject, FIXTURE_FAULT: point }, cwd: root, encoding: 'utf8', timeout: 30000 })
      assert.equal(result.signal, 'SIGKILL', point + '\n' + result.stdout + result.stderr)
    },
    journals: () => fs.readdirSync(env.HEXO_R2_STATE_DIR, { recursive: true })
      .filter(p => p.endsWith('/journal.json')).map(p => JSON.parse(fs.readFileSync(path.join(env.HEXO_R2_STATE_DIR, p)))),
    active: () => fs.readdirSync(env.HEXO_R2_STATE_DIR, { recursive: true }).some(p => p.endsWith('/active.json')),
    newPost: () => { write(second, fresh); write('source/_posts/b/b.gif', gif) },
    page: () => { write(page, '---\ntitle: Intro\n---\n[download](assets/文%20件.pdf#page=2)\n'); write(attachment, pdf) }
  })
}

test('C4 C6 cold/hot CLI, abbrlink, byte ranges, page, backups, index, second device', t => {
  const f = site(t)
  f.page()
  f.hexo(['generate']) // warm database has only short links
  f.newPost()
  const index = f.index()
  assert.match(f.cli(['plan']), /不同对象 2/)
  assert.equal(f.calls(), '')
  assert.equal(fs.existsSync(f.env.HEXO_R2_STATE_DIR), false)
  const output = f.run('npm', ['run','build:local'], f.inject)
  assert.match(output, /完成批次/)
  assert.equal(f.index(), index)
  assert.equal(f.read(post), article.replace('"a.gif"', '"' + image + '"').replace('deadf00d/a.gif', image))
  assert.match(f.read(second), /abbrlink: [a-f0-9]+/)
  assert.match(f.read(page), /files\/v2\/.+\.pdf#page=2/)
  assert.ok(f.read('public/post/deadf00d.html').includes(image + '?v=2#abc'))
  assert.ok(f.read('public/about/index.html').includes('/files/v2/'))
  assert.equal(count(f.calls(), /api PUT/g), 2)
  assert.equal(count(f.calls(), /public GET/g), 3)
  const [run] = f.journals()
  assert.equal(run.phase, 'complete')
  assert.doesNotMatch(JSON.stringify(run), /\?v=|authorization|token|secret/i)
  const calls = f.calls()
  f.write(asset, other)
  f.write(post, f.read(post) + 'more text')
  f.build()
  assert.equal(f.calls(), calls)
  f.git('add', '-A')
  assert.match(f.git('diff','--cached','--name-only'), /extra\.csv/)
  assert.equal(f.git('ls-files', asset, attachment), '')
  f.cli(['check'])
  f.git('commit','-qm','rewritten')
  const device = f.dir + '/device-b'
  f.git('clone','-q',f.root,device)
  fs.symlinkSync(repo + '/node_modules', device + '/node_modules', 'dir')
  const build = (extra = {}) => {
    const r = spawnSync(process.execPath, [repo + '/node_modules/hexo/bin/hexo','generate'], {
      cwd: device, env: { HOME: f.dir, PATH: f.env.PATH, ...extra }, encoding: 'utf8', timeout: 30000 })
    assert.equal(r.status, 0, r.stdout + r.stderr)
  }
  build()
  assert.ok(fs.readFileSync(device + '/public/post/deadf00d.html', 'utf8').includes(image))
  assert.equal(fs.existsSync(device + '/' + asset), false)
  fs.writeFileSync(device + '/' + post, f.read(post).replace(image + '?v=2', 'deadf00d/a.gif?v=2'))
  fs.writeFileSync(device + '/' + asset, other)
  fs.writeFileSync(device + '/_config.yml', f.read('_config.yml').replace(/local_r2:\s+enable: false/, 'local_r2:\n  enable: true'))
  build(f.inject)
  assert.ok(fs.readFileSync(device + '/' + post, 'utf8').includes(sha(other)))
  assert.equal(fs.readFileSync(device + '/' + second, 'utf8'), f.read(second))
  assert.equal(count(f.calls(), /api PUT/g), 3)
})

test('B6 C4 failure blocks entire batch, retry follows current sources only', t => {
  const f = site(t)
  f.page()
  f.write('source/_posts/d.md', '---\ntitle: D\nabbrlink: 1234abc\n---\n![](d.gif)')
  f.write('source/_posts/d/d.gif', other)
  const before = f.index()
  assert.match(f.build('bad-download'), /核验/)
  assert.equal(f.index(), before)
  assert.equal(f.read(post), article)
  assert.equal(f.git('check-ignore',asset), asset)
  f.write(page, '---\ntitle: Intro\n---\n')
  f.write('source/_posts/c.md', '---\ntitle: C\nabbrlink: 123abcd\n---\n[doc](x.csv)')
  f.write('source/_posts/c/x.csv', 'ok,yes\n')
  const old = f.calls()
  assert.equal(count(old, /api PUT/g), 3)
  f.build()
  const added = f.calls().slice(old.length)
  assert.doesNotMatch(added, /\.pdf/)
  assert.equal(count(added, /api PUT/g), 1)
  assert.equal(count(added, /public GET/g), 4)
})

test('C5 source, same-size original, index and config conflict stop before rewriting', t => {
  for (const fault of ['source','asset','config','index']) {
    const f = site(t)
    const before = f.index()
    assert.match(f.build(fault), /并发修改|配置已变化|已暂存/)
    assert.equal(f.read(post), article + (fault === 'source' ? '\nnew edits\n' : ''))
    if (fault !== 'index') assert.equal(before, f.index())
    assert.equal(f.journals()[0].docs[0].intent, undefined)
  }
})

test('C4 C5 interruption at PUT, verification, intent, temp, rename, routes and ID', t => {
  for (const point of ['put','verified','intent','temp','renamed','routes','output','abbrlink']) {
    const f = site(t)
    if (point === 'abbrlink') f.newPost()
    const before = f.index()
    f.crash(point)
    assert.ok(f.active())
    assert.equal(before, f.index())
    const atCrash = f.read(post)
    const written = ['renamed','routes','output','abbrlink'].includes(point)
    if (written) assert.ok(atCrash.includes(image))
    else assert.equal(atCrash, article)
    const log = f.calls()
    if (point === 'verified') f.write(post, article.split('cover:')[0] + '---\nremoved\n')
    if (point === 'put') {
      const modified = fs.statSync(f.root + '/' + asset).mtime
      f.write(asset, other)
      fs.utimesSync(f.root + '/' + asset, modified, modified)
    }
    f.build()
    if (point === 'verified') assert.equal(log, f.calls())
    else if (point === 'put') assert.ok(f.read(post).includes(sha(other)))
    else {
      assert.equal(count(f.calls(), /api PUT/g), 1)
      if (written) assert.equal(log, f.calls())
      assert.ok(f.read(post).includes(image))
    }
    assert.equal(before, f.index())
    assert.equal(f.active(), false)
    assert.doesNotMatch(f.git('ls-files','--others','--exclude-standard'), /\.local-r2-.*\.tmp/)
    assert.equal(f.git('ls-files',asset), '')
  }
})

test('C5 two documents, edited third version, explicit acknowledgement, and deleted source', t => {
  const f = site(t)
  f.newPost()
  f.crash('between')
  assert.ok(f.read(post).includes(image))
  assert.equal(f.read(second), fresh)
  const edits = f.read(post) + 'author edits'
  f.write(post, edits)
  const calls = f.calls()
  assert.match(f.build('', false), /与写前、写后版本均不符/)
  const [run] = f.journals()
  fs.unlinkSync(f.root + '/' + post)
  assert.match(f.build('', false), /与写前、写后版本均不符/)
  assert.equal(fs.existsSync(f.root + '/' + post), false)
  f.write(post, edits)
  assert.equal(f.calls(), calls)
  f.cli(['restore', run.id, '--keep-current'])
  f.build()
  assert.equal(f.read(post), edits)
  assert.match(f.read(second), /abbrlink:/)
  assert.equal(count(f.calls(), /api PUT/g), 1)
})

test('C6 stale model, route and bad on-disk output never count as success, recover without transfer', t => {
  for (const script of [
    "hexo.extend.filter.register('before_generate', () => { const m = hexo.model('Post').findOne({source:'_posts/a.md'}); m.raw = 'stale'; return m.save() }, 0)",
    "hexo.extend.filter.register('after_generate', () => hexo.route.set('post/deadf00d.html', 'stale'), 30)",
    "hexo.extend.filter.register('before_exit', () => require('node:fs').writeFileSync('public/post/deadf00d.html','stale'), 20)",
    "hexo.extend.filter.register('after_generate', () => { if (require('node:fs').existsSync('public')) return; require('node:fs').writeFileSync('public', 'not a directory') }, 110)"
  ]) {
    const f = site(t)
    f.write('scripts/fail.js', script)
    f.build('', false)
    assert.equal(f.active(), true)
    assert.ok(f.read(post).includes(image))
    const log = f.calls()
    fs.unlinkSync(f.root + '/scripts/fail.js')
    if (fs.statSync(f.root + '/public', { throwIfNoEntry: false })?.isFile()) fs.unlinkSync(f.root + '/public')
    f.hexo(['clean'])
    f.build()
    assert.equal(f.calls(), log)
    assert.equal(f.active(), false)
  }
})

test('5.4 export, original restore, surgical undo preserving generated ID and selective release', t => {
  const f = site(t)
  f.newPost()
  f.build()
  const [run] = f.journals()
  const before = f.index()
  const current = f.read(second)
  const restore = (...args) => f.cli(['restore',run.id,...args])
  assert.match(restore(), /已导出至/)
  assert.equal(f.read(second), current)
  const file = 'source/_posts/b/b.gif'
  fs.unlinkSync(f.root + '/' + file)
  restore('--original',file)
  assert.deepEqual(fs.readFileSync(f.root + '/' + file), gif)
  restore('--undo',second,'2')
  assert.equal(f.read(second),current.replace('![B](' + image + ')','![B](b.gif)'))
  restore('--release',file)
  assert.equal(f.git('ls-files','--others','--exclude-standard','--',file),file)
  assert.equal(f.git('check-ignore',asset),asset)
  assert.equal(f.index(), before)
})

test('C6 same-millisecond mtime cannot hide a replacement from Hexo', t => {
  const f = site(t)
  f.hexo(['generate'])
  const previous = fs.statSync(f.root + '/' + post).mtime.getTime()
  f.write('same.cjs', `
    const fs = require('node:fs')
    const original = fs.fstatSync
    let adjusted = false
    fs.fstatSync = (fd, ...args) => {
      if (!adjusted && !args.length && original(fd).size > 0 &&
          fs.readlinkSync('/proc/self/fd/' + fd).includes('/source/_posts/.local-r2-')) {
        const date = new Date(${previous})
        fs.futimesSync(fd, date, date)
        adjusted = true
        fs.writeFileSync('collision', 'yes')
      }
      return original(fd, ...args)
    }
  `)
  f.hexo(generate, { ...f.inject, NODE_OPTIONS: f.inject.NODE_OPTIONS + ' --require=./same.cjs' })
  assert.equal(f.read('collision'), 'yes')
  assert.notEqual(fs.statSync(f.root + '/' + post).mtime.getTime(), previous)
  assert.ok(f.read('public/post/deadf00d.html').includes(image + '?v=2#abc'))
})

test('C5 check new author edits immediately before abbrlink, refuse corrupt active journal', t => {
  const f = site(t)
  f.newPost()
  f.write('scripts/interfere.js', `
    hexo.extend.filter.register('before_post_render', data => {
      if (data.source === '_posts/b.md') require('node:fs').appendFileSync(data.full_source, 'author change')
    }, 13)
  `)
  assert.match(f.build('', false), /并发修改/)
  assert.match(f.read(second), /author change$/)
  const log = f.calls()
  const journal = fs.readdirSync(f.env.HEXO_R2_STATE_DIR, { recursive: true }).find(name => name.endsWith('journal.json'))
  fs.writeFileSync(path.join(f.env.HEXO_R2_STATE_DIR, journal), '{}')
  assert.match(f.build('', false), /批次版本或摘要异常/)
  assert.equal(f.calls(), log)
})

test('C6 NexT gp, excerpt, HTML candidates and reference definitions on actual rendered routes', t => {
  const f = site(t)
  f.write(post, [
    '---','title: A','abbrlink: deadf00d','---','![a][fig]','','[fig]: a.gif "title"','',
    '<!-- more -->','','{% gp 2-1 %}','![1](deadf00d/a.gif)','![2](a.gif)','{% endgp %}','','<picture>',
    '<source srcset="data:image/gif;base64,ABC 1x, a.gif 2x"><img data-src="a.gif" src="a.gif">',
    '</picture>',''
  ].join('\n'))
  f.build()
  assert.ok(f.read('public/index.html').includes(image))
  assert.ok(f.read('public/post/deadf00d.html').includes('group-picture'))
  assert.ok(f.read('public/post/deadf00d.html').includes(image + ' 2x'))
  assert.equal(count(f.calls(), /api PUT/g), 1)
})

test('C6 a SIGINT cannot close a pending batch even with valid on-disk routes', t => {
  const f = site(t)
  f.write('scripts/interrupt.js', `
    hexo.extend.filter.register('before_exit', async () => {
      if (process.exitCode !== 130) {
        process.kill(process.pid, 'SIGINT')
        await new Promise(resolve => setTimeout(resolve, 200))
      }
    }, 30)
  `)
  f.build('', false)
  assert.ok(f.active())
  fs.unlinkSync(f.root + '/scripts/interrupt.js')
  const calls = f.calls()
  f.build()
  assert.equal(f.calls(), calls)
})

test('C5 no network on missing credentials, candidates still protected, deleting the last reference clears pending', t => {
  const f = site(t)
  const index = f.index()
  assert.match(f.hexo(generate, {}, false), /凭据缺失/)
  assert.equal(f.git('check-ignore', asset), asset)
  assert.equal(f.read(post), article)
  assert.equal(f.index(), index)
  f.write(post, '---\ntitle: A\nabbrlink: deadf00d\n---\nNo attachment')
  assert.match(f.hexo(generate), /无需联网/)
  assert.equal(f.active(), false)
})

test('C6 a missing occurrence cannot be replaced by a duplicate in another position', t => {
  const f = site(t)
  f.write(post, article + '\n![another](a.gif)\n![second](a.gif)\n')
  f.write('scripts/remove.js', `
    hexo.extend.filter.register('after_post_render', data => {
      data.content = data.content.replace(/<img [^>]*alt="another"[^>]*>/, '')
    }, 80)
  `)
  assert.match(f.build('', false), /渲染正文缺少换链目标/)
  assert.ok(f.active())
})

test('C5 aborted write and changed shared path keep both original versions in side export', t => {
  const f = site(t)
  const shared = 'source/uploads/shared.gif'
  f.write(shared, gif)
  f.write(post, article.replaceAll('deadf00d/a.gif','/uploads/shared.gif'))
  f.write(second, fresh.replaceAll('b.gif','/uploads/shared.gif'))
  f.crash('between')
  f.write(shared, other)
  f.build()
  const run = f.journals().find(r => r.phase === 'complete')
  const output = f.cli(['restore',run.id])
  const dir = output.match(/已导出至 (.+?) 。/)[1]
  for (const bytes of [gif,other]) {
    assert.deepEqual(fs.readFileSync(path.join(dir, 'originals-' + sha(bytes), shared)), bytes)
  }
  assert.match(f.cli(['restore',run.id,'--release',shared], false), /多个版本/)
})
