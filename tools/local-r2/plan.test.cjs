'use strict'

const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')
const { crc32 } = require('node:zlib')
const { scan, readSafe } = require('./plan.cjs')
const { parse } = require('./parser.cjs')
const { checkFormat } = require('./formats.cjs')

const repo = path.resolve(__dirname, '../..')
const gif = Buffer.from('R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==', 'base64')
const pdf = Buffer.from('%PDF-1.4\n1 0 obj\n<< /Type /Catalog >>\nendobj\n%%EOF\n')
const post = 'source/_posts/demo.md'
const image = 'source/_posts/demo/图.gif'
const content = (body, meta = 'abbrlink: deadfee') => '---\ntitle: 文\n' + meta + '\n---\n' + body

function site(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'r2-plan-'))
  t.after(() => fs.rmSync(root, { recursive: true, force: true }))
  function write(file, bytes) {
    fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true })
    fs.writeFileSync(path.join(root, file), bytes)
  }
  return { root, write }
}

test('A4 文章 ID、别名、共享原件与页面 assets 仅发现有效引用', t => {
  const { root, write } = site(t)
  write(post, content(['deadfee/图.gif', './deadfee/图.gif', '/post/deadfee/图.gif',
    '图.gif', './图.gif', './demo/图.gif', 'demo/图.gif', '/uploads/图.gif',
    'https://example.org/图.gif', '//other/图.gif', '/avatars/avatar.png', '/motherboard/keep.png',
    '/images/avatar.png', 'data:image/png;base64,AA'].map(url => '![](' + url + ')').join('\n')))
  write(image, gif)
  write('source/_posts/demo/unused.gif', 'bad')
  write('source/_posts/new.md', content('![](./new/图.gif)', 'tags: new'))
  write('source/_posts/new/图.gif', gif)
  write('source/_posts/other.md', content('![](deadf00d/图.gif)', 'abbrlink: deadf00d'))
  write('source/_posts/other/图.gif', gif)
  write('source/uploads/图.gif', gif)
  write('source/about/index.md', '[file](./assets/文.pdf#page=1)\n![](/uploads/图.gif)')
  write('source/about/assets/文.pdf', pdf)
  for (const dir of ['_drafts', 'motherboard', 'avatars', '_data', '.hidden', 'ignored']) {
    write('source/' + dir + '/x.md', '![](/uploads/missing.gif)')
  }
  for (const flag of ['private: true', 'password: yes', 'published: false', 'encrypted: true', 'date: 2099-01-01']) {
    write('source/_posts/' + flag.split(':')[0] + '.md', content('![](missing.gif)', flag + '\ncover: {url: missing.gif}'))
  }
  const config = { future: false, timezone: 'Asia/Shanghai', exclude: ['ignored/**'] }
  const { scanned, docs, files } = scan(root, config)
  assert.equal(scanned, 4)
  assert.equal(docs.reduce((n, d) => n + d.refs.length, 0), 12)
  assert.equal(files.length, 5)
  assert.equal(files.filter(f => f.mime === 'image/gif').length, 4)
  assert.equal(files.find(f => f.ext === 'pdf').path, 'source/about/assets/文.pdf')
  assert.throws(() => scan(root, { ...config, future: true }), /date\.md/)
})

