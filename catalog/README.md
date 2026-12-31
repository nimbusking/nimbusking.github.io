# 主板数据库维护手册

[LGA1155 收录与核对](LGA1155_DATA.md) · [LGA1150 收录与核对](LGA1150_DATA.md) · [LGA1151（100 / 200 系）收录、处理器筛选与核对](LGA1151_DATA.md) · [LGA1151（300 系）收录、处理器筛选与核对](LGA1151_300_DATA.md) · [LGA1200 收录、处理器筛选与核对](LGA1200_DATA.md) · [AM4 收录、处理器筛选与核对](AM4_DATA.md)

[LGA1700 收录范围与未收清单](LGA1700_DATA.md)

[LGA1851 收录范围、公开资料与更新流程](LGA1851_DATA.md) · [LGA1851 校订记录](LGA1851_CORRECTIONS.md)

[校订与图片纠偏记录](CORRECTIONS.md) · [逐图核对](IMAGE_REVIEW.md) · [本地验收结果](VERIFICATION.md) · [OpenSpec](../openspec/changes/add-motherboard-catalog/proposal.md)

[发烧 / 工作站平台（HEDT）](hedt/README.md) · [AM5 数据维护](AM5_DATA.md) · [AM5 校订与隔离](AM5_CORRECTIONS.md) · [AM5 逐图核对](AM5_IMAGE_REVIEW.md) · [AM5 验收](AM5_VERIFICATION.md) · [AM5 OpenSpec](../openspec/changes/archive/2026-12-14-add-am5-motherboard-catalog/proposal.md)

## LGA1954 预告名单

