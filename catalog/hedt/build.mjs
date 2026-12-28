// node hedt/build.mjs          生成 source/hedt/
// node hedt/build.mjs --check  重建并逐字节比对，不写文件
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { gzipSync } from 'node:zlib'
import { build } from 'vite'
import vue from '@vitejs/plugin-vue'
import { here, sha, pageData } from './data.mjs'
import { info } from './src/platforms.ts'

const site = path.resolve(here, '../../source/hedt') + '/'
const shared = path.resolve(here, '../src') + '/'
// 共用组件引用的引擎和平台配置换成 HEDT 自己的，主流平台的源文件不动。
const swap = {
  name: 'hedt-engine', enforce: 'pre',
  resolveId(source, importer) {
    if (importer?.split('?')[0].startsWith(shared) && ['./catalog.ts', './platforms.ts'].includes(source))
      return here + 'src/' + source.slice(2)
  },
  // 本页有第三方网站转载的厂商宣传图，来源写在页首和图注里。
  transform(code, id) {
    if (id !== shared + 'App.vue') return
    assert(code.includes('图片来自厂商官网，'), '图片说明的原文已变')
    return { code: code.replace('图片来自厂商官网，', ''), map: null }
  },
}
export async function render() {
  const files = {}
  const { output } = await build({
    configFile: false, root: here, base: '/hedt/static/', logLevel: 'warn', publicDir: false, plugins: [swap, vue()],
    build: { write: false, target: 'es2020', rollupOptions: { input: here + 'src/main.ts' } },
  })
  const js = output.find((o) => o.type === 'chunk' && o.isEntry), css = output.find((o) => o.fileName.endsWith('.css'))
  assert(output.length === 2 && js && css, '构建产物应只有一个脚本和一个样式')
  const used = Object.keys(js.modules)
  assert(!used.some((m) => m.startsWith(shared + 'catalog.ts') || m.startsWith(shared + 'platforms.ts')), '混入了主流平台的引擎')
  files['static/' + js.fileName] = js.code
  files['static/' + css.fileName] = css.source
  files['static/assets/vue-license.txt'] = fs.readFileSync(here + '../node_modules/vue/LICENSE')
  for (const [slug, p] of Object.entries(info)) {
    const json = JSON.stringify(pageData(slug))
    assert(gzipSync(json).length < 400000, '页面数据过大 ' + slug)
    const name = 'static/data/' + slug + '.' + sha(json).slice(0, 16) + '.json'
    files[name] = json
    files[slug + '/index.md'] = `---
title: ${p.name} 主板参数查询
layout: page
header: false
comments: false
toc: false
date: 2026-12-27
description: 筛选 ${p.name} 主板，查看内存通道、PCIe 拆分、接口和远程管理，最多对比四款规格。
---

{% raw %}
<link rel="stylesheet" href="/hedt/static/${css.fileName}">
<div id="mb-catalog" data-platform="${slug}" data-src="/hedt/${name}">
  ${p.name} 主板参数查询 · 参数取自各厂商官网与手册；图片取自官网、手册，部分为第三方网站转载的厂商宣传图，已在图注注明，整理于 ${p.asOf}。
  <p>搜索、筛选与对比需要启用 JavaScript。长时间没有响应请刷新或<a href="/motherboard/">返回平台目录</a>。</p>
</div>
<script type="module" src="/hedt/static/${js.fileName}"></script>
{% endraw %}
`
  }
  // 页尾面包屑和手输网址会到这里。
  files['index.md'] = `---
title: 发烧 / 工作站平台
layout: page
comments: false
toc: false
date: 2026-12-27
---

${Object.entries(info).map(([slug, p]) => `- [${p.name}](/hedt/${slug}/)，${p.cpu}`).join('\n')}

[返回主板数据库](/motherboard/#hedt)
`
  for (const i of JSON.parse(fs.readFileSync(here + 'media.json', 'utf8'))) {
    const name = 'static/images/' + i.thumb.file
    files[name] ??= fs.readFileSync(site + name)
    assert(sha(files[name]) === i.thumb.sha256 && i.thumb.file === i.thumb.sha256.slice(0, 24) + '.webp', '缩略图不符 ' + i.id)
  }
  return files
}
const scan = () => !fs.existsSync(site) ? [] : fs.readdirSync(site, { recursive: true, withFileTypes: true })
  .filter((f) => !f.isDirectory()).map((f) => path.relative(site, path.join(f.parentPath, f.name)))

if (import.meta.main) {
  const files = await render()
  if (process.argv.includes('--check')) {
    assert.deepEqual(scan().sort(), Object.keys(files).sort(), '文件清单不符，请重新构建')
    for (const [k, v] of Object.entries(files)) assert(Buffer.from(v).equals(fs.readFileSync(site + k)), '内容不符 ' + k)
  } else {
    for (const k of scan()) if (!Object.hasOwn(files, k)) fs.unlinkSync(site + k)
    for (const [k, v] of Object.entries(files)) {
      fs.mkdirSync(path.dirname(site + k), { recursive: true })
      fs.writeFileSync(site + k, v)
    }
  }
  console.log(Object.keys(files).length, '个文件', Math.round(Object.values(files).reduce((n, v) => n + Buffer.byteLength(v), 0) / 1024), 'KB')
}