test('A4 拒绝 ID 与同源引用冲突，远端 URL 不单独产生任务', t => {
  const { root, write } = site(t)
  const other = 'source/_posts/other.md'
  write(post, content('![](deadfee/图.gif)'))
  write(image, gif)
  write(other, content('duplicate'))
  assert.throws(() => scan(root), /abbrlink 重复/)
  write(other, content('![](deadfee/图.gif)', 'abbrlink: 11111111'))
  assert.throws(() => scan(root), /其他文章/)
  write(other, content('![](1234abc/图.gif)', 'tags: new'))
  assert.throws(() => scan(root), /未知/)
  write(other, content('![](https://nimbusk.cc/post/deadfee/%E5%9B%BE.gif)', 'tags: new'))
  assert.throws(() => scan(root), /同源引用/)
  write(post, content('![](https://img.nimbusk.cc/posts/v1/old.gif)'))
  fs.unlinkSync(path.join(root, image))
  assert.deepEqual(scan(root).remote, ['https://img.nimbusk.cc/posts/v1/old.gif'])
  assert.equal(scan(root).files.length, 0)
  write(post, content('![](/uploads/a.gif)'))
  write('source/uploads/a.gif', gif)
  write(other, content('![](//nimbusk.cc/uploads/a.gif)', 'tags: new'))
  assert.throws(() => scan(root), /同源引用/)
  write('source/about/index.md', '![](assets/图.gif)')
  write('source/about/assets/图.gif', gif)
  write(other, content('![](/about/assets/图.gif)', 'tags: new'))
  assert.throws(() => scan(root), /同源引用/)
  write(other, content('none', 'tags: new'))
  write('source/_posts/demo.markdown', content('none', 'tags: new'))
  assert.throws(() => scan(root), /同名目录归属/)
})

test('A5 真实 Redis 图组 7 + 4，工具文章的代码示例不进入计划', t => {
  const { root, write } = site(t)
  const redis = fs.readFileSync(path.join(repo, 'source/_posts/learning-redis.md'), 'utf8')
  const changed = redis.replace(/\{% gp (\d)-\d %\}[\s\S]+?\{% endgp %\}/g,
    (group, n) => group.replace(/https:\/\/img\.nimbusk\.cc[^)]+/g, n + '.gif'))
  write(post, changed)
  for (const n of [7, 4]) write('source/_posts/demo/' + n + '.gif', gif)
  const tools = 'source/_posts/tools-tips.md'
  write(tools, fs.readFileSync(path.join(repo, tools)))
  const { docs } = scan(root)
  assert.equal(docs.length, 1)
  assert.deepEqual(docs[0].refs.map(r => r.url), [...Array(7).fill('7.gif'), ...Array(4).fill('4.gif')])
})

test('A5 引用定义只改一次，嵌套目标独立，受保护区域和未用定义保持字面量', () => {
  const body = [
    '![alt][ID] ![id][] ![id] [![图](图.gif)](a(b).pdf "T")',
    '', '[id]: <图 2.gif> "title"', '[unused]: local.png', '',
    '`![](x.gif)`', '', '    ![](x.gif)', '',
    '~~~md', '{% gp 1 %}', '![](x.gif)', '{% endgp %}', '~~~', '',
    '<!-- ![](x.gif) -->', '{% raw %}![](x.gif){% endraw %}', '{% codeblock %}![](x.gif){% endcodeblock %}',
    ...['pre', 'code', 'script', 'style', 'textarea'].map(name => '<' + name + '><img src=x.gif></' + name + '>')
  ].join('\n')
  assert.deepEqual(parse(body).targets.map(t => t.url), ['图.gif', 'a(b).pdf', '图 2.gif'])
  assert.throws(() => parse('![id] [id]\n\n[id]: foo.gif'), /用途冲突/)
  assert.throws(() => parse('![id]\n\n[id]: foo.gif\n[id]: bar.gif'), /重复/)
  for (const literal of ['<code>![](图.gif)</code>', '{% raw %}![](图.gif){% endraw %}']) {
    assert.deepEqual(parse(literal + ' ![](real.gif)').targets.map(t => t.url), ['real.gif'])
  }
  assert.doesNotThrow(() => parse('{% asset_img https://example.org/a.gif %}'))
})

