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
.mb-directory .mb-intel .mb-stop { grid-area: 1 / 1; text-align: right; }
.mb-directory .mb-amd .mb-stop { grid-area: 1 / 3; }
.mb-directory .mb-chips { display: flex; flex-wrap: wrap; gap: .1em 1em; margin-top: .3em; }
.mb-directory .mb-intel .mb-chips { justify-content: flex-end; }
.mb-directory .mb-sources { margin-top: 1.5em; }
@media (max-width: 767px) {
  .mb-directory thead { display: none; }
  .mb-directory table, .mb-directory tbody, .mb-directory tr, .mb-directory th:first-child, .mb-directory td { display: block; width: auto; }
  .mb-directory tr { border-bottom: 1px solid var(--mb-line); padding: 1em 0; }
  .mb-directory th:first-child, .mb-directory td { border: 0; padding: .15em 0; }
  .mb-directory td { display: flex; flex-wrap: wrap; gap: 0 1em; position: relative; padding-left: 7em; }
  .mb-directory td::before { content: attr(data-tier); position: absolute; left: 0; color: var(--mb-dim); font-size: 14px; line-height: 1.9; }
  .mb-directory .mb-none, .mb-directory .mb-lanes { display: none; }
  .mb-directory .mb-time li { grid-template-columns: 3.4em 1fr; }
  .mb-directory .mb-time ol::before { left: 1.2em; }
  .mb-directory time { grid-area: 1 / 1; justify-self: start; }
  .mb-directory .mb-time .mb-stop { grid-area: 1 / 2; text-align: left; }
  .mb-directory .mb-intel .mb-chips { justify-content: flex-start; }
}
</style>
<div class="mb-directory">
  <p>点平台看全部主板，点芯片组直接筛选，数字是收录数量。进去后可以对比 2 至 4 款，也能导出结果。</p>
  <input type="radio" name="mb-view" id="mb-view-table" checked><label for="mb-view-table">按芯片组</label>
  <input type="radio" name="mb-view" id="mb-view-time"><label for="mb-view-time">按时间轴</label>
  <div class="mb-table"><table>
