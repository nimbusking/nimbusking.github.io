# LGA1700 与 AM5 供电相数复核

2026-12-31。同一款 AM5 主板可能出现在三个处理器视图中。下表按记录编号统计，复核组数则按平台、来源、品牌、型号、版本及原值合并。

## Andy 原表

| 平台与视图 | 记录数 | 三项齐全 | 仅两项 | 只有总数 |
| --- | ---: | ---: | ---: | ---: |
| LGA1700 | 479 | 344 | 21 | 114 |
| AM5 Raphael | 149 | 139 | 2 | 8 |
| AM5 Phoenix 1 | 95 | 87 | 2 | 6 |
| AM5 Phoenix 2 | 95 | 86 | 2 | 7 |
| 合计 | 818 | 656 | 27 | 135 |

## 单段记录追加检索

| 范围 | 检索前仅有总数 | 新补全 | 仍仅有总数 |
| --- | ---: | ---: | ---: |
| Andy 原表 | 173 组 | 50 组（68 条） | 123 组 |
| 平台补录 | 204 组 | 25 组（33 条） | 179 组 |
| 合计 | 377 组 | 75 组（101 条） | 302 组 |

按型号检索地区官网、规格库和第三方评测。新增分项中 16 组来自厂商、29 组来自拆解评测、21 组来自第三方产品规格或报道、9 组来自 [RUHardware 的 AM5 供电表](https://adm.ruhardware.ru/blog/sovmestimost-materinskikh-plat-po-vrm/sovmestimost-vrm-amd-am5/)。后三类在页面中标注来源，社区表的并联数量按功率级合并。

- [华硕 600 系列官方规格表](https://www.asus.com/microsite/motherboard/Intel-Alder-Lake-Z690-H670-B660/pl/websites/download/ASUS_600_Full_Specs.pdf#page=1) 的型号列和供电行可对应到 8 款待补主板。[微星 MAG B660M MORTAR](https://hk.msi.com/Motherboard/MAG-B660M-MORTAR) 的地区官网明确列出 12+1+1。
- [华擎 Z690 Steel Legend WiFi 6E 拆解](https://www.hardwareluxx.ru/index.php/artikel/hardware/mainboards/52429-test-i-obzor-asrock-z690-steel-legend-wifi-6e-khoroshij-razgon-nesmotrya-na-50-a-mosfet.html?start=1) 正文分别列出核心 12、核显 1、辅助 2。厂商的 13 相与前两项合计相同。校订按核心、核显、辅助顺序录入 12+1+2。
- [昂达 B660M 评测](https://mb.yesky.com/27/725849027.shtml) 标明板型为 218 × 170 mm，6+1+1 仅用于匹配该尺寸的 Rev. 1.0。Rev. 2.0 为 220 × 180 mm，仍只列总数。

## 累计结果

[LGA1700 复核记录](lga1700-reviews.json) 和 [AM5 复核记录](am5-reviews.json) 共 288 组，其中 224 组从单个总数补出分项，64 组从两项补至三项。168 组有厂商详细资料，120 组引用拆解、第三方规格或社区供电表。详情和导出写明校订及来源。

[待补分项清单](pending.tsv) 保留仅有总数的 302 组和只有两项的 70 组，列出各视图编号。参考页面用于定位主板，部分页面未列供电规格。补充核对依据记录有用线索，包括资料冲突和版本不符，多条链接以空格分隔。未检得可引用的具体依据时记为“—”。没有任何总数的补录型号仍显示未提供，不在此清单内。

## 采用依据

- 先查同型号、内存版本及修订版的厂商规格和手册。把功率级旁的额定电流与数量分开。[华硕 PRIME X670E-PRO WIFI](https://www.asus.com/motherboards-components/motherboards/prime/prime-x670e-pro-wifi/) 明列每项数量，采用 14+2+2。
- 厂商写简略时对照第三方分项。[微星 Z690 UNIFY 拆解](https://unikoshardware.com/2021/10/msi-meg-z690-unify-review.html) 明确没有核显供电，原第二项为辅助，写作 19+0+2。未写明时不能自行补零或加一。
- 个别单项总数的分解存在分歧。例如映泰 B760M-SILVER 的 [产品报道](https://www.techpowerup.com/303729/biostar-outs-the-b760m-silver-motherboard) 与 [供电拆解](https://unikoshardware.com/2023/01/biostar-b760m-silver-review.html) 对核心数的描述不同，保留产品目录的 12 相。只找到其他版本的分项也不移用。
- 核心供电门槛按分组首项判断。[七彩虹 CVN Z790 GAMING FROZEN V20](https://www.colorful.cn/home/product?id=913&mid=84) 取 14 相。只有总数的记录查核心供电栏，核心栏缺失时不参与该项筛选。

## 维护

原表和厂商采集文件保留原文。厂商标注写在平台同名 JSON 中，补充分项写在对应的 `-reviews.json` 中。每项记录适用的 `ids`、复核前的 `from`、分项、来源、原文片段、说明和日期。构建时核对原值，原值变化时须重新检查依据。表内的问号、乘数和并联关系都不能单独用来推断辅助供电相数。
