---
title: {{name}} 主板预告名单
layout: page
header: false
comments: false
toc: false
description: 厂商已经公开的 {{name}} 主板型号，规格和图片待官方公布后收录。
---

{% raw %}
<style>
.mb-upcoming { --mb-link: #0a58a8; --mb-line: color-mix(in srgb, currentColor 20%, transparent); --mb-dim: color-mix(in srgb, currentColor 78%, transparent); text-align: left; font-size: 15px; line-height: 1.6; overflow-wrap: anywhere; }
@media (prefers-color-scheme: dark) { .mb-upcoming { --mb-link: #7db8f5; } }
.mb-upcoming h1 { margin: .4em 0 .6em; font-size: 24px; text-align: left; }
.mb-upcoming h2 { margin: 1.6em 0 .5em; font-size: 19px; border: 0; }
.mb-upcoming small { color: var(--mb-dim); font-size: 14px; font-weight: 400; }
.mb-upcoming th small { display: block; }
.mb-upcoming p { margin: 0 0 .9em; }
.mb-upcoming a { border: 0; color: var(--mb-link); }
.mb-upcoming table { width: 100%; margin: 0 0 .9em; border: 0; border-collapse: collapse; table-layout: fixed; font-size: inherit; }
.mb-upcoming table tbody tr:is(:nth-child(n), :hover) { background: none; }
.mb-upcoming th, .mb-upcoming td { border: 0; border-bottom: 1px solid var(--mb-line); padding: .5em .5em .5em 0; text-align: left; vertical-align: top; font-weight: 400; }
.mb-upcoming thead th { color: var(--mb-dim); font-size: 14px; }
.mb-upcoming tbody th { font-weight: 600; }
.mb-upcoming th:nth-child(2) { width: 6em; }
.mb-upcoming th:nth-child(3) { width: 7em; }
.mb-upcoming th:nth-child(4) { width: 3.5em; }
@media (max-width: 767px) { .mb-upcoming { font-size: 14px; } .mb-upcoming th:nth-child(2) { width: 5.2em; } .mb-upcoming th:nth-child(3) { width: 5.6em; } .mb-upcoming th:nth-child(4) { width: 2.6em; } }
</style>
<div class="mb-upcoming">
<p><a href="/motherboard/">返回主板数据库</a></p>
<h1>{{name}} 主板预告名单</h1>
<p>这个平台还没有正式发布，时间暂列 2027 年。这里先登记厂商公开过的 {{count}} 款 {{chipset}} 主板型号。<b>规格、图片和价格要等官方公布后再收录</b>，型号名称也可能调整。</p>
<p>名单取自厂商预告和展会的公开报道，整理于 {{asOf}}。只在备案或泄露名单里出现过的型号没有列入。</p>
{{groups}}</div>
{% endraw %}