<thead><tr><th scope="col">平台与处理器</th><th scope="col">高端</th><th scope="col">主流</th><th scope="col">入门</th><th scope="col">商用 / 工作站</th></tr></thead>
<tbody>
<tr><th scope="row"><div class="mb-name" role="heading" aria-level="2"><a href="/motherboard/lga1151-300/">Intel LGA1151（300 系）</a></div><div>酷睿 8 / 9 代</div><div class="mb-dim">2017 年 · DDR3 / DDR3L / DDR4</div><div><b>627</b> 款 </div></th><td data-tier="高端"><a href="/motherboard/lga1151-300/?v=1&amp;chipset=Z370">Z370 <i>80</i></a><a href="/motherboard/lga1151-300/?v=1&amp;chipset=Z390">Z390 <i>85</i></a></td><td data-tier="主流"><a href="/motherboard/lga1151-300/?v=1&amp;chipset=B360">B360 <i>105</i></a><a href="/motherboard/lga1151-300/?v=1&amp;chipset=B365">B365 <i>83</i></a><a href="/motherboard/lga1151-300/?v=1&amp;chipset=H370">H370 <i>36</i></a></td><td data-tier="入门"><a href="/motherboard/lga1151-300/?v=1&amp;chipset=H310">H310 <i>172</i></a><a href="/motherboard/lga1151-300/?v=1&amp;chipset=H310C">H310C <i>29</i></a><a href="/motherboard/lga1151-300/?v=1&amp;chipset=H311">H311 <i>21</i></a></td><td data-tier="商用 / 工作站"><a href="/motherboard/lga1151-300/?v=1&amp;chipset=C242">C242 <i>2</i></a><a href="/motherboard/lga1151-300/?v=1&amp;chipset=C246">C246 <i>10</i></a><a href="/motherboard/lga1151-300/?v=1&amp;chipset=Q370">Q370 <i>4</i></a></td></tr>
<tr><th scope="row"><div class="mb-name" role="heading" aria-level="2"><a href="/motherboard/lga1700/">Intel LGA1700</a></div><div>酷睿 12 / 13 / 14 代</div><div class="mb-dim">2021 年 · DDR4 / DDR5</div><div><b>479</b> 款 <a class="mb-pics" href="/motherboard/lga1700/?v=1&amp;gallery=1">看图片</a></div></th><td data-tier="高端"><a href="/motherboard/lga1700/?v=1&amp;chipset=Z790">Z790 <i>111</i></a><a href="/motherboard/lga1700/?v=1&amp;chipset=Z690">Z690 <i>97</i></a></td><td data-tier="主流"><a href="/motherboard/lga1700/?v=1&amp;chipset=B760">B760 <i>125</i></a><a href="/motherboard/lga1700/?v=1&amp;chipset=B660">B660 <i>84</i></a><a href="/motherboard/lga1700/?v=1&amp;chipset=H770">H770 <i>3</i></a><a href="/motherboard/lga1700/?v=1&amp;chipset=H670">H670 <i>7</i></a></td><td data-tier="入门"><a href="/motherboard/lga1700/?v=1&amp;chipset=H610">H610 <i>52</i></a></td><td data-tier="商用 / 工作站" class="mb-none">无</td></tr>
<tr><th scope="row"><div class="mb-name" role="heading" aria-level="2"><a href="/motherboard/am5/">AMD AM5</a></div><div>锐龙 7000 / 8000G / 9000</div><div class="mb-dim">2022 年 · DDR5</div><div><b>149</b> 款 <a class="mb-pics" href="/motherboard/am5/?v=1&amp;cpu=raphael&amp;gallery=1">看图片</a></div><div class="mb-cpus"><span>接线因处理器而异，按型号看</span><a href="/motherboard/am5/?v=1&amp;cpu=raphael">7000 / 9000 系列 <i>149</i></a><a href="/motherboard/am5/?v=1&amp;cpu=phoenix1">8700G、8600G、8700F、8400F <i>95</i></a><a href="/motherboard/am5/?v=1&amp;cpu=phoenix2">8500G、8300G <i>95</i></a></div></th><td data-tier="高端"><a href="/motherboard/am5/?v=1&amp;cpu=raphael&amp;chipset=X870E">X870E <i>13</i></a><a href="/motherboard/am5/?v=1&amp;cpu=raphael&amp;chipset=X870">X870 <i>17</i></a><a href="/motherboard/am5/?v=1&amp;cpu=raphael&amp;chipset=X670E">X670E <i>23</i></a><a href="/motherboard/am5/?v=1&amp;cpu=raphael&amp;chipset=X670">X670 <i>5</i></a></td><td data-tier="主流"><a href="/motherboard/am5/?v=1&amp;cpu=raphael&amp;chipset=B650E">B650E <i>15</i></a><a href="/motherboard/am5/?v=1&amp;cpu=raphael&amp;chipset=B650E%2FX870">B650E/X870 <i>1</i></a><a href="/motherboard/am5/?v=1&amp;cpu=raphael&amp;chipset=B650">B650 <i>61</i></a></td><td data-tier="入门"><a href="/motherboard/am5/?v=1&amp;cpu=raphael&amp;chipset=A620">A620 <i>13</i></a><a href="/motherboard/am5/?v=1&amp;cpu=raphael&amp;chipset=X600">X600 <i>1</i></a></td><td data-tier="商用 / 工作站" class="mb-none">无</td></tr>
<tr><th scope="row"><div class="mb-name" role="heading" aria-level="2"><a href="/motherboard/lga1851/">Intel LGA1851</a></div><div>酷睿 Ultra 200S</div><div class="mb-dim">2024 年 · DDR5</div><div><b>353</b> 条 <a class="mb-pics" href="/motherboard/lga1851/?v=1&amp;gallery=1">看图片</a></div></th><td data-tier="高端"><a href="/motherboard/lga1851/?v=1&amp;chipset=Z890">Z890 <i>123</i></a></td><td data-tier="主流"><a href="/motherboard/lga1851/?v=1&amp;chipset=B860">B860 <i>156</i></a></td><td data-tier="入门"><a href="/motherboard/lga1851/?v=1&amp;chipset=H810">H810 <i>59</i></a></td><td data-tier="商用 / 工作站"><a href="/motherboard/lga1851/?v=1&amp;chipset=Q870">Q870 <i>6</i></a><a href="/motherboard/lga1851/?v=1&amp;chipset=W880">W880 <i>9</i></a></td></tr>
</tbody></table></div>
  <div class="mb-time"><div class="mb-lanes" aria-hidden="true"><span>Intel</span><span>AMD</span></div><ol>
