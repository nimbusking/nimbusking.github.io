# AM5 参数审核记录

[维护步骤](AM5_DATA.md) · [审核决定](platforms/am5/review.json) · [隔离索引](platforms/am5/held-links.json) · [校订](platforms/am5/overrides.json)

由 `node catalog/tools/corrections.mjs --platform am5` 生成。来源为 Andyskiwis 的三张工作表。工作簿 SHA-256 为 `d3172dce14b9e5fae525243b5b918fae90aef7b6c2da0bc558a95007b73527a5`。

每条记录属于一个 CPU 视图。“待确认”按行去重，包含地址、辅助列和不同表之间的疑点。资料列按引用次数计数，生成报告时不联网。

| 工作表 | 原表版本 | 记录 | 待确认 | 公开资料 | 隔离地址 | 校订 |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Raphael | 2024-09-16 | 149 | 7 | 464 | 20 | 120 |
| Phoenix 1 | 2024-03-08 | 95 | 7 | 274 | 11 | 79 |
| Phoenix 2 | 2024-03-08 | 95 | 7 | 274 | 11 | 89 |

## 按当前查询规则统计

| 工作表 | 无线自带 / 预留 / 无 / 多版本 / 未确认 | 后置 USB4 列有 / 未列 / 未确认 | 外置时钟有 / 无 / 未确认 | 原表 M.2 基础数 ≥ 3 | PCB 层数未知 |
| --- | --- | --- | --- | ---: | ---: |
| Raphael | 91 / 17 / 26 / 15 / 0 | 37 / 112 / 0 | 18 / 128 / 3 | 80 | 16 |
| Phoenix 1 | 53 / 14 / 18 / 10 / 0 | 7 / 88 / 0 | 12 / 83 / 0 | 46 | 8 |
| Phoenix 2 | 53 / 14 / 18 / 10 / 0 | 7 / 88 / 0 | 12 / 83 / 0 | 44 | 8 |

## 有证校订

隔离地址仍按原表统计。校订采用已核实的替代手册，保留原始审核决定供追溯。

