import test from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { rewrite } from './html.mjs'

const { Parser } = createRequire((process.env.POST_MODULE_ROOT || process.cwd()) + '/package.json')('htmlparser2')
const a = 'post/ab/例 图.png', b = 'post/bb/photo.jpg', c = 'post/ab/a&b.gif'
const full = part => 'https://img.nimbusk.cc/posts/' + part.repeat(64)
const urls = new Map([[a, full('1') + '.png'], [b, full('2') + '.jpg'], [c, full('3') + '.gif']])
const page = 'post/ab.html'
const apply = (html, file = page) => rewrite(html, file, urls, Parser)
const escaped = 'ab/%E4%BE%8B%20%E5%9B%BE.png'

test('只替换图片属性值，保留原始字节、引号、实体、查询串和锚点', () => {
  const input = [
    '<!doctype html>\r\n<!-- <img src="' + escaped + '"> -->',
    '<META CONTENT="https://nimbusk.cc/post/' + escaped + '" property="og:image">',
    "<meta name='twitter:image' content='/post/bb/photo.jpg'>",
    '<meta name="description" content="/post/bb/photo.jpg">',
    '<IMG alt="> ab/例 图.png" DATA-SRC = "  ab/例 图.png?v=4&amp;m=hi#title  " />',
    "<a data-fancybox href='ab/a&amp;b.gif'>ab/a&amp;b.gif</a>",
    '<img src=/post/bb/photo.jpg>',
  ]
  const expected = [...input]
  expected[1] = '<META CONTENT="' + urls.get(a) + '" property="og:image">'
  expected[2] = "<meta name='twitter:image' content='" + urls.get(b) + "'>"
  expected[4] = '<IMG alt="> ab/例 图.png" DATA-SRC = "  ' + urls.get(a) + '?v=4&amp;m=hi#title  " />'
  expected[5] = "<a data-fancybox href='" + urls.get(c) + "'>ab/a&amp;b.gif</a>"
  expected[6] = '<img src=' + urls.get(b) + '>'
  const result = apply(input.join('\r\n'))
  assert.equal(result.html, expected.join('\r\n'))
  assert.deepEqual(result.hits.map(hit => hit.attr), ['content', 'content', 'data-src', 'href', 'src'])
  assert.deepEqual(result.blocked, [])
  assert.deepEqual(apply(result.html), { html: result.html, hits: [], blocked: [], repairs: [] })
})

test('候选图逐 URL 识别，保留描述符、data URL、逗号、空白和未核准地址', () => {
  const build = (pic1, pic2) => '<picture><source srcset="data:image/png;base64,AAAA 1x,  ' +
    pic1 + ' 2x,' + '\t' + pic2 + '?a=1&amp;b=2 3x" data-srcset="' + pic1 +
    ' 320w, missing.png 640w"><img src="/post/ignore.jpg"></picture>'
  const result = apply(build(escaped, '/post/bb/photo.jpg'))
  assert.equal(result.html, build(urls.get(a), urls.get(b)))
  assert.deepEqual(result.hits, [{ path: a, attr: 'srcset' }, { path: b, attr: 'srcset' }, { path: a, attr: 'data-srcset' }])
})

test('代码、文字、脚本、PDF、原有错链、外部域名及双重编码完全不变', () => {
  const html = [
    '<pre><code><img src="/post/bb/photo.jpg"></code></pre>',
    '<script>const s = "<img src=/post/bb/photo.jpg>"</script>',
    '<textarea><img src="/post/bb/photo.jpg"></textarea>',
    '<style>.box { content:"ab/例 图.png" }</style>',
    '<a href="ab/doc.pdf" data-target="/post/ab/doc.pdf">ab/例 图.png</a>',
    '<img src="ab/例%2520图.png"><img data-src="145818e1/set_root_password.jpg">',
    '<img src="//others.example/post/bb/photo.jpg"><img src="/post/bb/Photo.jpg">',
    '<img src="https://nimbusk.cc.evil.test/post/bb/photo.jpg"><img src="bad%zz">',
    '<img src="https://user@nimbusk.cc/post/bb/photo.jpg">',
  ].join('\n')
  assert.deepEqual(apply(html), { html, hits: [], repairs: [], blocked: [] })
})

test('仅在可确认所属文章的首页和分页修正相对图片，作用域不能跨文章', () => {
  const excerpt = (id, path) => '<article><link itemprop="mainEntityOfPage" href="https://nimbusk.cc/post/' +
    id + '.html"><div class="post-body"><img data-src="' + path + '"></div></article>'
  for (const index of ['index.html', 'page/11/index.html']) {
    const result = apply(excerpt('ab', escaped) + excerpt('bb', 'bb/photo.jpg'), index)
    assert.equal(result.html, excerpt('ab', urls.get(a)) + excerpt('bb', urls.get(b)))
    assert.deepEqual(result.repairs, result.hits)
    const untrusted = excerpt('ab', 'bb/photo.jpg') + '<img data-src="' + escaped + '">'
    const untouched = apply(untrusted, index)
    assert.equal(untouched.html, untrusted)
    assert.deepEqual(untouched.blocked.sort(), [a, b].sort())
  }
})

test('不可安全改写时保留该图全部位置，标明受阻的源路径', () => {
  for (const extra of [
    '<a download href="/post/bb/photo.jpg">下载</a>',
    '<img src="/post/bb%2Fphoto.jpg">',
    '<img src="/post/bb/../bb/photo.jpg">',
    '<img src="/post/bb/photo.jpg" src="/post/bb/photo.jpg">',
    '<span style="background-image:url(/post/bb/photo.jpg)"></span>',
  ]) {
    const html = '<img data-src="/post/bb/photo.jpg">' + extra
    assert.deepEqual(apply(html), { html, hits: [], repairs: [], blocked: [b] })
  }
  assert.throws(() => rewrite('<img src="/post/bb/photo.jpg">', page,
    new Map([[b, 'https://other.example/bad']]), Parser), /图片目标未核准/)
})
