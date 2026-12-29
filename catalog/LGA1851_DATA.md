# Intel LGA1851 主板资料

共 376 条，含修订版。2026-12-26 根据昂达、影驰、超微、铭瑄、技嘉、尔英和微星的官网资料补录 21 条。2026-12-28 补收华擎 Z890-Plus 和技嘉 B860M D2H，参数取自网页存档里的官网旧页面，详情表头注明可能不准，暂无图片。按[十二项关键规格](LGA1700_DATA.md)核对，缺少三项及以上的型号暂不收录。本次没有因此排除的型号。手册和产品页按厂商实际提供的资料列出。

补录层依据厂商官网规格页、说明书及主板和背板照片交叉核验，共绑定 39 张图片。18 款有两张、3 款有一张，2 款无图。超微 X14SAE 的 VGA 按说明书标为 X，该接口仅限 X14SAE-F。

## 首批资料与图片统计

2026-12-14 整理。[平台查询页](https://nimbusk.cc/motherboard/lga1851/)首批收录 353 条记录。按品牌去掉型号末尾的 `(Rev. …)` 后有 339 个不同型号名。厂商分开发布规格的修订版分别收录，共用一份规格的版本保留厂商合写的版本号。华擎与 ASRock Rack 分开筛选。

## 收录范围

表中品牌链接指向各自的原始记录。手册数量包含 [2026-12-25 校订与补充](LGA1851_CORRECTIONS.md)。每条记录的 `product_page` 指向厂商资料，`manual_en` 和 `manual_zh_cn` 对应手册，`sources` 补充下载页、其他地区规格或拆解。单击查询页的型号即可查看该板的链接。

| 品牌 | Z890 | B860 | H810 | Q870 | W880 | 记录数 | 有手册链接 | 主板图 | 后置接口图 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [华硕](platforms/lga1851/asus.json) | 23 | 31 | 16 | 3 | 1 | 74 | 74 | 74 | 71 |
| [微星](platforms/lga1851/msi.json) | 23 | 23 | 7 | 0 | 2 | 55 | 50 | 55 | 54 |
| [技嘉](platforms/lga1851/gigabyte.json) | 29 | 39 | 11 | 1 | 1 | 81 | 80 | 30 | 30 |
| [华擎](platforms/lga1851/asrock.json) | 18 | 33 | 8 | 1 | 0 | 60 | 60 | 59 | 59 |
| [七彩虹](platforms/lga1851/colorful.json) | 11 | 12 | 3 | 0 | 0 | 26 | 26 | 26 | 26 |
| [铭瑄](platforms/lga1851/maxsun.json) | 10 | 12 | 7 | 0 | 0 | 29 | 13 | 29 | 26 |
| [映泰](platforms/lga1851/biostar.json) | 3 | 3 | 1 | 0 | 0 | 7 | 0 | 7 | 7 |
| [精粤](platforms/lga1851/jingyue.json) | 2 | 1 | 2 | 0 | 0 | 5 | 0 | 5 | 5 |
| [恩杰](platforms/lga1851/nzxt.json) | 2 | 0 | 0 | 0 | 0 | 2 | 2 | 2 | 2 |
| [ASRock Rack](platforms/lga1851/asrockrack.json) | 1 | 0 | 0 | 0 | 5 | 6 | 6 | 0 | 0 |
| [精英](platforms/lga1851/ecs.json) | 1 | 2 | 4 | 1 | 0 | 8 | 0 | 0 | 0 |
| 合计 | 123 | 156 | 59 | 6 | 9 | 353 | 311 | 287 | 280 |

## 图片浏览

[查看图集](https://nimbusk.cc/motherboard/lga1851/?v=1&gallery=1)或[只看两张图都齐全的主板](https://nimbusk.cc/motherboard/lga1851/?v=1&gallery=1&images=both)。按型号和修订版计，287 条有主板图和后置接口图，66 条暂缺，厂商共用的图片附有图注。其中 7 条的后置接口图于 2026-12-28 补入，登记在[补录图片清单](platforms/lga1851/added/media.json)。

- 每张图片在[图集清单](platforms/lga1851/media.json)中保留目标编号、图种、厂商页面 `ref`、图片链接 `evidence`、核对说明、原件及两个成品的摘要。例如[微星型号相册](https://www.msi.com/Motherboard/MEG-Z890-GODLIKE/Gallery)、[华擎产品页](https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro%20RS/index.asp)及[技嘉修订版图集](https://www.aorus.com/motherboards/b860-ds3h-wifi6e-rev-13/gallery)。
- 主板优先用正面俯视图，少数为斜拍图。后置接口单独选图。没有使用包装、主板背面或其他型号图片填空。[映泰 B860MT-E PRO](https://www.biostar-europe.com/app/en/mb/introduction.php?S_ID=1166)的官网标 Ver. 6.1，厂商相册里的样板丝印为 Ver. 6.0，详情中单独标明。
- [待补图记录](https://nimbusk.cc/motherboard/lga1851/?v=1&images=none)包括技嘉 51 条、精英 8 条、ASRock Rack 6 条和华擎 B860M-HDVP。精英产品指南只有低清缩图，其他记录未取得能可靠对应型号或修订版的公开产品照片。部分地区站点或图片直链会限制访问。
- 官网没有独立背板图时，从官方侧视图裁出接口一侧，或采用官网标注图、手册配图。图注写明来源，参数仍以规格页和手册为准。

## 资料核对

1. 按插槽和芯片组查找型号，再查各地区支持页、规格页与手册。可从[华硕产品筛选](https://www.asus.com/motherboards-components/motherboards/all-series/filter?SubSpec=344888)、[华擎内存支持列表](https://www.asrock.com/support/SupportList.us.asp?cat=Memory)、[七彩虹产品库](https://www.colorful.cn/home/productlist?mid=84)和[铭瑄 Intel 产品目录](https://www.maxsun.com/collections/intel-motherboard)继续查漏。精英 8 条均来自[厂商 2026 产品指南第 6 页](https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6)。地区版、工控与 OEM 型号可能仍有遗漏。[铭瑄 Z890 VERTEX PRO](https://www.maxsun.com.cn/2026/1202/7056.html)的量产规格尚待确认，暂未纳入。
2. 对照[微星规格页](https://www.msi.com/Motherboard/MEG-Z890-GODLIKE/Specification)、[技嘉规格页](https://www.gigabyte.com/Motherboard/Z890-AORUS-MASTER/sp)或[华擎手册](https://download.asrock.com/Manual/Z890%20Pro%20RS.pdf)等逐款资料，区分全长 PCIe 插槽与实际带宽、板载存储与转接卡上限、无线扩展位与随附模块。M.2 数量筛选按板载存储位计算。端口互斥、共享带宽和修订差异写入对应字段的批注。
3. 对有冲突的参数保留依据。例如铭瑄 [MS-B860M I-CAFE 5G](https://www.maxsun.com.cn/2025/0410/6455.html) 双语手册中英文总数有出入，中文规格、英文接口明细与内部接头表均指向 2 个 SATA，记录为 2 并附注。
4. 厂商未写明的 PWM 型号只在有对应拆解证据时补入，如 [ROG MAXIMUS Z890 HERO](https://unikoshardware.com/2024/10/rog-maximus-z890-hero-review.html) 和 [MAG Z890 TOMAHAWK WIFI](https://tech4gamers.com/msi-mag-z890-tomahawk-wifi-review/)。样板可能与其他批次不同。供电组合不能直接推算实际相数或倍相方式。

353 条都有厂商资料、内存槽数、全长 PCIe 槽数、M.2 数量与布局、SATA 数及有线网络信息。265 条列有英文手册，277 条列有简中手册，两种语言有重叠。部分七彩虹、铭瑄的手册直链未能直接下载，可从对应产品支持页进入。部分控制器型号、相数和接头朝向等缺少足够依据。字段缺值在详情中显示“未提供”，不能由此认定没有该功能。

## 后续更新

同版校订追加到 [overrides.json](platforms/lga1851/overrides.json)，由构建工具按编号叠加。原始品牌资料与身份表保持不变。运行 `node catalog/tools/corrections.mjs --platform lga1851` 更新校订记录。

换版时修改 [平台数据目录](platforms/lga1851/) 的品牌 JSON，无需工作簿。只填有资料支撑的字段，沿用 [LGA1700 字段定义](platforms/lga1700/fields.json) 中的 64 个公开字段。更新 [catalog.json](platforms/lga1851/catalog.json) 中的日期、品牌数量和来源域名。新增型号在 [identities.json](platforms/lga1851/identities.json) 分配新编号，键由品牌和规范化型号组成，更正名称时沿用原编号，停用编号不再分配。同步核对[平台测试](tests/lga1851.test.mjs)与[浏览器测试](tests/site.spec.ts)中的数量和样例。

## 图片整理和发布

1. 准备本机核对清单。文件为 JSON 数组，每项包括主板编号 `id`、图种 `role`（`board` 或 `rear_io`）、厂商产品页 `page`、原图网址 `url`、本机原图路径 `file`、逐图核对说明 `reason` 和可选的 `caption`。新增选图时应包含继续采用的旧图。缺少的组合会单列到 `omitted`。核对新增的厂商域名并更新 [图片来源校验](tools/lga1851-data.mjs)。
2. 下列脚本在本机使用 ImageMagick 去除纯色外边并留 4 像素余量，竖放的接口图逆时针旋转至横向。长边超过 2048 像素的图片按比例缩小。按处理后像素生成无损 WebP 并核对 RGBA，再用 [compact_media.py](tools/compact_media.py) 转为质量 95 的有损 WebP 供线上使用，缩略图不超过 360 × 320。原件和成品留在仓库外的独占目录，默认路径为 `/mnt/soft/doc/lga1851-media-<数据摘要前16位>`。如需恢复本机候选，从备份的 `images/` 复制同名文件到 `catalog/.work/lga1851/images/` 并运行计划核验。Git 只收录缩略图、核对清单与签发的发布证据。

```bash
python3 catalog/tools/lga1851_media.py "$REVIEW" --install
node catalog/tools/local-media.mjs plan --platform lga1851
```

3. 首次启用或更改数据及图片后，执行[本机传输与公开复验](README.md#本机传输与公开复验)流程，所有平台参数改为 `--platform lga1851`。只读复验已存在的完整图集用 `recheck`。需要新建公开对象时用 `complete`，只允许在已确认的范围内上传。上线前检查原始备份、缩略图、R2 存储端和公开读回结果。仅暂时关闭图集时使用 `--media off`。

## 重建与验证

当图片和数据未变且已在当前清单启用时，从仓库根目录运行下列命令。生成文件由发布脚本维护。表中数字按本次快照统计，更新后应重新核对。

```bash
npm --prefix catalog test
npm --prefix catalog run release -- --platform lga1851 --media approved --delivery remote
npm --prefix catalog run check:release
npm --prefix catalog run check:media
npm --prefix catalog run check:site
npm --prefix catalog run test:e2e
```
