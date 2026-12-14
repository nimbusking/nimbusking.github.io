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
{{entries}}
  </div>
  <p class="mb-guide"><strong>核对规格时</strong>，请留意主板修订号和插槽共享说明，以厂商手册为准。收藏和偏好仅保存在本机浏览器。</p>
</div>
{% endraw %}