<li class="mb-intel"><time datetime="2017-10">2017</time><div class="mb-stop"><div class="mb-name" role="heading" aria-level="2"><a href="/motherboard/lga1151-300/">Intel LGA1151（300 系）</a></div><div>酷睿 8 / 9 代，DDR3 / DDR3L / DDR4</div><div><b>627</b> 款 </div><div class="mb-chips"><a href="/motherboard/lga1151-300/?v=1&amp;chipset=Z370">Z370 <i>80</i></a><a href="/motherboard/lga1151-300/?v=1&amp;chipset=Z390">Z390 <i>85</i></a><a href="/motherboard/lga1151-300/?v=1&amp;chipset=B360">B360 <i>105</i></a><a href="/motherboard/lga1151-300/?v=1&amp;chipset=B365">B365 <i>83</i></a><a href="/motherboard/lga1151-300/?v=1&amp;chipset=H370">H370 <i>36</i></a><a href="/motherboard/lga1151-300/?v=1&amp;chipset=H310">H310 <i>172</i></a><a href="/motherboard/lga1151-300/?v=1&amp;chipset=H310C">H310C <i>29</i></a><a href="/motherboard/lga1151-300/?v=1&amp;chipset=H311">H311 <i>21</i></a><a href="/motherboard/lga1151-300/?v=1&amp;chipset=C242">C242 <i>2</i></a><a href="/motherboard/lga1151-300/?v=1&amp;chipset=C246">C246 <i>10</i></a><a href="/motherboard/lga1151-300/?v=1&amp;chipset=Q370">Q370 <i>4</i></a></div></div></li>
<li class="mb-intel"><time datetime="2021-11">2021</time><div class="mb-stop"><div class="mb-name" role="heading" aria-level="2"><a href="/motherboard/lga1700/">Intel LGA1700</a></div><div>酷睿 12 / 13 / 14 代，DDR4 / DDR5</div><div><b>479</b> 款 <a class="mb-pics" href="/motherboard/lga1700/?v=1&amp;gallery=1">看图片</a></div><div class="mb-chips"><a href="/motherboard/lga1700/?v=1&amp;chipset=Z790">Z790 <i>111</i></a><a href="/motherboard/lga1700/?v=1&amp;chipset=Z690">Z690 <i>97</i></a><a href="/motherboard/lga1700/?v=1&amp;chipset=B760">B760 <i>125</i></a><a href="/motherboard/lga1700/?v=1&amp;chipset=B660">B660 <i>84</i></a><a href="/motherboard/lga1700/?v=1&amp;chipset=H770">H770 <i>3</i></a><a href="/motherboard/lga1700/?v=1&amp;chipset=H670">H670 <i>7</i></a><a href="/motherboard/lga1700/?v=1&amp;chipset=H610">H610 <i>52</i></a></div></div></li>
<li class="mb-amd"><time datetime="2022-09">2022</time><div class="mb-stop"><div class="mb-name" role="heading" aria-level="2"><a href="/motherboard/am5/">AMD AM5</a></div><div>锐龙 7000 / 8000G / 9000，DDR5</div><div><b>149</b> 款 <a class="mb-pics" href="/motherboard/am5/?v=1&amp;cpu=raphael&amp;gallery=1">看图片</a></div><div class="mb-chips"><a href="/motherboard/am5/?v=1&amp;cpu=raphael&amp;chipset=X870E">X870E <i>13</i></a><a href="/motherboard/am5/?v=1&amp;cpu=raphael&amp;chipset=X870">X870 <i>17</i></a><a href="/motherboard/am5/?v=1&amp;cpu=raphael&amp;chipset=X670E">X670E <i>23</i></a><a href="/motherboard/am5/?v=1&amp;cpu=raphael&amp;chipset=X670">X670 <i>5</i></a><a href="/motherboard/am5/?v=1&amp;cpu=raphael&amp;chipset=B650E">B650E <i>15</i></a><a href="/motherboard/am5/?v=1&amp;cpu=raphael&amp;chipset=B650E%2FX870">B650E/X870 <i>1</i></a><a href="/motherboard/am5/?v=1&amp;cpu=raphael&amp;chipset=B650">B650 <i>61</i></a><a href="/motherboard/am5/?v=1&amp;cpu=raphael&amp;chipset=A620">A620 <i>13</i></a><a href="/motherboard/am5/?v=1&amp;cpu=raphael&amp;chipset=X600">X600 <i>1</i></a></div><div class="mb-cpus"><span>接线因处理器而异，按型号看</span><a href="/motherboard/am5/?v=1&amp;cpu=raphael">7000 / 9000 系列 <i>149</i></a><a href="/motherboard/am5/?v=1&amp;cpu=phoenix1">8700G、8600G、8700F、8400F <i>95</i></a><a href="/motherboard/am5/?v=1&amp;cpu=phoenix2">8500G、8300G <i>95</i></a></div></div></li>
<li class="mb-intel"><time datetime="2024-10">2024</time><div class="mb-stop"><div class="mb-name" role="heading" aria-level="2"><a href="/motherboard/lga1851/">Intel LGA1851</a></div><div>酷睿 Ultra 200S，DDR5</div><div><b>353</b> 条 <a class="mb-pics" href="/motherboard/lga1851/?v=1&amp;gallery=1">看图片</a></div><div class="mb-chips"><a href="/motherboard/lga1851/?v=1&amp;chipset=Z890">Z890 <i>123</i></a><a href="/motherboard/lga1851/?v=1&amp;chipset=B860">B860 <i>156</i></a><a href="/motherboard/lga1851/?v=1&amp;chipset=H810">H810 <i>59</i></a><a href="/motherboard/lga1851/?v=1&amp;chipset=Q870">Q870 <i>6</i></a><a href="/motherboard/lga1851/?v=1&amp;chipset=W880">W880 <i>9</i></a></div></div></li>
</ol></div>
  <ul class="mb-sources">
<li><b>LGA1151（300 系）</b> 厂商公开规格与手册 整理于 2026-12-25。</li>
<li><b>LGA1700</b> Andyskiwis 整理。 原表于 2024-10-09 停更。</li>
<li><b>AM5</b> Andyskiwis 整理。 Raphael 2024-09-16，Phoenix 1 / 2 2024-03-08。</li>
<li><b>LGA1851</b> 厂商公开规格与手册 整理于 2026-12-14。</li>
<li>下单前请核对主板修订号和插槽共享说明，以厂商手册为准。收藏和偏好仅保存在本机浏览器。</li>
  </ul>
</div>
{% endraw %}
