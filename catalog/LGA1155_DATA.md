# Intel LGA1155 主板资料

2026-12-28 验收。[平台资料](platforms/lga1155/catalog.json)收录 **304 款**（含修订版），涉及 18 个品牌。只收 Z77、Z68、H77、B75，其他芯片组不收。

| 首页分档 | 芯片组及款数 |
| --- | --- |
| 高端 | Z77 共 96 款、Z68 共 85 款 |
| 主流 | H77 共 38 款、B75 共 85 款 |

## 网页存档资料

不少厂商已撤下这一代主板的官网页面。其中 170 款的部分参数取自互联网档案馆保存的厂商官网原页，详情页表头标有“可能不准”，“补充资料”里可打开当时的页面。存档里的图片暂未收录。

## 处理器

2 代 263 款支持、41 款未确认。3 代 289 款支持、15 款未确认。状态按各板的官方规格页、手册或处理器支持表填写，查不到的写“未确认”。

## 修订版

同型号各修订版参数不同时分开收录，例如技嘉部分 Z68 主板 1.0 版的长槽是 PCIe 2.0，1.3 版是 PCIe 3.0。参数相同的合为一条，修订号可搜索。

## 维护

字段与 [LGA1151](LGA1151_DATA.md#维护) 相同。[身份表](platforms/lga1155/identities.json)保留编号，[证据表](platforms/lga1155/evidence.json)按公开编号查 members，再按清单键查 proofs。

```sh
node tools/import-legacy.mjs lga1155
npm run release -- --platform lga1155 --media off
npm run check:release
python3 tools/verify-legacy.py lga1155
```
