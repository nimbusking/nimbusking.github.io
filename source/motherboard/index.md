---
title: 主板数据库
layout: page
comments: false
toc: false
---

{% raw %}
<style>
.mb-directory { text-align: left; overflow-wrap: anywhere; line-height: 1.7; }
.mb-directory .mb-platforms { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr)); gap: 1.25rem; }
.mb-directory section { display: flex; flex-direction: column; min-width: 0; border-top: 1px solid; border-color: color-mix(in srgb, currentColor 45%, transparent); container-type: inline-size; }
.mb-directory header { font-size: 1.15em; font-weight: 600; margin: .85em 0 .5em; }
.mb-directory p { margin: 0 0 1em; }
.mb-directory ul { list-style: none; margin: 0 0 .85em; padding: 0; }
.mb-directory li { display: flex; align-items: baseline; justify-content: space-between; flex-wrap: wrap; gap: 0 .4em; font-size: .96em; padding: .35em 0; }
.mb-directory li span, .mb-directory .mb-version, .mb-directory .mb-guide { font-size: .9em; }
.mb-directory .mb-version { margin: auto 0 0; }
.mb-directory [aria-labelledby="mb-lga1851"] { grid-column: 1 / -1; }
.mb-directory .mb-chipsets { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 8rem), 1fr)); gap: 0 1.5em; }
.mb-directory .mb-guide { border-top: 1px solid; border-color: color-mix(in srgb, currentColor 45%, transparent); margin-top: 1.25rem; padding-top: 1em; }
.mb-directory a { color: inherit; border-bottom: 0; text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: .2em; }
.mb-directory a:hover { text-decoration-thickness: 2px; }
.mb-directory a:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
@container (max-width: 24rem) {
  .mb-directory .mb-cpus li { flex-direction: column; }
}
</style>
<div class="mb-directory">
  <p>按 CPU 选择平台，可筛选、比较 2 至 4 款主板，或导出结果。</p>
  <div class="mb-platforms">
<section aria-labelledby="mb-lga1700"><header role="heading" aria-level="2" id="mb-lga1700"><a href="/motherboard/lga1700/">Intel LGA1700 主板参数查询</a></header><p>Intel 600 / 700 系列，收录 479 款。可按 DDR4、DDR5 筛选。</p><ul><li><a href="/motherboard/lga1700/?v=1&amp;chipset=B760">B760</a><span>125 款</span></li><li><a href="/motherboard/lga1700/?v=1&amp;chipset=Z790">Z790</a><span>111 款</span></li></ul><p class="mb-version">Andyskiwis 整理。<br>原表于 2024-10-09 停更。</p></section>

<section aria-labelledby="mb-am5"><header role="heading" aria-level="2" id="mb-am5"><a href="/motherboard/am5/">AMD AM5 主板参数查询</a></header><p>同款主板的 PCIe 带宽和 M.2 接线可能随 CPU 改变。请按型号选择视图。</p><ul class="mb-cpus"><li><a href="/motherboard/am5/?v=1&amp;cpu=raphael">7000 / 9000 系列</a><span>Raphael · 149 条</span></li><li><a href="/motherboard/am5/?v=1&amp;cpu=phoenix1">8700G、8600G、8700F、8400F</a><span>Phoenix 1 · 95 条</span></li><li><a href="/motherboard/am5/?v=1&amp;cpu=phoenix2">8500G、8300G</a><span>Phoenix 2 · 95 条</span></li></ul><p class="mb-version">Andyskiwis 整理。<br>Raphael 2024-09-16，Phoenix 1 / 2 2024-03-08。</p></section>

<section aria-labelledby="mb-lga1851"><header role="heading" aria-level="2" id="mb-lga1851"><a href="/motherboard/lga1851/">Intel LGA1851 主板参数查询</a></header><p>Intel 800 系列，收录 353 条 DDR5 主板记录，含单列的修订版。 <a href="/motherboard/lga1851/?v=1&amp;gallery=1">浏览主板和后置接口图片</a></p><ul class="mb-chipsets"><li><a href="/motherboard/lga1851/?v=1&amp;chipset=Z890">Z890</a><span>123 条</span></li><li><a href="/motherboard/lga1851/?v=1&amp;chipset=B860">B860</a><span>156 条</span></li><li><a href="/motherboard/lga1851/?v=1&amp;chipset=H810">H810</a><span>59 条</span></li><li><a href="/motherboard/lga1851/?v=1&amp;chipset=Q870">Q870</a><span>6 条</span></li><li><a href="/motherboard/lga1851/?v=1&amp;chipset=W880">W880</a><span>9 条</span></li></ul><p class="mb-version">厂商公开规格与手册<br>整理于 2026-12-14。</p></section>
  </div>
  <p class="mb-guide"><strong>核对规格时</strong>，请留意主板修订号和插槽共享说明，以厂商手册为准。收藏和偏好仅保存在本机浏览器。</p>
</div>
{% endraw %}