| 工作表与单元格 | 稳定编号 | 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- | --- | --- |
| Raphael!BY12 | am5-000001 | 简体中文手册 | 空白 | 版本1.3 2026年2月 | 微星简体中文手册正文列出本型号，版本取自修订记录。[依据](https://download.msi.cn/archive/mnu_exe/mb/MEGX870EGODLIKE_SChinese.pdf) |
| Raphael!BF15 | am5-000004 | 后置 USB 汇总 | 8A4C | 9A4C | 华硕后置共 13 口，其中 USB 10Gbps 的 Type-A 有 9 个，Type-C 共 4 个。[依据](https://rog.asus.com/motherboards/rog-strix/rog-strix-x870e-e-gaming-wifi/spec/) |
| Raphael!BH15 | am5-000004 | 后置 Type-A 10G | 8 | 9 | 华硕后置共 13 口，其中 USB 10Gbps 的 Type-A 有 9 个，Type-C 共 4 个。[依据](https://rog.asus.com/motherboards/rog-strix/rog-strix-x870e-e-gaming-wifi/spec/) |
| Raphael!BY15 | am5-000004 | 简体中文手册 | 空白 | 第四版 2025年7月 C26676 | 华硕手册正文列出本型号，版次见封面。[依据](https://dlcdnets.asus.com/pub/ASUS/mb/SocketAM5/ROG_STRIX_X870E-E_GAMING_WIFI/C26676_ROG_STRIX_X870E-E_GAMING_WIFI_EM_V4_WEB.pdf) |
| Raphael!BX16 | am5-000005 | 英文手册 | 空白 | First Edition Oct 2024 E23930 | 华硕手册正文列出本型号，版次见封面。[依据](https://dlcdnets.asus.com/pub/ASUS/mb/SocketAM5/ProArt_X870E-CREATOR_WIFI/E23930_ProArt_X870E-CREATOR_WIFI_EM_WEB.pdf) |
| Raphael!BY16 | am5-000005 | 简体中文手册 | 空白 | 第一版 2024年9月 C23930 | 华硕手册正文列出本型号，版次见封面。[依据](https://dlcdnets.asus.com/pub/ASUS/mb/SocketAM5/ProArt_X870E-CREATOR_WIFI/C23930_ProArt_X870E-CREATOR_WIFI_EM_WEB.pdf) |
| Raphael!BY21 | am5-000010 | 简体中文手册 | 空白 | 版本1.2 2026年3月 | 微星简体中文手册正文列出本型号，版本取自修订记录。[依据](https://download.msi.cn/archive/mnu_exe/mb/MPGX870ECARBONWIFI_SChinese.pdf) |
| Raphael!BO22 | am5-000011 | USB 2.0 9-pin 接针 | 2.5x* | 2x | 接针表列出两组 USB 2.0 接针，共支持四口。原表另计的 JAF 未列在接针表中。[依据](https://download.asrock.com/Manual/X870E%20Taichi.pdf) |
| Raphael!BQ22 | am5-000011 | 5V 灯效接针 | 4* | 3 | 手册仅列 ADDR_LED1 至 ADDR_LED3 三个可寻址灯效接针，原表另计的 JAF 未列在内。[依据](https://download.asrock.com/Manual/X870E%20Taichi.pdf) |
| Raphael!AI25 | am5-000014 | PCIe 3.0 x4 插槽 | 空白 | - | 完整扩展槽清单没有对应物理短槽。按插槽形态统计，x16 长槽以 x4 运行仍计入长槽。[依据](https://rog.asus.com/motherboards/rog-crosshair/rog-crosshair-x670e-extreme-model/spec/) |
| Raphael!BP27 | am5-000016 | 风扇接针 | 9x | 8x | 手册和规格页均列出 1 个 CPU、2 个水泵和 5 个系统风扇接针，共 8 个。[依据](https://download.msi.com/archive/mnu_exe/mb/MEGX670EACE.pdf) |
| Raphael!BI36 | am5-000025 | 后置 Type-A 5G | 4 | 5 | 华硕后置 Gen 1 为 5 个 Type-A，分项合计与 8A2C 相符。[依据](https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-x670e-plus-wifi/techspec/) |
| Raphael!BG51 | am5-000040 | 后置 Type-C | 2xUSB4 / 1x20G | 2xUSB4 / 1x10G | 后置第三个 C 口为 USB 3.2 Gen 2（10G），Gen 2x2 在前置。[依据](https://rog.asus.com/motherboards/rog-crosshair/rog-crosshair-x670e-gene-model/spec/) |
| Raphael!AN52 | am5-000041 | SATA III 接口数量 | 2x / On / Rog / Fps-II / Card | 0x* | 华硕注明板上没有 SATA 接口，ROG FPS-II Card 附卡可提供 2 口。[依据](https://rog.asus.com/motherboards/rog-strix/rog-strix-x670e-i-gaming-wifi-model/spec/) |
| Raphael!AW52 | am5-000041 | 3.5 mm 音频接口数 | 1x / on  / Hive | 2x / on  / Hive | 本列统计 3.5 mm 接口。HIVE 有耳麦孔，以及兼容 3.5 mm 麦克风的光纤复用孔，共两个。[依据](https://rog.asus.com.cn/motherboards/rog-strix/rog-strix-x670e-i-gaming-wifi-model/) |
| Raphael!AN53 | am5-000042 | SATA III 接口数量 | 2x / On / Rog / Fps / Card | 0x* | 华硕注明板上没有 SATA 接口，ROG FPS Card 附卡可提供 2 口。[依据](https://rog.asus.com/motherboards/rog-strix/rog-strix-x870-i-gaming-wifi/spec/) |
| Raphael!BY53 | am5-000042 | 简体中文手册 | 空白 | 第一版 2024年10月 C24082 | 华硕手册正文列出本型号，版次见封面。[依据](https://dlcdnets.asus.com/pub/ASUS/mb/SocketAM5/ROG_STRIX_X870-I_GAMING_WIFI/C24082_ROG_STRIX_X870-I_GAMING_WIFI_EM_WEB.pdf) |
| Raphael!BX54 | am5-000043 | 英文手册 | 空白 | First Edition Sep 2024 E24078 | 华硕手册正文列出本型号，版次见封面。[依据](https://dlcdnets.asus.com/pub/ASUS/mb/SocketAM5/ROG_STRIX_X870-F_GAMING_WIFI/E24078_ROG_STRIX_X870-F_GAMING_WIFI_EM_WEB.pdf) |
| Raphael!BY64 | am5-000053 | 简体中文手册 | 空白 | 版本1.1 2026年11月 | 微星简体中文手册正文列出本型号，版本取自修订记录。[依据](https://download.msi.cn/archive/mnu_exe/mb/MAGX870TOMAHAWKWIFI_SChinese.pdf) |
| Raphael!S65 | am5-000054 | Vcore 每相 MOSFET | TBD | SPS / 60A | 厂商 Vcore 栏明确标明 60A SPS，未给芯片型号和并联数。[依据](https://www.msi.cn/Motherboard/X870-GAMING-PLUS-WIFI) |
| Raphael!BY65 | am5-000054 | 简体中文手册 | 空白 | 版本2.2 2025年2月 | 微星简体中文手册正文列出本型号，版本取自修订记录。[依据](https://download.msi.cn/archive/mnu_exe/mb/X870GAMINGPLUSWIFI_SChinese.pdf) |
| Raphael!BY66 | am5-000055 | 简体中文手册 | 空白 | 版本1.1 2025年2月 | 微星简体中文手册正文列出本型号，版本取自修订记录。[依据](https://download.msi.cn/archive/mnu_exe/mb/PROX870-PWIFI_SChinese.pdf) |
| Raphael!AH72 | am5-000061 | PCIe 4.0 x4 插槽 | 空白 | - | 完整扩展槽清单没有对应物理短槽。按插槽形态统计，x16 长槽以 x4 运行仍计入长槽。[依据](https://rog.asus.com/motherboards/rog-strix/rog-strix-b650-a-gaming-wifi-model/spec/) |
| Raphael!AX72 | am5-000061 | S/PDIF | 1 | X | 后置完整清单只列 5 个音频插孔，S/PDIF Out header 属于内部接针。[依据](https://rog.asus.com/motherboards/rog-strix/rog-strix-b650-a-gaming-wifi-model/spec/) |
| Raphael!AH73 | am5-000062 | PCIe 4.0 x4 插槽 | 空白 | - | 完整扩展槽清单没有对应物理短槽。按插槽形态统计，x16 长槽以 x4 运行仍计入长槽。[依据](https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b650-plus-wifi/techspec/) |
| Raphael!AX74 | am5-000063 | S/PDIF | X | 1 | 官网后置清单列明 1 个光纤输出。[依据](https://www.asus.com/motherboards-components/motherboards/prime/prime-b650-plus/techspec/) |
| Raphael!BY101 | am5-000090 | 简体中文手册 | 版本1.0 2022年7月 | https://download.asrock.com/Manual/B650E%20PG%20Riptide%20WiFi_CN.pdf | 原链接为繁体中文手册，简介还混写了 B650M。厂商简体中文手册正文列出本型号。[依据](https://download.asrock.com/Manual/B650E%20PG%20Riptide%20WiFi_CN.pdf) |
| Raphael!AW103 | am5-000092 | 3.5 mm 音频接口数 | 2x | 3x | 按手册后置模拟插孔清单计数，不含光纤接口。[依据](https://download.asrock.com/Manual/B650%20Pro%20RS.pdf) |
| Raphael!AX103 | am5-000092 | S/PDIF | 1 | X | 后面板完整接口清单列出模拟音频插孔，未列光纤 S/PDIF。[依据](https://download.asrock.com/Manual/B650%20Pro%20RS.pdf) |
| Raphael!BG115 | am5-000104 | 后置 Type-C | 1x20G | 1x10G | 后置 Type-C 速率以厂商后面板表为准，Gen2 为 10G，Gen2x2 为 20G。[依据](https://support.nzxt.com/hc/en-us/articles/41500739318043-N7-B650E-Specs) |
| Raphael!H120 | am5-000109 | 规格与尺寸 | mATX / 226 x 221 | mATX / 226 x 218 | 华硕 Form Factor 的厘米数换算为毫米，短边为 218 mm。[依据](https://www.asus.com/motherboards-components/motherboards/prime/prime-b650m-f/techspec/) |
| Raphael!AK123 | am5-000112 | PCIe 3.0 x1 插槽 | 4 | 1 | 手册列出一个 PCIe 3.0 x1 短槽 PCI_E1，另一个 PCI_E2 为 x16 长槽。[依据](https://download.msi.com/archive/mnu_exe/mb/B650MGAMINGWIFI_EN.pdf) |
| Raphael!AK124 | am5-000113 | PCIe 3.0 x1 插槽 | 4 | 1 | 手册列出一个 PCIe 3.0 x1 短槽 PCI_E1，另一个 PCI_E2 为 x16 长槽。[依据](https://download.msi.cn/archive/mnu_exe/mb/B650MGAMINGWIFI_EN.pdf) |
| Raphael!BX124 | am5-000113 | 英文手册 | 空白 | Version 1.3 Dec 2024 | 此手册与 B650M GAMING WIFI 共用，1.3 版新增 B650M BOMBER WIFI。[依据](https://download.msi.cn/archive/mnu_exe/mb/B650MGAMINGWIFI_EN.pdf) |
| Raphael!BY124 | am5-000113 | 简体中文手册 | 空白 | 版本1.3 2024年12月 | 此手册与 B650M GAMING WIFI 共用，1.3 版新增 B650M BOMBER WIFI。[依据](https://download.msi.cn/archive/mnu_exe/mb/B650MGAMINGWIFI_SC.pdf) |
| Raphael!AD138 | am5-000127 | PCIe x16 长槽数量 | 2x | 1x | 厂商扩展槽清单列出一条 x16 长槽，另一条为 x4。[依据](https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=e1a458e7-c8b3-45e4-92a5-80bbe9a6263b) |
| Raphael!AD139 | am5-000128 | PCIe x16 长槽数量 | 2x | 1x | 厂商扩展槽清单列出一条 x16 长槽，另一条为 x4。[依据](https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=3bccf376-e18c-4da3-92db-96be4866bfa7) |
| Raphael!AD140 | am5-000129 | PCIe x16 长槽数量 | 2x | 1x | 厂商扩展槽清单列出一条 x16 长槽，另一条为 x4。[依据](https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=4ff15841-3f02-470e-88d6-aba83a5fc461) |
| Raphael!BR140 | am5-000129 | 12V 灯效接针 | 1 | 0 | 厂商板载设备接口清单只列 5V ARGB，未列 12V 4-pin RGB。[依据](https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=4ff15841-3f02-470e-88d6-aba83a5fc461) |
| Raphael!AD141 | am5-000130 | PCIe x16 长槽数量 | 2x | 1x | 厂商扩展槽清单列出一条 x16 长槽，另一条为 x4。[依据](https://www.sapphiretech.com/zh-cn/consumer/mb_pulse_b650m-wifi_c) |
| Raphael!B143 | am5-000132 | 板型 | Mini-ITX | M-ATX | 官网板型与手册尺寸栏都明确为 Micro ATX，原表 Mini-ITX 会导致筛选错误。[依据](https://download.maxsun.com.cn:8443/mb/bios/MS-ChallengerB650M/MS-TZZB650MWIFI.pdf) |
| Raphael!AF144 | am5-000133 | 长槽各代数量 | 1:PCIe 5.0 | 1:PCIe 4.0 | 官网扩展接口与中英文规格书均注明 PCIEX16 4.0。[依据](https://download.maxsun.com.cn:8443/mb/bios/MS-eSportB650ITXICE/MS-eSportB650ITXWIFIICE_A0.pdf) |
| Raphael!AL144 | am5-000133 | PCIe 槽位明细 | Slot 1:[PCIe 5.0 x16] (PCIEX16) | Slot 1:[PCIe 4.0 x16] (PCIEX16) | 厂商扩展槽规格注明唯一的显卡槽为 PCIe 4.0。[依据](https://download.maxsun.com.cn:8443/mb/bios/MS-eSportB650ITXICE/MS-eSportB650ITXWIFIICE_A0.pdf) |
| Raphael!BL146 | am5-000135 | 前置 Type-C 接针 | 1x10G | 1x  5G | 官网规格表明确前置 Type-C 为 5Gbps，后置 Type-C 的标注才是 10Gbps。[依据](https://33095899.s21i.faiusr.com/2/ABUIABACGAAglKD_0QYojtup5gEwsAk4zZMB.jpg) |
| Raphael!AD158 | am5-000147 | PCIe x16 长槽数量 | 2x | 1x | 厂商扩展槽清单列出一条 x16 长槽，另一条为 x4。[依据](https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=f61a72a9-0e18-4431-9b73-6c0b8988ed6b) |
| Raphael!AD159 | am5-000148 | PCIe x16 长槽数量 | 2x | 1x | 厂商扩展槽清单列出一条 x16 长槽，另一条为 x4。[依据](https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=87534fff-f05f-4999-83de-29d3c6f350dc) |
| Raphael!BL160 | am5-000149 | 前置 Type-C 接针 | 1x10G / port | 1x5G / port | DeskMeet 前面板为 USB 3.2 Gen1 Type-C 实体端口，速率为 5G。[依据](https://download.asrock.com/Manual/X600-ITX.pdf) |
| Phoenix 1!AH12 | am5-000150 | PCIe 3.0 x4 插槽 | 空白 | - | 完整扩展槽清单没有对应物理短槽。按插槽形态统计，x16 长槽以 x4 运行仍计入长槽。[依据](https://rog.asus.com/motherboards/rog-crosshair/rog-crosshair-x670e-extreme-model/spec/) |
| Phoenix 1!BO14 | am5-000152 | 风扇接针 | 9x | 8x | 手册和规格页均列出 1 个 CPU、2 个水泵和 5 个系统风扇接针，共 8 个。[依据](https://download.msi.com/archive/mnu_exe/mb/MEGX670EACE.pdf) |
| Phoenix 1!AZ17 | am5-000155 | DP 输出 | 1 | X | 按后置接口清单核实独立视频输出。USB-C 视频不重复计作独立 DP。[依据](https://download.asrock.com/Manual/X670E%20Taichi_English.pdf) |
| Phoenix 1!BH23 | am5-000161 | 后置 Type-A 5G | 4 | 5 | 华硕后置 Gen 1 为 5 个 Type-A，分项合计与 8A2C 相符。[依据](https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-x670e-plus-wifi/techspec/) |
| Phoenix 1!AI36 | am5-000174 | PCIe 4.0 x1 插槽 | 空白 | - | 完整扩展槽规格只列 x16 物理槽，未配置独立 x1 槽。[依据](https://www.biostar.com.tw/upload/Manual/AX67A-A5T(X670E%20VALKYRIE)_CN_240129.pdf) |
| Phoenix 1!AJ36 | am5-000174 | PCIe 3.0 x1 插槽 | 空白 | - | 完整扩展槽规格只列 x16 物理槽，未配置独立 x1 槽。[依据](https://www.biostar.com.tw/upload/Manual/AX67A-A5T(X670E%20VALKYRIE)_CN_240129.pdf) |
| Phoenix 1!BF37 | am5-000175 | 后置 Type-C | 2xUSB4 / 1x20G | 2xUSB4 / 1x10G | 后置第三个 C 口为 USB 3.2 Gen 2（10G），Gen 2x2 在前置。[依据](https://rog.asus.com/motherboards/rog-crosshair/rog-crosshair-x670e-gene-model/spec/) |
| Phoenix 1!AM38 | am5-000176 | SATA III 接口数量 | 2x / On / Rog / Fps-II / Card | 0x* | 华硕注明板上没有 SATA 接口，ROG FPS-II Card 附卡可提供 2 口。[依据](https://rog.asus.com/motherboards/rog-strix/rog-strix-x670e-i-gaming-wifi-model/spec/) |
| Phoenix 1!AV38 | am5-000176 | 3.5 mm 音频接口数 | 1x / on  / Hive | 2x / on  / Hive | 本列统计 3.5 mm 接口。HIVE 有耳麦孔，以及兼容 3.5 mm 麦克风的光纤复用孔，共两个。[依据](https://rog.asus.com.cn/motherboards/rog-strix/rog-strix-x670e-i-gaming-wifi-model/) |
| Phoenix 1!AW41 | am5-000179 | S/PDIF | 1 | X | 后置完整清单只列 5 个音频插孔，S/PDIF Out header 属于内部接针。[依据](https://rog.asus.com/motherboards/rog-strix/rog-strix-b650-a-gaming-wifi-model/spec/) |
| Phoenix 1!AG42 | am5-000180 | PCIe 4.0 x4 插槽 | 空白 | - | 完整扩展槽清单没有对应物理短槽。按插槽形态统计，x16 长槽以 x4 运行仍计入长槽。[依据](https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b650-plus-wifi/techspec/) |
| Phoenix 1!AG43 | am5-000181 | PCIe 4.0 x4 插槽 | 空白 | - | 完整扩展槽清单没有对应物理短槽。按插槽形态统计，x16 长槽以 x4 运行仍计入长槽。[依据](https://www.asus.com/motherboards-components/motherboards/prime/prime-b650-plus/techspec/) |
| Phoenix 1!AW43 | am5-000181 | S/PDIF | X | 1 | 官网后置清单列明 1 个光纤输出。[依据](https://www.asus.com/motherboards-components/motherboards/prime/prime-b650-plus/techspec/) |
| Phoenix 1!AF47 | am5-000185 | 长槽带宽与共享条件 | x8/x4/x2 / Bandwidth Shared: / *当使用M2_C或M2_D时，PCIEX8插槽将会从x16降为x8模式 | x8/x4/x2 | 手册规定 Phoenix 1 和 2 的主槽上限分别为 x8 和 x4。两者都禁用共享带宽的两个 M.2 插槽，原表的降速条件不适用。[依据](https://download.gigabyte.com/FileList/Manual/mb_manual_b650e-aorus-master_1004_sc.pdf) |
| Phoenix 1!AZ63 | am5-000201 | DP 输出 | TBD | 1 | 微星中国 B650M APE WIFI 手册后置接口表明确列 1 个独立 DP 1.4。[依据](https://download.msi.cn/archive/mnu_exe/mb/B650MAPEWIFI.pdf) |
| Phoenix 1!BX67 | am5-000205 | 简体中文手册 | 版本1.0 2022年7月 | https://download.asrock.com/Manual/B650E%20PG%20Riptide%20WiFi_CN.pdf | 原链接为繁体中文手册，简介还混写了 B650M。厂商简体中文手册正文列出本型号。[依据](https://download.asrock.com/Manual/B650E%20PG%20Riptide%20WiFi_CN.pdf) |
| Phoenix 1!AV69 | am5-000207 | 3.5 mm 音频接口数 | 2x | 3x | 按手册后置模拟插孔清单计数，不含光纤接口。[依据](https://download.asrock.com/Manual/B650%20Pro%20RS.pdf) |
| Phoenix 1!AW69 | am5-000207 | S/PDIF | 1 | X | 后面板完整接口清单列出模拟音频插孔，未列光纤 S/PDIF。[依据](https://download.asrock.com/Manual/B650%20Pro%20RS.pdf) |
| Phoenix 1!BF78 | am5-000216 | 后置 Type-C | 1x20G | 1x10G | 后置 Type-C 速率以厂商后面板表为准，Gen2 为 10G，Gen2x2 为 20G。[依据](https://support.nzxt.com/hc/en-us/articles/41500739318043-N7-B650E-Specs) |
| Phoenix 1!AG102 | am5-000240 | PCIe 4.0 x4 插槽 | 1* / open | - | 规格表只列一个 x16 长槽和一个 PCIe 3.0 x1 短槽。Phoenix 下长槽带宽降低，仍按长槽统计。[依据](https://download.gigabyte.com/FileList/Manual/mb_manual_a620m-h-s2h_1004_sc.pdf) |
| Phoenix 1!AG103 | am5-000241 | PCIe 4.0 x4 插槽 | 1* / open | - | 规格表只列一个 x16 长槽和一个 PCIe 3.0 x1 短槽。Phoenix 下长槽带宽降低，仍按长槽统计。[依据](https://download.gigabyte.com/FileList/Manual/mb_manual_a620m-h-s2h_1004_sc.pdf) |
| Phoenix 1!BK106 | am5-000244 | 前置 Type-C 接针 | 1x10G / port | 1x5G / port | DeskMeet 前面板为 USB 3.2 Gen1 Type-C 实体端口，速率为 5G。[依据](https://download.asrock.com/Manual/X600-ITX.pdf) |
| Phoenix 2!AH12 | am5-000245 | PCIe 3.0 x4 插槽 | 空白 | - | 完整扩展槽清单没有对应物理短槽。按插槽形态统计，x16 长槽以 x4 运行仍计入长槽。[依据](https://rog.asus.com/motherboards/rog-crosshair/rog-crosshair-x670e-extreme-model/spec/) |
| Phoenix 2!BO14 | am5-000247 | 风扇接针 | 9x | 8x | 手册和规格页均列出 1 个 CPU、2 个水泵和 5 个系统风扇接针，共 8 个。[依据](https://download.msi.com/archive/mnu_exe/mb/MEGX670EACE.pdf) |
| Phoenix 2!AZ17 | am5-000250 | DP 输出 | 1 | X | 按后置接口清单核实独立视频输出。USB-C 视频不重复计作独立 DP。[依据](https://download.asrock.com/Manual/X670E%20Taichi_English.pdf) |
| Phoenix 2!BH23 | am5-000256 | 后置 Type-A 5G | 4 | 5 | 华硕后置 Gen 1 为 5 个 Type-A，分项合计与 8A2C 相符。[依据](https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-x670e-plus-wifi/techspec/) |
| Phoenix 2!AP26 | am5-000259 | M.2 Key-M 插槽数量 | 4x | 3x | 微星注明搭配 Phoenix 2 时 M2_2 不可用。原表将此槽标为 M2_B。[依据](https://www.msi.cn/Motherboard/MPG-X670E-CARBON-WIFI/Specification) |
| Phoenix 2!AR26 | am5-000259 | M.2 槽位明细 | M2_A [by CPU]: PCIe4.0 x4 (64Gb) / M2_B [by CPU]: PCIe4.0 x2 (32Gb) / M2_C [by FCH]: PCIe4.0 x4 (64Gb) / M2_D [by FCH]: PCIe4.0 x4 (64Gb) | M2_A [by CPU]: PCIe4.0 x4 (64Gb) / M2_B：不可用 / M2_C [by FCH]: PCIe4.0 x4 (64Gb) / M2_D [by FCH]: PCIe4.0 x4 (64Gb) | 微星注明搭配 Phoenix 2 时 M2_2 不可用。原表将此槽标为 M2_B。[依据](https://www.msi.cn/Motherboard/MPG-X670E-CARBON-WIFI/Specification) |
| Phoenix 2!AI36 | am5-000269 | PCIe 4.0 x1 插槽 | 空白 | - | 完整扩展槽规格只列 x16 物理槽，未配置独立 x1 槽。[依据](https://www.biostar.com.tw/upload/Manual/AX67A-A5T(X670E%20VALKYRIE)_CN_240129.pdf) |
| Phoenix 2!AJ36 | am5-000269 | PCIe 3.0 x1 插槽 | 空白 | - | 完整扩展槽规格只列 x16 物理槽，未配置独立 x1 槽。[依据](https://www.biostar.com.tw/upload/Manual/AX67A-A5T(X670E%20VALKYRIE)_CN_240129.pdf) |
| Phoenix 2!BF37 | am5-000270 | 后置 Type-C | 2xUSB4 / 1x20G | 2xUSB4 / 1x10G | 后置第三个 C 口为 USB 3.2 Gen 2（10G），Gen 2x2 在前置。[依据](https://rog.asus.com/motherboards/rog-crosshair/rog-crosshair-x670e-gene-model/spec/) |
| Phoenix 2!AM38 | am5-000271 | SATA III 接口数量 | 2x / On / Rog / Fps-II / Card | 0x* | 华硕注明板上没有 SATA 接口，ROG FPS-II Card 附卡可提供 2 口。[依据](https://rog.asus.com/motherboards/rog-strix/rog-strix-x670e-i-gaming-wifi-model/spec/) |
| Phoenix 2!AV38 | am5-000271 | 3.5 mm 音频接口数 | 1x / on  / Hive | 2x / on  / Hive | 本列统计 3.5 mm 接口。HIVE 有耳麦孔，以及兼容 3.5 mm 麦克风的光纤复用孔，共两个。[依据](https://rog.asus.com.cn/motherboards/rog-strix/rog-strix-x670e-i-gaming-wifi-model/) |
| Phoenix 2!AW41 | am5-000274 | S/PDIF | 1 | X | 后置完整清单只列 5 个音频插孔，S/PDIF Out header 属于内部接针。[依据](https://rog.asus.com/motherboards/rog-strix/rog-strix-b650-a-gaming-wifi-model/spec/) |
| Phoenix 2!AG42 | am5-000275 | PCIe 4.0 x4 插槽 | 空白 | - | 完整扩展槽清单没有对应物理短槽。按插槽形态统计，x16 长槽以 x4 运行仍计入长槽。[依据](https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b650-plus-wifi/techspec/) |
| Phoenix 2!AG43 | am5-000276 | PCIe 4.0 x4 插槽 | 空白 | - | 完整扩展槽清单没有对应物理短槽。按插槽形态统计，x16 长槽以 x4 运行仍计入长槽。[依据](https://www.asus.com/motherboards-components/motherboards/prime/prime-b650-plus/techspec/) |
| Phoenix 2!AW43 | am5-000276 | S/PDIF | X | 1 | 官网后置清单列明 1 个光纤输出。[依据](https://www.asus.com/motherboards-components/motherboards/prime/prime-b650-plus/techspec/) |
| Phoenix 2!AF47 | am5-000280 | 长槽带宽与共享条件 | x4/x4/x2 / Bandwidth Shared: / *当使用M2_C或M2_D时，PCIEX4插槽将会从x16降为x4模式 | x4/x4/x2 | 手册规定 Phoenix 1 和 2 的主槽上限分别为 x8 和 x4。两者都禁用共享带宽的两个 M.2 插槽，原表的降速条件不适用。[依据](https://download.gigabyte.com/FileList/Manual/mb_manual_b650e-aorus-master_1004_sc.pdf) |
| Phoenix 2!AP60 | am5-000293 | M.2 Key-M 插槽数量 | 3x  | 2x | 微星注明搭配 Phoenix 2 时 M2_2 不可用。[依据](https://download.msi.com/archive/mnu_exe/mb/MPGB650EDGEWIFI.pdf) |
| Phoenix 2!AR60 | am5-000293 | M.2 槽位明细 | M2_1 [by CPU]: PCIe4.0 x4 (64Gb) / M2_2 [by CPU]: PCIe4.0 x2 (32Gb) / M2_3 [by FCH]: PCIe4.0 x4 (64Gb)* / Bandwidth Shared: / *当使用PCIEX2插槽时，M2_3将会从x4降为x2模式 | M2_1 [by CPU]: PCIe4.0 x4 (64Gb) / M2_2：不可用 / M2_3 [by FCH]: PCIe4.0 x4 (64Gb)* / Bandwidth Shared: / *当使用PCIEX2插槽时，M2_3将会从x4降为x2模式 | 微星注明搭配 Phoenix 2 时 M2_2 不可用。[依据](https://download.msi.com/archive/mnu_exe/mb/MPGB650EDGEWIFI.pdf) |
| Phoenix 2!AP61 | am5-000294 | M.2 Key-M 插槽数量 | 3x  | 2x | 微星注明搭配 Phoenix 2 时 M2_2 不可用。[依据](https://download.msi.com/archive/mnu_exe/mb/MAGB650TOMAHAWKWIFI.pdf) |
| Phoenix 2!AR61 | am5-000294 | M.2 槽位明细 | M2_1 [by CPU]: PCIe4.0 x4 (64Gb) / M2_2 [by CPU]: PCIe4.0 x2 (32Gb) / M2_3 [by FCH]: PCIe4.0 x4 (64Gb)* / Bandwidth Shared: / *当使用PCIEX2插槽时，M2_3将会从x4降为x2模式 | M2_1 [by CPU]: PCIe4.0 x4 (64Gb) / M2_2：不可用 / M2_3 [by FCH]: PCIe4.0 x4 (64Gb)* / Bandwidth Shared: / *当使用PCIEX2插槽时，M2_3将会从x4降为x2模式 | 微星注明搭配 Phoenix 2 时 M2_2 不可用。[依据](https://download.msi.com/archive/mnu_exe/mb/MAGB650TOMAHAWKWIFI.pdf) |
| Phoenix 2!AP62 | am5-000295 | M.2 Key-M 插槽数量 | 2x | 1x | 微星注明搭配 Phoenix 2 时 M2_2 不可用。[依据](https://download.msi.com/archive/mnu_exe/mb/MAGB650MMORTARWIFI.pdf) |
| Phoenix 2!AR62 | am5-000295 | M.2 槽位明细 | M2_1 [by CPU]: PCIe4.0 x4 (64Gb) / M2_2 [by CPU]: PCIe4.0 x2 (64Gb) | M2_1 [by CPU]: PCIe4.0 x4 (64Gb) / M2_2：不可用 | 微星注明搭配 Phoenix 2 时 M2_2 不可用。[依据](https://download.msi.com/archive/mnu_exe/mb/MAGB650MMORTARWIFI.pdf) |
| Phoenix 2!AZ63 | am5-000296 | DP 输出 | TBD | 1 | 微星中国 B650M APE WIFI 手册后置接口表明确列 1 个独立 DP 1.4。[依据](https://download.msi.cn/archive/mnu_exe/mb/B650MAPEWIFI.pdf) |
| Phoenix 2!AP64 | am5-000297 | M.2 Key-M 插槽数量 | 2x | 1x | 微星注明搭配 Phoenix 2 时 M2_2 不可用。[依据](https://download.msi.com/archive/mnu_exe/mb/PROB650M-AWIFI.pdf) |
| Phoenix 2!AR64 | am5-000297 | M.2 槽位明细 | M2_1 [by CPU]: PCIe4.0 x4 (64Gb) / M2_2 [by CPU]: PCIe4.0 x2 (64Gb) | M2_1 [by CPU]: PCIe4.0 x4 (64Gb) / M2_2：不可用 | 微星注明搭配 Phoenix 2 时 M2_2 不可用。[依据](https://download.msi.com/archive/mnu_exe/mb/PROB650M-AWIFI.pdf) |
| Phoenix 2!BX67 | am5-000300 | 简体中文手册 | 版本1.0 2022年7月 | https://download.asrock.com/Manual/B650E%20PG%20Riptide%20WiFi_CN.pdf | 原链接为繁体中文手册，简介还混写了 B650M。厂商简体中文手册正文列出本型号。[依据](https://download.asrock.com/Manual/B650E%20PG%20Riptide%20WiFi_CN.pdf) |
| Phoenix 2!AV69 | am5-000302 | 3.5 mm 音频接口数 | 2x | 3x | 按手册后置模拟插孔清单计数，不含光纤接口。[依据](https://download.asrock.com/Manual/B650%20Pro%20RS.pdf) |
| Phoenix 2!AW69 | am5-000302 | S/PDIF | 1 | X | 后面板完整接口清单列出模拟音频插孔，未列光纤 S/PDIF。[依据](https://download.asrock.com/Manual/B650%20Pro%20RS.pdf) |
| Phoenix 2!BF78 | am5-000311 | 后置 Type-C | 1x20G | 1x10G | 后置 Type-C 速率以厂商后面板表为准，Gen2 为 10G，Gen2x2 为 20G。[依据](https://support.nzxt.com/hc/en-us/articles/41500739318043-N7-B650E-Specs) |
| Phoenix 2!AG102 | am5-000335 | PCIe 4.0 x4 插槽 | 1* / open | - | 规格表只列一个 x16 长槽和一个 PCIe 3.0 x1 短槽。Phoenix 下长槽带宽降低，仍按长槽统计。[依据](https://download.gigabyte.com/FileList/Manual/mb_manual_a620m-h-s2h_1004_sc.pdf) |
| Phoenix 2!AG103 | am5-000336 | PCIe 4.0 x4 插槽 | 1* / open | - | 规格表只列一个 x16 长槽和一个 PCIe 3.0 x1 短槽。Phoenix 下长槽带宽降低，仍按长槽统计。[依据](https://download.gigabyte.com/FileList/Manual/mb_manual_a620m-h-s2h_1004_sc.pdf) |
| Phoenix 2!BK106 | am5-000339 | 前置 Type-C 接针 | 1x10G / port | 1x5G / port | DeskMeet 前面板为 USB 3.2 Gen1 Type-C 实体端口，速率为 5G。[依据](https://download.asrock.com/Manual/X600-ITX.pdf) |
| Raphael!BX25 | am5-000014 | 英文手册 | Version V2 Sep 2022 E21195 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_CROSSHAIR_X670E_EXTREME/E21195_ROG_CROSSHAIR_X670E_EXTREME_UM_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BW12 | am5-000150 | 英文手册 | Version V2 Sep 2022 E21195 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_CROSSHAIR_X670E_EXTREME/E21195_ROG_CROSSHAIR_X670E_EXTREME_UM_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BW12 | am5-000245 | 英文手册 | Version V2 Sep 2022 E21195 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_CROSSHAIR_X670E_EXTREME/E21195_ROG_CROSSHAIR_X670E_EXTREME_UM_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BY25 | am5-000014 | 简体中文手册 | 第二版 2022年9月 C21195 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_CROSSHAIR_X670E_EXTREME/C21195_ROG_CROSSHAIR_X670E_EXTREME_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BX12 | am5-000150 | 简体中文手册 | 第二版 2022年9月 C21195 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_CROSSHAIR_X670E_EXTREME/C21195_ROG_CROSSHAIR_X670E_EXTREME_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BX12 | am5-000245 | 简体中文手册 | 第二版 2022年9月 C21195 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_CROSSHAIR_X670E_EXTREME/C21195_ROG_CROSSHAIR_X670E_EXTREME_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BX31 | am5-000020 | 英文手册 | Version V3 Sep 2022 E21169 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20HERO/E21169_ROG_CROSSHAIR_X670E_HERO_UM_V3_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BW18 | am5-000156 | 英文手册 | Version V3 Sep 2022 E21169 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20HERO/E21169_ROG_CROSSHAIR_X670E_HERO_UM_V3_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BW18 | am5-000251 | 英文手册 | Version V3 Sep 2022 E21169 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20HERO/E21169_ROG_CROSSHAIR_X670E_HERO_UM_V3_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BY31 | am5-000020 | 简体中文手册 | 第二版 2022年7月 C20506 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20HERO/C20506_ROG_CROSSHAIR_X670E_HERO_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BX18 | am5-000156 | 简体中文手册 | 第二版 2022年7月 C20506 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20HERO/C20506_ROG_CROSSHAIR_X670E_HERO_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BX18 | am5-000251 | 简体中文手册 | 第二版 2022年7月 C20506 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20HERO/C20506_ROG_CROSSHAIR_X670E_HERO_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BY34 | am5-000023 | 简体中文手册 | 第二版 2023年11月 C21442 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/ROG_STRIX_X670E-A_GAMING_WIFI/C21442_ROG_STRIX_X670E-A_GAMING_WIFI_UM_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BX21 | am5-000159 | 简体中文手册 | 第二版 2023年11月 C21442 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/ROG_STRIX_X670E-A_GAMING_WIFI/C21442_ROG_STRIX_X670E-A_GAMING_WIFI_UM_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BX21 | am5-000254 | 简体中文手册 | 第二版 2023年11月 C21442 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/ROG_STRIX_X670E-A_GAMING_WIFI/C21442_ROG_STRIX_X670E-A_GAMING_WIFI_UM_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BX51 | am5-000040 | 英文手册 | Version V2 Sep 2022 E21171 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20GENE/E21171_ROG_CROSSHAIR_X670E_GENE_UM_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BW37 | am5-000175 | 英文手册 | Version V2 Sep 2022 E21171 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20GENE/E21171_ROG_CROSSHAIR_X670E_GENE_UM_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BW37 | am5-000270 | 英文手册 | Version V2 Sep 2022 E21171 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20GENE/E21171_ROG_CROSSHAIR_X670E_GENE_UM_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BY51 | am5-000040 | 简体中文手册 | 第二版 2022年9月 C21171 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20GENE/C21171_ROG_CROSSHAIR_X670E_GENE_UM_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BX37 | am5-000175 | 简体中文手册 | 第二版 2022年9月 C21171 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20GENE/C21171_ROG_CROSSHAIR_X670E_GENE_UM_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BX37 | am5-000270 | 简体中文手册 | 第二版 2022年9月 C21171 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20GENE/C21171_ROG_CROSSHAIR_X670E_GENE_UM_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BX52 | am5-000041 | 英文手册 | Version V2 Aug 2022 E20630 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_X670E-I_GAMING_WIFI/E20630_ROG_STRIX_X670E-I_GAMING_WIFI_UM_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BW38 | am5-000176 | 英文手册 | Version V2 Aug 2022 E20630 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_X670E-I_GAMING_WIFI/E20630_ROG_STRIX_X670E-I_GAMING_WIFI_UM_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BW38 | am5-000271 | 英文手册 | Version V2 Aug 2022 E20630 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_X670E-I_GAMING_WIFI/E20630_ROG_STRIX_X670E-I_GAMING_WIFI_UM_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BY52 | am5-000041 | 简体中文手册 | 第二版 2022年8月 C20630 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_X670E-I_GAMING_WIFI/C20630_ROG_STRIX_X670E-I_GAMING_WIFI_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BX38 | am5-000176 | 简体中文手册 | 第二版 2022年8月 C20630 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_X670E-I_GAMING_WIFI/C20630_ROG_STRIX_X670E-I_GAMING_WIFI_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BX38 | am5-000271 | 简体中文手册 | 第二版 2022年8月 C20630 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_X670E-I_GAMING_WIFI/C20630_ROG_STRIX_X670E-I_GAMING_WIFI_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BX70 | am5-000059 | 英文手册 | First Edition July 2022 E20246 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650E-E%20GAMING%20WIFI/E20246_ROG_STRIX_B650E-E_GAMING_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BW39 | am5-000177 | 英文手册 | First Edition July 2022 E20246 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650E-E%20GAMING%20WIFI/E20246_ROG_STRIX_B650E-E_GAMING_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BW39 | am5-000272 | 英文手册 | First Edition July 2022 E20246 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650E-E%20GAMING%20WIFI/E20246_ROG_STRIX_B650E-E_GAMING_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BY70 | am5-000059 | 简体中文手册 | 第一版 2022年9月 C20246 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650E-E%20GAMING%20WIFI/C20246_ROG_STRIX_B650E-E_GAMING_WIFI_UM_WEB_0902.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BX39 | am5-000177 | 简体中文手册 | 第一版 2022年9月 C20246 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650E-E%20GAMING%20WIFI/C20246_ROG_STRIX_B650E-E_GAMING_WIFI_UM_WEB_0902.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BX39 | am5-000272 | 简体中文手册 | 第一版 2022年9月 C20246 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650E-E%20GAMING%20WIFI/C20246_ROG_STRIX_B650E-E_GAMING_WIFI_UM_WEB_0902.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BX71 | am5-000060 | 英文手册 | Version V2 Sep 2022 E21240 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-F_GAMING_WIFI/E21240_ROG_STRIX_B650E-F_GAMING_WIFI_UM_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BW40 | am5-000178 | 英文手册 | Version V2 Sep 2022 E21240 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-F_GAMING_WIFI/E21240_ROG_STRIX_B650E-F_GAMING_WIFI_UM_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BW40 | am5-000273 | 英文手册 | Version V2 Sep 2022 E21240 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-F_GAMING_WIFI/E21240_ROG_STRIX_B650E-F_GAMING_WIFI_UM_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BY71 | am5-000060 | 简体中文手册 | 第一版 2022年9月 C20247 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-F_GAMING_WIFI/C20247_ROG_STRIX_B650E-F_GAMING_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BX40 | am5-000178 | 简体中文手册 | 第一版 2022年9月 C20247 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-F_GAMING_WIFI/C20247_ROG_STRIX_B650E-F_GAMING_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BX40 | am5-000273 | 简体中文手册 | 第一版 2022年9月 C20247 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-F_GAMING_WIFI/C20247_ROG_STRIX_B650E-F_GAMING_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BX72 | am5-000061 | 英文手册 | First Edition Sep 2022 E20248 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650-A%20GAMING%20WIFI/E20268_ROG_STRIX_B650-A_GAMING_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BW41 | am5-000179 | 英文手册 | First Edition Sep 2022 E20248 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650-A%20GAMING%20WIFI/E20268_ROG_STRIX_B650-A_GAMING_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BW41 | am5-000274 | 英文手册 | First Edition Sep 2022 E20248 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650-A%20GAMING%20WIFI/E20268_ROG_STRIX_B650-A_GAMING_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BY72 | am5-000061 | 简体中文手册 | 第一版 2022年8月 C20248 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650-A%20GAMING%20WIFI/C20268_ROG_STRIX_B650-A_GAMING_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BX41 | am5-000179 | 简体中文手册 | 第一版 2022年8月 C20248 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650-A%20GAMING%20WIFI/C20268_ROG_STRIX_B650-A_GAMING_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BX41 | am5-000274 | 简体中文手册 | 第一版 2022年8月 C20248 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650-A%20GAMING%20WIFI/C20268_ROG_STRIX_B650-A_GAMING_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BX73 | am5-000062 | 英文手册 | Version V3 Apr 2023 E21902 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF%20GAMING%20B650-PLUS%20WIFI/E21902_TUF_GAMING_B650-PLUS_WIFI_UM_V3_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BW42 | am5-000180 | 英文手册 | Version V3 Apr 2023 E21902 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF%20GAMING%20B650-PLUS%20WIFI/E21902_TUF_GAMING_B650-PLUS_WIFI_UM_V3_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BW42 | am5-000275 | 英文手册 | Version V3 Apr 2023 E21902 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF%20GAMING%20B650-PLUS%20WIFI/E21902_TUF_GAMING_B650-PLUS_WIFI_UM_V3_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BY73 | am5-000062 | 简体中文手册 | 第一版 2022年11月 C20730 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF%20GAMING%20B650-PLUS%20WIFI/C20730_TUF_GAMING_B650-PLUS_WIFI_UM_v2_12P_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BX42 | am5-000180 | 简体中文手册 | 第一版 2022年11月 C20730 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF%20GAMING%20B650-PLUS%20WIFI/C20730_TUF_GAMING_B650-PLUS_WIFI_UM_v2_12P_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BX42 | am5-000275 | 简体中文手册 | 第一版 2022年11月 C20730 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF%20GAMING%20B650-PLUS%20WIFI/C20730_TUF_GAMING_B650-PLUS_WIFI_UM_v2_12P_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BX74 | am5-000063 | 英文手册 | First Edition Aug 2022 E20333 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650-PLUS/E20333_PRIME_B650-PLUS_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BW43 | am5-000181 | 英文手册 | First Edition Aug 2022 E20333 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650-PLUS/E20333_PRIME_B650-PLUS_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BW43 | am5-000276 | 英文手册 | First Edition Aug 2022 E20333 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650-PLUS/E20333_PRIME_B650-PLUS_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BY74 | am5-000063 | 简体中文手册 | 第一版 2022年8月 C20333 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650-PLUS/C20333_PRIME_B650-PLUS_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BX43 | am5-000181 | 简体中文手册 | 第一版 2022年8月 C20333 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650-PLUS/C20333_PRIME_B650-PLUS_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BX43 | am5-000276 | 简体中文手册 | 第一版 2022年8月 C20333 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650-PLUS/C20333_PRIME_B650-PLUS_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BX75 | am5-000064 | 英文手册 | First Edition Aug 2022 E20197 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF_GAMING_B650M-PLUS_WIFI/E20197_TUF_GAMING_B650M-PLUS_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BW44 | am5-000182 | 英文手册 | First Edition Aug 2022 E20197 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF_GAMING_B650M-PLUS_WIFI/E20197_TUF_GAMING_B650M-PLUS_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BW44 | am5-000277 | 英文手册 | First Edition Aug 2022 E20197 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF_GAMING_B650M-PLUS_WIFI/E20197_TUF_GAMING_B650M-PLUS_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BY75 | am5-000064 | 简体中文手册 | 第一版 2022年8月 C20197 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF_GAMING_B650M-PLUS_WIFI/C20197_TUF_GAMING_B650M-PLUS_WIFI_UM_12P_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BX44 | am5-000182 | 简体中文手册 | 第一版 2022年8月 C20197 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF_GAMING_B650M-PLUS_WIFI/C20197_TUF_GAMING_B650M-PLUS_WIFI_UM_12P_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BX44 | am5-000277 | 简体中文手册 | 第一版 2022年8月 C20197 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF_GAMING_B650M-PLUS_WIFI/C20197_TUF_GAMING_B650M-PLUS_WIFI_UM_12P_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BY76 | am5-000065 | 简体中文手册 | 第一版 2023年4月 C21820 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_B650M-E_WIFI/C21820_TUF_GAMING_B650M-E_WIFI_UM_12P_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BX45 | am5-000183 | 简体中文手册 | 第一版 2023年4月 C21820 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_B650M-E_WIFI/C21820_TUF_GAMING_B650M-E_WIFI_UM_12P_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BX45 | am5-000278 | 简体中文手册 | 第一版 2023年4月 C21820 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_B650M-E_WIFI/C21820_TUF_GAMING_B650M-E_WIFI_UM_12P_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BX77 | am5-000066 | 英文手册 | First Edition Sep 2022 E20253 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-I_GAMING_WIFI/E20253_ROG_STRIX_B650E-I_GAMING_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BW46 | am5-000184 | 英文手册 | First Edition Sep 2022 E20253 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-I_GAMING_WIFI/E20253_ROG_STRIX_B650E-I_GAMING_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BW46 | am5-000279 | 英文手册 | First Edition Sep 2022 E20253 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-I_GAMING_WIFI/E20253_ROG_STRIX_B650E-I_GAMING_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BY77 | am5-000066 | 简体中文手册 | 第一版 2022年9月 C20253 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-I_GAMING_WIFI/C20253_ROG_STRIX_B650E-I_GAMING_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BX46 | am5-000184 | 简体中文手册 | 第一版 2022年9月 C20253 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-I_GAMING_WIFI/C20253_ROG_STRIX_B650E-I_GAMING_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BX46 | am5-000279 | 简体中文手册 | 第一版 2022年9月 C20253 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-I_GAMING_WIFI/C20253_ROG_STRIX_B650E-I_GAMING_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BX117 | am5-000106 | 英文手册 | Version V2 Nov 2022 E21388 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650M-A_WIFI/E21388_PRIME_B650M-A_WIFI_UM_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BW79 | am5-000217 | 英文手册 | Version V2 Nov 2022 E21388 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650M-A_WIFI/E21388_PRIME_B650M-A_WIFI_UM_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BW79 | am5-000312 | 英文手册 | Version V2 Nov 2022 E21388 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650M-A_WIFI/E21388_PRIME_B650M-A_WIFI_UM_V2_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BY117 | am5-000106 | 简体中文手册 | 第一版 2022年9月 C20571 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650M-A_WIFI/C20571_PRIME_B650M-A_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BX79 | am5-000217 | 简体中文手册 | 第一版 2022年9月 C20571 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650M-A_WIFI/C20571_PRIME_B650M-A_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BX79 | am5-000312 | 简体中文手册 | 第一版 2022年9月 C20571 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650M-A_WIFI/C20571_PRIME_B650M-A_WIFI_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BX118 | am5-000107 | 英文手册 | First Edition May 2023 E21896 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-K/E21896_PRIME_B650M-K_UM_WEB_051223.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BW80 | am5-000218 | 英文手册 | First Edition May 2023 E21896 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-K/E21896_PRIME_B650M-K_UM_WEB_051223.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BW80 | am5-000313 | 英文手册 | First Edition May 2023 E21896 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-K/E21896_PRIME_B650M-K_UM_WEB_051223.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BY118 | am5-000107 | 简体中文手册 | 第一版 2023年5月 C21896 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-K/C21896_PRIME_B650M-K_UM_12P_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BX80 | am5-000218 | 简体中文手册 | 第一版 2023年5月 C21896 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-K/C21896_PRIME_B650M-K_UM_12P_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BX80 | am5-000313 | 简体中文手册 | 第一版 2023年5月 C21896 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-K/C21896_PRIME_B650M-K_UM_12P_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BX119 | am5-000108 | 英文手册 | First Edition Nov 2023 E22817 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-R/E22817_PRIME_B650M-R_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BY119 | am5-000108 | 简体中文手册 | 第一版 2023年11月 C22817 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-R/C22817_PRIME_B650M-R_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BX147 | am5-000136 | 英文手册 | First Edition Mar 2023 E21751 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_A620M-PLUS_WIFI/E21751_TUF_GAMING_A620M-PLUS_WIFI_UM_WEB_032423.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BW95 | am5-000233 | 英文手册 | First Edition Mar 2023 E21751 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_A620M-PLUS_WIFI/E21751_TUF_GAMING_A620M-PLUS_WIFI_UM_WEB_032423.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BW95 | am5-000328 | 英文手册 | First Edition Mar 2023 E21751 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_A620M-PLUS_WIFI/E21751_TUF_GAMING_A620M-PLUS_WIFI_UM_WEB_032423.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BY147 | am5-000136 | 简体中文手册 | 第一版 2023年3月 C21751 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_A620M-PLUS_WIFI/C21751_TUF_GAMING_A620M-PLUS_WIFI_UM_WEB_0320.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BX95 | am5-000233 | 简体中文手册 | 第一版 2023年3月 C21751 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_A620M-PLUS_WIFI/C21751_TUF_GAMING_A620M-PLUS_WIFI_UM_WEB_0320.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BX95 | am5-000328 | 简体中文手册 | 第一版 2023年3月 C21751 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_A620M-PLUS_WIFI/C21751_TUF_GAMING_A620M-PLUS_WIFI_UM_WEB_0320.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BX148 | am5-000137 | 英文手册 | First Edition Mar 2023 E21802 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-A/E21802_PRIME_A620M-A_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BW96 | am5-000234 | 英文手册 | First Edition Mar 2023 E21802 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-A/E21802_PRIME_A620M-A_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BW96 | am5-000329 | 英文手册 | First Edition Mar 2023 E21802 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-A/E21802_PRIME_A620M-A_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BY148 | am5-000137 | 简体中文手册 | 第一版 2023年3月 C21802 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-A/C21802_PRIME_A620M-A_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BX96 | am5-000234 | 简体中文手册 | 第一版 2023年3月 C21802 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-A/C21802_PRIME_A620M-A_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BX96 | am5-000329 | 简体中文手册 | 第一版 2023年3月 C21802 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-A/C21802_PRIME_A620M-A_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BY149 | am5-000138 | 简体中文手册 | 第一版 2023年8月 C22288 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/A620M-AYW_WIFI/C22288_A620M-AYW_WIFI_UM_V1_12P_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BX97 | am5-000235 | 简体中文手册 | 第一版 2023年8月 C22288 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/A620M-AYW_WIFI/C22288_A620M-AYW_WIFI_UM_V1_12P_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BX97 | am5-000330 | 简体中文手册 | 第一版 2023年8月 C22288 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/A620M-AYW_WIFI/C22288_A620M-AYW_WIFI_UM_V1_12P_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BX150 | am5-000139 | 英文手册 | First Edition May 2023 E21944 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-E/E21944_PRIME_A620M-E_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BW98 | am5-000236 | 英文手册 | First Edition May 2023 E21944 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-E/E21944_PRIME_A620M-E_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BW98 | am5-000331 | 英文手册 | First Edition May 2023 E21944 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-E/E21944_PRIME_A620M-E_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BY150 | am5-000139 | 简体中文手册 | 第一版 2023年5月 C21944 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-E/C21944_PRIME_A620M-E_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BX98 | am5-000236 | 简体中文手册 | 第一版 2023年5月 C21944 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-E/C21944_PRIME_A620M-E_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BX98 | am5-000331 | 简体中文手册 | 第一版 2023年5月 C21944 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-E/C21944_PRIME_A620M-E_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BX151 | am5-000140 | 英文手册 | First Edition May 2023 E21945 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-K/E21945_PRIME_A620M-K_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BW99 | am5-000237 | 英文手册 | First Edition May 2023 E21945 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-K/E21945_PRIME_A620M-K_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BW99 | am5-000332 | 英文手册 | First Edition May 2023 E21945 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-K/E21945_PRIME_A620M-K_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BY151 | am5-000140 | 简体中文手册 | 第一版 2023年5月 C21945 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-K/C21945_PRIME_A620M-K_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 1!BX99 | am5-000237 | 简体中文手册 | 第一版 2023年5月 C21945 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-K/C21945_PRIME_A620M-K_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Phoenix 2!BX99 | am5-000332 | 简体中文手册 | 第一版 2023年5月 C21945 | [更新链接](https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-K/C21945_PRIME_A620M-K_UM_WEB.pdf) | 原地址已失效，改用华硕官方下载站的同名手册。 |
| Raphael!BX24 | am5-000013 | 英文手册 | 24.09.24 | [26.02.10](https://www.biostar-europe.com/upload/Manual/AX87A-A5T(X870E%20VALKYRIE)_(EN+RU+KR+TC)_260210.pdf) | 原地址已失效，改用映泰官网列有本型号英文规格的合订手册。 |
| Raphael!BX50 | am5-000039 | 英文手册 | 24.01.29 | [26.02.10](https://www.biostar-europe.com/upload/Manual/AX67A-A5T(X670E%20VALKYRIE)_(EN+RU+KR+TC)_260210.pdf) | 原地址已失效，改用映泰官网列有本型号英文规格的合订手册。 |
| Phoenix 1!BW36 | am5-000174 | 英文手册 | 24.01.29 | [26.02.10](https://www.biostar-europe.com/upload/Manual/AX67A-A5T(X670E%20VALKYRIE)_(EN+RU+KR+TC)_260210.pdf) | 原地址已失效，改用映泰官网列有本型号英文规格的合订手册。 |
| Phoenix 2!BW36 | am5-000269 | 英文手册 | 24.01.29 | [26.02.10](https://www.biostar-europe.com/upload/Manual/AX67A-A5T(X670E%20VALKYRIE)_(EN+RU+KR+TC)_260210.pdf) | 原地址已失效，改用映泰官网列有本型号英文规格的合订手册。 |
| Raphael!BX76 | am5-000065 | 英文手册 | First Edition Apr 2023 E21820 | [Revised Edition V2 Feb 2024 E23366](https://dlcdnets.asus.com/pub/ASUS/mb/SocketAM5/TUF_GAMING_B650M-E_WIFI/E23366_TUF_GAMING_B650M-E_WIFI_V2_WEB.pdf) | 原地址已失效，按华硕现行英文手册的版权页更新版次和编号。 |
| Phoenix 1!BW45 | am5-000183 | 英文手册 | First Edition Apr 2023 E21820 | [Revised Edition V2 Feb 2024 E23366](https://dlcdnets.asus.com/pub/ASUS/mb/SocketAM5/TUF_GAMING_B650M-E_WIFI/E23366_TUF_GAMING_B650M-E_WIFI_V2_WEB.pdf) | 原地址已失效，按华硕现行英文手册的版权页更新版次和编号。 |
| Phoenix 2!BW45 | am5-000278 | 英文手册 | First Edition Apr 2023 E21820 | [Revised Edition V2 Feb 2024 E23366](https://dlcdnets.asus.com/pub/ASUS/mb/SocketAM5/TUF_GAMING_B650M-E_WIFI/E23366_TUF_GAMING_B650M-E_WIFI_V2_WEB.pdf) | 原地址已失效，按华硕现行英文手册的版权页更新版次和编号。 |
| Raphael!BX85 | am5-000074 | 英文手册 | Rev. 1002 Jan 2024 | [Rev. 1103](https://download.gigabyte.com/FileList/Manual/mb_manual_b650-eagle-ax_ud-ac_1103_e.pdf?v=962abfd065d97cd25c57eaba65e0c6eb) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |
| Phoenix 1!BW53 | am5-000191 | 英文手册 | Rev. 1002 Jan 2024 | [Rev. 1103](https://download.gigabyte.com/FileList/Manual/mb_manual_b650-eagle-ax_ud-ac_1103_e.pdf?v=962abfd065d97cd25c57eaba65e0c6eb) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |
| Phoenix 2!BW53 | am5-000286 | 英文手册 | Rev. 1002 Jan 2024 | [Rev. 1103](https://download.gigabyte.com/FileList/Manual/mb_manual_b650-eagle-ax_ud-ac_1103_e.pdf?v=962abfd065d97cd25c57eaba65e0c6eb) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |
| Raphael!BY85 | am5-000074 | 简体中文手册 | Rev. 1002 2024年1月 | [Rev. 1103](https://download.gigabyte.com/FileList/Manual/mb_manual_b650-eagle-ax_ud-ac_1103_sc.pdf?v=99ccecc60edb2bf2936976d19c4ddddc) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |
| Phoenix 1!BX53 | am5-000191 | 简体中文手册 | Rev. 1002 2024年1月 | [Rev. 1103](https://download.gigabyte.com/FileList/Manual/mb_manual_b650-eagle-ax_ud-ac_1103_sc.pdf?v=99ccecc60edb2bf2936976d19c4ddddc) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |
| Phoenix 2!BX53 | am5-000286 | 简体中文手册 | Rev. 1002 2024年1月 | [Rev. 1103](https://download.gigabyte.com/FileList/Manual/mb_manual_b650-eagle-ax_ud-ac_1103_sc.pdf?v=99ccecc60edb2bf2936976d19c4ddddc) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |
| Raphael!BX108 | am5-000097 | 英文手册 | 24.01.29 | [25.09.17](https://www.biostar-europe.com/upload/Manual/AB65B-M5T(B650M-SILVER)_(EN+RU+KR+TC)_250917.pdf) | 原地址已失效，改用映泰官网列有本型号英文规格的合订手册。 |
| Phoenix 1!BW73 | am5-000211 | 英文手册 | 24.01.29 | [25.09.17](https://www.biostar-europe.com/upload/Manual/AB65B-M5T(B650M-SILVER)_(EN+RU+KR+TC)_250917.pdf) | 原地址已失效，改用映泰官网列有本型号英文规格的合订手册。 |
| Phoenix 2!BW73 | am5-000306 | 英文手册 | 24.01.29 | [25.09.17](https://www.biostar-europe.com/upload/Manual/AB65B-M5T(B650M-SILVER)_(EN+RU+KR+TC)_250917.pdf) | 原地址已失效，改用映泰官网列有本型号英文规格的合订手册。 |
| Raphael!BX109 | am5-000098 | 英文手册 | 24.01.29 | [25.09.17](https://www.biostar-europe.com/upload/Manual/AB65A-M5T(B650EGTQ)_(EN+RU+KR+TC)_250917.pdf) | 原地址已失效，改用映泰官网列有本型号英文规格的合订手册。 |
| Phoenix 1!BW74 | am5-000212 | 英文手册 | 24.01.29 | [25.09.17](https://www.biostar-europe.com/upload/Manual/AB65A-M5T(B650EGTQ)_(EN+RU+KR+TC)_250917.pdf) | 原地址已失效，改用映泰官网列有本型号英文规格的合订手册。 |
| Phoenix 2!BW74 | am5-000307 | 英文手册 | 24.01.29 | [25.09.17](https://www.biostar-europe.com/upload/Manual/AB65A-M5T(B650EGTQ)_(EN+RU+KR+TC)_250917.pdf) | 原地址已失效，改用映泰官网列有本型号英文规格的合订手册。 |
| Raphael!BX115 | am5-000104 | 英文手册 | Version 3.3 Apr 2023 | [更新链接](https://cdn-g.nzxt.com/dl/1683790896-motherboards_n7-b650e_digital-manual_230419_v5.pdf) | 原地址已失效，改用 NZXT 官方下载页的同型号手册。 |
| Raphael!BY115 | am5-000104 | 简体中文手册 | 版本3.3 2023年4月 | [更新链接](https://cdn-g.nzxt.com/dl/1683790896-motherboards_n7-b650e_digital-manual_230419_v5.pdf) | 原地址已失效，改用 NZXT 官方下载页的同型号手册。 |
| Phoenix 1!BW78 | am5-000216 | 英文手册 | Version 3.3 Apr 2023 | [更新链接](https://cdn-g.nzxt.com/dl/1683790896-motherboards_n7-b650e_digital-manual_230419_v5.pdf) | 原地址已失效，改用 NZXT 官方下载页的同型号手册。 |
| Phoenix 1!BX78 | am5-000216 | 简体中文手册 | 版本3.3 2023年4月 | [更新链接](https://cdn-g.nzxt.com/dl/1683790896-motherboards_n7-b650e_digital-manual_230419_v5.pdf) | 原地址已失效，改用 NZXT 官方下载页的同型号手册。 |
| Phoenix 2!BW78 | am5-000311 | 英文手册 | Version 3.3 Apr 2023 | [更新链接](https://cdn-g.nzxt.com/dl/1683790896-motherboards_n7-b650e_digital-manual_230419_v5.pdf) | 原地址已失效，改用 NZXT 官方下载页的同型号手册。 |
| Phoenix 2!BX78 | am5-000311 | 简体中文手册 | 版本3.3 2023年4月 | [更新链接](https://cdn-g.nzxt.com/dl/1683790896-motherboards_n7-b650e_digital-manual_230419_v5.pdf) | 原地址已失效，改用 NZXT 官方下载页的同型号手册。 |
| Raphael!BX136 | am5-000125 | 英文手册 | 24.02.05 | [25.09.17](https://www.biostar-europe.com/upload/Manual/AB65B-M5S(B650MP-E%20PRO)_(EN+RU+KR+TC)_250917.pdf) | 原地址已失效，改用映泰官网列有本型号英文规格的合订手册。 |
| Phoenix 1!BW92 | am5-000230 | 英文手册 | 24.02.05 | [25.09.17](https://www.biostar-europe.com/upload/Manual/AB65B-M5S(B650MP-E%20PRO)_(EN+RU+KR+TC)_250917.pdf) | 原地址已失效，改用映泰官网列有本型号英文规格的合订手册。 |
| Phoenix 2!BW92 | am5-000325 | 英文手册 | 24.02.05 | [25.09.17](https://www.biostar-europe.com/upload/Manual/AB65B-M5S(B650MP-E%20PRO)_(EN+RU+KR+TC)_250917.pdf) | 原地址已失效，改用映泰官网列有本型号英文规格的合订手册。 |
| Raphael!BX137 | am5-000126 | 英文手册 | 24.01.26 | [25.09.17](https://www.biostar-europe.com/upload/Manual/AB65C-M5S(B650MT)_(EN+RU+KR+TC)_250917.pdf) | 原地址已失效，改用映泰官网列有本型号英文规格的合订手册。 |
| Phoenix 1!BW93 | am5-000231 | 英文手册 | 24.01.26 | [25.09.17](https://www.biostar-europe.com/upload/Manual/AB65C-M5S(B650MT)_(EN+RU+KR+TC)_250917.pdf) | 原地址已失效，改用映泰官网列有本型号英文规格的合订手册。 |
| Phoenix 2!BW93 | am5-000326 | 英文手册 | 24.01.26 | [25.09.17](https://www.biostar-europe.com/upload/Manual/AB65C-M5S(B650MT)_(EN+RU+KR+TC)_250917.pdf) | 原地址已失效，改用映泰官网列有本型号英文规格的合订手册。 |
| Raphael!BX157 | am5-000146 | 英文手册 | 24.02.05 | [25.09.16](https://www.biostar-europe.com/upload/Manual/AA62A-M5S(A620MP-E%20PRO)_(EN+RU+KR+TC)_250916.pdf) | 原地址已失效，改用映泰官网列有本型号英文规格的合订手册。 |
| Phoenix 1!BW105 | am5-000243 | 英文手册 | 24.02.05 | [25.09.16](https://www.biostar-europe.com/upload/Manual/AA62A-M5S(A620MP-E%20PRO)_(EN+RU+KR+TC)_250916.pdf) | 原地址已失效，改用映泰官网列有本型号英文规格的合订手册。 |
| Phoenix 2!BW105 | am5-000338 | 英文手册 | 24.02.05 | [25.09.16](https://www.biostar-europe.com/upload/Manual/AA62A-M5S(A620MP-E%20PRO)_(EN+RU+KR+TC)_250916.pdf) | 原地址已失效，改用映泰官网列有本型号英文规格的合订手册。 |
| Raphael!BX18 | am5-000007 | 英文手册 | Rev. 1001 Sep 2024 | https://download.gigabyte.com/FileList/Manual/mb_manual_x870e-aorus-pro-ice_1004_e.pdf | 官方手册封面同时列出适用型号，修订号为 Rev. 1004。[依据](https://download.gigabyte.com/FileList/Manual/mb_manual_x870e-aorus-pro-ice_1004_e.pdf) |
| Raphael!BY18 | am5-000007 | 简体中文手册 | Rev. 1001 2024年9月 | https://download.gigabyte.com/FileList/Manual/mb_manual_x870e-aorus-pro-ice_1004_sc.pdf | 官方手册封面同时列出适用型号，修订号为 Rev. 1004。[依据](https://download.gigabyte.com/FileList/Manual/mb_manual_x870e-aorus-pro-ice_1004_sc.pdf) |
| Raphael!BW20 | am5-000009 | 产品主页 | Gigabyte X870E Elite WiFi7 | https://www.gigabyte.com/Motherboard/X870E-AORUS-ELITE-WIFI7-rev-10-11/sp | 留存技嘉官方产品规格页标题完整列出本型号及修订范围。[依据](https://www.gigabyte.com/Motherboard/X870E-AORUS-ELITE-WIFI7-rev-10-11/sp) |
| Raphael!BA30 | am5-000019 | DP 输出 | X | X | 后置接口清单只有 HDMI 和 USB4 Type-C 视频输出，没有独立 DisplayPort。[依据](https://download.asrock.com/Manual/X670E%20Taichi_English.pdf) |
| Raphael!BX46 | am5-000035 | 英文手册 | Rev. 1302 Jan 2024 | https://download.gigabyte.com/FileList/Manual/mb_manual_x670-aorus-elite-ax-v2_1304_e.pdf | 官方手册封面同时列出适用型号，修订号为 Rev. 1304。[依据](https://download.gigabyte.com/FileList/Manual/mb_manual_x670-aorus-elite-ax-v2_1304_e.pdf) |
| Raphael!BY46 | am5-000035 | 简体中文手册 | Rev. 1302 2024年1月 | https://download.gigabyte.com/FileList/Manual/mb_manual_x670-aorus-elite-ax-v2_1304_sc.pdf | 官方手册封面同时列出适用型号，修订号为 Rev. 1304。[依据](https://download.gigabyte.com/FileList/Manual/mb_manual_x670-aorus-elite-ax-v2_1304_sc.pdf) |
| Phoenix 1!BW32 | am5-000170 | 英文手册 | Rev. 1302 Jan 2024 | https://download.gigabyte.com/FileList/Manual/mb_manual_x670-aorus-elite-ax-v2_1304_e.pdf | 官方手册封面同时列出适用型号，修订号为 Rev. 1304。[依据](https://download.gigabyte.com/FileList/Manual/mb_manual_x670-aorus-elite-ax-v2_1304_e.pdf) |
| Phoenix 1!BX32 | am5-000170 | 简体中文手册 | Rev. 1302 2024年1月 | https://download.gigabyte.com/FileList/Manual/mb_manual_x670-aorus-elite-ax-v2_1304_sc.pdf | 官方手册封面同时列出适用型号，修订号为 Rev. 1304。[依据](https://download.gigabyte.com/FileList/Manual/mb_manual_x670-aorus-elite-ax-v2_1304_sc.pdf) |
| Phoenix 2!BW32 | am5-000265 | 英文手册 | Rev. 1302 Jan 2024 | https://download.gigabyte.com/FileList/Manual/mb_manual_x670-aorus-elite-ax-v2_1304_e.pdf | 官方手册封面同时列出适用型号，修订号为 Rev. 1304。[依据](https://download.gigabyte.com/FileList/Manual/mb_manual_x670-aorus-elite-ax-v2_1304_e.pdf) |
| Phoenix 2!BX32 | am5-000265 | 简体中文手册 | Rev. 1302 2024年1月 | https://download.gigabyte.com/FileList/Manual/mb_manual_x670-aorus-elite-ax-v2_1304_sc.pdf | 官方手册封面同时列出适用型号，修订号为 Rev. 1304。[依据](https://download.gigabyte.com/FileList/Manual/mb_manual_x670-aorus-elite-ax-v2_1304_sc.pdf) |
| Raphael!BW58 | am5-000047 | 产品主页 | ASUS Prime X870-P | https://www.asus.com/motherboards-components/motherboards/prime/prime-x870-p/ | 官方产品页标题明确为非 WiFi 的 PRIME X870-P。[依据](https://www.asus.com/motherboards-components/motherboards/prime/prime-x870-p/) |
| Raphael!BW60 | am5-000049 | 产品主页 | Gigabyte X870 Aorus Elite WiFi7 | https://www.gigabyte.com/Motherboard/X870-AORUS-ELITE-WIFI7-rev-10-11/sp | 留存技嘉官方产品规格页标题完整列出本型号及修订范围。[依据](https://www.gigabyte.com/Motherboard/X870-AORUS-ELITE-WIFI7-rev-10-11/sp) |
| Raphael!BX60 | am5-000049 | 英文手册 | Rev. 1004 Sep 2024 | https://download.gigabyte.com/FileList/Manual/mb_manual_x870-aorus-elite-wifi7_1203_e.pdf | 官方手册封面同时列出适用型号，修订号为 Rev. 1203。[依据](https://download.gigabyte.com/FileList/Manual/mb_manual_x870-aorus-elite-wifi7_1203_e.pdf) |
| Raphael!BY60 | am5-000049 | 简体中文手册 | Rev. 1004 2024年9月 | https://download.gigabyte.com/FileList/Manual/mb_manual_x870-aorus-elite-wifi7_1203_sc.pdf | 官方手册封面同时列出适用型号，修订号为 Rev. 1203。[依据](https://download.gigabyte.com/FileList/Manual/mb_manual_x870-aorus-elite-wifi7_1203_sc.pdf) |
| Raphael!AY64 | am5-000053 | 音频编解码器及 DAC | Realtek / ALC4080 | Realtek / ALC4080 | 微星官方规格明确标注 ALC4080。[依据](https://www.msi.cn/Motherboard/MAG-X870-TOMAHAWK-WIFI/Specification) |
| Raphael!A79 | am5-000068 | 芯片组 | B650E/X870 | B650 | 技嘉官网规格的芯片组一栏写 AMD B650。[依据](https://www.gigabyte.com/Motherboard/B650E-AORUS-PRO-X-USB4-rev-10/sp) |
| Raphael!BG80 | am5-000069 | 后置 Type-C | 1x10G | 1x10G | 官方手册按 CPU 系列区分速率，7000/9000 为 10Gbps，8000 为 40Gbps。[依据](https://download.gigabyte.com/FileList/Manual/mb_manual_b650e-aorus-elite-x-ax-ice_1202_e.pdf) |
| Phoenix 1!BF48 | am5-000186 | 后置 Type-C | 1xUSB4 | 1xUSB4 | 官方手册按 CPU 系列区分速率，7000/9000 为 10Gbps，8000 为 40Gbps。[依据](https://download.gigabyte.com/FileList/Manual/mb_manual_b650e-aorus-elite-x-ax-ice_1202_e.pdf) |
| Phoenix 2!BF48 | am5-000281 | 后置 Type-C | 1xUSB4 | 1xUSB4 | 官方手册按 CPU 系列区分速率，7000/9000 为 10Gbps，8000 为 40Gbps。[依据](https://download.gigabyte.com/FileList/Manual/mb_manual_b650e-aorus-elite-x-ax-ice_1202_e.pdf) |
| Phoenix 1!D52 | am5-000190 | 主板型号 | Gigabyte B650 Gaming X Ax(Rev 1.0/1.1/1.2)     (非Wi-Fi板型略) | Gigabyte B650 Gaming X Ax(Rev 1.0/1.1/1.2)     (非Wi-Fi板型略) | 官方手册确认本型号有 PCB Rev 1.0 至 1.5，各修订版的无线模块不同。本行按原表的修订范围列出。[依据](https://download.gigabyte.com/FileList/Manual/mb_manual_b650-gaming-x-series_1502_e.pdf) |
| Raphael!BW86 | am5-000075 | 产品主页 | GIGABYTE B650M AORUS ELITE AX(Rev 1.0/1.1) | https://www.gigabyte.com/Motherboard/B650M-AORUS-ELITE-AX-rev-13/sp | 留存技嘉官方产品规格页标题完整列出本型号及修订范围。[依据](https://www.gigabyte.com/Motherboard/B650M-AORUS-ELITE-AX-rev-13/sp) |
| Phoenix 1!BV54 | am5-000192 | 产品主页 | GIGABYTE B650M AORUS ELITE AX(Rev 1.0/1.1) | https://www.gigabyte.com/Motherboard/B650M-AORUS-ELITE-AX-rev-13/sp | 留存技嘉官方产品规格页标题完整列出本型号及修订范围。[依据](https://www.gigabyte.com/Motherboard/B650M-AORUS-ELITE-AX-rev-13/sp) |
| Phoenix 2!BV54 | am5-000287 | 产品主页 | GIGABYTE B650M AORUS ELITE AX(Rev 1.0/1.1) | https://www.gigabyte.com/Motherboard/B650M-AORUS-ELITE-AX-rev-13/sp | 留存技嘉官方产品规格页标题完整列出本型号及修订范围。[依据](https://www.gigabyte.com/Motherboard/B650M-AORUS-ELITE-AX-rev-13/sp) |
| Raphael!A110 | am5-000099 | 芯片组 | B650E | B650 | 七彩虹官方产品规格芯片组栏明确写 AMD B650。[依据](https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=930) |
| Phoenix 1!A75 | am5-000213 | 芯片组 | B650E | B650 | 七彩虹官方产品规格芯片组栏明确写 AMD B650。[依据](https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=930) |
| Phoenix 2!A75 | am5-000308 | 芯片组 | B650E | B650 | 七彩虹官方产品规格芯片组栏明确写 AMD B650。[依据](https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=930) |
| Raphael!A111 | am5-000100 | 芯片组 | B650E | B650 | 七彩虹官方产品规格芯片组栏明确写 AMD B650。[依据](https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=040eff36-32dd-4a26-8f63-7c9498db4fef) |
| Phoenix 1!A76 | am5-000214 | 芯片组 | B650E | B650 | 七彩虹官方产品规格芯片组栏明确写 AMD B650。[依据](https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=040eff36-32dd-4a26-8f63-7c9498db4fef) |
| Phoenix 2!A76 | am5-000309 | 芯片组 | B650E | B650 | 七彩虹官方产品规格芯片组栏明确写 AMD B650。[依据](https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=040eff36-32dd-4a26-8f63-7c9498db4fef) |
| Raphael!A112 | am5-000101 | 芯片组 | B650E | B650 | 七彩虹官方产品规格芯片组栏明确写 AMD B650。[依据](https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=2c3d05ad-d9c7-4a22-86a1-bb2be05d7c81) |
| Raphael!A113 | am5-000102 | 芯片组 | B650E | B650 | 七彩虹官方产品规格芯片组栏明确写 AMD B650。[依据](https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=16361e24-8d05-467d-b1db-5a28b60fa4b9) |
| Phoenix 1!A77 | am5-000215 | 芯片组 | B650E | B650 | 七彩虹官方产品规格芯片组栏明确写 AMD B650。[依据](https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=16361e24-8d05-467d-b1db-5a28b60fa4b9) |
| Phoenix 2!A77 | am5-000310 | 芯片组 | B650E | B650 | 七彩虹官方产品规格芯片组栏明确写 AMD B650。[依据](https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=16361e24-8d05-467d-b1db-5a28b60fa4b9) |
| Raphael!A114 | am5-000103 | 芯片组 | B650E | B650 | 七彩虹官方产品规格芯片组栏明确写 AMD B650。[依据](https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=e34bed14-37e7-4932-b4d8-d7ec31e77262) |
| Raphael!A115 | am5-000104 | 芯片组 | B650E | B650E | NZXT 官网 Key Specs 与详细 Chipset 栏均明确写 AMD B650E。[依据](https://nzxt.com/products/n7-b650e-motherboard) |
| Phoenix 1!A78 | am5-000216 | 芯片组 | B650 | B650E | NZXT 官网 Key Specs 与详细 Chipset 栏均明确写 AMD B650E。[依据](https://nzxt.com/products/n7-b650e-motherboard) |
| Phoenix 2!A78 | am5-000311 | 芯片组 | B650 | B650E | NZXT 官网 Key Specs 与详细 Chipset 栏均明确写 AMD B650E。[依据](https://nzxt.com/products/n7-b650e-motherboard) |
| Raphael!BX126 | am5-000115 | 英文手册 | Version 1.4 Feb 2024 | https://download.msi.cn/archive/mnu_exe/mb/PROA620M-EII.pdf | 微星多语言合订手册封面列 PRO A620M-E II 与 PRO B650M-E，目录含简体中文，修订记录写 Version 1.5a。[依据](https://download.msi.cn/archive/mnu_exe/mb/PROA620M-EII.pdf) |
| Raphael!BY126 | am5-000115 | 简体中文手册 | 第五版 2024年2月 | https://download.msi.cn/archive/mnu_exe/mb/PROA620M-EII.pdf | 微星多语言合订手册封面列 PRO A620M-E II 与 PRO B650M-E，目录含简体中文，修订记录写 Version 1.5a。[依据](https://download.msi.cn/archive/mnu_exe/mb/PROA620M-EII.pdf) |
| Phoenix 2!D52 | am5-000285 | 主板型号 | Gigabyte B650 Gaming X Ax(Rev 1.0-1.5) / (非Wi-Fi板型略) | Gigabyte B650 Gaming X Ax(Rev 1.0-1.5) / (非Wi-Fi板型略) | 官方手册确认本型号有 PCB Rev 1.0 至 1.5，各修订版的无线模块不同。本行按原表的修订范围列出。[依据](https://download.gigabyte.com/FileList/Manual/mb_manual_b650-gaming-x-series_1502_e.pdf) |

## Raphael 原表审核决定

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

## Phoenix 1 原表审核决定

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

## Phoenix 2 原表审核决定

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