[/motherboard/lga1954/](https://nimbusk.cc/motherboard/lga1954/) 只登记厂商预告或展会上公开过的型号名，数据在 [upcoming.json](src/upcoming.json)，由 `tools/upcoming.mjs` 生成。时间标 2027（暂列），不计入首页总数，也没有筛选和对比。只见于备案或泄露名单的型号不收。官方公布参数后，按新平台流程建 `lga1954`，删除这份名单，网址不变。改名单后重跑 release，不涉及图片。

## 平常写文章

继续在 `source/_posts/` 写 Markdown，照常提交到 main。GitHub Actions 沿用原有 [autodeploy.yml](../.github/workflows/autodeploy.yml)，在根目录安装博客依赖、替换 NexT 模板并执行 `npm run build`，上传一次完整 public。**日常发文无需运行下面的命令，也无需安装 catalog、持有 Excel、转码图片或配置 R2 凭据。** 附件继续放在同名目录，重命名时同步正文引用并保留需要兼容的旧文件。主板媒体任务失败不影响文章使用已提交快照发布。

从全站主菜单选择“主板参数查询”，位置在“首页”和“关于”之间。手机上先展开左上角菜单。入口由 [NexT 菜单配置](../_config.next.yml) 管理。`/motherboard/` 是静态目录。点击平台标题进入查询页，也可以直接点 Intel 芯片组或 AMD 处理器组查看筛选结果。只有进入具体平台页面后才会加载 Vue、局部样式和本平台的一份 JSON。直接把 HTML 当成本机文件打开会受到同源限制，请通过站点预览。

LGA1851 使用与 LGA1700 相同的 13 组、64 项公开字段。详情及对比页保留厂商资料、手册、补充来源和限制说明。资料不足时显示“未提供”。[图片浏览](https://nimbusk.cc/motherboard/lga1851/?v=1&gallery=1)可按图片齐全、仅主板图、暂无图片筛选，缺少独立图片的记录仍可查看参数。

AM5 首次访问按处理器选表。7000 / 9000 系列查看 Raphael，8700G、8600G、8700F、8400F 查看 Phoenix 1，8500G、8300G 查看 Phoenix 2。同一型号在不同表中的接线或带宽可能不同，不能把三表条数相加当成独立型号数。切表只携带仍适用的条件。收藏、候选与偏好按视图保存，分享链接指定的视图优先，浏览器后退能返回原视图及详情。资料取自各表标明的日期，选购时还需核对修订号、厂商手册和处理器支持列表。

输入型号、品牌或规格，空格分词并取交集。可以试试“微星 DDR5 AX211”或“迫击炮”。同一条件的多个选项取并集，切换条件会回第一页。手机点“筛选条件”展开。选 2 至 4 款进入对比，勾选仅显示差异时会保留不同的限制与批注。点击型号查看 13 组原文、修订说明与资料来源。

供电资料优先采用厂商官方页面、手册和主板图中写明的规格。同一页既有简写又有分段写法时取写全的一项。LGA1700 和 AM5 在厂商未列全分项时，可引用同型号、同版本的拆解、规格库或供电表，标明资料来源。分项有冲突时仅保留能确认的内容，不数电感或用总数倒推。接口数量可看官方主板图。查不到的显示“未提供”。

AM5、LGA1700、LGA1851 可在“接线”一栏筛选背插主板，也可直接搜“背插”。名单在 [back-connect.json](src/back-connect.json)，按永久编号登记，只收供电、SATA 和机箱接线都在背面的型号（华硕 BTF、微星 PROJECT ZERO / PZ、技嘉 STEALTH）。候选按系列名查找，再对照官方主板图确认。铭瑄 BKB 只把显卡插槽移到背面，不在此列。名单不属于图片收据的输入，增补后重建页面即可。

“网口”一栏按有线网口速率筛选，多个网口取最快的一个。速率从“有线网络”字段直接算出，见 `src/catalog.ts` 的 `lanSpeed()`，不另存数据。厂商只写网卡型号时按型号判断，选配网卡不算，没有资料的归入“未确认”。出现认不出的新写法时，`tests/lan.test.mjs` 会报错。

“通道拆分”只收官方手册、规格页和支持页写明的拆法，数据在 `split/<平台>.json`，目前有 AM5、LGA1700、LGA1851。每条写明单槽或双槽、槽位、拆法、处理器和条件，`quote` 是官方原文，不进页面。`no` 表示官方写明不支持。没有资料的一律算“官方未注明”，不按芯片组推算。系列 BIOS 说明书只写有这个选项、又注明因主板而异的，不收。

“核心供电 ≥ N 相”按标称的核心相数筛选，倍相、并联后的组数也计入，见 `src/catalog.ts` 的 `corePhases()`，不另存数据。总相数分组写的（如 16+2+1）取首位，只有一个总数的可能含核显或 SoC，不采用。没有核心相数的型号不参与筛选，页面会写明款数。目前开放 AM5、AM4、LGA1851、LGA1700、LGA1200、LGA1155，其余平台资料太少，补全后在 `corePlatforms` 里加上即可。

“PCIe 5.0”一栏只看显卡长槽，不含 M.2，同样由现有字段算出，见 `pcie5()`。“双槽”指两条以上 5.0 长槽。厂商写了 5.0 但没写通道数，或通道数存疑的归入“通道待确认”，没写代数的归入“未确认”。锐龙 8000G 只到 PCIe 4.0，这两个视图不显示该条件。

列表默认显示“实际总相数”和“长槽各代数量”。单元格不换行，放不下时表格内左右滑动，品牌、型号和表头固定不动，这两列宽度也固定。型号特别长时才换行，手机上仍是卡片。长槽代数在列表里统一写成“1×5.0 + 1×4.0”，见 `generations()`。厂商没写代数、但平台规格只有一种可能的，按规格推算，并在详情页注明。厂商可自选代数的芯片组（如 B760、H610、B650、B850）不推算，查不到官方说明就留空。

切换“图片浏览”可在同一筛选结果下并排看主板和后置接口。可直接分享 `/motherboard/lga1700/?v=1&gallery=1`。点击图片放大，点击型号查看参数。查看器支持原始像素、适合窗口、双击、拖动和双指缩放。键盘可用 `+`、`-`、`1`、`0`，方向键切图，Esc 关闭。部分版本共图，请留意图注。普通列表和技术文章不下载主板图片。图片浏览、详情和对比的缩略图在靠近可视范围时才加载，点击放大后会尽量沿用缩略图预览，直到大图解码完成。[各页缩略图大小与首屏实测](VERIFICATION.md)可供排查流量。

分享地址可以还原公开条件。个人收藏、显示偏好和对比候选保存在当前浏览器。仅收藏状态的分享地址排除私人条件。可在页尾“数据与本机设置”中清除本平台记录，AM5 也可只清当前视图。导出按当前可见列、排序及全部匹配行生成 UTF-8 BOM CSV。AM5 另带视图、版本、原表行和所选参数的限制。可能触发表格公式的文本会加单引号，前导控制字符会转义。外部软件重存 CSV 后可能丢失保护。

## 修改主板页面或数据

以下命令从仓库根目录执行。使用 Node 24、Python 3.11 以上。下列指令只生成候选文件，均不推送、不部署。

```bash
npm --prefix catalog ci
npm --prefix catalog run dev
PLATFORM=lga1851 npm --prefix catalog run dev
PLATFORM=am5 npm --prefix catalog run dev
PLATFORM=am5 MEDIA=approved npm --prefix catalog run dev
```

开发入口在 Vite 输出的本机地址，默认展示 lga1700。正式主题效果以完整 Hexo 构建为准。根目录没有注册 Vue 插件。**下列命令仅用于回退。** 第一条关闭图片，第二条切回同源。继续使用 R2 时请使用下方的收据发布流程。

```bash
npm --prefix catalog run release -- --platform lga1700 --media off
npm --prefix catalog run release -- --platform lga1700 --media approved --delivery local
```

`release` 先检查工作区的现有清单，在 `catalog/.work/` 生成干净候选，检查后切换 `source/motherboard/` 和 [release.json](release.json)。清单区分当前文件、上版依赖和[冻结的历史资源](media/legacy.json)，同路径只保存一份。未登记文件、手改快照或损坏文件会阻止替换。先从同一已知版本找回对应文件和清单，再重建。不要直接编辑静态包。若切换中断并留下 `catalog/.work/release.pending`，先确认没有任务仍在运行，保留临时目录，执行 `npm --prefix catalog run release -- --recover` 后用 `check:release` 复核。

## 复核同版数据

LGA1700、AM5 和 LGA1851 的文字修正都追加在各自的 `overrides.json`。保留原始输入和旧校订，记录复核日期、原值、新值、原因和厂商依据。AM5 各处理器视图逐条登记。

更换手册或产品页地址时，将新地址同时填入 `link` 和 `evidence`，`after` 填显示标签。标签不变时沿用已校订的标签或原表标签。同次复核涉及同一主板的同一字段时，合并为一条并保留原有说明。没有 `link` 的条目沿用原规则。`after` 为网址时保留原标签，只更正标签时沿用原地址。补充手册时，依据须为对应手册的直链。

2026-12-25 的[审核清单](../openspec/changes/archive/2026-12-25-audit-motherboard-data/accepted.json)和[链接清单](../openspec/changes/archive/2026-12-25-audit-motherboard-data/links.json)均仅录入各自的 `accepted`。重建发布快照后，以下命令更新三份记录并核对[逐字段差异](../openspec/changes/archive/2026-12-25-audit-motherboard-data/diff.md)。`CATALOG_BASE` 指向该次修正前的提交。

```bash
node catalog/tools/corrections.mjs
node catalog/tools/corrections.mjs --platform am5
node catalog/tools/corrections.mjs --platform lga1851
CATALOG_BASE=0c6e8bf54a72e7eea382aabc8ab07181218f7a5d node catalog/tools/audit_diff.mjs
```

核对本次修正前的图片计划时，LGA1700 和 AM5 先剔除带复核日期的校订，再核对原始摘要。LGA1851 只排除计划中尚不存在的校订文件。新图集计划仍锁定全部平台 JSON。

## 补录主板时先查筛选条件

页面筛选条件用到的参数（处理器、芯片组、内存、内存槽、板型、无线、网口、M.2、SATA、长槽、PCIe 5.0、USB4，以及 HEDT 的内存通道、内存条、远程管理等）优先核对。录入数据后运行：

```sh
node tools/facet-gaps.mjs          # 各平台还差多少
node tools/facet-gaps.mjs lga1700  # 逐款列出
```

列出的每一项都要查到结论，或在 [unconfirmed.json](facts/unconfirmed.json) 按平台和条件登记原因，详情页会照原样显示。查到结论后删掉登记。`tests/facet-gaps.test.mjs` 会拦住没处理的缺项。新增筛选条件时，须同时在工具里写明怎样算没有结论。PCB 层数、核心供电、背插、通道拆分和图片不在此列。

补查到的结论写在 `facts/<平台>.json`，每条带来源名称、网址、原文片段和 `basis`，页面自动显示来源。处理器支持用 `cpu.<系列>` 登记，只能把“未确认”改成有结论，第三方资料不能用来判定“不支持”。其余参数只填空白，或用 `before` 写明原来那段没写清的文字。芯片组的官方说明只在厂商没写明本款时使用，同品牌同类主板有过例外就不套用。

## 2026-12-26 厂商资料补录

本地候选包含 LGA1700 1,226 款、LGA1851 376 条。AM5 按 Raphael、Phoenix 1、Phoenix 2 分别显示 765、706、706 条。补录数据和续排编号在各平台的 `added/` 下。重新导入时保留该目录的 identities.json，停用的编号不会重新分配。原表、原厂商文件和已上线的媒体收据独立校验。

三个平台共补录 1,299 款，按处理器视图展开为 2,461 条。依据厂商官网规格、手册、产品指南和实物图片交叉核对。技嘉和七彩虹本轮新增 306 条图片绑定。截至 2026-12-28，补录层共 1,385 款、2,624 条图片绑定，68 款暂无图片，10 款有一张图片，1,307 款同时有主板图和背板图。逐款检索过仍找不到图的型号登记在 [no-image.json](src/no-image.json)，详情页表头写明“图片检索不到”。

在 catalog 目录运行以下命令，D 指向只读采集目录。只导入 LGA1700 的 B、C 两组时给导入命令加 `--lines bc`，之后去掉参数即可补齐。原表单独校验，原有行与补录行保存在同一个普通 JSON 数组中，页面校验摘要后直接读取。

```sh
python3 tools/gap_media.py "$D"
python3 tools/import_gap.py "$D" --media
python3 tools/import_gap.py "$D" --media --check
node tools/gap-plan.mjs
node tools/preview.mjs
npm run check:site -- --preview
CHROME_BIN=/usr/bin/google-chrome npm run test:e2e
```

缩略图放在各平台 images 目录。无损大图不入库，转码后在本地 .work/gap/images，备份在仓库外 `gap-media-<平台>` 的 originals 与 images。预览在 .work 下独立构建。

补录图片与原有图片共用一份平台收据，上传命令会同时核对两部分。原表主板后补的图片也登记在 `added/media.json`，`target` 直接写永久编号，`replaces` 写明随之失效的旧图注。LGA1700、AM5、LGA1851 须先基于同一份父清单分别取得收据并公开复验，再一次激活。

```bash
npm --prefix catalog run release -- --platform am5,lga1700,lga1851 --media approved --delivery remote --receipt "$K1,$K2,$K3"
```

只更正 LGA1700、AM5、LGA1851 补录主板的参数时，沿用现有凭证，不必重新核对图床大图，直接运行 release。

原有主板的参数更正写入各平台的 `overrides.json`，每条须带复核日期 `reviewed` 和官方依据，追加在末尾，同样沿用现有凭证。校验会去掉凭证当天及之后的条目，余下部分须与当时的文件逐字节一致，因此不能改动或删除旧条目。

供电参数的后续补充写在 `power/<平台>.json`，每条带来源名称、网址、原文片段和 `basis`（`official` 厂商资料、`teardown` 拆解评测、`spec` 转述的标称值、`list` 社区表格）。空白项直接填写。原表写错、依据来自第三方或只能部分更正的，用 `before` 逐字写明原值，页面同时显示原值和来源。非厂商来源在页面上自动注明“官方未提供”，列表带星号。以后查到官方数据时，删去对应条目，再按上面的方式更正。老平台的待补清单见 [POWER_BACKLOG.md](POWER_BACKLOG.md)。

LGA1700 和 AM5 统一在“实际总相数”里显示厂商分项。只查到总数时显示为“11 相”，只查到两项时保留原写法并注明。原表数值保留在源数据里，列表、详情、对比、检索和导出共用同一值。厂商资料写在 `nominal/<平台>.json`，分项校订写在 `nominal/<平台>-reviews.json`。具体依据和待补型号见 [供电相数复核](nominal/README.md)。

凭证仍锁定图片、挂靠关系、永久编号，以及品牌、型号、芯片组和内存类型。其中任何一项变化，都须重新规划、核对并取得新收据。

补录前的凭证保留在 `media/`，测试继续用它们核对原有数据和图片。

## Intel LGA1700 校订与更新原表

1. 数据源为 Andyskiwis 整理的 Sheet1，原表于 2024-10-09 停更。`platforms/lga1700/fields.json` 按 A 至 BW 定义 75 列。原始 479 行包含被隐藏的 369 行。对同版数据做更正，在 [overrides.json](platforms/lga1700/overrides.json) 中逐条记录原值、目标、单元格、ID、依据和确认程度。不得直接覆盖 `source.json` 中的原值。变更后执行 `node catalog/tools/corrections.mjs` 更新留痕，校对报告中的统计与文字说明。原有条目已被图片收据按摘要锁定，不可改动。新增条目须填写 `reviewed` 复核日期，核验图片时会剔除这些条目，再核对原始摘要。
2. 只有更新来源才需工作簿。把 `XLSX` 设为仓库外的工作簿路径。运行下列只读抽取命令。输出在 `catalog/.work/lga1700/`，原图不进入文字导入流程。

```bash
python3 catalog/tools/import_xlsx.py --platform lga1700 --xlsx "$XLSX"
```

3. 先检查 `audit.json`。来源或边界发生变化会暂停，核对新表范围、表头、数据、授权范围和数量后更新 `baseline.json` 与测试，再重新抽取。检查 `candidate.json` 的新值、批注和每个外链域名。`review.json` 的 candidate 是确认过的候选 SHA-256，decisions 逐项解释异常。审查后的原始疑点 URL 存在 `held-links.json`，只准通过单独校订恢复跳转。
4. 身份由原始芯片组、板型、品牌、型号、内存类型的归一化元组匹配。`identities.json` 永久保留历史键和停用身份。新记录在 `review.json` 的 identity 中添加 `"行号": "new"`，更名填写已有 ID，删除列入 `retired` 数组。初次分配后不可删库重排。冲突、未确认删除和未处理的告警将阻止批准。

```bash
npm --prefix catalog run approve-data -- --platform lga1700
sha256sum catalog/platforms/lga1700/source.json
```

5. 复查结果后更新 `review.json` 中的 source 摘要，核对归属、原值与版本后再迁移校订。若原图仍在审核，使用无图模式。新输入要同步更新对应的黄金测试与校订记录。
6. 新增厂商资料平台在 `src/platforms.ts` 配置，保留收据绑定的原索引。按现有目录准备字段、别名、稳定身份和版本基准。LGA1700 与 AM5 读取工作簿快照，LGA1851 读取按品牌整理的公开资料。不同的数据结构须在导入、`tools/data.mjs` 和 `src/catalog.ts` 增加适配与黄金样本。按新 slug 运行 release，检查旧平台路由和数据不变。

## 图片独立处理与撤销

```bash
npm --prefix catalog run media -- --platform lga1700 --xlsx "$XLSX"
```

使用 ImageMagick 7.1.2-36，从工作簿直接读取媒体。大图按原始宽高编码无损 WebP（method 6、exact、quality 100），去掉元数据，比较源图与成品的尺寸及完整 RGBA8 像素流 SHA-256，保留透明区的 RGB。预览图单独缩至 360 × 320 以内，质量 78。默认复核缓存和输入像素，命令末尾加 `--fresh` 可重新转码。所有编码和核验在本地完成。9 个主流平台的线上大图改用质量 95 的有损 WebP，图集清单以 `lossy` 标明，省不到一成的保留无损。旧图用 [compact_media.py](tools/compact_media.py) 转换。压缩版上线后，用 [retire-media.mjs](tools/retire-media.mjs) 删除图床上被替换的旧图，仍在使用或本机没有完好无损备份的不会删除。本机原图和无损图长期保留，用 [original_index.py](tools/original_index.py) 生成索引，存于仓库外的 `主板原图索引`。

`media-audit.json` 记录原始放置与异常。`media-candidate.json` 的 id 只说明锚点所在行。**禁止按锚点行或文件序号直接挂图。** 按实物丝印、内存版本、板型与后置接口逐项判定，将核实记录填入 [media.json](platforms/lga1700/media.json)。target 指向实际主板 ID，reason 写明证据，复制两个已核准变体到同级 images 目录。仅这些变体可进入发布目录。内容相同的变体共用文件名。

## 主板图片发布和恢复

站内只交付核准缩略图。放大图取自 `https://img.nimbusk.cc/mb/full/<完整摘要>.webp`。浏览器只在主动放大时请求大图。每个平台的图片证据由 [release.json](release.json) 的 `bindings[slug]` 记录。页面父清单与图集首次激活的父清单分开保存。单改页面或另一个平台时，校验未变的已有绑定即可。

### 复现 LGA1851 图集

厂商图集按主板编号、图种、厂商页面和原图摘要核对，原图保存在仓库外。按 [LGA1851 图片整理和发布](LGA1851_DATA.md#图片整理和发布)复现。传输和公开复验与 AM5 共用本机发布工具，平台参数用 `lga1851`。

### 复现 AM5 图集

1. 先完成[三表核准](AM5_DATA.md)。执行下列第一条命令，按[逐图报告](AM5_IMAGE_REVIEW.md)核对 `media-candidate.json`、原图、位置、型号、图种和版本。AM5 的原始位置以视图和绘图序号区分。原表同格多图或跨行锚点不能代替实物审核。采用项写入 `media.json` 的 items，其余写入 omitted。Git 图池只保存 items 对应的缩略图。工作簿、原图和大图不入库。
2. 在仓库外的独占目录保存原件及成品。目录权限 0700，文件权限 0600。原图用 `xl/media/` 下的文件名平放，成品位于 `images/<摘要前24位>.webp`。每项都是独立普通文件。工具默认查找 `/mnt/soft/doc/am5-media-<工作簿 SHA-256 前16位>`，可为三个本机命令传同一 `--backup "$DIR"`。缺少工作区成品时用原表重新生成，或按已核准的完整摘要从备份复原到 `catalog/.work/am5/images/`。
3. 第二条命令核对整份清单与备份，输出计划摘要 H。计划涵盖 AM5 目录的所有 JSON、注册项、工具、对象和关系，以及父清单。此步不读密钥。平台输入变化后要重新规划。

```bash
npm --prefix catalog run media -- --platform am5 --xlsx "$XLSX"
node catalog/tools/local-media.mjs plan --platform am5
```

### 本机传输与公开复验

确认公开范围和计划后，根据[本地插件配置](../tools/local-r2/README.md)明确启用。仅在可信本机执行。文章扫描器始终排除主板，已归档的 Actions 上传工作流不参与。下列两条命令按用途选一条。日常用第一条，只条件新建确认不存在的对象。大图以内容摘要命名且不可覆盖，所以内容、尺寸和大小与现行凭证一致的旧图沿用原核对记录，每次只核对新图，并随机抽查 30 张旧图。第二条禁止写入，逐张全量核对，用于更换图床、修改图床设置或怀疑图片丢失时。失败保留旧站点，重跑会重新探测。

```bash
node catalog/tools/local-media.mjs complete --platform am5 --plan "$H"
node catalog/tools/local-media.mjs recheck --platform am5 --plan "$H"
```

用双端核对成功后得到的收据摘要 K 执行下列步骤。第一条只读本次新增和抽查的公开大图。成功标记保存在被忽略的 `catalog/.work/`，用于本机首次启用。无参数的 `verify:public` 全量复验已激活平台。首次、更换和关闭后重新启用时，新图和抽查的旧图都要求 24 小时以内的证据，且父清单未变。凭证的 `reusedFrom` 指向所沿用的旧凭证，旧凭证须保留在 `media/`。公开复验不签发双端收据。须单独复核可信本机报告、计划和审核决定，摘要只能核对内容一致性。

```bash
npm --prefix catalog run verify:public -- --platform am5 --receipt "$K"
npm --prefix catalog run release -- --platform am5 --media approved --delivery remote --receipt "$K"
npm --prefix catalog run check:release
```

若首次交付前核验时窗已过，保留正在审核的数据、图片清单、工具与撤权。先在独立副本从当前对照提交恢复成套的 `catalog/release.json` 与 `source/motherboard/`，再运行 plan、只读 recheck、候选公开复验和首次 release。每次首次激活只从相应基线生成一次正式快照。不要用尚未合入的临时快照充当父清单。已在基线生效且输入不变的图集可继续离线重建。

### 日常重建与回退

- 确认图片绑定未变后，重建页面用 `npm --prefix catalog run release -- --platform am5 --media approved --delivery remote`，无需重传。入口按清单的 modes 渲染。要关闭 AM5 图片并保留三表，使用 `npm --prefix catalog run release -- --platform am5 --media off`。Intel 同理。未交付的注册平台不进目录。
- 前版依赖由 `previousDependencies.files` 与 `previousDependencies.bindings` 一起保护。缺文件或收据时从同一版本恢复完整的一组，先核对摘要。旧 Intel 单值收据只读保留，现行 remote 对应 `a918ebc2…`，历史 dual 对应 `db09e97b…`。逐项重建原注册表及原策略，继续检查当前撤权。不得用于新激活。原 857 件大图的[退役决定](https://github.com/nimbusking/nimbusking.github.io/pull/9)只适用于原有范围。
- 单条撤图将该项移入 omitted，保留原始位置与原因，移除目标和变体，在[策略](media/policy.json)的 revokedRelations 登记 `目标ID:图种`。禁用字节时把完整摘要写入 revokedHashes，核对所有共图、缩略图及兼容版本。重新审核、验真受影响的平台，或先切换无图。禁止用旧 JSON 恢复被撤引用。远端清理与缓存处理另行决定。
- 若需完整撤销首次引入，恢复前一份一致的工程、数据、注册表、清单和主板快照，保留后续其他平台修正及撤权。不要回退文章树。中断恢复用上文的 `--recover`。本地演练只在一次性副本构造测试证据。

## 验证和发布

```bash
npm run test:r2
npm --prefix catalog test
npm --prefix catalog run check:media
npm --prefix catalog run check:release
npm --prefix catalog run test:release
# 若没有根项目依赖，可按只读检查工作流准备隔离安装
mkdir -p catalog/.work/root
cp package.json package-lock.json catalog/.work/root/
npm --prefix catalog/.work/root install --replace-registry-host=always
# 确认 origin/main 是已核实的 PR 对照基线，也可直接指定完整提交 SHA
export CATALOG_BASE="$(git rev-parse origin/main)"
npm --prefix catalog run check:site
npm --prefix catalog run check:site -- --with-post
npm --prefix catalog run check:site:media
# 使用本机 Chrome 时可直接指定 CHROME_BIN，跳过下一行安装
catalog/node_modules/.bin/playwright install chromium
npm --prefix catalog run test:e2e
```

`check:site` 从当前内容派生两份临时博客，仅移除对照组的主板页面、入口和直拷规则。两边使用站点的四个同名图标、同一份博客依赖、占位配置和 NexT 原版模板。`--with-post` 额外模拟同期新增文章和附件变化。`check:site:media` 保持博客内容相同，分别装入指定基线和候选的主板快照，核对路由、媒体、容量与 tar 大小。常规检查的候选站保存在 `catalog/.work/site/`，可用 `python3 -m http.server 4187 --bind 127.0.0.1 --directory catalog/.work/site` 查看。

主板工程及生成快照一起评审，与文章和其他工作流分开提交。核对[只读检查](../.github/workflows/catalog-check.yml)实际已运行。直接推送 main 仍触发整站部署，无法替代 PR 校验。部署后核对提交、模板、Pages 运行、目录及分享页，并按[验收矩阵](../openspec/changes/integrate-r2-blog-media/verification.md)复验。