test('A6 精确核对 BOM、CRLF、YAML、srcset、标题、片段与多字节区间', t => {
  const { root, write } = site(t)
  const raw = ['\uFEFF---', 'title: 文𠮷', 'cover: "图.gif" # comment', "thumbnail: '图.gif'",
    'banner: 图.gif', 'photos: ["图.gif", 图.gif]', 'photo:', '  - 图.gif', 'icon: 图.gif', '---',
    '😄 ![a](<图.gif?v=2#page=3> "留")',
    '', '<picture><source src="图.gif" data-srcset="图.gif 1x, 图.gif 2x">',
    '<img data-src="图.gif" src=图.gif srcset="data:image/gif;base64,ABCD 1x, 图.gif 2x" alt="图.gif">',
    '<a data-target="图.gif" href=图.gif>图.gif</a></picture>', ''].join('\r\n')
  write(post, raw)
  write(image, gif)
  const { docs: [doc] } = scan(root)
  assert.equal(doc.refs.length, 15)
  assert.equal(doc.refs[6].query, '?v=2')
  assert.equal(doc.refs[6].suffix, '?v=2#page=3')
  assert.equal(doc.refs[6].line, 11)
  let edited = doc.bytes
  for (const r of doc.refs.toReversed()) {
    assert.equal(doc.bytes.subarray(r.start, r.end).toString(), '图.gif')
    edited = Buffer.concat([edited.subarray(0, r.start), Buffer.from('P'), edited.subarray(r.end)])
  }
  assert.equal(edited.toString(), raw.replaceAll('图.gif', 'P').replace('icon: P', 'icon: 图.gif')
    .replace('alt="P"', 'alt="图.gif"').replace('>P</a>', '>图.gif</a>'))
})

test('A6 不能精确定位的模板和 YAML 给出行列', () => {
  for (const source of ['{% asset_img 图.gif %}', '{% asset_link 图.pdf %}', '{% asset_path 图.gif %}',
    '<img style="background:url(./图.gif)">', '<img src=a.gif src=b.gif>', '{% custom 图.gif %}',
    content('', 'cover: |\n  图.gif'), content('', 'photos:\n  - >-\n    图.gif'),
    content('', 'photo: &a 图.gif\ncover: *a'),
    content('', '<<: {cover: 图.gif}'), content('', 'photos: [{src: 图.gif}]')]) {
    assert.throws(() => parse(source), /\d+:\d+/)
  }
})

test('A6 abbrlink 把长 URL 写成 YAML 折叠块后仍可识别，无本地任务', t => {
  const { root, write } = site(t)
  const url = 'https://img.nimbusk.cc/posts/v1/' + 'a'.repeat(64) + '.gif'
  const text = content('正文', 'photos:\n  - >-\n    ' + url).replaceAll('\n', '\r\n')
  const [target] = parse(text).targets
  assert.equal(target.kind, 'photos')
  assert.equal(target.url, url)
  assert.equal(text.slice(target.start, target.end), url)
  write(post, text)
  const { remote, docs } = scan(root)
  assert.deepEqual(remote, [url])
  assert.equal(docs.length, 0)
})

test('A7 路径、签名、文件类型与上限错误在离线阶段阻断', t => {
  const { root, write } = site(t)
  write(image, gif)
  for (const target of ['../图.gif', 'a%2Fb.gif', 'a%5cb.gif', '%2e%2e/图.gif', '%252e%252e/图.gif',
    '图.gif?X-Amz-Signature=private', '图.gif?token=private', '图.gif?unknown=private',
    'file:///tmp/图.gif', '图.gif#access_token=private', '图.gif#%0d%0a', 'C:/图.gif',
    '图%00.gif', '图%xx.gif', 'a.exe', 'a.dll', 'credentials.csv', 'missing.gif']) {
    write(post, content('![](' + target + ')'))
    assert.throws(() => scan(root), e => /demo\.md:5:\d+/.test(e.message) && !e.message.includes('private'))
  }
  write(post, content('![](图.gif)'))
  write(image, Buffer.alloc(1024 ** 2 + 1))
  assert.throws(() => scan(root, { local_r2: { image_max_mib: 1 } }), /超限/)
  write(image, pdf)
  assert.throws(() => scan(root), /格式/)
  write(post, Buffer.from([255]))
  assert.throws(() => scan(root), /UTF-8/)
})

