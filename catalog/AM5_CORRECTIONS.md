# AM5 参数审核记录

[维护步骤](AM5_DATA.md) · [审核决定](platforms/am5/review.json) · [隔离索引](platforms/am5/held-links.json) · [校订](platforms/am5/overrides.json)

由 `node catalog/tools/corrections.mjs --platform am5` 生成。来源为 Andyskiwis 的三张工作表。工作簿 SHA-256 为 `d3172dce14b9e5fae525243b5b918fae90aef7b6c2da0bc558a95007b73527a5`。

每条记录属于一个 CPU 视图。“待确认”按行去重，包含地址、辅助列和不同表之间的疑点。资料列按引用次数计数，未进行联网可达性检查。

| 工作表 | 原表版本 | 记录 | 待确认 | 公开资料 | 隔离地址 | 校订 |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Raphael | 2024-09-16 | 149 | 25 | 439 | 20 | 0 |
| Phoenix 1 | 2024-03-08 | 95 | 15 | 270 | 11 | 0 |
| Phoenix 2 | 2024-03-08 | 95 | 15 | 270 | 11 | 0 |

## 按当前查询规则统计

| 工作表 | 无线自带 / 预留 / 无 / 多版本 / 未确认 | 后置 USB4 列有 / 未列 / 未确认 | 外置时钟有 / 无 / 未确认 | 原表 M.2 基础数 ≥ 3 | PCB 层数未知 |
| --- | --- | --- | --- | ---: | ---: |
| Raphael | 91 / 17 / 26 / 15 / 0 | 37 / 112 / 0 | 18 / 128 / 3 | 80 | 16 |
| Phoenix 1 | 53 / 14 / 18 / 10 / 0 | 7 / 88 / 0 | 12 / 83 / 0 | 46 | 8 |
| Phoenix 2 | 53 / 14 / 18 / 10 / 0 | 7 / 88 / 0 | 12 / 83 / 0 | 46 | 8 |

## 有证校订

本版未覆盖原表参数。以下审核决定保留原文、说明疑点或隔离不适用的跳转。

## Raphael 逐项核对

