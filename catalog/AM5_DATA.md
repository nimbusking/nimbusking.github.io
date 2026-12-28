# AM5 数据维护

[字段与原表契约](../openspec/changes/archive/2026-12-14-add-am5-motherboard-catalog/data-contract.md) · [逐项审核记录](AM5_CORRECTIONS.md) · [发布手册](README.md)

## 2026-12-26 厂商资料补录

原表由 Andyskiwis 整理。本次根据各厂商官网和手册补录 616 款，含不同修订版。A 组 265 款，B 组 320 款，2026-12-27 补收蓝宝石 10 款、华硕 9 款、映泰 2 款，2026-12-28 补收华擎 8 款、技嘉 2 款。这 10 款的参数取自网页存档里的官网旧页面，详情表头注明可能不准，暂无图片。按[十二项关键规格](LGA1700_DATA.md)核对，缺少三项及以上的型号暂不收录。本次没有因此排除的型号。

补录型号按厂商规格、手册及官方主板图和背板图核对。图片按型号统计，三个处理器视图共用。共绑定 1,172 张图片，586 款有两张、30 款无图。板载前置 HDMI、可选 VGA 等限制见对应接口批注。

| 处理器视图 | 原表 | 补录 | 现有记录 |
| --- | ---: | ---: | ---: |
| Raphael | 149 | 616 | 765 |
| Phoenix 1 | 95 | 611 | 706 |
| Phoenix 2 | 95 | 611 | 706 |

同一款主板可能出现在多个视图。Raphael 收录支持锐龙 7000 或 9000 的型号。两个 Phoenix 视图分别收录厂商确认支持或有条件支持相应 8000G 的型号。铭瑄 MS-Challenger A620A 2.5G、精粤 B650I Night Devil V2.3、精粤 B650M GAMING 和影驰 B650M-A 的 8000G 支持情况未确认，只列在 Raphael 中。厂商没有单列 8000G 带宽时，相应位置留空并加批注。

以下核对记录只统计原表。

## 本次核对

来源为 Andyskiwis 的《AM5 主板参数对比表》。日期取各表 F6。按原表 CPU 分组查阅，同一主板的带宽、接线和修订说明可能不同。表内推荐、价格及联系信息不纳入查询。

| 工作表 | 原表版本 | 范围 | 记录 | 隐藏行 | 展示字段 | 含正文批注 | 含删除线的单元格 |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| Raphael | 2024-09-16 | A12:CC160 | 149 | 0 | 70 | 366 | 0 |
| Phoenix 1 | 2024-03-08 | A12:BX106 | 95 | 0 | 65 | 228 | 23 |
| Phoenix 2 | 2024-03-08 | A12:BX106 | 95 | 88 | 65 | 228 | 24 |

对同一工作簿只读抽取两次，候选 SHA-256 均为 `250d1c89630d3b10c2718bff089b5e2a7ae1ebdc44690608c0a78c8108c3cc05`。339 条均保留独立 ID，包括 Raphael 自动筛选范围外的第 160 行。11 条空批注留在审计中。14 个辅助列位置逐一核对，重复项不重复展示，含义不明的值作为附注。划除内容可在详情核对，不参与有效值检索和导出。

原表导入时共检查 1,019 个关系链接及 2 个正文地址。979 个通过离线用途、地址和原表资料核对，另 42 个隔离，包括 3 个 HTTP 地址、两处夹入正文的其他型号地址及疑似型号、语言或修订范围不符的资料。未联网核实页面可达性或手册正文。评测链接移除跟踪参数。所有待确认项均见[逐项记录](AM5_CORRECTIONS.md)。未猜测替代链接或改写规格。

