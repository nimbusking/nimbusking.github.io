---
title: 主板数据库
layout: page
comments: true
toc: false
---

{% raw %}
<style>
.mb-directory { --mb-link: #0a58a8; --mb-line: color-mix(in srgb, currentColor 20%, transparent); --mb-dim: color-mix(in srgb, currentColor 78%, transparent); text-align: left; font-size: 15px; line-height: 1.55; overflow-wrap: anywhere; }
@media (prefers-color-scheme: dark) { .mb-directory { --mb-link: #7db8f5; } }
.mb-directory .mb-section { font-weight: 700; margin: 0 0 .9em; font-size: 22px; line-height: 1.4; scroll-margin-top: 80px; }
.mb-directory .mb-section small { margin-left: .5em; font-size: 14px; font-weight: 400; color: var(--mb-dim); }
.mb-directory #hedt { margin-top: 2.2em; }
.mb-directory p { margin: 0 0 1.1em; }
.mb-directory ul, .mb-directory ol { list-style: none; margin: 0; padding: 0; }
.mb-directory a { border: 0; color: var(--mb-link); text-decoration: none; }
.mb-directory a:hover { text-decoration: underline; text-underline-offset: .2em; }
.mb-directory a:focus-visible, .mb-directory input:focus-visible + label { outline: 2px solid var(--mb-link); outline-offset: 2px; }
.mb-directory i { font-style: normal; font-size: .86em; color: var(--mb-dim); }
.mb-directory .mb-dim, .mb-directory .mb-none, .mb-directory .mb-cpus span, .mb-directory .mb-sources { color: var(--mb-dim); font-size: 14px; }
.mb-directory .mb-name { font-size: 20px; font-weight: 700; line-height: 1.35; }
.mb-directory .mb-cpus { font-size: 14px; margin-top: .4em; }
.mb-directory .mb-pics { margin-left: .7em; }
.mb-directory .mb-cpus > * { display: block; }
.mb-directory > input { position: absolute; opacity: 0; width: 1px; height: 1px; margin: 0; }
.mb-directory > label { display: inline-block; margin: 0 1.4em 1.1em 0; padding: .3em 0; border-bottom: 2px solid transparent; cursor: pointer; color: var(--mb-dim); }
.mb-directory > input:checked + label { border-color: var(--mb-link); color: inherit; font-weight: 700; }
.mb-directory > .mb-time, #mb-view-time:checked ~ .mb-table { display: none; }
#mb-view-time:checked ~ .mb-time { display: block; }
.mb-directory table { width: 100%; margin: 0; border: 0; border-collapse: collapse; font-size: inherit; }
.mb-directory table tbody tr:is(:nth-child(n), :hover) { background: none; }
.mb-directory th, .mb-directory td { border: 0; border-bottom: 1px solid var(--mb-line); padding: .9em .7em; text-align: left; vertical-align: top; font-weight: 400; }
.mb-directory thead th { padding-top: 0; color: var(--mb-dim); font-size: 14px; font-weight: 600; }
.mb-directory th:first-child { width: 34%; padding-left: 0; }
.mb-directory td a { display: block; line-height: 1.75; }
.mb-directory .mb-lanes { display: grid; grid-template-columns: 1fr 3.8em 1fr; font-size: 18px; font-weight: 700; }
.mb-directory .mb-lanes :first-child { text-align: right; }
.mb-directory .mb-lanes :last-child { grid-column: 3; }
.mb-directory .mb-time ol { position: relative; }
.mb-directory .mb-time ol::before { content: ""; position: absolute; inset: .8em auto 0 calc(50% - 1px); width: 2px; background: var(--mb-line); }
.mb-directory .mb-time li { display: grid; grid-template-columns: 1fr 4.5em 1fr; padding: .6em 0; }
.mb-directory time { grid-area: 1 / 2; justify-self: center; align-self: start; position: relative; padding: .15em 0; background: var(--content-bg-color, #fff); font-weight: 700; }
.mb-directory time small { display: block; font-size: .8em; font-weight: 400; color: var(--mb-dim); }
.mb-directory .mb-intel .mb-stop { grid-area: 1 / 1; text-align: right; }
.mb-directory .mb-amd .mb-stop { grid-area: 1 / 3; }
.mb-directory .mb-chips { display: flex; flex-wrap: wrap; gap: .1em 1em; margin-top: .3em; }
.mb-directory .mb-intel .mb-chips { justify-content: flex-end; }
.mb-directory .mb-sources { margin-top: 1.5em; }
.mb-directory .mb-sponsor { margin-top: 2em; text-align: center; }
.mb-directory .mb-sponsor summary { width: fit-content; margin: 0 auto; list-style-position: inside; padding: .35em 1em; border: 1px solid var(--mb-line); border-radius: 4px; font-size: 1.15em; cursor: pointer; }
.mb-directory .mb-sponsor p { margin: 1em 0; }
.mb-directory .mb-sponsor img { display: block; width: 320px; opacity: 1; max-width: 100%; height: auto; margin: 0 auto; }
@media (max-width: 767px) {
  .mb-directory thead { display: none; }
  .mb-directory table, .mb-directory tbody, .mb-directory tr, .mb-directory th:first-child, .mb-directory td { display: block; width: auto; }
  .mb-directory tr { border-bottom: 1px solid var(--mb-line); padding: 1em 0; }
  .mb-directory th:first-child, .mb-directory td { border: 0; padding: .15em 0; }
  .mb-directory td { display: flex; flex-wrap: wrap; gap: 0 1em; position: relative; padding-left: 7em; }
  .mb-directory td::before { content: attr(data-tier); position: absolute; left: 0; color: var(--mb-dim); font-size: 14px; line-height: 1.9; }
  .mb-directory .mb-hedt td > div { display: contents; }
  .mb-directory .mb-none, .mb-directory .mb-lanes { display: none; }
  .mb-directory .mb-time li { grid-template-columns: 3.4em 1fr; }
  .mb-directory .mb-time ol::before { left: 1.2em; }
  .mb-directory time { grid-area: 1 / 1; justify-self: start; }
  .mb-directory .mb-time .mb-stop { grid-area: 1 / 2; text-align: left; }
  .mb-directory .mb-intel .mb-chips { justify-content: flex-start; }
}
</style>
<div class="mb-directory">
  <p>{{total}}点平台看全部主板，点芯片组直接筛选，数字是收录数量。进去后可以对比 2 至 4 款，也能导出结果。</p>
  <input type="radio" name="mb-view" id="mb-view-table" checked><label for="mb-view-table">按芯片组</label>
  <input type="radio" name="mb-view" id="mb-view-time"><label for="mb-view-time">按时间轴</label>
  <div class="mb-section" role="heading" aria-level="2">主流平台 <small>家用、游戏、办公</small></div>
  <div class="mb-table"><table>
<thead><tr><th scope="col">平台与处理器</th>{{head}}</tr></thead>
<tbody>
{{rows}}
</tbody></table></div>
  <div class="mb-time"><div class="mb-lanes" aria-hidden="true"><span>Intel</span><span>AMD</span></div><ol>
{{stops}}
</ol></div>
  <div class="mb-section" id="hedt" role="heading" aria-level="2">发烧 / 工作站平台 <small>HEDT，处理器更大，能插更多内存和显卡</small></div>
  <div class="mb-table mb-hedt"><table>
<thead><tr><th scope="col">平台与处理器</th><th scope="col">芯片组</th><th scope="col">内存通道</th><th scope="col">处理器 PCIe 通道</th></tr></thead>
<tbody>
{{hedtRows}}
</tbody></table></div>
  <div class="mb-time mb-hedt"><div class="mb-lanes" aria-hidden="true"><span>Intel</span><span>AMD</span></div><ol>
{{hedtStops}}
</ol></div>
  <ul class="mb-sources">
{{sources}}
<li>下单前请核对主板修订号和插槽共享说明，以厂商手册为准。收藏和偏好仅保存在本机浏览器。</li>
  </ul>
  <details class="mb-sponsor">
    <summary>赞赏支持</summary>
    <p>如果这些资料帮到了你，欢迎用微信扫码赞赏，金额随意。手机上可以先保存图片，再用微信从相册识别。</p>
    <img src="/motherboard/static/images/{{sponsor}}" width="320" height="320" loading="lazy" alt="Kemi 的微信赞赏码">
  </details>
</div>
{% endraw %}