| 原位置 | 稳定编号 | 型号 | 处理 | 说明 |
| --- | --- | --- | --- | --- |
| BX18 | am5-000007 | Gigabyte X870E Aorus Pro | 隔离跳转 | 手册文件名标注 ICE，未确认适用于本版本。 |
| BY18 | am5-000007 | Gigabyte X870E Aorus Pro | 隔离跳转 | 手册文件名标注 ICE，未确认适用于本版本。 |
| AM20 | am5-000009 | Gigabyte X870E Aorus Elite WiFi7 | 重复值 | 原文与 AS20 相同。 |
| BW20 | am5-000009 | Gigabyte X870E Aorus Elite WiFi7 | 隔离跳转 | 正文夹入其他型号 Pro Ice 的地址，未确认本型号主页。 |
| BA30 | am5-000019 | Asrock X670E Taichi (&Carrara Ver) | 保留原值 | 相同型号的 DisplayPort 在 Raphael 标为 X，在两个 Phoenix 表标为 1。请按实物与手册核对。 |
| BX46 | am5-000035 | Gigabyte X670 Gaming X Ax | 隔离跳转 | 手册文件名为 Aorus Elite AX V2，与 Gaming X AX 不符。 |
| BY46 | am5-000035 | Gigabyte X670 Gaming X Ax | 隔离跳转 | 手册文件名为 Aorus Elite AX V2，与 Gaming X AX 不符。 |
| BW58 | am5-000047 | Asus Prime X870-P | 隔离跳转 | 正文夹入 Strix X870-A 的地址，未确认本型号主页。 |
| BW60 | am5-000049 | Gigabyte X870 Aorus Elite WiFi7 | 隔离跳转 | 标注为技嘉，地址却指向华硕 Prime X870-P。 |
| BX60 | am5-000049 | Gigabyte X870 Aorus Elite WiFi7 | 隔离跳转 | 手册文件名标注 ICE，未确认适用于本版本。 |
| BY60 | am5-000049 | Gigabyte X870 Aorus Elite WiFi7 | 隔离跳转 | 手册文件名标注 ICE，未确认适用于本版本。 |
| AZ64 | am5-000053 | Msi Mag X870 Tomahawk WiFi | 原表附注 | 辅助列与 AY64 的音频描述有差异，请核对厂商规格。 |
| A79 | am5-000068 | Gigabyte B650E Aorus Pro X USB4 / (实质是X870) | 保留原值 | 原表并列 B650E 与 X870，保留该项，不单独归入任一芯片组。 |
| BG80 | am5-000069 | Gigabyte B650E Aorus Elite x Ax Ice | 保留原值 | 相同型号的后置 Type-C 在 Raphael 标为 10G，在两个 Phoenix 表标为 USB4。筛选按本表原文。 |
| BW84 | am5-000073 | Gigabyte B650 Gaming X Ax(Rev 1.0/1.1/1.2)     (非Wi-Fi板型略) | 隔离跳转 | 标签的修订范围与链接不一致，请核对主板修订号。 |
| BW86 | am5-000075 | Gigabyte B650M Aorus Elite Ax (Rev 1.3) / (非Wi-Fi板型略) | 隔离跳转 | 本行标注 Rev 1.3，链接指向 Rev 1.0 / 1.1。 |
| BY101 | am5-000090 | Asrock B650E PG Riptide / WiFi | 隔离跳转 | 文件名为 TC，未确认是简体中文手册。 |
| A110 | am5-000099 | Colorful CVN B650 Frozen V14 | 保留原值 | 原表芯片组和型号批注标为 B650E，商品名含 B650，保留两种写法。 |
| A111 | am5-000100 | Colorful CVN B650M Frozen V14 | 保留原值 | 原表芯片组和型号批注标为 B650E，商品名含 B650，保留两种写法。 |
| A112 | am5-000101 | Colorful Colorfire B650M-Meow WiFi (Frozen换皮) | 保留原值 | 原表芯片组和型号批注标为 B650E，商品名含 B650，保留两种写法。 |
| BY112 | am5-000101 | Colorful Colorfire B650M-Meow WiFi (Frozen换皮) | 隔离跳转 | 手册指向 Frozen 版本，未确认与 Meow 通用。 |
| A113 | am5-000102 | Colorful Battle-AX B650M-White WiFi V14  | 保留原值 | 原表芯片组和型号批注标为 B650E，商品名含 B650，保留两种写法。 |
| A114 | am5-000103 | Colorful Battle-AX B650M-Plus V14  | 保留原值 | 原表芯片组和型号批注标为 B650E，商品名含 B650，保留两种写法。 |
| A115 | am5-000104 | NZXT N7 B650E | 保留原值 | NZXT N7 B650E 在 Raphael 表归入 B650E，在两个 Phoenix 表归入 B650。保留本表归类。 |
| BX126 | am5-000115 | Msi Pro B650M-E | 隔离跳转 | 手册文件名指向 A620M-E II，与本型号不符。 |
| BY126 | am5-000115 | Msi Pro B650M-E | 隔离跳转 | 手册文件名指向 A620M-E II，与本型号不符。 |
| BK132 | am5-000121 | Gigabyte B650M Gaming WiFi | 原表附注 | 辅助列没有明确标题，不计入 USB 数量。 |
| BK133 | am5-000122 | Gigabyte UD B650M D2H | 原表附注 | 辅助列没有明确标题，不计入 USB 数量。 |
| BK134 | am5-000123 | Gigabyte UD B650M S2H | 原表附注 | 辅助列没有明确标题，不计入 USB 数量。 |
| B143 | am5-000132 | Maxsun MS-Challenger B650M WiFi   挑战者       (非WiFi板型略) | 保留原值 | 板型列为 Mini-ITX，尺寸列标为 mATX 244 × 210。筛选保留原表板型，请核对实物。 |
| BW145 | am5-000134 | 魔固B650 Plus (WiFi板型略) | 隔离跳转 | 原表使用明文 HTTP，未确认安全替代地址。 |
| D156 | am5-000145 | Asrock A620M-H/M.2 | 保留原值 | 型号为 H/M.2，主页与手册却标为 HDV/M.2，需核对实物型号。 |
| BW156 | am5-000145 | Asrock A620M-H/M.2 | 隔离跳转 | 资料标注 HDV/M.2，与本行 H/M.2 型号不符。 |
| BX156 | am5-000145 | Asrock A620M-H/M.2 | 隔离跳转 | 资料标注 HDV/M.2，与本行 H/M.2 型号不符。 |
| BY156 | am5-000145 | Asrock A620M-H/M.2 | 隔离跳转 | 资料标注 HDV/M.2，与本行 H/M.2 型号不符。 |
| CA156 | am5-000145 | Asrock A620M-H/M.2 | 隔离跳转 | 原表型号与所列资料型号不一致，评测适用范围待核对。 |
| BV160 | am5-000149 | Asrock X600-ITX | 重复值 | 原文与本行产品主页标签相同。 |

## Phoenix 1 逐项核对

