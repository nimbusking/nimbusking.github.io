# LGA1700 数据校订记录

复核日期 2026-12-13。2026-12-25 增补 4 项。原表由 Andyskiwis 整理，停更于 2024-10-09。原文件未修改。

工作簿 SHA-256 为 `863123f899701e6958ecfabaf76c0ab89ab61118b7136176c8882ff9324b30df`。

累计复核 43 项。34 项确定改值，1 项为有标识的推定值，8 项核对后保留原值。公开页显示校订值，展开对应单元格的“校订”或“已核对”可查依据。旧错误地址仅作文本留档。

A51 从 Z690 归入 Z790。原表中两组各有 98 和 110 款，校订后为 97 和 111 款。B760 与 Z790 的并集合计由 235 款变为 236 款。D337 校订型号后仍归 B760。原表的四组同名记录均保留独立 ID。

## 参数与资料

| 原位置 | 主板与编号 | 原值 | 处理结果 | 说明 |
| --- | --- | --- | --- | --- |
| BE14 | Asus Rog Strix Z790-I Gaming WiFi · lga1700-000003 | `7A2C` | `6A3C` | BD37 与官方后置明细一致，两个雷电 4 和一个 20G 为 C 口，另外六个为 A 口。[依据](https://rog.asus.com/motherboards/rog-strix/rog-strix-z790-i-gaming-wifi-model/spec/) |
| AU32 | Asus Rog Maximus Z790 Extreme · lga1700-000021 | 空白 | `Intel 2.5GbE / Marvell AQtion 10GbE` | 据官方网络规格补录双有线接口，未推测芯片编号。[依据](https://rog.asus.com/us/motherboards/rog-maximus/rog-maximus-z790-extreme-model/spec/) |
| BU39 | Asus Rog Maximus Z790 Apex Encore · lga1700-000028 | `https://rog.asus.com.cn/motherboards/rog-maximus/rog-maximus-z690-apex-model/` | `https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z790-apex-encore/spec/` | 原链接指向其他型号，按实际型号替换厂商页面。[依据](https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z790-apex-encore/spec/) |
| BE42 | Asus Rog Maximus Z790 Hero (Eva联名款略) · lga1700-000031 | `8A3C` | `9A3C` | BD15 及厂商明细均为五个 10G A 口、四个 5G A 口、两个雷电 4 和一个 10G C 口。[依据](https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z790-hero-model/spec/) |
| A51 | Gigabyte Z790 Aorus Tachyon · lga1700-000040 | `Z690` | `Z790` | 型号、两份手册和官方规格均为 Z790。[依据](https://www.gigabyte.com/us/Motherboard/Z790-AORUS-TACHYON-rev-10/sp) |
| BU51 | Gigabyte Z790 Aorus Tachyon · lga1700-000040 | `https://www.gigabyte.cn/Motherboard/Z790-AORUS-TACHYON-rev-10` | 核实后保留 | 芯片组校订后与型号一致，保留原链接。[依据](https://www.gigabyte.com/us/Motherboard/Z790-AORUS-TACHYON-rev-10/sp) |
| BV51 | Gigabyte Z790 Aorus Tachyon · lga1700-000040 | `https://download.gigabyte.cn/FileList/Manual/mb_manual_z790-aorus-tachyon_1002_e.pdf?v=6a1d7a7cb9c11d979c4ee32b54e10f71` | 核实后保留 | 芯片组校订后与型号一致，保留原链接。[依据](https://www.gigabyte.com/us/Motherboard/Z790-AORUS-TACHYON-rev-10/sp) |
| BW51 | Gigabyte Z790 Aorus Tachyon · lga1700-000040 | `https://download.gigabyte.cn/FileList/Manual/mb_manual_z790-aorus-tachyon_1002_sc.pdf?v=4cd593e9bb24f84c1b1aed413efe2715` | 核实后保留 | 芯片组校订后与型号一致，保留原链接。[依据](https://www.gigabyte.com/us/Motherboard/Z790-AORUS-TACHYON-rev-10/sp) |
| D51 | Gigabyte Z790 Aorus Tachyon · lga1700-000040 | `Gigabyte Z790 Aorus Tachyon` | 核实后保留 | 确认型号正确，修正芯片组。[依据](https://www.gigabyte.com/us/Motherboard/Z790-AORUS-TACHYON-rev-10/sp) |
| D75 | Asus Rog Strix Z790-E Gaming WiFi II · lga1700-000064 | `Asus Rog Strix Z790-E Gaming WiFi II+D75:L75` | `Asus Rog Strix Z790-E Gaming WiFi II` | 删除误粘贴的单元格范围，保留 WiFi II 后缀。[依据](https://rog.asus.com.cn/motherboards/rog-strix/rog-strix-z790-e-gaming-wifi-ii/) |
| BU75 | Asus Rog Strix Z790-E Gaming WiFi II · lga1700-000064 | `https://rog.asus.com.cn/motherboards/rog-strix/rog-strix-z790-e-gaming-wifi-ii/` | 核实后保留 | 原地址后缀已含 wifi-ii，核实后保留。[依据](https://rog.asus.com.cn/motherboards/rog-strix/rog-strix-z790-e-gaming-wifi-ii/) |
| BU104 | Gigabyte Z690 Aorus Xtreme · lga1700-000093 | `https://www.gigabyte.cn/Motherboard/X670E-AORUS-XTREME-rev-10#kf` | `https://www.gigabyte.com/Motherboard/Z690-AORUS-XTREME-rev-10/support` | 原链接指向其他型号，按实际型号替换厂商页面。[依据](https://www.gigabyte.com/Motherboard/Z690-AORUS-XTREME-rev-10/support) |
| BV115 | Asrock H610M-HDVP/D5  · lga1700-000104 | `https://download.asrock.com/Manual/B660M-HDVPD5.pdf` | 核实后保留 | 手册正文同时列出 B660 和 H610，保留相应版本的共用手册。[依据](https://download.asrock.com/Manual/B660M-HDVPD5.pdf#page=8) |
| BV116 | Asrock H610M-HDVP/D5 R2.0 · lga1700-000105 | `https://download.asrock.com/Manual/B660M-HDVPD5%20R2.0.pdf` | 核实后保留 | 手册正文同时列出 B660 和 H610，保留相应版本的共用手册。[依据](https://download.asrock.com/Manual/B660M-HDVPD5%20R2.0.pdf#page=8) |
| BE116 | Asrock H610M-HDVP/D5 R2.0 · lga1700-000105 | `6A` | `4A` | BD475 与华擎后面板清单均为两个 5G A 口、两个 USB 2.0 A 口。另两个 5G 接口为前置。[依据](https://www.asrock.com/mb/intel/H610M-HDVPD5%20R2.0/) |
| BH116 | Asrock H610M-HDVP/D5 R2.0 · lga1700-000105 | `4` | `2` | BD475 与华擎后面板清单均为两个 5G A 口、两个 USB 2.0 A 口。另两个 5G 接口为前置。[依据](https://www.asrock.com/mb/intel/H610M-HDVPD5%20R2.0/) |
| BF119 | Asrock B760M-H2/M.2 · lga1700-000108 | `1x  5G` | `X` | BD234 与厂商后面板清单相符，四个 5G A 口和两个 USB 2.0 A 口。[依据](https://www.asrock.com/MB/Intel/B760M-H2M.2/index.asp#Specification) |
| BC123 | Asus H610M-AYW D4 · lga1700-000112 | `1` | `X` | BD445 图和华硕官网均列 HDMI、DP 两个视频接口，没有 VGA。[依据](https://www.asus.com/motherboards-components/motherboards/others/h610m-ayw-d4/techspec/) |
| BU127 | Asrock B760M-ITX/D4 WiFi · lga1700-000116 | `https://www.asrock.com/MB/Intel/B660M-ITXac/index.cn.asp` | `https://asrock.com/mb/intel/B760M-ITXD4%20WiFi/` | 原链接指向其他型号，按实际型号替换厂商页面。[依据](https://asrock.com/mb/intel/B760M-ITXD4%20WiFi/) |
| AA147 | Asus B760M-AYW WiFi D4 · lga1700-000136 | `DDR5` | `DDR4` | 型号后缀 D4，华硕规格页列 2 条 DDR4 插槽。原表误填 DDR5。[依据](https://www.asus.com.cn/motherboards-components/motherboards/others/b760m-ayw-wifi-d4/techspec/) |
| AA152 | Asus B760M-P D4 · lga1700-000141 | `DDR5` | `DDR4` | 型号后缀 D4，华硕规格页列 2 条 DDR4 插槽。原表误填 DDR5。[依据](https://www.asus.com.cn/motherboards-components/motherboards/others/b760m-p-d4/techspec/) |
| AA159 | Gigabyte UD B760M DS3H DDR4 · lga1700-000148 | `DDR5` | `DDR4` | 型号标明 DDR4，厂商规格为 DDR4 内存插槽。原表误填 DDR5。[依据](https://www.gigabyte.com/Motherboard/B760M-DS3H-DDR4-rev-10/sp) |
| BU160 | Gigabyte UD B760M D2H · lga1700-000149 | `https://www.gigabyte.cn/Motherboard/B660M-D2H-DDR4-rev-10` | `https://www.gigabyte.com/eu/Motherboard/B760M-D2H-rev-10` | 原链接指向其他型号，按实际型号替换厂商页面。[依据](https://www.gigabyte.com/eu/Motherboard/B760M-D2H-rev-10) |
| BU217 | Asrock H610M-HDV/M.2+ D5 · lga1700-000206 | `https://www.asrock.com/MB/Intel/H610M-HDVM.2%20R2.0/index.cn.asp#Overview` | `https://www.asrock.com/mb/Intel/H610M-HDVM.2%2B%20D5/` | 原链接指向其他型号，按实际型号替换厂商页面。[依据](https://www.asrock.com/mb/Intel/H610M-HDVM.2%2B%20D5/) |
| D259 | Asus TX Gaming B760M WiFi D4 · lga1700-000248 | `Asus Tuf Gaming B760M Wi-Fi D4 / (Tuf 换皮)` | `Asus TX Gaming B760M WiFi D4` | E143、BD143 的 TX GAMING 标志及原表所链产品页均指向 TX 型号。[依据](https://www.asus.com.cn/motherboards-components/motherboards/others/tx-gaming-b760m-wifi-d4/) |
| AT272 | Asrock B760M Pro RS · lga1700-000261 | `Intel / Wi-Fi 6E AX211 / (2.4Gbps) / CNVI` | `OPT / 预留插槽 / 自行添加 / CNVI/PCIe` | 原表批注存疑。E228 空槽、BD228 未装天线座。华擎说明预留 M.2 Key E，不随板附送无线模块。[依据](https://www.asrock.com/mb/Intel/B760M%20Pro%20RS/index.asp) |
| BF276 | Biostar B760NH-E · lga1700-000265 | `1x10G` | `X` | BD250 实物图只有五个 A 口。厂商列出的 10G Type-C 属于内部接针。[依据](https://www.biostar.com.tw/app/en/mb/export/spec_export.php?S_ID=1103#page=2) |
| BE280 | Asrock B760M PG Lightning/D4 · lga1700-000269 | `v` | `5A1C` | 后置 USB 为 3 个 5G A、2 个 USB 2.0 A 和 1 个 C，与 BF 至 BI 一致。[依据](https://pg.asrock.com/mb/Intel/B760M%20PG%20LightningD4/index.asp) |
| D304 | Colorful CVN Z690M Gaming Pro V20 · lga1700-000293 | `Colorful CVN Z690 Gaming Pro V20` | `Colorful CVN Z690M Gaming Pro V20` | 采用 BU 型号，板型、内存和同一行的手册标识相符。[依据](https://www.colorful.cn/home/Product?id=889&mid=84) |
| AT304 | Colorful CVN Z690M Gaming Pro V20 · lga1700-000293 | `Intel / Wi-Fi 6 AX201 / (2.4Gbps) / CNVI` | `-` | E344 及 BD344 无无线模块和天线，官网 PRO 规格只列有线网络，未确认随板配备 AX201。按未确认处理。[依据](https://www.colorful.cn/home/Product?id=889&mid=84) |
| D309 | Colorful CVN Z690M Gaming Frozen V20 · lga1700-000298 | `Colorful CVN Z690 Gaming Frozen V20` | `Colorful CVN Z690M Gaming Frozen V20` | 采用 BU 型号，板型、内存和同一行的手册标识相符。[依据](https://www.colorful.cn/home/Product?id=887&mid=84) |
| AA331 | Gigabyte B760M Gaming X AX DDR4 (Rev 1.0-1.4) (非Wi-Fi板型略) · lga1700-000320 | `DDR5` | `DDR4` | 型号标明 DDR4，厂商规格为 DDR4 内存插槽。原表误填 DDR5。[依据](https://www.gigabyte.com/Motherboard/B760M-GAMING-X-AX-DDR4/sp) |
| D337 | Gigabyte B760 DS3H DDR4 · lga1700-000326 | `Gigabyte UD B660 DS3H DDR4` | `Gigabyte B760 DS3H DDR4` | 采用 BU 型号，板型、内存和同一行的手册标识相符。[依据](https://www.gigabyte.cn/Motherboard/B760-DS3H-DDR4-rev-10) |
| BU337 | Gigabyte B760 DS3H DDR4 · lga1700-000326 | `https://www.gigabyte.cn/Motherboard/B760-DS3H-DDR4-rev-10` | 核实后保留 | 型号校订后保留 B760 产品页。[依据](https://www.gigabyte.cn/Motherboard/B760-DS3H-DDR4-rev-10) |
| AZ370 | Asrock H670 Steel Legend · lga1700-000359 | 空白 | `1` | 手册列出的显示输出只有 DP 和 HDMI 各一个。[依据](https://download.asrock.com/Manual/H670%20Steel%20Legend.pdf#page=17) |
| BA370 | Asrock H670 Steel Legend · lga1700-000359 | 空白 | `1` | 手册列出的显示输出只有 DP 和 HDMI 各一个。[依据](https://download.asrock.com/Manual/H670%20Steel%20Legend.pdf#page=17) |
| BB370 | Asrock H670 Steel Legend · lga1700-000359 | 空白 | `X` | 手册列出的显示输出只有 DP 和 HDMI 各一个。[依据](https://download.asrock.com/Manual/H670%20Steel%20Legend.pdf#page=17) |
| BC370 | Asrock H670 Steel Legend · lga1700-000359 | 空白 | `X` | 手册列出的显示输出只有 DP 和 HDMI 各一个。[依据](https://download.asrock.com/Manual/H670%20Steel%20Legend.pdf#page=17) |
| BU384 | Asrock Z790 Steel Legend WiFi · lga1700-000373 | `https://pg.asrock.com/mb/Intel/Z790%20Nova%20WiFi/index.cn.asp` | `https://www.asrock.com/MB/Intel/Z790%20Steel%20Legend%20WiFi/index.asp` | 原链接指向其他型号，按实际型号替换厂商页面。[依据](https://www.asrock.com/MB/Intel/Z790%20Steel%20Legend%20WiFi/index.asp) |
| D437 | Gigabyte H610M S2 V2 DDR4 · lga1700-000426 | `Gigabyte H610M S2` | `Gigabyte H610M S2 V2 DDR4` | 采用 BU 型号，板型、内存和同一行的手册标识相符。[依据](https://www.gigabyte.cn/Motherboard/H610M-S2-V2-DDR4-rev-10) |
| BG456 | Msi Pro B660-A DDR4 · lga1700-000445 | `X` | `2` | 两版共用 BD378、BD379 后置图。补回两个 10G Type-A，与 6A1C 总数相符。[依据](https://www.msi.com/Motherboard/PRO-B660-A-DDR4/Specification) |
| BG461 | Msi Pro B660-A · lga1700-000450 | `X` | `2` | 两版共用 BD378、BD379 后置图。补回两个 10G Type-A，与 6A1C 总数相符。[依据](https://www.msi.com/Motherboard/PRO-B660-A/Specification) |
| O490 | Asus ProArt Z790-Creator WiFi · lga1700-000479 | `r` | 推定 `[8x2]` | 按 L 的 8+1 模式、Q 的 [1] 和 R 的 x2 推定。厂商只确认 16+1 功率级，拓扑仍待核实。[依据](https://www.asus.com/ca-en/motherboards-components/motherboards/proart/proart-z790-creator-wifi/) |

## 未决与不提供跳转的项目

| 原位置 | 型号 | 处置 |
| --- | --- | --- |
| BW98 | Maxsun MS-iCraft Z690 WiFi (电竞之心) | 简体中文手册 · 原始链接为压缩包，暂不提供 |
| AO136 | Colorful BATTLE-AX Z790AK-PLUS D5 V20 | 非原生 SATA 接口 · 原表留空 |
| BW278 | Asrock H670M-ITX/ax | 简体中文手册 · 仅有版本说明 |
| BW326 | Maxsun MS-Terminator Z690 D4 (终结者) | 简体中文手册 · 仅有版本说明 |
| AO409 | NZXT N7 Z790 | 非原生 SATA 接口 · 原表留空 |
| O490 | Asus ProArt Z790-Creator WiFi | Vcore 核心供电相 · 推定值，待确认 |

BW77 无版本与地址，按普通缺失展示。AO136 与 AO409 没有证据判定非原生 SATA 数量，保留空白。O490 未获厂商对相位拓扑的明确说明，页面和导出均保留推定提示。

## 图片纠偏

本轮对照实物图增补了 12 项参数校订。AT272 改为预留插槽，AT304 取消未经证实的 AX201 标识并归入未确认。自带无线由 213 款变为 211 款，预留从 100 款变为 101 款，未确认从 107 款变为 108 款。

工作簿有 890 份媒体、991 次图片放置及一个其他绘图对象。479 款有图片，475 款有两种图片。采用 477 张主板图和 477 张后置图，实际复用 857 份独立图片。

图层与参数行错位。第 65 行的借图批注针对微星 DDR5，E65 锚定的照片却属于第 102 行技嘉。D9 与 E11 在表头附近。E99、E309、BD333 等重叠位置按原文件分别判定。原图尺寸、逐像素摘要、图注和所有排除项保存在[图片清单](platforms/lga1700/media.json)。

### 未采用的图片位置

共 37 处，其中 32 处为表头标识或说明图。其余如下。

| 原锚点与文件 | 候选型号 | 处置 |
| --- | --- | --- |
| BD43 · image618.png | 86 · Msi Mpg Z790 Carbon Max WiFi II | 网口标注 2.5G，同组图像重复，与 5G 版不符。 [依据](https://www.msi.com/Motherboard/MPG-Z790-CARBON-MAX-WIFI-II/Specification) |
| BD130 · image569.png | 223 · Asus ProArt B760-Creator | 图中明确标有 Wi-Fi 6 及两个天线座，该型号无线模块另售。 [依据](https://www.asus.com.cn/motherboards-components/motherboards/proart/proart-b760-creator/techspec/) |
| E284 · image502.png | 65 · Msi Mpg Z690 Edge Ti WiFi | 原表 E65 批注明示 DDR4 暂代。此图也在 P286 出现，仅供第 56 行 DDR4 版使用。 |
| E309 · image382.png | 390 · Gigabyte Z690 UD AX DDR4 V2 (非Wi-Fi板型略) | 丝印与 E307 一样是 Z690 UD AX DDR4，无法证实为 V2。 [依据](https://www.gigabyte.cn/Motherboard/Z690-UD-AX-DDR4-V2-rev-10) |
| E369 · image587.png | 195 · Asus Prime B660M-K D4 | 同为 PRIME B660M-K D4，另一张 E367 已匹配。 |

[逐图核对记录](IMAGE_REVIEW.md) · [原值与新值](platforms/lga1700/overrides.json) · [隔离的历史链接](platforms/lga1700/held-links.json) · [维护手册](README.md)
