# Intel LGA1150 主板资料

2026-12-28 验收。[平台资料](platforms/lga1150/catalog.json)收录 **648 款**（含修订版），涉及 17 个品牌。

| 首页分档 | 芯片组及款数 |
| --- | --- |
| 高端 | Z97 共 125 款、Z87 共 96 款 |
| 主流 | H97 共 42 款、H87 共 44 款、B85 共 146 款 |
| 入门 | H81 共 180 款 |
| 商用 / 工作站 | Q87 共 12 款、C226 共 3 款 |

## 网页存档资料

不少厂商已撤下这一代主板的官网页面。其中 261 款的部分参数取自互联网档案馆保存的厂商官网原页，详情页表头标有“可能不准”，“补充资料”里可打开当时的页面。存档里的图片暂未收录。

## 处理器

全部支持 4 代。5 代 160 款支持、399 款不支持、89 款未确认。状态按各板的官方规格页、手册或处理器支持表填写，查不到的写“未确认”。

## 修订版

同型号各修订版参数不同时分开收录，例如技嘉部分 Z68 主板 1.0 版的长槽是 PCIe 2.0，1.3 版是 PCIe 3.0。参数相同的合为一条，修订号可搜索。

## 维护

字段与 [LGA1151](LGA1151_DATA.md#维护) 相同。[身份表](platforms/lga1150/identities.json)保留编号，[证据表](platforms/lga1150/evidence.json)按公开编号查 members，再按清单键查 proofs。

```sh
node tools/import-legacy.mjs lga1150
npm run release -- --platform lga1150 --media off
npm run check:release
python3 tools/verify-legacy.py lga1150
```