| 原位置 | 稳定编号 | 型号 | 处理 | 说明 |
| --- | --- | --- | --- | --- |
| AZ17 | am5-000155 | Asrock X670E Taichi (&Carrara Ver) | 保留原值 | 相同型号的 DisplayPort 在 Raphael 标为 X，在两个 Phoenix 表标为 1。请按实物与手册核对。 |
| BW32 | am5-000170 | Gigabyte X670 Gaming X Ax | 隔离跳转 | 手册文件名为 Aorus Elite AX V2，与 Gaming X AX 不符。 |
| BX32 | am5-000170 | Gigabyte X670 Gaming X Ax | 隔离跳转 | 手册文件名为 Aorus Elite AX V2，与 Gaming X AX 不符。 |
| BF48 | am5-000186 | Gigabyte B650E Aorus Elite x Ax Ice | 保留原值 | 相同型号的后置 Type-C 在 Raphael 标为 10G，在两个 Phoenix 表标为 USB4。筛选按本表原文。 |
| D52 | am5-000190 | Gigabyte B650 Gaming X Ax(Rev 1.0/1.1/1.2)     (非Wi-Fi板型略) | 保留原值 | 两张 Phoenix 表的修订范围与无线版本数量不同，请按实物修订号核对。 |
| BV52 | am5-000190 | Gigabyte B650 Gaming X Ax(Rev 1.0/1.1/1.2)     (非Wi-Fi板型略) | 隔离跳转 | 标签的修订范围与链接不一致，请核对主板修订号。 |
| BV54 | am5-000192 | Gigabyte B650M Aorus Elite Ax (Rev 1.3) / (非Wi-Fi板型略) | 隔离跳转 | 本行标注 Rev 1.3，链接指向 Rev 1.0 / 1.1。 |
| BX67 | am5-000205 | Asrock B650E PG Riptide / WiFi | 隔离跳转 | 文件名为 TC，未确认是简体中文手册。 |
| A75 | am5-000213 | Colorful CVN B650 Frozen V14 | 保留原值 | 原表芯片组和型号批注标为 B650E，商品名含 B650，保留两种写法。 |
| A76 | am5-000214 | Colorful CVN B650M Frozen V14 | 保留原值 | 原表芯片组和型号批注标为 B650E，商品名含 B650，保留两种写法。 |
| BW76 | am5-000214 | Colorful CVN B650M Frozen V14 | 隔离跳转 | 手册文件名为 B650 而不是本行的 B650M，适用范围待核对。 |
| BX76 | am5-000214 | Colorful CVN B650M Frozen V14 | 隔离跳转 | 手册文件名为 B650 而不是本行的 B650M，适用范围待核对。 |
| A77 | am5-000215 | Colorful Battle-AX B650M-White WiFi V14  | 保留原值 | 原表芯片组和型号批注标为 B650E，商品名含 B650，保留两种写法。 |
| A78 | am5-000216 | NZXT N7 B650E | 保留原值 | NZXT N7 B650E 在 Raphael 表归入 B650E，在两个 Phoenix 表归入 B650。保留本表归类。 |
| BJ88 | am5-000226 | Gigabyte B650M Gaming WiFi | 原表附注 | 辅助列没有明确标题，不计入 USB 数量。 |
| BJ89 | am5-000227 | Gigabyte UD B650M D2H | 原表附注 | 辅助列没有明确标题，不计入 USB 数量。 |
| BJ90 | am5-000228 | Gigabyte UD B650M S2H | 原表附注 | 辅助列没有明确标题，不计入 USB 数量。 |
| BV94 | am5-000232 | 魔固B650 Plus (WiFi板型略) | 隔离跳转 | 原表使用明文 HTTP，未确认安全替代地址。 |
| D104 | am5-000242 | Asrock A620M-H/M.2 | 保留原值 | 型号为 H/M.2，主页与手册却标为 HDV/M.2，需核对实物型号。 |
| BV104 | am5-000242 | Asrock A620M-H/M.2 | 隔离跳转 | 资料标注 HDV/M.2，与本行 H/M.2 型号不符。 |
| BW104 | am5-000242 | Asrock A620M-H/M.2 | 隔离跳转 | 资料标注 HDV/M.2，与本行 H/M.2 型号不符。 |
| BX104 | am5-000242 | Asrock A620M-H/M.2 | 隔离跳转 | 资料标注 HDV/M.2，与本行 H/M.2 型号不符。 |
| BU106 | am5-000244 | Asrock X600-ITX | 重复值 | 原文与本行产品主页标签相同。 |

