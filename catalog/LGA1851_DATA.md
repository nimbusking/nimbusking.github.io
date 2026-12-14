# Intel LGA1851 主板资料

2026-12-14 整理。[平台查询页](https://nimbusk.cc/motherboard/lga1851/)收录 353 条记录。按品牌去掉型号末尾的 `(Rev. …)` 后有 339 个不同型号名。厂商分开发布规格的修订版分别收录，共用一份规格的版本保留厂商合写的版本号。华擎与 ASRock Rack 分开筛选。

## 收录范围

表中品牌链接指向各自的原始记录。每条记录的 `product_page` 指向厂商资料，`manual_en` 和 `manual_zh_cn` 对应手册，`sources` 补充下载页、其他地区规格或拆解。单击查询页的型号即可查看该板的链接。

| 品牌 | Z890 | B860 | H810 | Q870 | W880 | 记录数 | 有手册链接 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [华硕](platforms/lga1851/asus.json) | 23 | 31 | 16 | 3 | 1 | 74 | 74 |
| [微星](platforms/lga1851/msi.json) | 23 | 23 | 7 | 0 | 2 | 55 | 45 |
| [技嘉](platforms/lga1851/gigabyte.json) | 29 | 39 | 11 | 1 | 1 | 81 | 78 |
| [华擎](platforms/lga1851/asrock.json) | 18 | 33 | 8 | 1 | 0 | 60 | 60 |
| [七彩虹](platforms/lga1851/colorful.json) | 11 | 12 | 3 | 0 | 0 | 26 | 26 |
| [铭瑄](platforms/lga1851/maxsun.json) | 10 | 12 | 7 | 0 | 0 | 29 | 13 |
| [映泰](platforms/lga1851/biostar.json) | 3 | 3 | 1 | 0 | 0 | 7 | 0 |
| [精粤](platforms/lga1851/jingyue.json) | 2 | 1 | 2 | 0 | 0 | 5 | 0 |
| [恩杰](platforms/lga1851/nzxt.json) | 2 | 0 | 0 | 0 | 0 | 2 | 2 |
| [ASRock Rack](platforms/lga1851/asrockrack.json) | 1 | 0 | 0 | 0 | 5 | 6 | 6 |
| [精英](platforms/lga1851/ecs.json) | 1 | 2 | 4 | 1 | 0 | 8 | 0 |
| 合计 | 123 | 156 | 59 | 6 | 9 | 353 | 304 |

## 资料核对

1. 按插槽和芯片组查找型号，再查各地区支持页、规格页与手册。可从[华硕产品筛选](https://www.asus.com/motherboards-components/motherboards/all-series/filter?SubSpec=344888)、[华擎内存支持列表](https://www.asrock.com/support/SupportList.us.asp?cat=Memory)、[七彩虹产品库](https://www.colorful.cn/home/productlist?mid=84)和[铭瑄 Intel 产品目录](https://www.maxsun.com/collections/intel-motherboard)继续查漏。精英 8 条均来自[厂商 2026 产品指南第 6 页](https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6)。地区版、工控与 OEM 型号可能仍有遗漏。[铭瑄 Z890 VERTEX PRO](https://www.maxsun.com.cn/2026/1202/7056.html)的量产规格尚待确认，暂未纳入。
2. 对照[微星规格页](https://www.msi.com/Motherboard/MEG-Z890-GODLIKE/Specification)、[技嘉规格页](https://www.gigabyte.com/Motherboard/Z890-AORUS-MASTER/sp)或[华擎手册](https://download.asrock.com/Manual/Z890%20Pro%20RS.pdf)等逐款资料，区分全长 PCIe 插槽与实际带宽、板载存储与转接卡上限、无线扩展位与随附模块。M.2 数量筛选按板载存储位计算。端口互斥、共享带宽和修订差异写入对应字段的批注。
3. 对有冲突的参数保留依据。例如铭瑄 [MS-B860M I-CAFE 5G](https://www.maxsun.com.cn/2025/0410/6455.html) 双语手册中英文总数有出入，中文规格、英文接口明细与内部接头表均指向 2 个 SATA，记录为 2 并附注。
4. 厂商未写明的 PWM 型号只在有对应拆解证据时补入，如 [ROG MAXIMUS Z890 HERO](https://unikoshardware.com/2024/10/rog-maximus-z890-hero-review.html) 和 [MAG Z890 TOMAHAWK WIFI](https://tech4gamers.com/msi-mag-z890-tomahawk-wifi-review/)。样板可能与其他批次不同。供电组合不能直接推算实际相数或倍相方式。

353 条都有厂商资料、内存槽数、全长 PCIe 槽数、M.2 数量与布局、SATA 数及有线网络信息。253 条列有英文手册，269 条列有简中手册，两种语言有重叠。部分七彩虹、铭瑄的手册直链未能直接下载，可从对应产品支持页进入。图片、部分控制器型号、相数和接头朝向等缺少足够依据。字段缺值在详情中显示“未提供”，不能由此认定没有该功能。

## 后续更新

修改 [平台数据目录](platforms/lga1851/) 的品牌 JSON，无需工作簿。只填有资料支撑的字段，沿用 [LGA1700 字段定义](platforms/lga1700/fields.json) 中的 64 个公开字段。更新 [catalog.json](platforms/lga1851/catalog.json) 中的日期、品牌数量和来源域名。新增型号在 [identities.json](platforms/lga1851/identities.json) 分配新编号，键由品牌和规范化型号组成，更正名称时沿用原编号，停用编号不再分配。同步核对[平台测试](tests/lga1851.test.mjs)与[浏览器测试](tests/site.spec.ts)中的数量和样例。

从仓库根目录运行下列命令。生成文件由发布脚本维护。表中数字按本次快照统计，更新后应重新核对。

```bash
npm --prefix catalog test
npm --prefix catalog run release -- --platform lga1851 --media off
npm --prefix catalog run check:release
npm --prefix catalog run check:site
npm --prefix catalog run test:e2e
```
