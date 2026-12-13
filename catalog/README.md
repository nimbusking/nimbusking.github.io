# 主板数据库维护手册

[校订与图片纠偏记录](CORRECTIONS.md) · [逐图核对](IMAGE_REVIEW.md) · [本地验收结果](VERIFICATION.md) · [OpenSpec](../openspec/changes/add-motherboard-catalog/proposal.md)

## 平常写文章

继续在 `source/_posts/` 写 Markdown，照常提交到 main。GitHub Actions 沿用原有 [autodeploy.yml](../.github/workflows/autodeploy.yml)，在根目录安装博客依赖、替换 NexT 模板并执行 `npm run build`，上传一次完整 public。**日常发文无需运行下面的命令，也无需安装 catalog、持有 Excel 或转码图片。**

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

开发入口在 Vite 输出的本机地址，默认展示 lga1700。正式主题效果以完整 Hexo 构建为准。根目录没有注册 Vue 插件。修改工程后重新生成发布快照，二选一。

```bash
npm --prefix catalog run release -- --platform lga1700 --media off
npm --prefix catalog run release -- --platform lga1700 --media approved
```

`release` 先检查工作区的现有清单，在 `catalog/.work/` 生成干净候选，检查后切换 `source/motherboard/` 和 [release.json](release.json)。只有当前文件和上一版必要的散列依赖进入清单。未登记文件、手改快照或损坏文件会阻止替换。先从同一已知版本找回对应文件和清单，再重建。不要直接编辑静态包。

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

图集在 `catalog/platforms/lga1700/images/` 保留已审输入，快照在 `source/motherboard/static/images/`。工作区有两份同内容文件，Git 按内容复用对象，Hexo 只部署快照。图集限 600 MB，整站限 900 MB。每次 Actions 仍会上传整站，图片会增加上传量。容量不足时优先暂缓新图片或使用无图快照，保留原尺寸无损要求。

撤图时将 `items` 中的相应记录移入 `omitted`，保留 `ref`、`file`、`original`、原因和必要的候选 ID，清理无引用的输入变体，执行 `node catalog/tools/corrections.mjs`，更新样本后生成 approved 快照。紧急撤掉全部图片用 `--media off`。旧版清单不会保留被撤回的图或引用它们的 JSON。完整回退可从上一次通过测试的提交中恢复主板子项目、页面、清单及对应入口改动，保留此后新增的文章。不要用旧版整站 public 覆盖新站。

## 验证和发布

```bash
npm --prefix catalog test
npm --prefix catalog run check:release
npm --prefix catalog run test:release
# 若没有根项目依赖，可按只读检查工作流准备隔离安装
mkdir -p catalog/.work/root
cp package.json package-lock.json catalog/.work/root/
npm --prefix catalog/.work/root install --replace-registry-host=always
npm --prefix catalog run check:site
npm --prefix catalog run check:site -- --with-post
# 使用本机 Chrome 时可直接指定 CHROME_BIN，跳过下一行安装
catalog/node_modules/.bin/playwright install chromium
npm --prefix catalog run test:e2e
```

`check:site` 从当前内容派生两份临时博客，仅移除对照组的主板页面、入口和直拷规则。两边用同一份博客依赖、占位配置和 `origin/customer_config` 模板。若缺少该远程引用，先获取 customer_config 分支或用 `CATALOG_TEMPLATE` 指定本地已核实的提交。`--with-post` 额外模拟同期新增文章。常规检查的候选站保存在 `catalog/.work/site/`，可用 `python3 -m http.server 4187 --bind 127.0.0.1 --directory catalog/.work/site` 查看。

将 `catalog/`、`source/motherboard/`、主菜单入口、直拷项和 [只读检查工作流](../.github/workflows/catalog-check.yml) 配套评审。首次发布可先生成 off 版再单独切换 approved 版。PR 检查不读取生产密钥，不上传 Pages。直接推送 main 仍会触发原部署且不会被该检查拦截。上线后应在同一提交对应的 GitHub Actions 记录核对 build、deploy 和模板版本，访问两个新路径、原文章及分享链接，复核搜索和筛选。详见[验收手册](../openspec/changes/add-motherboard-catalog/verification.md)。
