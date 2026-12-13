# 主板数据库维护手册

[校订与图片纠偏记录](CORRECTIONS.md) · [逐图核对](IMAGE_REVIEW.md) · [本地验收结果](VERIFICATION.md) · [OpenSpec](../openspec/changes/add-motherboard-catalog/proposal.md)

## 平常写文章

继续在 `source/_posts/` 写 Markdown，照常提交到 main。GitHub Actions 沿用原有 [autodeploy.yml](../.github/workflows/autodeploy.yml)，在根目录安装博客依赖、替换 NexT 模板并执行 `npm run build`，上传一次完整 public。**日常发文无需运行下面的命令，也无需安装 catalog、持有 Excel、转码图片或配置 R2 凭据。** 附件继续放在同名目录，重命名时同步正文引用并保留需要兼容的旧文件。主板媒体任务失败不影响文章使用已提交快照发布。

从全站主菜单选择“主板参数查询”，位置在“首页”和“关于”之间。手机上先展开左上角菜单。入口由 [NexT 菜单配置](../_config.next.yml) 管理。`/motherboard/` 是静态目录，`/motherboard/lga1700/` 才会加载 Vue、局部样式和一份 JSON。直接把 HTML 当成本机文件打开会受到同源限制，请通过站点预览。

输入型号、品牌或规格，空格分词并取交集。可以试试“微星 DDR5 AX211”或“迫击炮”。同一条件的多个选项取并集，切换条件会回第一页。手机点“筛选条件”展开。选 2 至 4 款进入对比，勾选仅显示差异时会保留不同的限制与批注。点击型号查看 13 组原文、修订说明与资料来源。

切换“图片浏览”可在同一筛选结果下并排看主板和后置接口。可直接分享 `/motherboard/lga1700/?v=1&gallery=1`。点击图片放大，点击型号查看参数。查看器支持原始像素、适合窗口、双击、拖动和双指缩放。键盘可用 `+`、`-`、`1`、`0`，方向键切图，Esc 关闭。部分版本共图，请留意图注。普通列表和技术文章不下载主板图片。图片浏览、详情和对比的缩略图在靠近可视范围时才加载，点击放大后会尽量沿用缩略图预览，直到无损大图解码完成。[各页缩略图大小与首屏实测](VERIFICATION.md)可供排查流量。

分享地址可以还原公开条件。个人收藏、显示偏好和对比候选保存在当前浏览器。仅收藏状态的分享地址排除私人条件。可在页尾“数据与本机设置”中清除本平台记录。导出按当前可见列、排序及全部匹配行生成 UTF-8 BOM CSV。可能触发表格公式的文本会加单引号，前导控制字符会转义。外部软件重存 CSV 后可能丢失保护。

## 修改主板页面或数据

以下命令从仓库根目录执行。使用 Node 24、Python 3.11 以上。下列指令只生成候选文件，均不推送、不部署。

```bash
npm --prefix catalog ci
npm --prefix catalog run dev
# 需要看图时可改用 MEDIA=approved npm --prefix catalog run dev
```

开发入口在 Vite 输出的本机地址，默认展示 lga1700。正式主题效果以完整 Hexo 构建为准。根目录没有注册 Vue 插件。**下列命令仅用于回退。** 第一条关闭图片，第二条切回同源。继续使用 R2 时请使用下方的收据发布流程。

```bash
npm --prefix catalog run release -- --platform lga1700 --media off
npm --prefix catalog run release -- --platform lga1700 --media approved --delivery local
```

`release` 先检查工作区的现有清单，在 `catalog/.work/` 生成干净候选，检查后切换 `source/motherboard/` 和 [release.json](release.json)。清单区分当前文件、上版依赖和[冻结的历史资源](media/legacy.json)，同路径只保存一份。未登记文件、手改快照或损坏文件会阻止替换。先从同一已知版本找回对应文件和清单，再重建。不要直接编辑静态包。若切换中断并留下 `catalog/.work/release.pending`，先确认没有任务仍在运行，保留临时目录，执行 `npm --prefix catalog run release -- --recover` 后用 `check:release` 复核。

## 修改校订与更新原表