## Phoenix 2 逐项核对

| 原位置 | 稳定编号 | 型号 | 处理 | 说明 |
| --- | --- | --- | --- | --- |
| AZ17 | am5-000250 | Asrock X670E Taichi (&Carrara Ver) | 保留原值 | 相同型号的 DisplayPort 在 Raphael 标为 X，在两个 Phoenix 表标为 1。请按实物与手册核对。 |
| BW32 | am5-000265 | Gigabyte X670 Gaming X Ax | 隔离跳转 | 手册文件名为 Aorus Elite AX V2，与 Gaming X AX 不符。 |
| BX32 | am5-000265 | Gigabyte X670 Gaming X Ax | 隔离跳转 | 手册文件名为 Aorus Elite AX V2，与 Gaming X AX 不符。 |
| BF48 | am5-000281 | Gigabyte B650E Aorus Elite x Ax Ice | 保留原值 | 相同型号的后置 Type-C 在 Raphael 标为 10G，在两个 Phoenix 表标为 USB4。筛选按本表原文。 |
| D52 | am5-000285 | Gigabyte B650 Gaming X Ax(Rev 1.0-1.5) / (非Wi-Fi板型略) | 保留原值 | 两张 Phoenix 表的修订范围与无线版本数量不同，请按实物修订号核对。 |
| BV52 | am5-000285 | Gigabyte B650 Gaming X Ax(Rev 1.0-1.5) / (非Wi-Fi板型略) | 隔离跳转 | 标签的修订范围与链接不一致，请核对主板修订号。 |
| BV54 | am5-000287 | Gigabyte B650M Aorus Elite Ax (Rev 1.3) / (非Wi-Fi板型略) | 隔离跳转 | 本行标注 Rev 1.3，链接指向 Rev 1.0 / 1.1。 |
| BX67 | am5-000300 | Asrock B650E PG Riptide / WiFi | 隔离跳转 | 文件名为 TC，未确认是简体中文手册。 |
| A75 | am5-000308 | Colorful CVN B650 Frozen V14 | 保留原值 | 原表芯片组和型号批注标为 B650E，商品名含 B650，保留两种写法。 |
| A76 | am5-000309 | Colorful CVN B650M Frozen V14 | 保留原值 | 原表芯片组和型号批注标为 B650E，商品名含 B650，保留两种写法。 |
| BW76 | am5-000309 | Colorful CVN B650M Frozen V14 | 隔离跳转 | 手册文件名为 B650 而不是本行的 B650M，适用范围待核对。 |
| BX76 | am5-000309 | Colorful CVN B650M Frozen V14 | 隔离跳转 | 手册文件名为 B650 而不是本行的 B650M，适用范围待核对。 |
| A77 | am5-000310 | Colorful Battle-AX B650M-White WiFi V14  | 保留原值 | 原表芯片组和型号批注标为 B650E，商品名含 B650，保留两种写法。 |
| A78 | am5-000311 | NZXT N7 B650E | 保留原值 | NZXT N7 B650E 在 Raphael 表归入 B650E，在两个 Phoenix 表归入 B650。保留本表归类。 |
| BJ88 | am5-000321 | Gigabyte B650M Gaming WiFi | 原表附注 | 辅助列没有明确标题，不计入 USB 数量。 |
| BJ89 | am5-000322 | Gigabyte UD B650M D2H | 原表附注 | 辅助列没有明确标题，不计入 USB 数量。 |
| BJ90 | am5-000323 | Gigabyte UD B650M S2H | 原表附注 | 辅助列没有明确标题，不计入 USB 数量。 |
| BV94 | am5-000327 | 魔固B650 Plus (WiFi板型略) | 隔离跳转 | 原表使用明文 HTTP，未确认安全替代地址。 |
| D104 | am5-000337 | Asrock A620M-H/M.2 | 保留原值 | 型号为 H/M.2，主页与手册却标为 HDV/M.2，需核对实物型号。 |
| BV104 | am5-000337 | Asrock A620M-H/M.2 | 隔离跳转 | 资料标注 HDV/M.2，与本行 H/M.2 型号不符。 |
| BW104 | am5-000337 | Asrock A620M-H/M.2 | 隔离跳转 | 资料标注 HDV/M.2，与本行 H/M.2 型号不符。 |
| BX104 | am5-000337 | Asrock A620M-H/M.2 | 隔离跳转 | 资料标注 HDV/M.2，与本行 H/M.2 型号不符。 |
| BU106 | am5-000339 | Asrock X600-ITX | 重复值 | 原文与本行产品主页标签相同。 |