test('A7 编码文件名的标点与查询参数独立处理', t => {
  const { root, write } = site(t)
  const name = '!# 图 [1]*?.gif'
  write(post, content('![](' + encodeURIComponent(name) + '?v=3#demo)'))
  write('source/_posts/demo/' + name, gif)
  const { docs: [doc], files: [file] } = scan(root)
  assert.equal(file.path, 'source/_posts/demo/' + name)
  assert.equal(doc.refs[0].suffix, '?v=3#demo')
})

test('A7 不跟随软链接或硬链接，真实路径大小写必须匹配', t => {
  const { root, write } = site(t)
  write(image, gif)
  fs.symlinkSync(path.join(root, image), path.join(root, 'link.gif'))
  fs.symlinkSync(path.join(root, 'source'), path.join(root, 'alias'))
  for (const name of ['link.gif', 'alias/_posts/demo/图.gif', 'source/_posts/demo/图.GIF']) {
    assert.throws(() => readSafe(root, name))
  }
  fs.linkSync(path.join(root, image), path.join(root, 'hard.gif'))
  assert.throws(() => readSafe(root, image), /链接/)
})

test('A7 有界容器检查拒绝伪装、截断、错误格式和无效文本', () => {
  const jpg = fs.readFileSync(path.join(repo, 'source/avatars/admin-avatar.jpg'))
  const png = fs.readFileSync(path.join(repo, 'source/images/favicon-16x16-next.png'))
  const webp = Buffer.from('UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA', 'base64')
  const zip = Buffer.alloc(22)
  zip.write('PK\x05\x06', 'latin1')
  const seven = Buffer.alloc(32)
  seven.write('7z\xbc\xaf\x27\x1c\x00\x04', 'latin1')
  seven.writeUInt32LE(crc32(seven.subarray(12)), 8)
  for (const [ext, bytes] of Object.entries({ jpg, png, gif, webp, pdf, zip, '7z': seven })) {
    assert.equal(checkFormat(bytes, ext).ext, ext)
    assert.throws(() => checkFormat(bytes.subarray(0, bytes.length - 6), ext), /格式/)
  }
  assert.equal(checkFormat(jpg, 'jpeg').ext, 'jpg')
  assert.equal(checkFormat(Buffer.from('key,value\n一,1'), 'csv').mime, 'application/octet-stream')
  for (const ext of ['xmind', 'mmap']) assert.throws(() => checkFormat(zip, ext), /格式/)
  for (const bad of ['<html>error,0</html>', 'MZ,a', '#!/bin/sh\na,b', 'not,a\0csv']) {
    assert.throws(() => checkFormat(Buffer.from(bad), 'csv'), /格式/)
  }
})

test('A7 XMind 和 MMAP 只检查有界目录与本地条目，不解压', () => {
  function container(entry) {
    const name = Buffer.from(entry)
    const local = Buffer.alloc(30)
    local.write('PK\x03\x04', 'latin1')
    local.writeUInt16LE(name.length, 26)
    const central = Buffer.alloc(46)
    central.write('PK\x01\x02', 'latin1')
    central.writeUInt16LE(name.length, 28)
    const end = Buffer.alloc(22)
    end.write('PK\x05\x06', 'latin1')
    end.writeUInt16LE(1, 8)
    end.writeUInt16LE(1, 10)
    end.writeUInt32LE(central.length + name.length, 12)
    end.writeUInt32LE(local.length + name.length, 16)
    return Buffer.concat([local, name, central, name, end])
  }
  for (const [name, ext] of [['content.json', 'xmind'], ['content.xml', 'xmind'], ['Document.xml', 'mmap']]) {
    const data = container(name)
    assert.equal(checkFormat(data, ext).ext, ext)
    assert.equal(checkFormat(data, 'zip').ext, 'zip')
    data[30] ^= 1
    assert.throws(() => checkFormat(data, ext), /格式/)
  }
})