1. 数据源为 Andyskiwis 整理的 Sheet1，原表于 2024-10-09 停更。`platforms/lga1700/fields.json` 按 A 至 BW 定义 75 列。原始 479 行包含被隐藏的 369 行。对同版数据做更正，在 [overrides.json](platforms/lga1700/overrides.json) 中逐条记录原值、目标、单元格、ID、依据和确认程度。不得直接覆盖 `source.json` 中的原值。变更后执行 `node catalog/tools/corrections.mjs` 更新留痕，校对报告中的统计与文字说明。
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
6. 添加平台时在 `platforms/index.json` 注册唯一 slug、名称和适配器。按现有目录准备字段、别名、稳定身份和版本基准。当前实现只启用 LGA1700 适配器。不同的表格结构须在导入、`tools/data.mjs` 和 `src/catalog.ts` 增加适配与黄金样本，不能只改平台名套用旧列。按新 slug 运行 release，检查旧平台路由和数据不变。

## 图片独立处理与撤销

```bash
npm --prefix catalog run media -- --platform lga1700 --xlsx "$XLSX"
```

使用 ImageMagick 7.1.2-36，从工作簿直接读取媒体。大图按原始宽高编码无损 WebP（method 6、exact、quality 100），去掉元数据，比较源图与成品的尺寸及完整 RGBA8 像素流 SHA-256，保留透明区的 RGB。预览图单独缩至 360 × 320 以内，质量 78。默认复核缓存和输入像素，命令末尾加 `--fresh` 可重新转码。所有编码和核验在本地完成。

`media-audit.json` 记录原始放置与异常。`media-candidate.json` 的 id 只说明锚点所在行。**禁止按锚点行或文件序号直接挂图。** 按实物丝印、内存版本、板型与后置接口逐项判定，将核实记录填入 [media.json](platforms/lga1700/media.json)。target 指向实际主板 ID，reason 写明证据，复制两个已核准变体到同级 images 目录。仅这些变体可进入发布目录。内容相同的变体共用文件名。

## 主板图片发布和恢复

**LGA1700 放大图使用 R2（`remote`）。** 核准输入在 `catalog/platforms/lga1700/images/`。Hexo 只发布 `source/motherboard/` 快照。v2 数据中的 954 处引用对应 857 张 R2 大图。站内保留 857 张缩略图。旧站内大图直链已退役。遇到旧页面无法打开图片时请刷新查询页。站内主板 WebP 上限 600,000,000 B，整站上限 900,000,000 B，均计入兼容文件。R2 另计。普通列表不请求图片。缩略图从站内读取，主动放大才读 `https://img.nimbusk.cc/mb/full/<完整 SHA-256>.webp`。超时 15 秒、解码失败或尺寸不符时可保留预览、重试或关闭，参数不受影响。