M.2 条件按原表基础数计算。Raphael 第 25、51 行和两张 Phoenix 表的第 12、37 行已将随附 Gen-Z.2 卡的两个插槽计入其中。单独列出的 by card 扩展上限不计。Raphael 第 52、53 行与两张 Phoenix 表的第 38 行原表只有 SATA 扩展卡信息。2026-12-25 经厂商资料复核，这四条记录板载为 0，附卡可提供 2 口。筛选按板载数计算。

2026-12-25 按三张表分别校订 69 项，补充 32 项。其中新增 12 份手册链接，另有三个原表隔离位置改用经核实的简体中文手册。原地址仍保留在隔离索引中，仅存摘要。详见[校订记录](AM5_CORRECTIONS.md)。

## 复现抽取

使用 Python 3.11 以上和 Node 24，在仓库根目录执行。原件保存在仓库外。日常生成博客无需 Excel。

```bash
python3 catalog/tools/import_xlsx.py --platform am5 --xlsx "$XLSX"
sha256sum catalog/.work/am5/candidate.json
npm --prefix catalog run approve-data -- --platform am5
node catalog/tools/corrections.mjs --platform am5
npm --prefix catalog test
```

第一条只写 `catalog/.work/am5/` 中的审计与候选。先查 `audit.json` 和 `candidate.json`，再执行批准命令。摘要或布局不符时保持已发布版本，失败后的旧候选不可用于批准。批准会核对审核记录，生成 `approved/` 副本，只有来源摘要也匹配才写入 [AM5 核准目录](platforms/am5/)。候选含未经审核的地址，禁止提交或分发。

## 更新和校订

1. **换版。** 对照 [baseline.json](platforms/am5/baseline.json) 的原件摘要、表头、范围、隐藏行、批注、链接和其他计数。逐列核对 [fields.json](platforms/am5/fields.json) 与归一化样本，调整 [aliases.json](platforms/am5/aliases.json)。审核通过后再更新基准与测试。按新基准抽取，不自动将未知语法判为零或支持。
2. **审核资料。** 在 [review.json](platforms/am5/review.json) 固定 candidate、baseline、fields 文件摘要。按视图在 links 登记核准单元格的原始 URL 字符串 UTF-8 摘要。其余地址在 decisions 以 `BW60+地址` 等键写明原因。参数疑点用 `A79+参数`，辅助列以 `AZ64+附注` 等键登记归属、状态和说明。核对品牌、型号、修订、用途与 HTTPS 主机，禁止直接放行原表所有域名。
3. **维护身份。** 保留 [identities.json](platforms/am5/identities.json)。按视图与 A–D 原值识别。重排不换号，更名在该视图 identity 以新行号映射旧 ID，新增标为 `new`，本次停用列入 retired。三表一次核对，禁止清空注册表重排。初始批次之后不靠 initial 新增记录。
4. **固定来源。** 换版时先清空 review 的 source 摘要，运行批准命令。首次会生成核对副本并停下，核实其三份文件及差异后，将副本 source.json 的 SHA-256 写入 review.source，再次批准。新版本需同步核查下述校订与图片依据。
5. **有证校订。** 同版修正写入 [overrides.json](platforms/am5/overrides.json)，按工作簿摘要、profile、id、cell、key、before、after、reason、evidence、confidence 逐项登记。只有 confirmed 可更新筛选依据，inferred 保留提示。隔离链接从 [held-links.json](platforms/am5/held-links.json) 核对 beforeSha256，禁写原网址，须有已确认的替代地址和依据。重建报告并运行测试，不直接编辑 source.json 或站点快照。

图层另行审核。换版时重新核图并核对计划和验真凭据，不能用同名或同一行号重新绑定旧图。上述数据命令不上传图片，也不生成正式快照。

2026-12-27 逐项复核原表的存疑项。能用官方资料核实的已改正或更换链接，核实后与原表相同的以 `type: "verified"` 登记，只去掉疑点，不改数值。仍无法核实的不提供数据，也不进入列表和筛选，只在详情页写明“存疑，仅供参考”和原因。没有表头的辅助列不展示。