1. **准备。** 在干净副本执行 `npm --prefix catalog run check:media` 核验核准图和 RGBA，再用 `MEDIA_DELIVERY=remote npm --prefix catalog run media:plan` 查看本地计划。两者均不上传。新增或替换按新内容摘要生成新键，禁止覆盖旧键。
2. **上传与验真。** 维护者在 GitHub Actions 选择 `main` 手动触发 [R2 主板原图计划与验真](../.github/workflows/media-publish.yml)。写入只用限制到 main 的 `r2-media-production` 环境，未设置人工环境 reviewer。按当前交付方式选择 `delivery=remote`，先运行 `plan`，核对工具与输入提交、前驱清单、计划摘要、公开授权及费用，再选择阶段并将 H 填入 `confirm`。工具固定桶 `nimbusk-media`，在环境配置变量 `R2_ACCOUNT_ID` 和机密 `R2_ACCESS_KEY_ID`、`R2_SECRET_ACCESS_KEY` 即可。已有外图的日常更新只需按下一步执行全量任务，无需分批。仅首次迁移使用 `dual` 分批。默认按 `sample` 四图观察至少 24 小时（仅本次冻结图集可按 [G3 特批](../openspec/changes/integrate-r2-blog-media/runbook.md#release-gates) 使用已通过的四图复验立即扩批），再运行 `batch-100`、`batch-400`、`batch-857`。分批和首轮 `complete`、`recheck` 须将紧邻的前序成功运行 ID 填入 `previous_run`（后两者均填 `batch-857` 的运行 ID）。同一计划须在工件有效期内操作，主线前进导致 H 改变时重新规划和验证。任一失败停止扩批，复核同一计划后重试。不要将凭据放入仓库或工件。
3. **放行。** 首批 `complete` 逐一核验存储端和公开 HTTPS 的 857 个对象、954 条关联。样本及分批报告不能发布。用可信运行的计划、收据及核准输入复建候选，核对运行与摘要。首次激活须使用 24 小时内的有效收据，合并前在候选副本执行 `npm --prefix catalog run verify:public` 全量联网复验。通过回归并获准切换后，单独合并媒体 PR，由原 main 部署发布。媒体任务本身不部署。首次双份切换依据[首批全量记录](https://github.com/nimbusking/nimbusking.github.io/actions/runs/49165679420)。本次清理通过[全量只读复验](https://github.com/nimbusking/nimbusking.github.io/actions/runs/49168585554)。后续变更须基于当前主线重新规划。用 `complete` 核对并按需新增对象，只读复验用 `recheck`。将匹配的计划和收据置于 `catalog/media/plans/` 和 `catalog/media/receipts/` 后，使用 `npm --prefix catalog run release -- --platform lga1700 --media approved --delivery remote --receipt "$K"` 重建，`K` 为该次收据文件的完整 SHA-256。按候选清单核对快照后再提 PR。
4. **兼容和回收。** [本次决定](https://github.com/nimbusking/nimbusking.github.io/pull/9)批准跳过建议的 30 天观察，按 [retire](media/policy.json) 从 Pages 移出 857 张站内大图及 5 份旧依赖，共 535,307,582 B。只清理前一份清单中的过期文件。新图集仍需单独决定兼容期与退役范围。仅新域名无法转发旧主站路径。不得直接清空 WebP、删除核准输入或自动清桶。
5. **回退与撤图。** 在最新文章基线上用上方 `local` 命令重建获准同源图集。同源恢复后若需再次启用外图，先确认全部应保留的本地图已恢复，再在保留撤权列表的前提下将策略切回 `retain`，清空 retirementApproval 并再次生成 `local` 快照。检查通过后以该基线重新走首期双份验真流程。容量不足改用 `off`，已承诺的旧链仍计入预算。仍超限则停止发布，保留上一有效站点。单条撤图将记录从 `items` 移至 `omitted`，保留定位和原因，并在策略 `revokedRelations` 登记 `目标ID:图种`，共图的有效引用保留。全局禁止还须核查所有关联、缩略图和大图，登记 `revokedHashes`。同步校订记录和测试，复核被退役的旧 JSON。任何恢复都不得绕过撤权或覆盖新文章。外部对象清理、缓存处置另行审批。

详见[发布与回退手册](../openspec/changes/integrate-r2-blog-media/runbook.md)和[数据契约](../openspec/changes/integrate-r2-blog-media/data-contract.md)。

## 验证和发布

```bash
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

`check:site` 从当前内容派生两份临时博客，仅移除对照组的主板页面、入口和直拷规则。两边用同一份博客依赖、占位配置和 `origin/customer_config` 模板。若缺少该远程引用，先获取 customer_config 分支或用 `CATALOG_TEMPLATE` 指定本地已核实的提交。`--with-post` 额外模拟同期新增文章和附件变化。`check:site:media` 保持博客内容相同，分别装入指定基线和候选的主板快照，核对路由、媒体、容量与 tar 大小。常规检查的候选站保存在 `catalog/.work/site/`，可用 `python3 -m http.server 4187 --bind 127.0.0.1 --directory catalog/.work/site` 查看。

主板工程及生成快照一起评审，与文章和其他工作流分开提交。核对[只读检查](../.github/workflows/catalog-check.yml)实际已运行。直接推送 main 仍触发整站部署，无法替代 PR 校验。部署后核对提交、模板、Pages 运行、目录及分享页，并按[验收矩阵](../openspec/changes/integrate-r2-blog-media/verification.md)复验。
