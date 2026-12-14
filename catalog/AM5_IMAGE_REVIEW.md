# AM5 主板图片核对记录

[审核清单](platforms/am5/media.json) · [图片规则](platforms/am5/media-policy.json) · [本地验真与交付](../openspec/changes/archive/2026-12-14-add-am5-motherboard-catalog/media-contract.md)

来源为 Andyskiwis 的 AM5 工作簿，文件 SHA-256 为 `d3172dce14b9e5fae525243b5b918fae90aef7b6c2da0bc558a95007b73527a5`。以下为图片归属及本地转码结果。对外发布另以本机传输报告、双端验真凭证及发布清单为准。

## 审核结论

| 工作表 | 绘图文件 | 正面 / 后置候选 | 采用 | 表头排除 | 产品图排除 | 双图记录 | 采用的独立大图 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Raphael | drawing1.xml | 149 / 149 | 296 | 32 | 2 | 148 | 286 |
| Phoenix 1 | drawing2.xml | 95 / 95 | 190 | 32 | 0 | 95 | 188 |
| Phoenix 2 | drawing3.xml | 95 / 95 | 190 | 32 | 0 | 95 | 188 |
| 合计，文件按内容去重 | 三层 | 339 / 339 | 676 | 96 | 2 | 338 | 286 |

- 工作簿含 314 份 PNG、5 份 JPEG。774 个图片位置之外，每张表还有一个普通形状。表头 96 个位置使用 31 份文件，不转码。数据区 678 个位置使用 288 份原图。每个数据位置都按图种、型号、物理线索和来源表核对。核对范围为原表图文及不同视图的交叉比对，不据图确认实际销售版本、端口速率或内部接线。
- 同一文件在不同表中重复出现时，核对其原始 SHA-256、型号、板型、内存槽及后置接口布局，分别保留该表的来源和目标。两张 Phoenix 表的产品图在 Raphael 表中均有同一字节来源。采用的 286 个对象中有 192 个被多条记录引用，其中 3 个各用 2 次，184 个各用 3 次，3 个各用 4 次，2 个各用 6 次。不同型号或修订版共用接口图时，在读者图注中单独说明。
- **改挂两处。** 两张 Phoenix 表的 E59 都叠放了两图，顺序相反。黑色护罩及 MPG CARBON 对应 image95 和第 59 行黑色挡板。白色护罩及 MPG EDGE 对应 image13 和第 60 行白色挡板。两图另与 Raphael 第 91、92 行核对。保留 E59 原始位置，image13 的目标分别为 `am5-000198`、`am5-000293`。Phoenix 2 数据区有 176 个跨行位置，原表隐藏行影响结束坐标，不能用结束行判断型号。
- **一条记录无图。** Raphael 第 141 行的 Sapphire PULSE 脉动 B650M WiFi 有同系列非 Wi-Fi 款。图片未见已装的无线模块和天线座，暂不向该记录挂图。保留其全部文字参数。
- Taichi 的显示接口、B650E AORUS ELITE X AX ICE 的 Type-C 速率、B650 Gaming X AX 的修订范围、NZXT 的芯片组、挑战者 B650M 的板型在表间或图文间有差异。图注指出限制，不据此改写参数或合并型号。

## 文件与核验

用 ImageMagick 7.1.2-36 从 288 份原图独立生成候选。无损 WebP 使用原分辨率、单帧 VP8L、exact、method 6、质量 100，逐图对比源图和解码后的完整 RGBA8 摘要，包含全透明区域的 RGB。缩略图另从原图缩至 360 × 320 内，质量 78。核准的 286 张大图共 153,320,730 B，286 张缩略图共 3,725,740 B。原图和大图单独备份并按完整 SHA-256 回读核对，Git 图池只保留核准缩略图。排除的两张产品图留在私有候选中，不进入上传计划。

在仓库根用 `npm --prefix catalog run media -- --platform am5 --xlsx "$XLSX"` 从指定工作簿复核原始锚点、解码像素与逐项决定。附加 `--fresh` 可重新转码。核对 `catalog/.work/am5/media-audit.json`、`media-candidate.json` 与审核清单。变更来源、挂图或图注后须重新审核并按新的图集计划验真，不能仅凭候选目录中的文件发布。

## 按工作表与图种核对

下表的行号指该工作表的目标记录。原始位置按一基单元格、图层内图片序号和包内文件名定位，完整偏移、原始行 ID、目标 ID 和摘要见审核清单。尺寸为无损大图的像素宽 × 高。共用次数按全部三张表计。

## Raphael

### Raphael 主板外观

| 目标行与型号 | 编号 | 原始位置 | 尺寸 | 引用次数 | 核对依据 | 图注 |
| --- | --- | --- | --- | ---: | --- | --- |
| 12 · Msi MEG X870E Godlike | am5-000001 | E12 · 102 · image99.png | 900 × 995 | 1 | 金龙与右下GODLIKE三角装甲。 |  |
| 13 · Gigabyte X870E Aorus Xtreme AI TOP | am5-000002 | E13 · 190 · image184.png | 898 × 1006 | 1 | 宽板、XTREME与下方彩色鹰标。 |  |
| 14 · Asus Rog Crosshair X870E Hero | am5-000003 | E14 · 56 · image53.png | 674 × 816 | 1 | CROSSHAIR竖字和HERO横标。 |  |
| 15 · Asus Rog Strix X870E-E Gaming WiFi | am5-000004 | E15 · 89 · image86.png | 664 × 813 | 1 | 左侧彩色ROG与上方FOR THOSE WHO DARE。 |  |
| 16 · Asus ProArt X870E-Creator WiFi | am5-000005 | E16 · 247 · image240.png | 655 × 814 | 1 | 黑金ProArt和右下方格面板。 |  |
| 17 · Gigabyte X870E Aorus Master | am5-000006 | E17 · 176 · image171.png | 822 × 1014 | 1 | X870E MASTER丝印、右下银色斜角。 |  |
| 18 · Gigabyte X870E Aorus Pro | am5-000007 | E18 · 306 · image296.png | 818 × 1006 | 1 | 黑色AORUS PRO、右下蓝鹰。 |  |
| 19 · Gigabyte X870E Aorus Pro Ice | am5-000008 | E19 · 322 · image311.png | 812 × 1014 | 1 | 白色PCB和白色AORUS装甲。 |  |
| 20 · Gigabyte X870E Aorus Elite WiFi7 | am5-000009 | E20 · 107 · image103.png | 885 × 1092 | 1 | 右下棋格鹰标、底部两条短槽。 |  |
| 21 · Msi Mpg X870E Carbon WiFi | am5-000010 | E21 · 323 · image312.png | 701 × 880 | 1 | 紫蓝龙标、CARBON横标。 |  |
| 22 · Asrock X870E Taichi | am5-000011 | D22 · 319 · image309.png | 1023 × 1119 | 1 | 宽板、TAICHI与金线齿轮。 |  |
| 23 · Asrock X870E Nova WiFi | am5-000012 | D23 · 81 · image78.png | 917 × 1096 | 1 | 顶部NOVA字样、右下彩色斜带。 |  |
| 24 · Biostar X870E VALKYRIE | am5-000013 | D24 · 301 · image292.png | 814 × 967 | 1 | VALKYRIE斜字、三条银边长槽。 |  |
| 25 · Asus Rog Crosshair X670E Extreme | am5-000014 | D25 · 167 · image162.png | 960 × 1033 | 3 | CROSSHAIR竖字、EXTREME和点阵灯区。 |  |
| 26 · Msi MEG X670E Godlike | am5-000015 | E26 · 17 · image17.png | 770 × 821 | 3 | 灰龙、右侧GODLIKE、两条长槽。 |  |
| 27 · Msi MEG X670E Ace | am5-000016 | D27 · 269 · image261.png | 781 × 820 | 3 | 金龙、ACE和右下金三角。 |  |
| 28 · Gigabyte X670E Aorus Xtreme | am5-000017 | E28 · 202 · image196.png | 966 × 1065 | 3 | X670E XTREME与下部斜体AORUS。 |  |
| 29 · Gigabyte X670E Aorus Master | am5-000018 | E29 · 54 · image51.png | 971 × 1072 | 3 | X670E MASTER与银灰斜纹散热片。 |  |
| 30 · Asrock X670E Taichi (&Carrara Ver) | am5-000019 | E30 · 83 · image80.png | 998 × 1105 | 3 | 黑金TAICHI、右下齿轮和双银边长槽。 | 图示为黑金版，Carrara 外观不同。 |
| 31 · Asus Rog Crosshair X670E Hero | am5-000020 | E31 · 109 · image105.png | 872 × 1080 | 3 | CROSSHAIR与HERO竖标、双长槽。 |  |
| 32 · Asus Rog Strix X670E-E Gaming WiFi | am5-000021 | E32 · 33 · image32.png | 862 × 1065 | 3 | 黑色STRIX、双加固长槽、右上数码管。 |  |
| 33 · Asus Rog Strix X670E-F Gaming WiFi | am5-000022 | E33 · 168 · image163.png | 841 × 1035 | 3 | 黑色STRIX、单加固长槽和斜网格。 |  |
| 34 · Asus Rog Strix X670E-A Gaming WiFi | am5-000023 | E34 · 289 · image280.png | 841 × 1005 | 3 | 银白ROG装甲、黑PCB、单加固长槽。 |  |
| 35 · Asus ProArt X670E-Creator | am5-000024 | E35 · 256 · image248.png | 488 × 604 | 3 | 右侧ProArt金框字、左上金线几何纹。 |  |
| 36 · Asus Tuf Gaming X670E-Plus WiFi (非Wi-Fi板型略) | am5-000025 | E36 · 186 · image180.png | 831 × 1015 | 3 | 黑色TUF竖标和中部TUF GAMING横标。 |  |
| 37 · Asus Prime X670E-Pro WiFi | am5-000026 | E37 · 26 · image25.png | 815 × 1013 | 3 | 白银PRIME、三道长条散热片。 |  |
| 38 · Asus Prime X670-P WiFi (非Wi-Fi板型略) | am5-000027 | E38 · 318 · image308.png | 852 × 1016 | 3 | PRIME SERIES和X670-P WIFI丝印。 |  |
| 39 · Msi Mpg X670E Carbon WiFi | am5-000028 | E39 · 253 · image245.png | 755 × 920 | 3 | 七彩龙标、右下CARBON、双加固长槽。 |  |
| 40 · Msi Mag X670E Tomahawk WiFi | am5-000029 | E40 · 115 · image111.png | 755 × 955 | 3 | 灰色条纹、右下TOMAHAWK。 |  |
| 41 · Msi Mag X670E Gaming Plus WiFi | am5-000030 | E41 · 294 · image285.png | 814 × 1002 | 3 | 银底黑龙、右下GAMING加号。 |  |
| 42 · Msi Pro X670-P WiFi | am5-000031 | E42 · 55 · image52.png | 676 × 810 | 3 | 左MSI、右下PRO SERIES白色斜块。 |  |
| 43 · Gigabyte X670E Aorus Pro X | am5-000032 | E43 · 118 · image114.png | 838 × 1019 | 3 | 白PCB、AORUS彩字、银色鳍片。 |  |
| 44 · Gigabyte X670 Aorus Elite Ax(Rev 1.3) | am5-000033 | E44 · 218 · image211.png | 902 × 1091 | 1 | AORUS灰黑鹰纹、CPU盖无白色鹰字。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 45 · Gigabyte X670 Aorus Elite Ax(Rev 1.0/1.2) | am5-000034 | E45 · 19 · image19.png | 677 × 824 | 3 | AORUS灰黑鹰纹、CPU盖有白色鹰字。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 46 · Gigabyte X670 Gaming X Ax | am5-000035 | E46 · 278 · image270.png | 666 × 812 | 3 | GAMING竖字、下部灰色箭头。 |  |
| 47 · Asrock X670E PG Lightning | am5-000036 | E47 · 4 · image4.png | 898 × 1116 | 3 | 黑白斜线板、LIGHTNING竖字。 |  |
| 48 · Asrock X670E Pro RS | am5-000037 | E48 · 300 · image291.png | 940 × 1104 | 3 | 左白黑PRO SERIES、下部长槽横贯。 |  |
| 49 · Asrock X670E Steel Legend WiFi | am5-000038 | E49 · 158 · image153.png | 928 × 1100 | 3 | 银白迷彩、右下STEEL LEGEND。 |  |
| 50 · Biostar X670E VALKYRIE | am5-000039 | E50 · 238 · image231.png | 741 × 887 | 3 | 彩色VALKYRIE、三条银框长槽。 |  |
| 51 · Asus Crosshair X670E Gene | am5-000040 | E51 · 144 · image139.png | 750 × 763 | 3 | 方板、下部GENE、两条内存槽。 |  |
| 52 · Asus Rog Strix X670E-I Gaming WiFi | am5-000041 | D52 · 267 · image259.png | 996 × 732 | 3 | 紧凑双槽板、STRIX X670E-I丝印。 |  |
| 53 · Asus Rog Strix X870-I Gaming WiFi | am5-000042 | E53 · 92 · image89.png | 741 × 726 | 1 | 紧凑双槽板、STRIX X870-I丝印。 |  |
| 54 · Asus Rog Strix X870-F Gaming WiFi | am5-000043 | E54 · 212 · image205.png | 670 × 811 | 1 | 黑PCB、彩色ROG、下半部像素图案。 |  |
| 55 · Asus Rog Strix X870-A Gaming WiFi | am5-000044 | E55 · 297 · image288.png | 670 × 816 | 1 | 白PCB、彩色ROG、下半部STRIX斜字。 |  |
| 56 · Asus Tuf Gaming X870-Plus WiFi (非Wi-Fi板型略) | am5-000045 | E56 · 143 · image138.png | 661 × 804 | 1 | 左侧超大TUF、右下立体徽标。 |  |
| 57 · Asus Prime X870-P WiFi | am5-000046 | E57 · 75 · image72.png | 659 × 809 | 1 | PRIME X870-P WIFI丝印、白色双M.2盖。 |  |
| 58 · Asus Prime X870-P | am5-000047 | E58 · 32 · image31.png | 647 × 816 | 1 | PRIME X870-P丝印、白色双M.2盖。 |  |
| 59 · Gigabyte X870I Aorus Pro Ice | am5-000048 | E59 · 6 · image6.png | 1125 × 1126 | 1 | 白色紧凑双槽、X870I与AORUS竖字。 |  |
| 60 · Gigabyte X870 Aorus Elite WiFi7 | am5-000049 | E60 · 311 · image301.png | 813 × 1005 | 1 | 黑色AORUS、下方银灰鹰图、两短槽。 |  |
| 61 · Gigabyte X870 Aorus Elite WiFi7 Ice | am5-000050 | E61 · 205 · image198.png | 800 × 979 | 1 | 银白AORUS、下方白色鹰图、两短槽。 |  |
| 62 · Gigabyte X870 Gaming X WiFi7 | am5-000051 | E62 · 251 · image243.png | 888 × 1106 | 1 | 左GAMING斜字、下方回折纹路。 |  |
| 63 · Gigabyte X870 Eagle WiFi7 | am5-000052 | E63 · 181 · image176.png | 888 × 1098 | 1 | 左EAGLE竖字、下方箭头纹。 |  |
| 64 · Msi Mag X870 Tomahawk WiFi | am5-000053 | E64 · 249 · image242.png | 801 × 982 | 1 | 黄字TOMAHAWK、右下黄色MAG。 |  |
| 65 · Msi X870 Gaming Plus WiFi | am5-000054 | E65 · 182 · image177.png | 718 × 878 | 1 | 银龙、右下GAMING加号。 |  |
| 66 · Msi Pro X870-P WiFi | am5-000055 | E66 · 312 · image302.png | 820 × 1009 | 1 | 银白矩形散热块、右下PRO SERIES。 |  |
| 67 · Asrock X870 Steel Legend WiFi | am5-000056 | E67 · 127 · image123.png | 943 × 1131 | 1 | 白PCB、STEEL LEGEND竖标。 |  |
| 68 · Asrock X870 Riptide WiFi | am5-000057 | E68 · 220 · image213.png | 939 × 1125 | 1 | 彩色弧线、左上PG右下PHANTOM GAMING。 |  |
| 69 · Asrock X870 Pro RS WiFi (非WiFi板型略) | am5-000058 | E69 · 231 · image224.png | 949 × 1118 | 1 | 银白板、左PRO、底部长条彩灯。 |  |
| 70 · Asus Rog Strix B650E-E Gaming WiFi | am5-000059 | E70 · 310 · image300.png | 877 × 1062 | 3 | 黑色STRIX、右上数码管、双加固长槽。 |  |
| 71 · Asus Rog Strix B650E-F Gaming WiFi | am5-000060 | E71 · 314 · image304.png | 873 × 1066 | 3 | 黑色STRIX、单加固长槽、右下斜纹。 |  |
| 72 · Asus Rog Strix B650-A Gaming WiFi | am5-000061 | E72 · 86 · image83.png | 771 × 935 | 3 | 白装甲、下侧STRIX横标。 |  |
| 73 · Asus Tuf Gaming B650-Plus WiFi (非Wi-Fi板型略) | am5-000062 | E73 · 97 · image94.png | 824 × 1009 | 3 | 黑黄TUF、长板、下部蜂窝纹。 |  |
| 74 · Asus Prime B650-Plus | am5-000063 | E74 · 121 · image117.png | 830 × 1018 | 3 | PRIME B650-PLUS丝印、右下银色小方块。 |  |
| 75 · Asus Tuf Gaming B650M-PLUS WiFi (非Wi-Fi板型略) | am5-000064 | D75 · 131 · image127.png | 2400 × 2400 | 3 | 方板TUF、右下实心盾形徽标。 |  |
| 76 · Asus Tuf Gaming B650M-E WiFi (非Wi-Fi板型略) | am5-000065 | E76 · 280 · image272.png | 1028 × 1016 | 3 | 方板TUF、右下线条字样、短槽。 |  |
| 77 · Asus Rog Strix B650E-I Gaming WiFi | am5-000066 | D77 · 329 · image318.png | 996 × 732 | 3 | 双槽紧凑ROG、STRIX B650E-I丝印。 |  |
| 78 · Gigabyte B650E Aorus Master | am5-000067 | E78 · 128 · image124.png | 869 × 1051 | 3 | B650E MASTER竖标、彩色鹰标、加固内存槽。 |  |
| 79 · Gigabyte B650E Aorus Pro X USB4 (实质是X870) | am5-000068 | E79 · 196 · image190.png | 850 × 1033 | 1 | AORUS彩字、黑色大面积X造型。 |  |
| 80 · Gigabyte B650E Aorus Elite x Ax Ice | am5-000069 | E80 · 244 · image237.png | 857 × 1046 | 3 | 白色PCB、左AORUS、右下白鳍片。 |  |
| 81 · Gigabyte B650 Aero G | am5-000070 | E81 · 65 · image62.png | 875 × 1060 | 3 | 银色AERO、下方横向彩条。 |  |
| 82 · Gigabyte B650 Aorus Pro Ax (Rev 1.0/1.1) | am5-000071 | E82 · 80 · image77.png | 856 × 1045 | 3 | 左侧小号紫色AORUS、下部斜纹银鹰。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 83 · Gigabyte B650 Aorus Elite Ax (Rev 1.0-1.2) | am5-000072 | E83 · 116 · image112.png | 781 × 953 | 3 | 左侧线框鹰标、下方黑灰装甲和红灯。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 84 · Gigabyte B650 Gaming X Ax(Rev 1.0/1.1/1.2) (非Wi-Fi板型略) | am5-000073 | E84 · 154 · image149.png | 797 × 960 | 3 | 左侧GAMING竖字、下方灰色X纹。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 85 · Gigabyte B650 Eagle AX | am5-000074 | E85 · 243 · image236.png | 834 × 1011 | 3 | 右下EAGLE、下侧灰色PCB印花。 |  |
| 86 · Gigabyte B650M Aorus Elite Ax (Rev 1.3) (非Wi-Fi板型略) | am5-000075 | E86 · 201 · image195.png | 1025 × 999 | 3 | 方板AORUS、亮色CPU框、下方长条散热罩。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 87 · Gigabyte B650M Aorus Elite Ax (Rev 1.0-1.2) (非Wi-Fi板型略) | am5-000076 | E87 · 38 · image37.png | 745 × 746 | 3 | 方板AORUS、CPU盖鹰标、下方长条散热罩。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 88 · Gigabyte B650M Aorus Pro Ax (Rev 1.0-1.2) | am5-000077 | E88 · 37 · image36.png | 700 × 688 | 3 | 方板、左侧彩色点纹、右下AORUS斜字。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 89 · Gigabyte B650M Aorus Elite Ax ICE | am5-000078 | E89 · 209 · image202.png | 986 × 963 | 3 | 银白方板、AORUS ELITE AX ICE竖标。 |  |
| 90 · Gigabyte B650I Aorus Ultra | am5-000079 | E90 · 330 · image319.png | 1005 × 955 | 3 | B650I竖字、双加固内存槽和银色散热片。 |  |
| 91 · Msi Mpg B650 Carbon WiFi | am5-000080 | E91 · 98 · image95.png | 791 × 961 | 3 | 黑色龙标护罩、右下MPG CARBON斜字。 |  |
| 92 · Msi Mpg B650 Edge WiFi | am5-000081 | E92 · 13 · image13.png | 792 × 975 | 3 | 白色龙标护罩、右下MPG EDGE、下方银白横条。 |  |
| 93 · Msi Mag B650 Tomahawk WiFi | am5-000082 | E93 · 252 · image244.png | 855 × 1035 | 3 | 深灰斜纹、右下TOMAHAWK。 |  |
| 94 · Msi B650 Gaming Plus WiFi | am5-000083 | E94 · 23 · image22.png | 795 × 944 | 1 | 银灰MSI护罩、右下GAMING PLUS。 |  |
| 95 · Msi Pro B650-S WiFi | am5-000084 | E95 · 325 · image314.png | 848 × 998 | 1 | 黑色裸鳍片、PRO B650-S WIFI丝印。 |  |
| 96 · Msi MAG B650M Mortar WiFi | am5-000085 | E96 · 8 · image8.png | 694 × 677 | 3 | 黑灰方板、右下MORTAR。 |  |
| 97 · Msi B650M Ape WiFi | am5-000086 | E97 · 94 · image91.png | 853 × 847 | 3 | 大面积银色装甲、DIY-APE与猴头图案。 |  |
| 98 · Msi Pro B650M-A WiFi | am5-000087 | E98 · 173 · image168.png | 1025 × 1002 | 3 | 四槽方板、右下PRO SERIES。 |  |
| 99 · Msi Mpg B650I Edge WiFi | am5-000088 | E99 · 245 · image238.png | 1012 × 1023 | 3 | ITX白龙、下方EDGE与小风扇。 |  |
| 100 · Asrock B650E Steel Legend WiFi | am5-000089 | E100 · 164 · image159.png | 588 × 714 | 3 | 银白迷彩、右下STEEL LEGEND字样。 |  |
| 101 · Asrock B650E PG Riptide WiFi | am5-000090 | E101 · 120 · image116.png | 940 × 1118 | 3 | 黑蓝装甲、PG与RIPTIDE字样。 |  |
| 102 · Asrock B650 LiveMixer | am5-000091 | E102 · 77 · image74.png | 829 × 1024 | 3 | 橙红涂鸦、LiveMixer字样。 |  |
| 103 · Asrock B650 Pro RS | am5-000092 | E103 · 124 · image120.png | 874 × 1080 | 3 | 左侧PRO SERIES、B650 PRO RS丝印。 |  |
| 104 · Asrock B650 PG Lightning | am5-000093 | E104 · 53 · image50.png | 900 × 1116 | 3 | 黑灰斜线纹、LIGHTNING、左上裸接口。 |  |
| 105 · Asrock B650M PG Riptide | am5-000094 | E105 · 74 · image71.png | 1147 × 1131 | 3 | PG蓝线、B650M PG RIPTIDE丝印。 |  |
| 106 · Asrock B650M PG Lightning WiFi (非WiFi板型略) | am5-000095 | E106 · 237 · image230.png | 1162 × 1137 | 1 | B650M PG LIGHTNING WIFI竖字、加固长槽下无线模块。 |  |
| 107 · Asrock B650E PG-ITX WiFi | am5-000096 | E107 · 257 · image249.png | 1200 × 1000 | 3 | 黑红PG、ITX双槽、B650E PG-ITX WIFI丝印。 |  |
| 108 · Biostar Racing B650M-Silver | am5-000097 | E108 · 87 · image84.png | 698 × 682 | 3 | 方板SILVER、右下BIOSTAR。 |  |
| 109 · Biostar Racing B650E GTQ | am5-000098 | E109 · 187 · image181.png | 786 × 749 | 3 | 方板黑蓝箭头、RACING、双加固长槽。 |  |
| 110 · Colorful CVN B650 Frozen V14 | am5-000099 | E110 · 1 · image1.png | 870 × 1052 | 3 | 白色长板、CVN GAMING 65、三长槽。 |  |
| 111 · Colorful CVN B650M Frozen V14 | am5-000100 | E111 · 225 · image218.png | 1121 × 1098 | 3 | 白色方板、CVN GAMING 65、两长槽。 |  |
| 112 · Colorful Colorfire B650M-Meow WiFi (Frozen换皮) | am5-000101 | E112 · 117 · image113.png | 1093 × 1076 | 1 | 橙白MEOW装甲和猫爪图案。 |  |
| 113 · Colorful Battle-AX B650M-White WiFi V14 | am5-000102 | E113 · 47 · image45.png | 1105 × 1042 | 3 | 白PCB、银色分块护罩、双加固长槽。 |  |
| 114 · Colorful Battle-AX B650M-Plus V14 | am5-000103 | E114 · 12 · image12.png | 1111 × 1073 | 1 | 黑PCB、银色分块护罩、COLORFUL字样。 |  |
| 115 · NZXT N7 B650E | am5-000104 | E115 · 31 · image30.png | 920 × 1102 | 3 | NZXT竖字、白色开孔盖板、三长槽。 | 图示为白色 N7 B650E。不同表的芯片组标注有差异。 |
| 116 · Asus B650M-AYW WiFi | am5-000105 | E116 · 222 · image215.png | 698 × 754 | 1 | 银白AYW装甲、B650M-AYW WIFI丝印。 |  |
| 117 · Asus Prime B650M-A WiFi (B650M-A II略) | am5-000106 | E117 · 309 · image299.png | 1014 × 988 | 3 | PRIME B650M-A WIFI丝印、四内存槽。 |  |
| 118 · Asus Prime B650M-K | am5-000107 | E118 · 18 · image18.png | 927 × 988 | 3 | PRIME B650M-K丝印、两内存槽。 |  |
| 119 · Asus Prime B650M-R | am5-000108 | E119 · 276 · image268.png | 670 × 698 | 1 | PRIME B650M-R丝印、裸长槽。 |  |
| 120 · Asus Prime B650M-F | am5-000109 | E120 · 146 · image141.png | 868 × 870 | 1 | PRIME B650M-F丝印、CPU左侧无散热片。 |  |
| 121 · Msi B650M Gaming Plus WiFi | am5-000110 | E121 · 105 · image101.png | 1018 × 997 | 3 | 银龙、GAMING加号、四内存槽。 |  |
| 122 · Msi Pro B650M-P | am5-000111 | E122 · 207 · image200.png | 897 × 864 | 3 | PRO B650M-P丝印、四内存槽和两短槽。 |  |
| 123 · Msi B650M Gaming WiFi | am5-000112 | E123 · 313 · image303.png | 906 × 929 | 1 | 银龙、GAMING加号、两内存槽。 |  |
| 124 · Msi B650M Bomber WiFi | am5-000113 | E124 · 320 · image310.png | 887 × 911 | 1 | B650M BOMBER WIFI丝印、直立银色鳍片。 |  |
| 125 · Msi Pro B650M-B | am5-000114 | E125 · 162 · image157.png | 794 × 866 | 3 | PRO B650M-B丝印、电池在长槽下。 |  |
| 126 · Msi Pro B650M-E | am5-000115 | E126 · 61 · image58.png | 892 × 1000 | 1 | PRO B650M-E丝印、电池在长槽左端。 |  |
| 127 · Gigabyte UD B650M DS3H (Rev 1.0-1.2) | am5-000116 | E127 · 268 · image260.png | 788 × 754 | 3 | B650M DS3H、两处大块灰纹装甲、右上无标框。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 128 · Gigabyte UD B650M DS3H (Rev 1.3) | am5-000117 | E128 · 239 · image232.png | 1003 × 986 | 3 | B650M DS3H、两处灰纹装甲、右上黄框。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 129 · Gigabyte UD B650M K (Rev 1.0) | am5-000118 | E129 · 271 · image263.png | 1080 × 1014 | 3 | B650M K丝印、长槽下黑色散热片有斜纹。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 130 · Gigabyte UD B650M K (Rev 1.1) | am5-000119 | E130 · 198 · image192.png | 1066 × 986 | 1 | B650M K丝印、长槽下深灰散热片。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 131 · Gigabyte UD B650M D3HP | am5-000120 | E131 · 114 · image110.png | 1038 × 980 | 3 | B650M D3HP丝印、黑色长槽和灰黑斜纹。 |  |
| 132 · Gigabyte B650M Gaming WiFi | am5-000121 | E132 · 200 · image194.png | 961 × 982 | 3 | 白色护罩、B650M GAMING WIFI丝印。 |  |
| 133 · Gigabyte UD B650M D2H | am5-000122 | E133 · 141 · image137.png | 946 × 959 | 3 | B650M D2H丝印、CPU左侧斜纹鳍片。 |  |
| 134 · Gigabyte UD B650M S2H | am5-000123 | E134 · 43 · image42.png | 1026 × 1002 | 3 | B650M S2H丝印、CPU左侧无鳍片。 |  |
| 135 · Asrock B650M-H/M.2+ | am5-000124 | E135 · 213 · image206.png | 1082 × 1140 | 3 | 黑白斜纹、B650M-H/M.2+、银框长槽。 |  |
| 136 · Biostar B650MP-E Pro | am5-000125 | E136 · 241 · image234.png | 1000 × 928 | 3 | B650MP-E PRO丝印、白色BIOSTAR散热块。 |  |
| 137 · Biostar B650MT | am5-000126 | E137 · 188 · image182.png | 949 × 946 | 3 | B650MT与BIOSTAR竖字、双槽黑板。 |  |
| 138 · Colorful Battle-AX B650M-GHA WiFi V14 | am5-000127 | E138 · 106 · image102.png | 1125 × 1125 | 1 | 白色BATTLE-AX、两内存槽。 |  |
| 139 · Colorful Battle-AX B650M-D Pro V14 | am5-000128 | E139 · 235 · image228.png | 1125 × 1125 | 1 | 内存槽右侧B650M-D PRO丝印、黑灰纹路。 |  |
| 140 · Colorful 网驰B650M-G Deluxe V14 (B650M-D Pro换皮) | am5-000129 | E140 · 73 · image70.png | 1125 × 1125 | 1 | 蓝色PCB纹路、右下网驰字样。 |  |
| 142 · Maxsun MS-Terminator B650M WiFi6 终结者 (非WiFi板型略) | am5-000131 | E142 · 138 · image134.png | 791 × 783 | 1 | 白色TERMINATOR装甲、四内存槽。 |  |
| 143 · Maxsun MS-Challenger B650M WiFi 挑战者 (非WiFi板型略) | am5-000132 | E143 · 99 · image96.png | 592 × 678 | 1 | CHALLENGER竖字、无线模块和两内存槽。 | 原表板型与尺寸标注冲突，装机前请核对尺寸。 |
| 144 · Maxsun MS-eSport B650ITX WiFi Ice | am5-000133 | E144 · 307 · image297.png | 780 × 766 | 1 | 白色ESPORT、B650ITX WIFI ICE丝印。 |  |
| 145 · 魔固B650 Plus (WiFi板型略) | am5-000134 | E145 · 67 · image64.png | 974 × 1083 | 3 | 橙红色魔固B650PLUS、两条黑色散热片。 |  |
| 146 · ErYing B650I Alkiad 瑶光 | am5-000135 | E146 · 279 · image271.png | 713 × 689 | 1 | 银白波纹、ERYING与B650 ITX D5竖字。 |  |
| 147 · Asus Tuf Gaming A620M-Plus WiFi (非Wi-Fi板型略) | am5-000136 | E147 · 324 · image313.png | 1043 × 1014 | 3 | 黑黄TUF、A620M-PLUS WIFI丝印。 |  |
| 148 · Asus Prime A620M-A | am5-000137 | E148 · 85 · image82.png | 891 × 868 | 3 | 银色PRIME、A620M-A丝印、四内存槽。 |  |
| 149 · Asus A620M-AYW WiFi | am5-000138 | E149 · 290 · image281.png | 909 × 1003 | 3 | 银白AYW、A620M-AYW WIFI丝印。 |  |
| 150 · Asus Prime A620M-E | am5-000139 | E150 · 277 · image269.png | 998 × 993 | 3 | PRIME A620M-E丝印、银框长槽。 |  |
| 151 · Asus Prime A620M-K | am5-000140 | E151 · 246 · image239.png | 1001 × 1000 | 3 | PRIME A620M-K丝印、黑色长槽。 |  |
| 152 · Msi Pro A620M-E | am5-000141 | E152 · 68 · image65.png | 865 × 952 | 3 | PRO A620M-E竖字、银框长槽。 |  |
| 153 · Gigabyte A620M Gaming X | am5-000142 | E153 · 316 · image306.png | 1007 × 989 | 3 | A620M GAMING X竖字、长槽下散热片。 |  |
| 154 · Gigabyte UD A620M S2H | am5-000143 | E154 · 34 · image33.png | 1079 × 1058 | 3 | A620M S2H竖字、左侧突出VGA。 |  |
| 155 · Gigabyte UD A620M H | am5-000144 | E155 · 119 · image115.png | 1032 × 1005 | 3 | A620M H竖字、左侧无VGA。 |  |
| 156 · Asrock A620M-H/M.2 | am5-000145 | E156 · 134 · image130.png | 1015 × 1062 | 3 | A620M-H/M.2竖字、银框长槽。 |  |
| 157 · Biostar A620MP-E Pro | am5-000146 | E157 · 217 · image210.png | 1010 × 948 | 3 | A620MP-E PRO丝印、银色BIOSTAR散热块。 |  |
| 158 · Colorful Battle-AX A620M-GHA WiFi V14 | am5-000147 | E158 · 163 · image158.png | 1125 × 1125 | 1 | 白色BATTLE-AX、左侧银色长条鳍片。 |  |
| 159 · Colorful Battle-AX A620M-D Pro V14 | am5-000148 | E159 · 214 · image207.png | 1125 × 1125 | 1 | 内存槽右侧A620M-D PRO丝印、黑色方板。 |  |
| 160 · Asrock X600-ITX | am5-000149 | E160 · 170 · image165.png | 1350 × 1125 | 3 | X600-ITX竖字、方板、右侧有额外接口。 | DeskMeet X600 准系统用板，前置接口与常规 ITX 不同。 |

### Raphael 后置接口

| 目标行与型号 | 编号 | 原始位置 | 尺寸 | 引用次数 | 核对依据 | 图注 |
| --- | --- | --- | --- | ---: | --- | --- |
| 12 · Msi MEG X870E Godlike | am5-000001 | BE12 · 122 · image118.png | 1276 × 376 | 1 | MEG三圆键、双网口、左侧五个C口。 |  |
| 13 · Gigabyte X870E Aorus Xtreme AI TOP | am5-000002 | BE13 · 273 · image265.png | 963 × 299 | 1 | 左双键、双红网口、右竖排天线座。 |  |
| 14 · Asus Rog Crosshair X870E Hero | am5-000003 | BE14 · 149 · image144.png | 1058 × 322 | 1 | 左双键、5G和2.5G双网口、下排四C。 |  |
| 15 · Asus Rog Strix X870E-E Gaming WiFi | am5-000004 | BE15 · 135 · image131.png | 894 × 272 | 1 | 左HDMI、下排四C中间双键、5G。 |  |
| 16 · Asus ProArt X870E-Creator WiFi | am5-000005 | BE16 · 275 · image267.png | 879 × 271 | 1 | 金字ProArt、左DP IN、10G和2.5G。 | DP IN 为视频输入，使用条件见显示输出说明。 |
| 17 · Gigabyte X870E Aorus Master | am5-000006 | BE17 · 172 · image167.png | 995 × 305 | 1 | 左双键、四蓝口竖排、中央大片散热孔。 |  |
| 18 · Gigabyte X870E Aorus Pro | am5-000007 | BE18 · 78 · image75.png | 968 × 298 | 1 | 黑挡板、四蓝口竖排、双C上方只有一红口。 |  |
| 19 · Gigabyte X870E Aorus Pro Ice | am5-000008 | BE19 · 129 · image125.png | 957 × 296 | 1 | 银白挡板、四蓝口、双C、单红网口。 |  |
| 20 · Gigabyte X870E Aorus Elite WiFi7 | am5-000009 | BE20 · 95 · image92.png | 1025 × 307 | 1 | 左三黑口、双C各搭蓝口、红网口。 |  |
| 21 · Msi Mpg X870E Carbon WiFi | am5-000010 | BE21 · 64 · image61.png | 912 × 276 | 1 | 三圆键、双网口、四C、双天线。 |  |
| 22 · Asrock X870E Taichi | am5-000011 | BE22 · 69 · image66.png | 1352 × 411 | 1 | 黑金齿轮图案、双键、黄网口和双C。 |  |
| 23 · Asrock X870E Nova WiFi | am5-000012 | BE23 · 263 · image255.png | 1355 × 411 | 1 | NOVA系列图形、双键、左蓝橙口和黄网口。 |  |
| 24 · Biostar X870E VALKYRIE | am5-000013 | BE24 · 195 · image189.png | 1108 × 336 | 1 | 左DP和HDMI、天线下双C、右五音频。 | 原表列为预留无线插槽，天线孔不代表已安装无线模块。 |
| 25 · Asus Rog Crosshair X670E Extreme | am5-000014 | BE25 · 224 · image217.jpeg | 1181 × 348 | 3 | 左双键、10G和2.5G双网口、下排四C。 |  |
| 26 · Msi MEG X670E Godlike | am5-000015 | BE26 · 274 · image266.jpeg | 913 × 281 | 3 | 白字MEG、三键、双网口、双C。 |  |
| 27 · Msi MEG X670E Ace | am5-000016 | BE27 · 240 · image233.jpeg | 924 × 278 | 3 | 金字MEG、三键、10G单网口、三C。 |  |
| 28 · Gigabyte X670E Aorus Xtreme | am5-000017 | BE28 · 123 · image119.png | 1032 × 316 | 3 | 左双键、天线、四黑口竖排、双C。 |  |
| 29 · Gigabyte X670E Aorus Master | am5-000018 | BE29 · 96 · image93.png | 862 × 272 | 3 | 左小圆键、天线、右四蓝口竖排。 |  |
| 30 · Asrock X670E Taichi (&Carrara Ver) | am5-000019 | BE30 · 28 · image27.png | 1367 × 430 | 3 | 左双键、蓝网口配黄USB、下方双C。 |  |
| 31 · Asus Rog Crosshair X670E Hero | am5-000020 | BE31 · 148 · image143.png | 1123 × 328 | 3 | 左双键、四C并列、单2.5G网口。 |  |
| 32 · Asus Rog Strix X670E-E Gaming WiFi | am5-000021 | BE32 · 159 · image154.png | 1119 × 335 | 3 | 左DP和HDMI、三C、网口右侧三红口。 |  |
| 33 · Asus Rog Strix X670E-F Gaming WiFi | am5-000022 | BE33 · 30 · image29.png | 1125 × 328 | 3 | 黑挡板、三C、双黑口与下方按键。 |  |
| 34 · Asus Rog Strix X670E-A Gaming WiFi | am5-000023 | BE34 · 132 · image128.png | 1125 × 329 | 3 | 银色挡板、左双显示口、两C。 |  |
| 35 · Asus ProArt X670E-Creator | am5-000024 | BE35 · 283 · image275.png | 1009 × 308 | 3 | ProArt字样、DP IN、双网口和三C。 | DP IN 为视频输入，使用条件见显示输出说明。 |
| 36 · Asus Tuf Gaming X670E-Plus WiFi (非Wi-Fi板型略) | am5-000025 | BE36 · 288 · image279.png | 1125 × 333 | 3 | 黑色TUF挡板、双C、天线与五音频。 |  |
| 37 · Asus Prime X670E-Pro WiFi | am5-000026 | BE37 · 236 · image229.png | 1009 × 302 | 3 | 白色PRIME挡板、下排三C、右四蓝口。 |  |
| 38 · Asus Prime X670-P WiFi (非Wi-Fi板型略) | am5-000027 | BE38 · 272 · image264.png | 1018 × 275 | 3 | 裸接口左PS/2、四蓝口、右双天线。 |  |
| 39 · Msi Mpg X670E Carbon WiFi | am5-000028 | BE39 · 305 · image295.png | 1059 × 338 | 3 | MPG三键、双显示口、双C、双天线。 |  |
| 40 · Msi Mag X670E Tomahawk WiFi | am5-000029 | BE40 · 155 · image150.png | 1022 × 321 | 3 | MAG黑挡板、四蓝口、左右各一C。 |  |
| 41 · Msi Mag X670E Gaming Plus WiFi | am5-000030 | BE41 · 258 · image250.png | 1195 × 362 | 3 | 银色GAMING加号、四蓝四黑口两列。 |  |
| 42 · Msi Pro X670-P WiFi | am5-000031 | BE42 · 295 · image286.png | 889 × 243 | 3 | 裸接口、中央四蓝口、两C分列两侧。 |  |
| 43 · Gigabyte X670E Aorus Pro X | am5-000032 | BE43 · 91 · image88.png | 1034 × 321 | 3 | 银底AORUS、左天线、四黑四蓝口。 |  |
| 44 · Gigabyte X670 Aorus Elite Ax(Rev 1.3) | am5-000033 | BE44 · 304 · image59.png | 777 × 244 | 4 | AORUS、左天线、中央黑蓝各四口、红网口。 | X670 AORUS ELITE AX 不同修订版共用原表接口图。 |
| 45 · Gigabyte X670 Aorus Elite Ax(Rev 1.0/1.2) | am5-000034 | BE45 · 62 · image59.png | 777 × 244 | 4 | AORUS、左天线、中央黑蓝各四口、红网口。 | X670 AORUS ELITE AX 不同修订版共用原表接口图。 |
| 46 · Gigabyte X670 Gaming X Ax | am5-000035 | BE46 · 180 · image175.png | 775 × 255 | 3 | GAMING灰挡板、左天线、黑蓝各四口。 |  |
| 47 · Asrock X670E PG Lightning | am5-000036 | BE47 · 90 · image87.png | 1367 × 422 | 3 | PG红黑挡板、蓝网口下双黄口、右下按钮。 |  |
| 48 · Asrock X670E Pro RS | am5-000037 | BE48 · 27 · image26.png | 1360 × 433 | 3 | PRO SERIES斜纹、左圆键、右蓝网口。 |  |
| 49 · Asrock X670E Steel Legend WiFi | am5-000038 | BE49 · 328 · image317.png | 1354 × 422 | 3 | 同色迷彩、左天线、黑蓝双网口。 |  |
| 50 · Biostar X670E VALKYRIE | am5-000039 | BE50 · 232 · image225.png | 1370 × 416 | 3 | 金字VALKYRIE、天线横排、四蓝口。 | 原表列为预留无线插槽，天线孔不代表已安装无线模块。 |
| 51 · Asus Crosshair X670E Gene | am5-000040 | BE51 · 191 · image185.png | 1027 × 309 | 3 | 左双键、PS/2、三C、右侧天线。 |  |
| 52 · Asus Rog Strix X670E-I Gaming WiFi | am5-000041 | BE52 · 242 · image235.png | 1460 × 445 | 3 | ROG黑挡板、双C、斜通风口、无音频孔。 |  |
| 53 · Asus Rog Strix X870-I Gaming WiFi | am5-000042 | BE53 · 130 · image126.png | 781 × 234 | 1 | ROG黑挡板、三C、上侧散热孔。 |  |
| 54 · Asus Rog Strix X870-F Gaming WiFi | am5-000043 | BE54 · 165 · image160.png | 859 × 255 | 1 | 黑挡板、左横DP竖HDMI、三C、四蓝口。 |  |
| 55 · Asus Rog Strix X870-A Gaming WiFi | am5-000044 | BE55 · 210 · image203.png | 1084 × 329 | 1 | 白挡板、左横DP竖HDMI、三C、四蓝口。 |  |
| 56 · Asus Tuf Gaming X870-Plus WiFi (非Wi-Fi板型略) | am5-000045 | BE56 · 299 · image290.png | 866 × 256 | 1 | TUF标、左上网口、双C、右四蓝口。 |  |
| 57 · Asus Prime X870-P WiFi | am5-000046 | BE57 · 101 · image98.png | 1008 × 308 | 1 | 白色PRIME挡板、双C、黑色天线座。 |  |
| 58 · Asus Prime X870-P | am5-000047 | BE58 · 216 · image209.png | 866 × 263 | 1 | 白色PRIME挡板、双C、无天线座。 |  |
| 59 · Gigabyte X870I Aorus Pro Ice | am5-000048 | BE59 · 234 · image227.png | 1020 × 319 | 1 | 白色AORUS、上方音频、双C与红网口。 |  |
| 60 · Gigabyte X870 Aorus Elite WiFi7 | am5-000049 | BE60 · 248 · image241.png | 1049 × 327 | 1 | 黑挡板、左天线、四黑口、双C、红网口。 |  |
| 61 · Gigabyte X870 Aorus Elite WiFi7 Ice | am5-000050 | BE61 · 145 · image140.png | 1030 × 321 | 1 | 白挡板、左天线、四黑口、双C、红网口。 |  |
| 62 · Gigabyte X870 Gaming X WiFi7 | am5-000051 | BE62 · 41 · image40.png | 1108 × 340 | 1 | 灰色GAMING、左四黑口、右天线。 |  |
| 63 · Gigabyte X870 Eagle WiFi7 | am5-000052 | BE63 · 152 · image147.png | 1113 × 347 | 1 | GIGABYTE竖字、双C、右天线。 |  |
| 64 · Msi Mag X870 Tomahawk WiFi | am5-000053 | BE64 · 57 · image54.png | 1272 × 383 | 1 | MAG黑挡板、三C、中央四黑口。 |  |
| 65 · Msi X870 Gaming Plus WiFi | am5-000054 | BE65 · 211 · image204.png | 1009 × 307 | 1 | 深灰加号挡板、双C、右侧天线。 |  |
| 66 · Msi Pro X870-P WiFi | am5-000055 | BE66 · 221 · image214.png | 1200 × 371 | 1 | 白挡板黑标、双C、右侧天线。 |  |
| 67 · Asrock X870 Steel Legend WiFi | am5-000056 | BE67 · 270 · image262.png | 1357 × 412 | 1 | 白色STEEL LEGEND、黄黑USB列、蓝网口。 |  |
| 68 · Asrock X870 Riptide WiFi | am5-000057 | BE68 · 15 · image15.png | 1356 × 408 | 1 | 黑色PG、橙蓝USB列、蓝网口。 |  |
| 69 · Asrock X870 Pro RS WiFi (非WiFi板型略) | am5-000058 | BE69 · 156 · image151.png | 1355 × 410 | 1 | 白色PRO SERIES、左天线、中下双C。 |  |
| 70 · Asus Rog Strix B650E-E Gaming WiFi | am5-000059 | BE70 · 136 · image132.png | 1412 × 425 | 3 | ROG、左DP和HDMI、五红口与双C。 |  |
| 71 · Asus Rog Strix B650E-F Gaming WiFi | am5-000060 | BE71 · 254 · image246.png | 1413 × 432 | 3 | ROG、左四蓝口、右侧两C。 |  |
| 72 · Asus Rog Strix B650-A Gaming WiFi | am5-000061 | BE72 · 194 · image188.png | 1412 × 423 | 3 | 白色ROG、四黑口、双C、天线。 |  |
| 73 · Asus Tuf Gaming B650-Plus WiFi (非Wi-Fi板型略) | am5-000062 | BE73 · 175 · image170.png | 1013 × 308 | 3 | TUF挡板、四黑口居中、双C、天线。 |  |
| 74 · Asus Prime B650-Plus | am5-000063 | BE74 · 84 · image81.png | 1035 × 267 | 3 | 裸接口、左双显示口、右五音频与光纤。 |  |
| 75 · Asus Tuf Gaming B650M-PLUS WiFi (非Wi-Fi板型略) | am5-000064 | BE75 · 260 · image252.png | 1012 × 297 | 3 | TUF挡板、左双显示口、双天线、五音频。 |  |
| 76 · Asus Tuf Gaming B650M-E WiFi (非Wi-Fi板型略) | am5-000065 | BE76 · 10 · image10.png | 1021 × 321 | 3 | TUF挡板、左三个显示口、PS/2、三音频。 |  |
| 77 · Asus Rog Strix B650E-I Gaming WiFi | am5-000066 | BE77 · 2 · image2.png | 1125 × 342 | 3 | 黑挡板左上ROG、斜通风孔、双C、三音频。 |  |
| 78 · Gigabyte B650E Aorus Master | am5-000067 | BE78 · 137 · image133.png | 1097 × 331 | 3 | 左双键、双天线、四蓝口、红网口。 |  |
| 79 · Gigabyte B650E Aorus Pro X USB4 (实质是X870) | am5-000068 | BE79 · 29 · image28.png | 1026 × 310 | 1 | 黑挡板、左连体天线、双USB4、红网口。 |  |
| 80 · Gigabyte B650E Aorus Elite x Ax Ice | am5-000069 | BE80 · 58 · image55.png | 1051 × 333 | 3 | 白挡板、左独立天线、四黑四蓝口。 | 原表对同一 Type-C 的速率标注有差异，不能据图判断是否支持 USB4。 |
| 81 · Gigabyte B650 Aero G | am5-000070 | BE81 · 230 · image223.png | 1020 × 318 | 3 | 白色AERO、左天线、DP IN、右四蓝口。 | DP IN 为视频输入，使用条件见显示输出说明。 |
| 82 · Gigabyte B650 Aorus Pro Ax (Rev 1.0/1.1) | am5-000071 | BE82 · 112 · image108.png | 1062 × 331 | 3 | 黑色AORUS、单HDMI、四黑四蓝口。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 83 · Gigabyte B650 Aorus Elite Ax (Rev 1.0-1.2) | am5-000072 | BE83 · 126 · image122.png | 1095 × 349 | 3 | 黑色AORUS、DP加HDMI、四黑四蓝口。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 84 · Gigabyte B650 Gaming X Ax(Rev 1.0/1.1/1.2) (非Wi-Fi板型略) | am5-000073 | BE84 · 285 · image276.png | 1114 × 342 | 3 | GAMING挡板、左PS/2、天线、右红网口。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 85 · Gigabyte B650 Eagle AX | am5-000074 | BE85 · 261 · image253.png | 1058 × 330 | 3 | EAGLE、左双显示口、PS/2、中央天线。 |  |
| 86 · Gigabyte B650M Aorus Elite Ax (Rev 1.3) (非Wi-Fi板型略) | am5-000075 | BE86 · 204 · image183.png | 1054 × 321 | 6 | AORUS、左双天线、四黑四蓝口、红网口。 | B650M AORUS ELITE AX 不同修订版共用原表接口图。 |
| 87 · Gigabyte B650M Aorus Elite Ax (Rev 1.0-1.2) (非Wi-Fi板型略) | am5-000076 | BE87 · 189 · image183.png | 1054 × 321 | 6 | AORUS、左双天线、四黑四蓝口、红网口。 | B650M AORUS ELITE AX 不同修订版共用原表接口图。 |
| 88 · Gigabyte B650M Aorus Pro Ax (Rev 1.0-1.2) | am5-000077 | BE88 · 40 · image39.png | 1070 × 321 | 3 | AORUS、左天线、四黑四蓝口、右光纤。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 89 · Gigabyte B650M Aorus Elite Ax ICE | am5-000078 | BE89 · 177 · image172.png | 1018 × 328 | 3 | 银色AORUS、左天线、四黑四蓝口。 |  |
| 90 · Gigabyte B650I Aorus Ultra | am5-000079 | BE90 · 203 · image197.png | 1127 × 341 | 3 | AORUS、左双显示口、中央音频、右天线。 |  |
| 91 · Msi Mpg B650 Carbon WiFi | am5-000080 | BE91 · 264 · image256.jpeg | 922 × 272 | 3 | 黑色MPG挡板、左双键、四红口竖排。 |  |
| 92 · Msi Mpg B650 Edge WiFi | am5-000081 | BE92 · 223 · image216.png | 822 × 246 | 3 | 白色MPG挡板、左单键、四蓝口竖排。 |  |
| 93 · Msi Mag B650 Tomahawk WiFi | am5-000082 | BE93 · 265 · image257.png | 1125 × 343 | 3 | MAG黑挡板、左双显示口、四蓝口和右天线。 |  |
| 94 · Msi B650 Gaming Plus WiFi | am5-000083 | BE94 · 9 · image9.png | 1215 × 318 | 2 | 裸接口、左双显示口、中下单C、右六音频。 | B650 Gaming Plus WiFi 与 Pro B650-S WiFi共用原表接口图。 |
| 95 · Msi Pro B650-S WiFi | am5-000084 | BE95 · 52 · image9.png | 1215 × 318 | 2 | 裸接口、左双显示口、中下单C、右六音频。 | B650 Gaming Plus WiFi 与 Pro B650-S WiFi共用原表接口图。 |
| 96 · Msi MAG B650M Mortar WiFi | am5-000085 | BE96 · 296 · image287.png | 1074 × 327 | 3 | MAG挡板、左双显示口、四蓝口、右天线。 |  |
| 97 · Msi B650M Ape WiFi | am5-000086 | BE97 · 179 · image174.png | 1125 × 345 | 3 | 银色MSI挡板、双C、右天线与三音频。 |  |
| 98 · Msi Pro B650M-A WiFi | am5-000087 | BE98 · 317 · image307.png | 1292 × 344 | 3 | 裸接口、中央四蓝口、右天线、三音频。 |  |
| 99 · Msi Mpg B650I Edge WiFi | am5-000088 | BE99 · 197 · image191.png | 1258 × 395 | 3 | 银白MPG、单HDMI、右天线、三音频。 |  |
| 100 · Asrock B650E Steel Legend WiFi | am5-000089 | BE100 · 3 · image3.png | 1354 × 430 | 3 | 迷彩挡板、天线居左、右四蓝口。 |  |
| 101 · Asrock B650E PG Riptide WiFi | am5-000090 | BE101 · 160 · image155.png | 1140 × 350 | 3 | 黑色PG、天线居左、右蓝网口下双黄口。 |  |
| 102 · Asrock B650 LiveMixer | am5-000091 | BE102 · 287 · image278.png | 892 × 274 | 3 | 橙红涂鸦、双显示口和三列USB。 |  |
| 103 · Asrock B650 Pro RS | am5-000092 | BE103 · 108 · image104.png | 1354 × 423 | 3 | 银色PRO、左双显示口、无天线。 |  |
| 104 · Asrock B650 PG Lightning | am5-000093 | BE104 · 171 · image166.png | 1365 × 418 | 3 | 灰黑PG、红色斜纹区、右侧独立按钮。 |  |
| 105 · Asrock B650M PG Riptide | am5-000094 | BE105 · 174 · image169.png | 1367 × 428 | 3 | 黑色PG、左双显示口、蓝网口下双黄口。 |  |
| 106 · Asrock B650M PG Lightning WiFi (非WiFi板型略) | am5-000095 | BE106 · 71 · image68.png | 1368 × 396 | 1 | 裸接口、左双显示口、蓝网口、三音频。 | 后置图未展示天线，正面图可见无线模块。 |
| 107 · Asrock B650E PG-ITX WiFi | am5-000096 | BE107 · 63 · image60.png | 1359 × 432 | 3 | 黑银PG、左蓝网口、双黄口、最右天线。 |  |
| 108 · Biostar Racing B650M-Silver | am5-000097 | BE108 · 44 · image43.png | 1208 × 308 | 3 | 裸接口、左双显示口、PS/2、蓝口下单C。 |  |
| 109 · Biostar Racing B650E GTQ | am5-000098 | BE109 · 16 · image16.png | 1420 × 434 | 3 | RACING黑挡板、天线孔、PS/2、右金边音频。 | 原表列为预留无线插槽，天线孔不代表已安装无线模块。 |
| 110 · Colorful CVN B650 Frozen V14 | am5-000099 | BE110 · 48 · image46.png | 1011 × 307 | 3 | CVN白挡板、中央四蓝口、六音频。 |  |
| 111 · Colorful CVN B650M Frozen V14 | am5-000100 | BE111 · 153 · image148.png | 1102 × 335 | 3 | CVN白挡板、中央四黑口、六音频。 |  |
| 112 · Colorful Colorfire B650M-Meow WiFi (Frozen换皮) | am5-000101 | BE112 · 72 · image69.png | 1104 × 333 | 1 | 白底黑色环纹、天线、六音频。 |  |
| 113 · Colorful Battle-AX B650M-White WiFi V14 | am5-000102 | BE113 · 93 · image90.png | 1103 × 295 | 3 | 裸接口、左双显示口、四黑口、天线、六音频。 |  |
| 114 · Colorful Battle-AX B650M-Plus V14 | am5-000103 | BE114 · 298 · image289.png | 1104 × 301 | 1 | 裸接口、四黑口、无天线、六音频。 |  |
| 115 · NZXT N7 B650E | am5-000104 | BE115 · 233 · image226.png | 581 × 173 | 3 | NZXT白字、双键、蓝网口和右四蓝口。 | 图示为白色 N7 B650E。不同表的芯片组标注有差异。 |
| 116 · Asus B650M-AYW WiFi | am5-000105 | BE116 · 266 · image258.png | 853 × 261 | 1 | 裸接口、单HDMI、四黑口、右天线。 |  |
| 117 · Asus Prime B650M-A WiFi (B650M-A II略) | am5-000106 | BE117 · 5 · image5.png | 1052 × 262 | 3 | 裸接口、左VGA、PS/2、右天线。 |  |
| 118 · Asus Prime B650M-K | am5-000107 | BE118 · 161 · image156.png | 927 × 262 | 3 | 裸接口、左PS/2、VGA和HDMI、四黑口。 |  |
| 119 · Asus Prime B650M-R | am5-000108 | BE119 · 206 · image199.png | 894 × 228 | 2 | 裸接口、单HDMI、双蓝口、四黑口。 | PRIME B650M-R 与 B650M-F共用原表接口图。 |
| 120 · Asus Prime B650M-F | am5-000109 | BE120 · 321 · image199.png | 894 × 228 | 2 | 裸接口、单HDMI、双蓝口、四黑口。 | PRIME B650M-R 与 B650M-F共用原表接口图。 |
| 121 · Msi B650M Gaming Plus WiFi | am5-000110 | BE121 · 125 · image121.png | 1288 × 400 | 3 | 白色GAMING加号、左双显示口、天线和三音频。 |  |
| 122 · Msi Pro B650M-P | am5-000111 | BE122 · 14 · image14.png | 1163 × 310 | 3 | 裸接口、VGA和PS/2、右侧双红口。 |  |
| 123 · Msi B650M Gaming WiFi | am5-000112 | BE123 · 140 · image136.png | 1220 × 313 | 1 | 裸接口、DP和HDMI、中间单C、右天线。 |  |
| 124 · Msi B650M Bomber WiFi | am5-000113 | BE124 · 70 · image67.png | 1067 × 282 | 1 | 裸接口、DP和HDMI、中间单C、右天线。 |  |
| 125 · Msi Pro B650M-B | am5-000114 | BE125 · 46 · image20.png | 1160 × 320 | 4 | 裸接口、VGA、双PS/2、四蓝口。 | PRO B650M-B 与 PRO B650M-E共用原表接口图。 |
| 126 · Msi Pro B650M-E | am5-000115 | BE126 · 20 · image20.png | 1160 × 320 | 4 | 裸接口、VGA、双PS/2、四蓝口。 | PRO B650M-B 与 PRO B650M-E共用原表接口图。 |
| 127 · Gigabyte UD B650M DS3H (Rev 1.0-1.2) | am5-000116 | BE127 · 184 · image178.png | 1119 × 288 | 6 | 裸接口、左PS/2、双DP、红网口。 | B650M DS3H 不同修订版共用原表接口图。 |
| 128 · Gigabyte UD B650M DS3H (Rev 1.3) | am5-000117 | BE128 · 183 · image178.png | 1119 × 288 | 6 | 裸接口、左PS/2、双DP、红网口。 | B650M DS3H 不同修订版共用原表接口图。 |
| 129 · Gigabyte UD B650M K (Rev 1.0) | am5-000118 | BE129 · 250 · image63.png | 1103 × 270 | 4 | 裸接口、左双显示口、PS/2、红网口。 | B650M K 不同修订版共用原表接口图。 |
| 130 · Gigabyte UD B650M K (Rev 1.1) | am5-000119 | BE130 · 66 · image63.png | 1103 × 270 | 4 | 裸接口、左双显示口、PS/2、红网口。 | B650M K 不同修订版共用原表接口图。 |
| 131 · Gigabyte UD B650M D3HP | am5-000120 | BE131 · 192 · image186.png | 1079 × 262 | 3 | 裸接口、左三显示口、PS/2、红网口。 |  |
| 132 · Gigabyte B650M Gaming WiFi | am5-000121 | BE132 · 36 · image35.png | 1027 × 312 | 3 | 银色挡板、天线下VGA、PS/2和红网口。 |  |
| 133 · Gigabyte UD B650M D2H | am5-000122 | BE133 · 193 · image187.png | 1075 × 281 | 3 | 裸接口、左PS/2、单HDMI、红网口。 |  |
| 134 · Gigabyte UD B650M S2H | am5-000123 | BE134 · 199 · image193.png | 1081 × 279 | 3 | 裸接口、左PS/2、VGA、DP与HDMI。 |  |
| 135 · Asrock B650M-H/M.2+ | am5-000124 | BE135 · 303 · image294.png | 1351 × 373 | 3 | 裸接口、左双显示口、中间按键与单C。 |  |
| 136 · Biostar B650MP-E Pro | am5-000125 | BE136 · 185 · image179.png | 1460 × 358 | 3 | 裸接口、左双显示口、PS/2、最右天线孔。 | 原表列为预留无线插槽，天线孔不代表已安装无线模块。 |
| 137 · Biostar B650MT | am5-000126 | BE137 · 111 · image107.png | 1481 × 382 | 3 | 裸接口、HDMI与DP横排、四蓝口。 |  |
| 138 · Colorful Battle-AX B650M-GHA WiFi V14 | am5-000127 | BE138 · 284 · image76.png | 1089 × 324 | 2 | 裸接口、PS/2、双显示口、右侧天线。 | B650M-GHA 与 A620M-GHA共用原表接口图。 |
| 139 · Colorful Battle-AX B650M-D Pro V14 | am5-000128 | BE139 · 103 · image49.png | 1086 × 302 | 3 | 裸接口、PS/2、双显示口、右侧无天线。 | B650M-D Pro、B650M-G Deluxe 与 A620M-D Pro共用原表接口图。 |
| 140 · Colorful 网驰B650M-G Deluxe V14 (B650M-D Pro换皮) | am5-000129 | BE140 · 51 · image49.png | 1086 × 302 | 3 | 裸接口、PS/2、双显示口、右侧无天线。 | B650M-D Pro、B650M-G Deluxe 与 A620M-D Pro共用原表接口图。 |
| 142 · Maxsun MS-Terminator B650M WiFi6 终结者 (非WiFi板型略) | am5-000131 | BE142 · 150 · image145.png | 1104 × 336 | 1 | 白色挡板、四黑四蓝口、右双天线。 |  |
| 143 · Maxsun MS-Challenger B650M WiFi 挑战者 (非WiFi板型略) | am5-000132 | BE143 · 49 · image47.png | 1003 × 266 | 1 | 左侧天线、双显示口、两组蓝色USB。 |  |
| 144 · Maxsun MS-eSport B650ITX WiFi Ice | am5-000133 | BE144 · 308 · image298.png | 810 × 240 | 1 | 白色挡板、左双显示口、右天线、四黑口。 |  |
| 145 · 魔固B650 Plus (WiFi板型略) | am5-000134 | BE145 · 25 · image24.png | 997 × 298 | 3 | 黑挡板、VGA、双HDMI加DP、天线孔。 | 原表列为预留无线插槽，天线孔不代表已安装无线模块。 |
| 146 · ErYing B650I Alkiad 瑶光 | am5-000135 | BE146 · 255 · image247.png | 977 × 296 | 1 | 白挡板ERYING、左双黑口、单C和右天线。 | 原表列为预留无线插槽，天线孔不代表已安装无线模块。 |
| 147 · Asus Tuf Gaming A620M-Plus WiFi (非Wi-Fi板型略) | am5-000136 | BE147 · 178 · image173.png | 951 × 254 | 3 | 裸接口、三显示口、PS/2、右天线。 |  |
| 148 · Asus Prime A620M-A | am5-000137 | BE148 · 151 · image146.png | 921 × 248 | 3 | 裸接口、左VGA在双显示口上方、PS/2。 |  |
| 149 · Asus A620M-AYW WiFi | am5-000138 | BE149 · 45 · image44.png | 847 × 236 | 3 | 裸接口、左双显示口、四黑口、右天线。 |  |
| 150 · Asus Prime A620M-E | am5-000139 | BE150 · 169 · image164.png | 659 × 157 | 3 | 裸接口、左VGA在双显示口上方、四黑口。 |  |
| 151 · Asus Prime A620M-K | am5-000140 | BE151 · 24 · image23.png | 921 × 236 | 3 | 裸接口、左横排HDMI和VGA、PS/2。 |  |
| 152 · Msi Pro A620M-E | am5-000141 | BE152 · 133 · image129.png | 1170 × 294 | 3 | 裸接口、VGA、双PS/2、四蓝口。 |  |
| 153 · Gigabyte A620M Gaming X | am5-000142 | BE153 · 259 · image251.png | 1130 × 282 | 3 | 裸接口、左双显示口、PS/2、红口下单C。 |  |
| 154 · Gigabyte UD A620M S2H | am5-000143 | BE154 · 262 · image254.png | 1072 × 273 | 3 | 裸接口、左PS/2、有VGA、右双显示口。 |  |
| 155 · Gigabyte UD A620M H | am5-000144 | BE155 · 39 · image38.png | 1028 × 254 | 3 | 裸接口、左PS/2、无VGA、右双显示口。 |  |
| 156 · Asrock A620M-H/M.2 | am5-000145 | BE156 · 82 · image79.png | 1270 × 346 | 3 | 裸接口、左双显示口、独立单C。 |  |
| 157 · Biostar A620MP-E Pro | am5-000146 | BE157 · 326 · image315.png | 1347 × 344 | 3 | 裸接口、左双显示口、PS/2、最右天线孔。 | 原表列为预留无线插槽，天线孔不代表已安装无线模块。 |
| 158 · Colorful Battle-AX A620M-GHA WiFi V14 | am5-000147 | BE158 · 79 · image76.png | 1089 × 324 | 2 | 裸接口、PS/2、双显示口、右侧天线。 | B650M-GHA 与 A620M-GHA共用原表接口图。 |
| 159 · Colorful Battle-AX A620M-D Pro V14 | am5-000148 | BE159 · 142 · image49.png | 1086 × 302 | 3 | 裸接口、PS/2、双显示口、右侧无天线。 | B650M-D Pro、B650M-G Deluxe 与 A620M-D Pro共用原表接口图。 |
| 160 · Asrock X600-ITX | am5-000149 | BE160 · 286 · image277.png | 1448 × 423 | 3 | 银色开孔挡板、左三个显示口、右蓝网口。 |  |

## Phoenix 1

### Phoenix 1 主板外观

| 目标行与型号 | 编号 | 原始位置 | 尺寸 | 引用次数 | 核对依据 | 图注 |
| --- | --- | --- | --- | ---: | --- | --- |
| 12 · Asus Rog Crosshair X670E Extreme | am5-000150 | D12 · 12 · image162.png | 960 × 1033 | 3 | CROSSHAIR竖字、EXTREME和点阵灯区。与 Raphael 第 25 行同图。 |  |
| 13 · Msi MEG X670E Godlike | am5-000151 | E13 · 54 · image17.png | 770 × 821 | 3 | 灰龙、右侧GODLIKE、两条长槽。与 Raphael 第 26 行同图。 |  |
| 14 · Msi MEG X670E Ace | am5-000152 | D14 · 169 · image261.png | 781 × 820 | 3 | 金龙、ACE和右下金三角。与 Raphael 第 27 行同图。 |  |
| 15 · Gigabyte X670E Aorus Xtreme | am5-000153 | D15 · 158 · image196.png | 966 × 1065 | 3 | X670E XTREME与下部斜体AORUS。与 Raphael 第 28 行同图。 |  |
| 16 · Gigabyte X670E Aorus Master | am5-000154 | E16 · 210 · image51.png | 971 × 1072 | 3 | X670E MASTER与银灰斜纹散热片。与 Raphael 第 29 行同图。 |  |
| 17 · Asrock X670E Taichi (&Carrara Ver) | am5-000155 | E17 · 194 · image80.png | 998 × 1105 | 3 | 黑金TAICHI、右下齿轮和双银边长槽。与 Raphael 第 30 行同图。 | 图示为黑金版，Carrara 外观不同。 |
| 18 · Asus Rog Crosshair X670E Hero | am5-000156 | E18 · 52 · image105.png | 872 × 1080 | 3 | CROSSHAIR与HERO竖标、双长槽。与 Raphael 第 31 行同图。 |  |
| 19 · Asus Rog Strix X670E-E Gaming WiFi | am5-000157 | E19 · 88 · image32.png | 862 × 1065 | 3 | 黑色STRIX、双加固长槽、右上数码管。与 Raphael 第 32 行同图。 |  |
| 20 · Asus Rog Strix X670E-F Gaming WiFi | am5-000158 | E20 · 150 · image163.png | 841 × 1035 | 3 | 黑色STRIX、单加固长槽和斜网格。与 Raphael 第 33 行同图。 |  |
| 21 · Asus Rog Strix X670E-A Gaming WiFi | am5-000159 | E21 · 206 · image280.png | 841 × 1005 | 3 | 银白ROG装甲、黑PCB、单加固长槽。与 Raphael 第 34 行同图。 |  |
| 22 · Asus ProArt X670E-Creator | am5-000160 | E22 · 205 · image248.png | 488 × 604 | 3 | 右侧ProArt金框字、左上金线几何纹。与 Raphael 第 35 行同图。 |  |
| 23 · Asus Tuf Gaming X670E-Plus WiFi (非Wi-Fi板型略) | am5-000161 | E23 · 175 · image180.png | 831 × 1015 | 3 | 黑色TUF竖标和中部TUF GAMING横标。与 Raphael 第 36 行同图。 |  |
| 24 · Asus Prime X670E-Pro WiFi | am5-000162 | E24 · 125 · image25.png | 815 × 1013 | 3 | 白银PRIME、三道长条散热片。与 Raphael 第 37 行同图。 |  |
| 25 · Asus Prime X670-P WiFi (非Wi-Fi板型略) | am5-000163 | E25 · 172 · image308.png | 852 × 1016 | 3 | PRIME SERIES和X670-P WIFI丝印。与 Raphael 第 38 行同图。 |  |
| 26 · Msi Mpg X670E Carbon WiFi | am5-000164 | E26 · 166 · image245.png | 755 × 920 | 3 | 七彩龙标、右下CARBON、双加固长槽。与 Raphael 第 39 行同图。 |  |
| 27 · Msi Mag X670E Tomahawk WiFi | am5-000165 | E27 · 121 · image111.png | 755 × 955 | 3 | 灰色条纹、右下TOMAHAWK。与 Raphael 第 40 行同图。 |  |
| 28 · Msi Mag X670E Gaming Plus WiFi | am5-000166 | E28 · 86 · image285.png | 814 × 1002 | 3 | 银底黑龙、右下GAMING加号。与 Raphael 第 41 行同图。 |  |
| 29 · Msi Pro X670-P WiFi | am5-000167 | E29 · 113 · image52.png | 676 × 810 | 3 | 左MSI、右下PRO SERIES白色斜块。与 Raphael 第 42 行同图。 |  |
| 30 · Gigabyte X670E Aorus Pro X | am5-000168 | E30 · 58 · image114.png | 838 × 1019 | 3 | 白PCB、AORUS彩字、银色鳍片。与 Raphael 第 43 行同图。 |  |
| 31 · Gigabyte X670 Aorus Elite Ax | am5-000169 | E31 · 123 · image19.png | 677 × 824 | 3 | AORUS灰黑鹰纹、CPU盖有白色鹰字。与 Raphael 第 45 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 32 · Gigabyte X670 Gaming X Ax | am5-000170 | E32 · 186 · image270.png | 666 × 812 | 3 | GAMING竖字、下部灰色箭头。与 Raphael 第 46 行同图。 |  |
| 33 · Asrock X670E PG Lightning | am5-000171 | E33 · 185 · image4.png | 898 × 1116 | 3 | 黑白斜线板、LIGHTNING竖字。与 Raphael 第 47 行同图。 |  |
| 34 · Asrock X670E Pro RS | am5-000172 | E34 · 31 · image291.png | 940 × 1104 | 3 | 左白黑PRO SERIES、下部长槽横贯。与 Raphael 第 48 行同图。 |  |
| 35 · Asrock X670E Steel Legend WiFi | am5-000173 | E35 · 9 · image153.png | 928 × 1100 | 3 | 银白迷彩、右下STEEL LEGEND。与 Raphael 第 49 行同图。 |  |
| 36 · Biostar X670E VALKYRIE | am5-000174 | E36 · 99 · image231.png | 741 × 887 | 3 | 彩色VALKYRIE、三条银框长槽。与 Raphael 第 50 行同图。 |  |
| 37 · Asus Crosshair X670E Gene | am5-000175 | E37 · 197 · image139.png | 750 × 763 | 3 | 方板、下部GENE、两条内存槽。与 Raphael 第 51 行同图。 |  |
| 38 · Asus Rog Strix X670E-I Gaming WiFi | am5-000176 | D38 · 212 · image259.png | 996 × 732 | 3 | 紧凑双槽板、STRIX X670E-I丝印。与 Raphael 第 52 行同图。 |  |
| 39 · Asus Rog Strix B650E-E Gaming WiFi | am5-000177 | E39 · 100 · image300.png | 877 × 1062 | 3 | 黑色STRIX、右上数码管、双加固长槽。与 Raphael 第 70 行同图。 |  |
| 40 · Asus Rog Strix B650E-F Gaming WiFi | am5-000178 | E40 · 202 · image304.png | 873 × 1066 | 3 | 黑色STRIX、单加固长槽、右下斜纹。与 Raphael 第 71 行同图。 |  |
| 41 · Asus Rog Strix B650-A Gaming WiFi | am5-000179 | E41 · 51 · image83.png | 771 × 935 | 3 | 白装甲、下侧STRIX横标。与 Raphael 第 72 行同图。 |  |
| 42 · Asus Tuf Gaming B650-Plus WiFi (非Wi-Fi板型略) | am5-000180 | E42 · 187 · image94.png | 824 × 1009 | 3 | 黑黄TUF、长板、下部蜂窝纹。与 Raphael 第 73 行同图。 |  |
| 43 · Asus Prime B650-Plus | am5-000181 | E43 · 72 · image117.png | 830 × 1018 | 3 | PRIME B650-PLUS丝印、右下银色小方块。与 Raphael 第 74 行同图。 |  |
| 44 · Asus Tuf Gaming B650M-PLUS WiFi (非Wi-Fi板型略) | am5-000182 | D44 · 111 · image127.png | 2400 × 2400 | 3 | 方板TUF、右下实心盾形徽标。与 Raphael 第 75 行同图。 |  |
| 45 · Asus Tuf Gaming B650M-E WiFi (非Wi-Fi板型略) | am5-000183 | E45 · 156 · image272.png | 1028 × 1016 | 3 | 方板TUF、右下线条字样、短槽。与 Raphael 第 76 行同图。 |  |
| 46 · Asus Rog Strix B650E-I Gaming WiFi | am5-000184 | D46 · 112 · image318.png | 996 × 732 | 3 | 双槽紧凑ROG、STRIX B650E-I丝印。与 Raphael 第 77 行同图。 |  |
| 47 · Gigabyte B650E Aorus Master | am5-000185 | E47 · 84 · image124.png | 869 × 1051 | 3 | B650E MASTER竖标、彩色鹰标、加固内存槽。与 Raphael 第 78 行同图。 |  |
| 48 · Gigabyte B650E Aorus Elite x Ax Ice | am5-000186 | E48 · 128 · image237.png | 857 × 1046 | 3 | 白色PCB、左AORUS、右下白鳍片。与 Raphael 第 80 行同图。 |  |
| 49 · Gigabyte B650 Aero G | am5-000187 | E49 · 139 · image62.png | 875 × 1060 | 3 | 银色AERO、下方横向彩条。与 Raphael 第 81 行同图。 |  |
| 50 · Gigabyte B650 Aorus Pro Ax (Rev 1.0/1.1) | am5-000188 | E50 · 222 · image77.png | 856 × 1045 | 3 | 左侧小号紫色AORUS、下部斜纹银鹰。与 Raphael 第 82 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 51 · Gigabyte B650 Aorus Elite Ax (Rev 1.0-1.2) | am5-000189 | E51 · 62 · image112.png | 781 × 953 | 3 | 左侧线框鹰标、下方黑灰装甲和红灯。与 Raphael 第 83 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 52 · Gigabyte B650 Gaming X Ax(Rev 1.0/1.1/1.2) (非Wi-Fi板型略) | am5-000190 | E52 · 13 · image149.png | 797 × 960 | 3 | 左侧GAMING竖字、下方灰色X纹。与 Raphael 第 84 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 53 · Gigabyte B650 Eagle AX | am5-000191 | E53 · 79 · image236.png | 834 × 1011 | 3 | 右下EAGLE、下侧灰色PCB印花。与 Raphael 第 85 行同图。 |  |
| 54 · Gigabyte B650M Aorus Elite Ax (Rev 1.3) (非Wi-Fi板型略) | am5-000192 | E54 · 219 · image195.png | 1025 × 999 | 3 | 方板AORUS、亮色CPU框、下方长条散热罩。与 Raphael 第 86 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 55 · Gigabyte B650M Aorus Elite Ax (Rev 1.0-1.2) | am5-000193 | E55 · 184 · image37.png | 745 × 746 | 3 | 方板AORUS、CPU盖鹰标、下方长条散热罩。与 Raphael 第 87 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 56 · Gigabyte B650M Aorus Pro Ax (Rev 1.0-1.2) | am5-000194 | E56 · 92 · image36.png | 700 × 688 | 3 | 方板、左侧彩色点纹、右下AORUS斜字。与 Raphael 第 88 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 57 · Gigabyte B650M Aorus Elite Ax ICE | am5-000195 | E57 · 90 · image202.png | 986 × 963 | 3 | 银白方板、AORUS ELITE AX ICE竖标。与 Raphael 第 89 行同图。 |  |
| 58 · Gigabyte B650I Aorus Ultra | am5-000196 | E58 · 214 · image319.png | 1005 × 955 | 3 | B650I竖字、双加固内存槽和银色散热片。与 Raphael 第 90 行同图。 |  |
| 59 · Msi Mpg B650 Carbon WiFi | am5-000197 | E59 · 203 · image95.png | 791 × 961 | 3 | 黑色龙标护罩、右下MPG CARBON斜字。与 Raphael 第 91 行同图。黑色 CARBON 与第 59 行黑色 MPG 挡板相符，保留在第 59 行。 |  |
| 60 · Msi Mpg B650 Edge WiFi | am5-000198 | E59 · 119 · image13.png | 792 × 975 | 3 | 白色龙标护罩、右下MPG EDGE、下方银白横条。与 Raphael 第 92 行同图。白色 EDGE 位于 E59 下沿，与第 60 行的白色 MPG 挡板相符，改挂第 60 行。 |  |
| 61 · Msi Mag B650 Tomahawk WIFi | am5-000199 | E61 · 59 · image244.png | 855 × 1035 | 3 | 深灰斜纹、右下TOMAHAWK。与 Raphael 第 93 行同图。 |  |
| 62 · Msi MAG B650M Mortar WiFi | am5-000200 | E62 · 80 · image8.png | 694 × 677 | 3 | 黑灰方板、右下MORTAR。与 Raphael 第 96 行同图。 |  |
| 63 · Msi B650M Ape WiFi | am5-000201 | E63 · 85 · image91.png | 853 × 847 | 3 | 大面积银色装甲、DIY-APE与猴头图案。与 Raphael 第 97 行同图。 |  |
| 64 · Msi Pro B650M-A WiFi | am5-000202 | E64 · 48 · image168.png | 1025 × 1002 | 3 | 四槽方板、右下PRO SERIES。与 Raphael 第 98 行同图。 |  |
| 65 · Msi Mpg B650I Edge WiFi | am5-000203 | E65 · 199 · image238.png | 1012 × 1023 | 3 | ITX白龙、下方EDGE与小风扇。与 Raphael 第 99 行同图。 |  |
| 66 · Asrock B650E Steel Legend WiFi | am5-000204 | E66 · 56 · image159.png | 588 × 714 | 3 | 银白迷彩、右下STEEL LEGEND字样。与 Raphael 第 100 行同图。 |  |
| 67 · Asrock B650E PG Riptide WiFi | am5-000205 | E67 · 142 · image116.png | 940 × 1118 | 3 | 黑蓝装甲、PG与RIPTIDE字样。与 Raphael 第 101 行同图。 |  |
| 68 · Asrock B650 LiveMixer | am5-000206 | E68 · 32 · image74.png | 829 × 1024 | 3 | 橙红涂鸦、LiveMixer字样。与 Raphael 第 102 行同图。 |  |
| 69 · Asrock B650 Pro RS | am5-000207 | E69 · 126 · image120.png | 874 × 1080 | 3 | 左侧PRO SERIES、B650 PRO RS丝印。与 Raphael 第 103 行同图。 |  |
| 70 · Asrock B650 PG Lightning | am5-000208 | E70 · 216 · image50.png | 900 × 1116 | 3 | 黑灰斜线纹、LIGHTNING、左上裸接口。与 Raphael 第 104 行同图。 |  |
| 71 · Asrock B650M PG Riptide | am5-000209 | E71 · 215 · image71.png | 1147 × 1131 | 3 | PG蓝线、B650M PG RIPTIDE丝印。与 Raphael 第 105 行同图。 |  |
| 72 · Asrock B650E PG-ITX WiFi | am5-000210 | E72 · 151 · image249.png | 1200 × 1000 | 3 | 黑红PG、ITX双槽、B650E PG-ITX WIFI丝印。与 Raphael 第 107 行同图。 |  |
| 73 · Biostar Racing B650M-Silver | am5-000211 | E73 · 16 · image84.png | 698 × 682 | 3 | 方板SILVER、右下BIOSTAR。与 Raphael 第 108 行同图。 |  |
| 74 · Biostar Racing B650E GTQ | am5-000212 | E74 · 209 · image181.png | 786 × 749 | 3 | 方板黑蓝箭头、RACING、双加固长槽。与 Raphael 第 109 行同图。 |  |
| 75 · Colorful CVN B650 Frozen V14 | am5-000213 | E75 · 143 · image1.png | 870 × 1052 | 3 | 白色长板、CVN GAMING 65、三长槽。与 Raphael 第 110 行同图。 |  |
| 76 · Colorful CVN B650M Frozen V14 | am5-000214 | E76 · 5 · image218.png | 1121 × 1098 | 3 | 白色方板、CVN GAMING 65、两长槽。与 Raphael 第 111 行同图。 |  |
| 77 · Colorful Battle-AX B650M-White WiFi V14 | am5-000215 | E77 · 122 · image45.png | 1105 × 1042 | 3 | 白PCB、银色分块护罩、双加固长槽。与 Raphael 第 113 行同图。 |  |
| 78 · NZXT N7 B650E | am5-000216 | E78 · 168 · image30.png | 920 × 1102 | 3 | NZXT竖字、白色开孔盖板、三长槽。与 Raphael 第 115 行同图。 | 图示为白色 N7 B650E。不同表的芯片组标注有差异。 |
| 79 · Asus Prime B650M-A WiFi (B650M-A II略) | am5-000217 | E79 · 132 · image299.png | 1014 × 988 | 3 | PRIME B650M-A WIFI丝印、四内存槽。与 Raphael 第 117 行同图。 |  |
| 80 · Asus Prime B650M-K | am5-000218 | E80 · 4 · image18.png | 927 × 988 | 3 | PRIME B650M-K丝印、两内存槽。与 Raphael 第 118 行同图。 |  |
| 81 · Msi B650M Gaming Plus WiFi | am5-000219 | E81 · 67 · image101.png | 1018 × 997 | 3 | 银龙、GAMING加号、四内存槽。与 Raphael 第 121 行同图。 |  |
| 82 · Msi Pro B650M-P | am5-000220 | E82 · 217 · image200.png | 897 × 864 | 3 | PRO B650M-P丝印、四内存槽和两短槽。与 Raphael 第 122 行同图。 |  |
| 83 · Msi Pro B650M-B | am5-000221 | E83 · 34 · image157.png | 794 × 866 | 3 | PRO B650M-B丝印、电池在长槽下。与 Raphael 第 125 行同图。 |  |
| 84 · Gigabyte UD B650M DS3H (Rev 1.0-1.2) | am5-000222 | E84 · 21 · image260.png | 788 × 754 | 3 | B650M DS3H、两处大块灰纹装甲、右上无标框。与 Raphael 第 127 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 85 · Gigabyte UD B650M DS3H (Rev 1.3) | am5-000223 | E85 · 14 · image232.png | 1003 × 986 | 3 | B650M DS3H、两处灰纹装甲、右上黄框。与 Raphael 第 128 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 86 · Gigabyte UD B650M K | am5-000224 | E86 · 94 · image263.png | 1080 × 1014 | 3 | B650M K丝印、长槽下黑色散热片有斜纹。与 Raphael 第 129 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 87 · Gigabyte UD B650M D3HP | am5-000225 | E87 · 147 · image110.png | 1038 × 980 | 3 | B650M D3HP丝印、黑色长槽和灰黑斜纹。与 Raphael 第 131 行同图。 |  |
| 88 · Gigabyte B650M Gaming WiFi | am5-000226 | E88 · 53 · image194.png | 961 × 982 | 3 | 白色护罩、B650M GAMING WIFI丝印。与 Raphael 第 132 行同图。 |  |
| 89 · Gigabyte UD B650M D2H | am5-000227 | E89 · 18 · image137.png | 946 × 959 | 3 | B650M D2H丝印、CPU左侧斜纹鳍片。与 Raphael 第 133 行同图。 |  |
| 90 · Gigabyte UD B650M S2H | am5-000228 | E90 · 207 · image42.png | 1026 × 1002 | 3 | B650M S2H丝印、CPU左侧无鳍片。与 Raphael 第 134 行同图。 |  |
| 91 · Asrock B650M-H/M.2+ | am5-000229 | E91 · 201 · image206.png | 1082 × 1140 | 3 | 黑白斜纹、B650M-H/M.2+、银框长槽。与 Raphael 第 135 行同图。 |  |
| 92 · Biostar B650MP-E Pro | am5-000230 | E92 · 179 · image234.png | 1000 × 928 | 3 | B650MP-E PRO丝印、白色BIOSTAR散热块。与 Raphael 第 136 行同图。 |  |
| 93 · Biostar B650MT | am5-000231 | E93 · 188 · image182.png | 949 × 946 | 3 | B650MT与BIOSTAR竖字、双槽黑板。与 Raphael 第 137 行同图。 |  |
| 94 · 魔固B650 Plus (WiFi板型略) | am5-000232 | E94 · 135 · image64.png | 974 × 1083 | 3 | 橙红色魔固B650PLUS、两条黑色散热片。与 Raphael 第 145 行同图。 |  |
| 95 · Asus Tuf Gaming A620M-Plus WiFi (非Wi-Fi板型略) | am5-000233 | E95 · 89 · image313.png | 1043 × 1014 | 3 | 黑黄TUF、A620M-PLUS WIFI丝印。与 Raphael 第 147 行同图。 |  |
| 96 · Asus Prime A620M-A | am5-000234 | E96 · 136 · image82.png | 891 × 868 | 3 | 银色PRIME、A620M-A丝印、四内存槽。与 Raphael 第 148 行同图。 |  |
| 97 · Asus A620M-AYW WiFi | am5-000235 | E97 · 28 · image281.png | 909 × 1003 | 3 | 银白AYW、A620M-AYW WIFI丝印。与 Raphael 第 149 行同图。 |  |
| 98 · Asus Prime A620M-E | am5-000236 | E98 · 180 · image269.png | 998 × 993 | 3 | PRIME A620M-E丝印、银框长槽。与 Raphael 第 150 行同图。 |  |
| 99 · Asus Prime A620M-K | am5-000237 | E99 · 124 · image239.png | 1001 × 1000 | 3 | PRIME A620M-K丝印、黑色长槽。与 Raphael 第 151 行同图。 |  |
| 100 · Msi Pro A620M-E | am5-000238 | E100 · 73 · image65.png | 865 × 952 | 3 | PRO A620M-E竖字、银框长槽。与 Raphael 第 152 行同图。 |  |
| 101 · Gigabyte A620M Gaming X | am5-000239 | E101 · 38 · image306.png | 1007 × 989 | 3 | A620M GAMING X竖字、长槽下散热片。与 Raphael 第 153 行同图。 |  |
| 102 · Gigabyte UD A620M S2H | am5-000240 | E102 · 39 · image33.png | 1079 × 1058 | 3 | A620M S2H竖字、左侧突出VGA。与 Raphael 第 154 行同图。 |  |
| 103 · Gigabyte UD A620M H | am5-000241 | E103 · 131 · image115.png | 1032 × 1005 | 3 | A620M H竖字、左侧无VGA。与 Raphael 第 155 行同图。 |  |
| 104 · Asrock A620M-H/M.2 | am5-000242 | E104 · 20 · image130.png | 1015 × 1062 | 3 | A620M-H/M.2竖字、银框长槽。与 Raphael 第 156 行同图。 |  |
| 105 · Biostar A620MP-E Pro | am5-000243 | E105 · 141 · image210.png | 1010 × 948 | 3 | A620MP-E PRO丝印、银色BIOSTAR散热块。与 Raphael 第 157 行同图。 |  |
| 106 · Asrock X600-ITX | am5-000244 | E106 · 220 · image165.png | 1350 × 1125 | 3 | X600-ITX竖字、方板、右侧有额外接口。与 Raphael 第 160 行同图。 | DeskMeet X600 准系统用板，前置接口与常规 ITX 不同。 |

### Phoenix 1 后置接口

| 目标行与型号 | 编号 | 原始位置 | 尺寸 | 引用次数 | 核对依据 | 图注 |
| --- | --- | --- | --- | ---: | --- | --- |
| 12 · Asus Rog Crosshair X670E Extreme | am5-000150 | BD12 · 87 · image217.jpeg | 1181 × 348 | 3 | 左双键、10G和2.5G双网口、下排四C。与 Raphael 第 25 行同图。 |  |
| 13 · Msi MEG X670E Godlike | am5-000151 | BD13 · 6 · image266.jpeg | 913 × 281 | 3 | 白字MEG、三键、双网口、双C。与 Raphael 第 26 行同图。 |  |
| 14 · Msi MEG X670E Ace | am5-000152 | BD14 · 44 · image233.jpeg | 924 × 278 | 3 | 金字MEG、三键、10G单网口、三C。与 Raphael 第 27 行同图。 |  |
| 15 · Gigabyte X670E Aorus Xtreme | am5-000153 | BD15 · 95 · image119.png | 1032 × 316 | 3 | 左双键、天线、四黑口竖排、双C。与 Raphael 第 28 行同图。 |  |
| 16 · Gigabyte X670E Aorus Master | am5-000154 | BD16 · 129 · image93.png | 862 × 272 | 3 | 左小圆键、天线、右四蓝口竖排。与 Raphael 第 29 行同图。 |  |
| 17 · Asrock X670E Taichi (&Carrara Ver) | am5-000155 | BD17 · 50 · image27.png | 1367 × 430 | 3 | 左双键、蓝网口配黄USB、下方双C。与 Raphael 第 30 行同图。 | 原表列有 DP，图中只见 HDMI。请核对相应手册。 |
| 18 · Asus Rog Crosshair X670E Hero | am5-000156 | BD18 · 102 · image143.png | 1123 × 328 | 3 | 左双键、四C并列、单2.5G网口。与 Raphael 第 31 行同图。 |  |
| 19 · Asus Rog Strix X670E-E Gaming WiFi | am5-000157 | BD19 · 27 · image154.png | 1119 × 335 | 3 | 左DP和HDMI、三C、网口右侧三红口。与 Raphael 第 32 行同图。 |  |
| 20 · Asus Rog Strix X670E-F Gaming WiFi | am5-000158 | BD20 · 116 · image29.png | 1125 × 328 | 3 | 黑挡板、三C、双黑口与下方按键。与 Raphael 第 33 行同图。 |  |
| 21 · Asus Rog Strix X670E-A Gaming WiFi | am5-000159 | BD21 · 46 · image128.png | 1125 × 329 | 3 | 银色挡板、左双显示口、两C。与 Raphael 第 34 行同图。 |  |
| 22 · Asus ProArt X670E-Creator | am5-000160 | BD22 · 63 · image275.png | 1009 × 308 | 3 | ProArt字样、DP IN、双网口和三C。与 Raphael 第 35 行同图。 | DP IN 为视频输入，使用条件见显示输出说明。 |
| 23 · Asus Tuf Gaming X670E-Plus WiFi (非Wi-Fi板型略) | am5-000161 | BD23 · 33 · image279.png | 1125 × 333 | 3 | 黑色TUF挡板、双C、天线与五音频。与 Raphael 第 36 行同图。 |  |
| 24 · Asus Prime X670E-Pro WiFi | am5-000162 | BD24 · 43 · image229.png | 1009 × 302 | 3 | 白色PRIME挡板、下排三C、右四蓝口。与 Raphael 第 37 行同图。 |  |
| 25 · Asus Prime X670-P WiFi (非Wi-Fi板型略) | am5-000163 | BD25 · 8 · image264.png | 1018 × 275 | 3 | 裸接口左PS/2、四蓝口、右双天线。与 Raphael 第 38 行同图。 |  |
| 26 · Msi Mpg X670E Carbon WiFi | am5-000164 | BD26 · 181 · image295.png | 1059 × 338 | 3 | MPG三键、双显示口、双C、双天线。与 Raphael 第 39 行同图。 |  |
| 27 · Msi Mag X670E Tomahawk WiFi | am5-000165 | BD27 · 24 · image150.png | 1022 × 321 | 3 | MAG黑挡板、四蓝口、左右各一C。与 Raphael 第 40 行同图。 |  |
| 28 · Msi Mag X670E Gaming Plus WiFi | am5-000166 | BD28 · 118 · image250.png | 1195 × 362 | 3 | 银色GAMING加号、四蓝四黑口两列。与 Raphael 第 41 行同图。 |  |
| 29 · Msi Pro X670-P WiFi | am5-000167 | BD29 · 144 · image286.png | 889 × 243 | 3 | 裸接口、中央四蓝口、两C分列两侧。与 Raphael 第 42 行同图。 |  |
| 30 · Gigabyte X670E Aorus Pro X | am5-000168 | BD30 · 76 · image88.png | 1034 × 321 | 3 | 银底AORUS、左天线、四黑四蓝口。与 Raphael 第 43 行同图。 |  |
| 31 · Gigabyte X670 Aorus Elite Ax | am5-000169 | BD31 · 182 · image59.png | 777 × 244 | 4 | AORUS、左天线、中央黑蓝各四口、红网口。与 Raphael 第 45 行同图。 | X670 AORUS ELITE AX 不同修订版共用原表接口图。 |
| 32 · Gigabyte X670 Gaming X Ax | am5-000170 | BD32 · 7 · image175.png | 775 × 255 | 3 | GAMING灰挡板、左天线、黑蓝各四口。与 Raphael 第 46 行同图。 |  |
| 33 · Asrock X670E PG Lightning | am5-000171 | BD33 · 22 · image87.png | 1367 × 422 | 3 | PG红黑挡板、蓝网口下双黄口、右下按钮。与 Raphael 第 47 行同图。 |  |
| 34 · Asrock X670E Pro RS | am5-000172 | BD34 · 75 · image26.png | 1360 × 433 | 3 | PRO SERIES斜纹、左圆键、右蓝网口。与 Raphael 第 48 行同图。 |  |
| 35 · Asrock X670E Steel Legend WiFi | am5-000173 | BD35 · 154 · image317.png | 1354 × 422 | 3 | 同色迷彩、左天线、黑蓝双网口。与 Raphael 第 49 行同图。 |  |
| 36 · Biostar X670E VALKYRIE | am5-000174 | BD36 · 162 · image225.png | 1370 × 416 | 3 | 金字VALKYRIE、天线横排、四蓝口。与 Raphael 第 50 行同图。 | 原表列为预留无线插槽，天线孔不代表已安装无线模块。 |
| 37 · Asus Crosshair X670E Gene | am5-000175 | BD37 · 191 · image185.png | 1027 × 309 | 3 | 左双键、PS/2、三C、右侧天线。与 Raphael 第 51 行同图。 |  |
| 38 · Asus Rog Strix X670E-I Gaming WiFi | am5-000176 | BD38 · 60 · image235.png | 1460 × 445 | 3 | ROG黑挡板、双C、斜通风口、无音频孔。与 Raphael 第 52 行同图。 |  |
| 39 · Asus Rog Strix B650E-E Gaming WiFi | am5-000177 | BD39 · 171 · image132.png | 1412 × 425 | 3 | ROG、左DP和HDMI、五红口与双C。与 Raphael 第 70 行同图。 |  |
| 40 · Asus Rog Strix B650E-F Gaming WiFi | am5-000178 | BD40 · 106 · image246.png | 1413 × 432 | 3 | ROG、左四蓝口、右侧两C。与 Raphael 第 71 行同图。 |  |
| 41 · Asus Rog Strix B650-A Gaming WiFi | am5-000179 | BD41 · 164 · image188.png | 1412 × 423 | 3 | 白色ROG、四黑口、双C、天线。与 Raphael 第 72 行同图。 |  |
| 42 · Asus Tuf Gaming B650-Plus WiFi (非Wi-Fi板型略) | am5-000180 | BD42 · 47 · image170.png | 1013 × 308 | 3 | TUF挡板、四黑口居中、双C、天线。与 Raphael 第 73 行同图。 |  |
| 43 · Asus Prime B650-Plus | am5-000181 | BD43 · 149 · image81.png | 1035 × 267 | 3 | 裸接口、左双显示口、右五音频与光纤。与 Raphael 第 74 行同图。 |  |
| 44 · Asus Tuf Gaming B650M-PLUS WiFi (非Wi-Fi板型略) | am5-000182 | BD44 · 2 · image252.png | 1012 × 297 | 3 | TUF挡板、左双显示口、双天线、五音频。与 Raphael 第 75 行同图。 |  |
| 45 · Asus Tuf Gaming B650M-E WiFi (非Wi-Fi板型略) | am5-000183 | BD45 · 189 · image10.png | 1021 × 321 | 3 | TUF挡板、左三个显示口、PS/2、三音频。与 Raphael 第 76 行同图。 |  |
| 46 · Asus Rog Strix B650E-I Gaming WiFi | am5-000184 | BD46 · 115 · image2.png | 1125 × 342 | 3 | 黑挡板左上ROG、斜通风孔、双C、三音频。与 Raphael 第 77 行同图。 |  |
| 47 · Gigabyte B650E Aorus Master | am5-000185 | BD47 · 173 · image133.png | 1097 × 331 | 3 | 左双键、双天线、四蓝口、红网口。与 Raphael 第 78 行同图。 |  |
| 48 · Gigabyte B650E Aorus Elite x Ax Ice | am5-000186 | BD48 · 78 · image55.png | 1051 × 333 | 3 | 白挡板、左独立天线、四黑四蓝口。与 Raphael 第 80 行同图。 | 原表对同一 Type-C 的速率标注有差异，不能据图判断是否支持 USB4。 |
| 49 · Gigabyte B650 Aero G | am5-000187 | BD49 · 41 · image223.png | 1020 × 318 | 3 | 白色AERO、左天线、DP IN、右四蓝口。与 Raphael 第 81 行同图。 | DP IN 为视频输入，使用条件见显示输出说明。 |
| 50 · Gigabyte B650 Aorus Pro Ax (Rev 1.0/1.1) | am5-000188 | BD50 · 176 · image108.png | 1062 × 331 | 3 | 黑色AORUS、单HDMI、四黑四蓝口。与 Raphael 第 82 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 51 · Gigabyte B650 Aorus Elite Ax (Rev 1.0-1.2) | am5-000189 | BD51 · 160 · image122.png | 1095 × 349 | 3 | 黑色AORUS、DP加HDMI、四黑四蓝口。与 Raphael 第 83 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 52 · Gigabyte B650 Gaming X Ax(Rev 1.0/1.1/1.2) (非Wi-Fi板型略) | am5-000190 | BD52 · 29 · image276.png | 1114 × 342 | 3 | GAMING挡板、左PS/2、天线、右红网口。与 Raphael 第 84 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 53 · Gigabyte B650 Eagle AX | am5-000191 | BD53 · 55 · image253.png | 1058 × 330 | 3 | EAGLE、左双显示口、PS/2、中央天线。与 Raphael 第 85 行同图。 |  |
| 54 · Gigabyte B650M Aorus Elite Ax (Rev 1.3) (非Wi-Fi板型略) | am5-000192 | BD54 · 117 · image183.png | 1054 × 321 | 6 | AORUS、左双天线、四黑四蓝口、红网口。与 Raphael 第 86 行同图。 | B650M AORUS ELITE AX 不同修订版共用原表接口图。 |
| 55 · Gigabyte B650M Aorus Elite Ax (Rev 1.0-1.2) | am5-000193 | BD55 · 108 · image183.png | 1054 × 321 | 6 | AORUS、左双天线、四黑四蓝口、红网口。与 Raphael 第 87 行同图。 | B650M AORUS ELITE AX 不同修订版共用原表接口图。 |
| 56 · Gigabyte B650M Aorus Pro Ax (Rev 1.0-1.2) | am5-000194 | BD56 · 98 · image39.png | 1070 × 321 | 3 | AORUS、左天线、四黑四蓝口、右光纤。与 Raphael 第 88 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 57 · Gigabyte B650M Aorus Elite Ax ICE | am5-000195 | BD57 · 10 · image172.png | 1018 × 328 | 3 | 银色AORUS、左天线、四黑四蓝口。与 Raphael 第 89 行同图。 |  |
| 58 · Gigabyte B650I Aorus Ultra | am5-000196 | BD58 · 195 · image197.png | 1127 × 341 | 3 | AORUS、左双显示口、中央音频、右天线。与 Raphael 第 90 行同图。 |  |
| 59 · Msi Mpg B650 Carbon WiFi | am5-000197 | BD59 · 109 · image256.jpeg | 922 × 272 | 3 | 黑色MPG挡板、左双键、四红口竖排。与 Raphael 第 91 行同图。 |  |
| 60 · Msi Mpg B650 Edge WiFi | am5-000198 | BD60 · 178 · image216.png | 822 × 246 | 3 | 白色MPG挡板、左单键、四蓝口竖排。与 Raphael 第 92 行同图。 |  |
| 61 · Msi Mag B650 Tomahawk WIFi | am5-000199 | BD61 · 65 · image257.png | 1125 × 343 | 3 | MAG黑挡板、左双显示口、四蓝口和右天线。与 Raphael 第 93 行同图。 |  |
| 62 · Msi MAG B650M Mortar WiFi | am5-000200 | BD62 · 77 · image287.png | 1074 × 327 | 3 | MAG挡板、左双显示口、四蓝口、右天线。与 Raphael 第 96 行同图。 |  |
| 63 · Msi B650M Ape WiFi | am5-000201 | BD63 · 208 · image174.png | 1125 × 345 | 3 | 银色MSI挡板、双C、右天线与三音频。与 Raphael 第 97 行同图。 |  |
| 64 · Msi Pro B650M-A WiFi | am5-000202 | BD64 · 107 · image307.png | 1292 × 344 | 3 | 裸接口、中央四蓝口、右天线、三音频。与 Raphael 第 98 行同图。 |  |
| 65 · Msi Mpg B650I Edge WiFi | am5-000203 | BD65 · 200 · image191.png | 1258 × 395 | 3 | 银白MPG、单HDMI、右天线、三音频。与 Raphael 第 99 行同图。 |  |
| 66 · Asrock B650E Steel Legend WiFi | am5-000204 | BD66 · 101 · image3.png | 1354 × 430 | 3 | 迷彩挡板、天线居左、右四蓝口。与 Raphael 第 100 行同图。 |  |
| 67 · Asrock B650E PG Riptide WiFi | am5-000205 | BD67 · 70 · image155.png | 1140 × 350 | 3 | 黑色PG、天线居左、右蓝网口下双黄口。与 Raphael 第 101 行同图。 |  |
| 68 · Asrock B650 LiveMixer | am5-000206 | BD68 · 137 · image278.png | 892 × 274 | 3 | 橙红涂鸦、双显示口和三列USB。与 Raphael 第 102 行同图。 |  |
| 69 · Asrock B650 Pro RS | am5-000207 | BD69 · 17 · image104.png | 1354 × 423 | 3 | 银色PRO、左双显示口、无天线。与 Raphael 第 103 行同图。 |  |
| 70 · Asrock B650 PG Lightning | am5-000208 | BD70 · 15 · image166.png | 1365 × 418 | 3 | 灰黑PG、红色斜纹区、右侧独立按钮。与 Raphael 第 104 行同图。 |  |
| 71 · Asrock B650M PG Riptide | am5-000209 | BD71 · 45 · image169.png | 1367 × 428 | 3 | 黑色PG、左双显示口、蓝网口下双黄口。与 Raphael 第 105 行同图。 |  |
| 72 · Asrock B650E PG-ITX WiFi | am5-000210 | BD72 · 221 · image60.png | 1359 × 432 | 3 | 黑银PG、左蓝网口、双黄口、最右天线。与 Raphael 第 107 行同图。 |  |
| 73 · Biostar Racing B650M-Silver | am5-000211 | BD73 · 57 · image43.png | 1208 × 308 | 3 | 裸接口、左双显示口、PS/2、蓝口下单C。与 Raphael 第 108 行同图。 |  |
| 74 · Biostar Racing B650E GTQ | am5-000212 | BD74 · 105 · image16.png | 1420 × 434 | 3 | RACING黑挡板、天线孔、PS/2、右金边音频。与 Raphael 第 109 行同图。 | 原表列为预留无线插槽，天线孔不代表已安装无线模块。 |
| 75 · Colorful CVN B650 Frozen V14 | am5-000213 | BD75 · 177 · image46.png | 1011 × 307 | 3 | CVN白挡板、中央四蓝口、六音频。与 Raphael 第 110 行同图。 |  |
| 76 · Colorful CVN B650M Frozen V14 | am5-000214 | BD76 · 110 · image148.png | 1102 × 335 | 3 | CVN白挡板、中央四黑口、六音频。与 Raphael 第 111 行同图。 |  |
| 77 · Colorful Battle-AX B650M-White WiFi V14 | am5-000215 | BD77 · 35 · image90.png | 1103 × 295 | 3 | 裸接口、左双显示口、四黑口、天线、六音频。与 Raphael 第 113 行同图。 |  |
| 78 · NZXT N7 B650E | am5-000216 | BD78 · 161 · image226.png | 581 × 173 | 3 | NZXT白字、双键、蓝网口和右四蓝口。与 Raphael 第 115 行同图。 | 图示为白色 N7 B650E。不同表的芯片组标注有差异。 |
| 79 · Asus Prime B650M-A WiFi (B650M-A II略) | am5-000217 | BD79 · 120 · image5.png | 1052 × 262 | 3 | 裸接口、左VGA、PS/2、右天线。与 Raphael 第 117 行同图。 |  |
| 80 · Asus Prime B650M-K | am5-000218 | BD80 · 198 · image156.png | 927 × 262 | 3 | 裸接口、左PS/2、VGA和HDMI、四黑口。与 Raphael 第 118 行同图。 |  |
| 81 · Msi B650M Gaming Plus WiFi | am5-000219 | BD81 · 49 · image121.png | 1288 × 400 | 3 | 白色GAMING加号、左双显示口、天线和三音频。与 Raphael 第 121 行同图。 |  |
| 82 · Msi Pro B650M-P | am5-000220 | BD82 · 165 · image14.png | 1163 × 310 | 3 | 裸接口、VGA和PS/2、右侧双红口。与 Raphael 第 122 行同图。 |  |
| 83 · Msi Pro B650M-B | am5-000221 | BD83 · 74 · image20.png | 1160 × 320 | 4 | 裸接口、VGA、双PS/2、四蓝口。与 Raphael 第 125 行同图。 | PRO B650M-B 与 PRO B650M-E共用原表接口图。 |
| 84 · Gigabyte UD B650M DS3H (Rev 1.0-1.2) | am5-000222 | BD84 · 145 · image178.png | 1119 × 288 | 6 | 裸接口、左PS/2、双DP、红网口。与 Raphael 第 127 行同图。 | B650M DS3H 不同修订版共用原表接口图。 |
| 85 · Gigabyte UD B650M DS3H (Rev 1.3) | am5-000223 | BD85 · 146 · image178.png | 1119 × 288 | 6 | 裸接口、左PS/2、双DP、红网口。与 Raphael 第 128 行同图。 | B650M DS3H 不同修订版共用原表接口图。 |
| 86 · Gigabyte UD B650M K | am5-000224 | BD86 · 170 · image63.png | 1103 × 270 | 4 | 裸接口、左双显示口、PS/2、红网口。与 Raphael 第 129 行同图。 | B650M K 不同修订版共用原表接口图。 |
| 87 · Gigabyte UD B650M D3HP | am5-000225 | BD87 · 97 · image186.png | 1079 × 262 | 3 | 裸接口、左三显示口、PS/2、红网口。与 Raphael 第 131 行同图。 |  |
| 88 · Gigabyte B650M Gaming WiFi | am5-000226 | BD88 · 213 · image35.png | 1027 × 312 | 3 | 银色挡板、天线下VGA、PS/2和红网口。与 Raphael 第 132 行同图。 |  |
| 89 · Gigabyte UD B650M D2H | am5-000227 | BD89 · 140 · image187.png | 1075 × 281 | 3 | 裸接口、左PS/2、单HDMI、红网口。与 Raphael 第 133 行同图。 |  |
| 90 · Gigabyte UD B650M S2H | am5-000228 | BD90 · 155 · image193.png | 1081 × 279 | 3 | 裸接口、左PS/2、VGA、DP与HDMI。与 Raphael 第 134 行同图。 |  |
| 91 · Asrock B650M-H/M.2+ | am5-000229 | BD91 · 68 · image294.png | 1351 × 373 | 3 | 裸接口、左双显示口、中间按键与单C。与 Raphael 第 135 行同图。 |  |
| 92 · Biostar B650MP-E Pro | am5-000230 | BD92 · 127 · image179.png | 1460 × 358 | 3 | 裸接口、左双显示口、PS/2、最右天线孔。与 Raphael 第 136 行同图。 | 原表列为预留无线插槽，天线孔不代表已安装无线模块。 |
| 93 · Biostar B650MT | am5-000231 | BD93 · 61 · image107.png | 1481 × 382 | 3 | 裸接口、HDMI与DP横排、四蓝口。与 Raphael 第 137 行同图。 |  |
| 94 · 魔固B650 Plus (WiFi板型略) | am5-000232 | BD94 · 218 · image24.png | 997 × 298 | 3 | 黑挡板、VGA、双HDMI加DP、天线孔。与 Raphael 第 145 行同图。 | 原表列为预留无线插槽，天线孔不代表已安装无线模块。 |
| 95 · Asus Tuf Gaming A620M-Plus WiFi (非Wi-Fi板型略) | am5-000233 | BD95 · 204 · image173.png | 951 × 254 | 3 | 裸接口、三显示口、PS/2、右天线。与 Raphael 第 147 行同图。 |  |
| 96 · Asus Prime A620M-A | am5-000234 | BD96 · 25 · image146.png | 921 × 248 | 3 | 裸接口、左VGA在双显示口上方、PS/2。与 Raphael 第 148 行同图。 |  |
| 97 · Asus A620M-AYW WiFi | am5-000235 | BD97 · 93 · image44.png | 847 × 236 | 3 | 裸接口、左双显示口、四黑口、右天线。与 Raphael 第 149 行同图。 |  |
| 98 · Asus Prime A620M-E | am5-000236 | BD98 · 40 · image164.png | 659 × 157 | 3 | 裸接口、左VGA在双显示口上方、四黑口。与 Raphael 第 150 行同图。 |  |
| 99 · Asus Prime A620M-K | am5-000237 | BD99 · 148 · image23.png | 921 × 236 | 3 | 裸接口、左横排HDMI和VGA、PS/2。与 Raphael 第 151 行同图。 |  |
| 100 · Msi Pro A620M-E | am5-000238 | BD100 · 138 · image129.png | 1170 × 294 | 3 | 裸接口、VGA、双PS/2、四蓝口。与 Raphael 第 152 行同图。 |  |
| 101 · Gigabyte A620M Gaming X | am5-000239 | BD101 · 192 · image251.png | 1130 × 282 | 3 | 裸接口、左双显示口、PS/2、红口下单C。与 Raphael 第 153 行同图。 |  |
| 102 · Gigabyte UD A620M S2H | am5-000240 | BD102 · 163 · image254.png | 1072 × 273 | 3 | 裸接口、左PS/2、有VGA、右双显示口。与 Raphael 第 154 行同图。 |  |
| 103 · Gigabyte UD A620M H | am5-000241 | BD103 · 36 · image38.png | 1028 × 254 | 3 | 裸接口、左PS/2、无VGA、右双显示口。与 Raphael 第 155 行同图。 |  |
| 104 · Asrock A620M-H/M.2 | am5-000242 | BD104 · 91 · image79.png | 1270 × 346 | 3 | 裸接口、左双显示口、独立单C。与 Raphael 第 156 行同图。 |  |
| 105 · Biostar A620MP-E Pro | am5-000243 | BD105 · 211 · image315.png | 1347 × 344 | 3 | 裸接口、左双显示口、PS/2、最右天线孔。与 Raphael 第 157 行同图。 | 原表列为预留无线插槽，天线孔不代表已安装无线模块。 |
| 106 · Asrock X600-ITX | am5-000244 | BD106 · 19 · image277.png | 1448 × 423 | 3 | 银色开孔挡板、左三个显示口、右蓝网口。与 Raphael 第 160 行同图。 |  |

## Phoenix 2

### Phoenix 2 主板外观

| 目标行与型号 | 编号 | 原始位置 | 尺寸 | 引用次数 | 核对依据 | 图注 |
| --- | --- | --- | --- | ---: | --- | --- |
| 12 · Asus Rog Crosshair X670E Extreme | am5-000245 | D12 · 132 · image162.png | 960 × 1033 | 3 | CROSSHAIR竖字、EXTREME和点阵灯区。与 Raphael 第 25 行同图。 |  |
| 13 · Msi MEG X670E Godlike | am5-000246 | E13 · 167 · image17.png | 770 × 821 | 3 | 灰龙、右侧GODLIKE、两条长槽。与 Raphael 第 26 行同图。 |  |
| 14 · Msi MEG X670E Ace | am5-000247 | D14 · 117 · image261.png | 781 × 820 | 3 | 金龙、ACE和右下金三角。与 Raphael 第 27 行同图。 |  |
| 15 · Gigabyte X670E Aorus Xtreme | am5-000248 | D15 · 123 · image196.png | 966 × 1065 | 3 | X670E XTREME与下部斜体AORUS。与 Raphael 第 28 行同图。 |  |
| 16 · Gigabyte X670E Aorus Master | am5-000249 | E16 · 209 · image51.png | 971 × 1072 | 3 | X670E MASTER与银灰斜纹散热片。与 Raphael 第 29 行同图。 |  |
| 17 · Asrock X670E Taichi (&Carrara Ver) | am5-000250 | E17 · 122 · image80.png | 998 × 1105 | 3 | 黑金TAICHI、右下齿轮和双银边长槽。与 Raphael 第 30 行同图。 | 图示为黑金版，Carrara 外观不同。 |
| 18 · Asus Rog Crosshair X670E Hero | am5-000251 | E18 · 34 · image105.png | 872 × 1080 | 3 | CROSSHAIR与HERO竖标、双长槽。与 Raphael 第 31 行同图。 |  |
| 19 · Asus Rog Strix X670E-E Gaming WiFi | am5-000252 | E19 · 95 · image32.png | 862 × 1065 | 3 | 黑色STRIX、双加固长槽、右上数码管。与 Raphael 第 32 行同图。 |  |
| 20 · Asus Rog Strix X670E-F Gaming WiFi | am5-000253 | E20 · 32 · image163.png | 841 × 1035 | 3 | 黑色STRIX、单加固长槽和斜网格。与 Raphael 第 33 行同图。 |  |
| 21 · Asus Rog Strix X670E-A Gaming WiFi | am5-000254 | E21 · 160 · image280.png | 841 × 1005 | 3 | 银白ROG装甲、黑PCB、单加固长槽。与 Raphael 第 34 行同图。 |  |
| 22 · Asus ProArt X670E-Creator | am5-000255 | E22 · 155 · image248.png | 488 × 604 | 3 | 右侧ProArt金框字、左上金线几何纹。与 Raphael 第 35 行同图。 |  |
| 23 · Asus Tuf Gaming X670E-Plus WiFi (非Wi-Fi板型略) | am5-000256 | E23 · 156 · image180.png | 831 × 1015 | 3 | 黑色TUF竖标和中部TUF GAMING横标。与 Raphael 第 36 行同图。 |  |
| 24 · Asus Prime X670E-Pro WiFi | am5-000257 | E24 · 188 · image25.png | 815 × 1013 | 3 | 白银PRIME、三道长条散热片。与 Raphael 第 37 行同图。 |  |
| 25 · Asus Prime X670-P WiFi (非Wi-Fi板型略) | am5-000258 | E25 · 204 · image308.png | 852 × 1016 | 3 | PRIME SERIES和X670-P WIFI丝印。与 Raphael 第 38 行同图。 |  |
| 26 · Msi Mpg X670E Carbon WiFi | am5-000259 | E26 · 201 · image245.png | 755 × 920 | 3 | 七彩龙标、右下CARBON、双加固长槽。与 Raphael 第 39 行同图。 |  |
| 27 · Msi Mag X670E Tomahawk WiFi | am5-000260 | E27 · 24 · image111.png | 755 × 955 | 3 | 灰色条纹、右下TOMAHAWK。与 Raphael 第 40 行同图。 |  |
| 28 · Msi Mag X670E Gaming Plus WiFi | am5-000261 | E28 · 105 · image285.png | 814 × 1002 | 3 | 银底黑龙、右下GAMING加号。与 Raphael 第 41 行同图。 |  |
| 29 · Msi Pro X670-P WiFi | am5-000262 | E29 · 195 · image52.png | 676 × 810 | 3 | 左MSI、右下PRO SERIES白色斜块。与 Raphael 第 42 行同图。 |  |
| 30 · Gigabyte X670E Aorus Pro X | am5-000263 | E30 · 82 · image114.png | 838 × 1019 | 3 | 白PCB、AORUS彩字、银色鳍片。与 Raphael 第 43 行同图。 |  |
| 31 · Gigabyte X670 Aorus Elite Ax | am5-000264 | E31 · 170 · image19.png | 677 × 824 | 3 | AORUS灰黑鹰纹、CPU盖有白色鹰字。与 Raphael 第 45 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 32 · Gigabyte X670 Gaming X Ax | am5-000265 | E32 · 115 · image270.png | 666 × 812 | 3 | GAMING竖字、下部灰色箭头。与 Raphael 第 46 行同图。 |  |
| 33 · Asrock X670E PG Lightning | am5-000266 | E33 · 65 · image4.png | 898 × 1116 | 3 | 黑白斜线板、LIGHTNING竖字。与 Raphael 第 47 行同图。 |  |
| 34 · Asrock X670E Pro RS | am5-000267 | E34 · 151 · image291.png | 940 × 1104 | 3 | 左白黑PRO SERIES、下部长槽横贯。与 Raphael 第 48 行同图。 |  |
| 35 · Asrock X670E Steel Legend WiFi | am5-000268 | E35 · 217 · image153.png | 928 × 1100 | 3 | 银白迷彩、右下STEEL LEGEND。与 Raphael 第 49 行同图。 |  |
| 36 · Biostar X670E VALKYRIE | am5-000269 | E36 · 55 · image231.png | 741 × 887 | 3 | 彩色VALKYRIE、三条银框长槽。与 Raphael 第 50 行同图。 |  |
| 37 · Asus Crosshair X670E Gene | am5-000270 | E37 · 129 · image139.png | 750 × 763 | 3 | 方板、下部GENE、两条内存槽。与 Raphael 第 51 行同图。 |  |
| 38 · Asus Rog Strix X670E-I Gaming WiFi | am5-000271 | D38 · 50 · image259.png | 996 × 732 | 3 | 紧凑双槽板、STRIX X670E-I丝印。与 Raphael 第 52 行同图。 |  |
| 39 · Asus Rog Strix B650E-E Gaming WiFi | am5-000272 | E39 · 80 · image300.png | 877 × 1062 | 3 | 黑色STRIX、右上数码管、双加固长槽。与 Raphael 第 70 行同图。 |  |
| 40 · Asus Rog Strix B650E-F Gaming WiFi | am5-000273 | E40 · 150 · image304.png | 873 × 1066 | 3 | 黑色STRIX、单加固长槽、右下斜纹。与 Raphael 第 71 行同图。 |  |
| 41 · Asus Rog Strix B650-A Gaming WiFi | am5-000274 | E41 · 158 · image83.png | 771 × 935 | 3 | 白装甲、下侧STRIX横标。与 Raphael 第 72 行同图。 |  |
| 42 · Asus Tuf Gaming B650-Plus WiFi (非Wi-Fi板型略) | am5-000275 | E42 · 159 · image94.png | 824 × 1009 | 3 | 黑黄TUF、长板、下部蜂窝纹。与 Raphael 第 73 行同图。 |  |
| 43 · Asus Prime B650-Plus | am5-000276 | E43 · 25 · image117.png | 830 × 1018 | 3 | PRIME B650-PLUS丝印、右下银色小方块。与 Raphael 第 74 行同图。 |  |
| 44 · Asus Tuf Gaming B650M-PLUS WiFi (非Wi-Fi板型略) | am5-000277 | D44 · 22 · image127.png | 2400 × 2400 | 3 | 方板TUF、右下实心盾形徽标。与 Raphael 第 75 行同图。 |  |
| 45 · Asus Tuf Gaming B650M-E WiFi (非Wi-Fi板型略) | am5-000278 | E45 · 149 · image272.png | 1028 × 1016 | 3 | 方板TUF、右下线条字样、短槽。与 Raphael 第 76 行同图。 |  |
| 46 · Asus Rog Strix B650E-I Gaming WiFi | am5-000279 | D46 · 98 · image318.png | 996 × 732 | 3 | 双槽紧凑ROG、STRIX B650E-I丝印。与 Raphael 第 77 行同图。 |  |
| 47 · Gigabyte B650E Aorus Master | am5-000280 | E47 · 64 · image124.png | 869 × 1051 | 3 | B650E MASTER竖标、彩色鹰标、加固内存槽。与 Raphael 第 78 行同图。 |  |
| 48 · Gigabyte B650E Aorus Elite x Ax Ice | am5-000281 | E48 · 67 · image237.png | 857 × 1046 | 3 | 白色PCB、左AORUS、右下白鳍片。与 Raphael 第 80 行同图。 |  |
| 49 · Gigabyte B650 Aero G | am5-000282 | E49 · 11 · image62.png | 875 × 1060 | 3 | 银色AERO、下方横向彩条。与 Raphael 第 81 行同图。 |  |
| 50 · Gigabyte B650 Aorus Pro Ax (Rev 1.0/1.1) | am5-000283 | E50 · 78 · image77.png | 856 × 1045 | 3 | 左侧小号紫色AORUS、下部斜纹银鹰。与 Raphael 第 82 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 51 · Gigabyte B650 Aorus Elite Ax (Rev 1.0-1.2) | am5-000284 | E51 · 141 · image112.png | 781 × 953 | 3 | 左侧线框鹰标、下方黑灰装甲和红灯。与 Raphael 第 83 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 52 · Gigabyte B650 Gaming X Ax(Rev 1.0-1.5) (非Wi-Fi板型略) | am5-000285 | E52 · 107 · image149.png | 797 × 960 | 3 | 左侧GAMING竖字、下方灰色X纹。与 Raphael 第 84 行同图。 | 图与较早修订版共用，不能确认涵盖至 Rev 1.5。 |
| 53 · Gigabyte B650 Eagle AX | am5-000286 | E53 · 31 · image236.png | 834 × 1011 | 3 | 右下EAGLE、下侧灰色PCB印花。与 Raphael 第 85 行同图。 |  |
| 54 · Gigabyte B650M Aorus Elite Ax (Rev 1.3) (非Wi-Fi板型略) | am5-000287 | E54 · 197 · image195.png | 1025 × 999 | 3 | 方板AORUS、亮色CPU框、下方长条散热罩。与 Raphael 第 86 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 55 · Gigabyte B650M Aorus Elite Ax (Rev 1.0-1.2) | am5-000288 | E55 · 16 · image37.png | 745 × 746 | 3 | 方板AORUS、CPU盖鹰标、下方长条散热罩。与 Raphael 第 87 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 56 · Gigabyte B650M Aorus Pro Ax (Rev 1.0-1.2) | am5-000289 | E56 · 138 · image36.png | 700 × 688 | 3 | 方板、左侧彩色点纹、右下AORUS斜字。与 Raphael 第 88 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 57 · Gigabyte B650M Aorus Elite Ax ICE | am5-000290 | E57 · 84 · image202.png | 986 × 963 | 3 | 银白方板、AORUS ELITE AX ICE竖标。与 Raphael 第 89 行同图。 |  |
| 58 · Gigabyte B650I Aorus Ultra | am5-000291 | E58 · 45 · image319.png | 1005 × 955 | 3 | B650I竖字、双加固内存槽和银色散热片。与 Raphael 第 90 行同图。 |  |
| 59 · Msi Mpg B650 Carbon WiFi | am5-000292 | E59 · 62 · image95.png | 791 × 961 | 3 | 黑色龙标护罩、右下MPG CARBON斜字。与 Raphael 第 91 行同图。黑色 CARBON 与第 59 行黑色 MPG 挡板相符，保留在第 59 行。 |  |
| 60 · Msi Mpg B650 Edge WiFi | am5-000293 | E59 · 108 · image13.png | 792 × 975 | 3 | 白色龙标护罩、右下MPG EDGE、下方银白横条。与 Raphael 第 92 行同图。白色 EDGE 位于 E59 下沿，与第 60 行的白色 MPG 挡板相符，改挂第 60 行。 |  |
| 61 · Msi Mag B650 Tomahawk WIFi | am5-000294 | E61 · 58 · image244.png | 855 × 1035 | 3 | 深灰斜纹、右下TOMAHAWK。与 Raphael 第 93 行同图。 |  |
| 62 · Msi MAG B650M Mortar WiFi | am5-000295 | E62 · 177 · image8.png | 694 × 677 | 3 | 黑灰方板、右下MORTAR。与 Raphael 第 96 行同图。 |  |
| 63 · Msi B650M Ape WiFi | am5-000296 | E63 · 168 · image91.png | 853 × 847 | 3 | 大面积银色装甲、DIY-APE与猴头图案。与 Raphael 第 97 行同图。 |  |
| 64 · Msi Pro B650M-A WiFi | am5-000297 | E64 · 109 · image168.png | 1025 × 1002 | 3 | 四槽方板、右下PRO SERIES。与 Raphael 第 98 行同图。 |  |
| 65 · Msi Mpg B650I Edge WiFi | am5-000298 | E65 · 133 · image238.png | 1012 × 1023 | 3 | ITX白龙、下方EDGE与小风扇。与 Raphael 第 99 行同图。 |  |
| 66 · Asrock B650E Steel Legend WiFi | am5-000299 | E66 · 157 · image159.png | 588 × 714 | 3 | 银白迷彩、右下STEEL LEGEND字样。与 Raphael 第 100 行同图。 |  |
| 67 · Asrock B650E PG Riptide WiFi | am5-000300 | E67 · 94 · image116.png | 940 × 1118 | 3 | 黑蓝装甲、PG与RIPTIDE字样。与 Raphael 第 101 行同图。 |  |
| 68 · Asrock B650 LiveMixer | am5-000301 | E68 · 144 · image74.png | 829 × 1024 | 3 | 橙红涂鸦、LiveMixer字样。与 Raphael 第 102 行同图。 |  |
| 69 · Asrock B650 Pro RS | am5-000302 | E69 · 30 · image120.png | 874 × 1080 | 3 | 左侧PRO SERIES、B650 PRO RS丝印。与 Raphael 第 103 行同图。 |  |
| 70 · Asrock B650 PG Lightning | am5-000303 | E70 · 125 · image50.png | 900 × 1116 | 3 | 黑灰斜线纹、LIGHTNING、左上裸接口。与 Raphael 第 104 行同图。 |  |
| 71 · Asrock B650M PG Riptide | am5-000304 | E71 · 14 · image71.png | 1147 × 1131 | 3 | PG蓝线、B650M PG RIPTIDE丝印。与 Raphael 第 105 行同图。 |  |
| 72 · Asrock B650E PG-ITX WiFi | am5-000305 | E72 · 145 · image249.png | 1200 × 1000 | 3 | 黑红PG、ITX双槽、B650E PG-ITX WIFI丝印。与 Raphael 第 107 行同图。 |  |
| 73 · Biostar Racing B650M-Silver | am5-000306 | E73 · 86 · image84.png | 698 × 682 | 3 | 方板SILVER、右下BIOSTAR。与 Raphael 第 108 行同图。 |  |
| 74 · Biostar Racing B650E GTQ | am5-000307 | E74 · 205 · image181.png | 786 × 749 | 3 | 方板黑蓝箭头、RACING、双加固长槽。与 Raphael 第 109 行同图。 |  |
| 75 · Colorful CVN B650 Frozen V14 | am5-000308 | E75 · 199 · image1.png | 870 × 1052 | 3 | 白色长板、CVN GAMING 65、三长槽。与 Raphael 第 110 行同图。 |  |
| 76 · Colorful CVN B650M Frozen V14 | am5-000309 | E76 · 29 · image218.png | 1121 × 1098 | 3 | 白色方板、CVN GAMING 65、两长槽。与 Raphael 第 111 行同图。 |  |
| 77 · Colorful Battle-AX B650M-White WiFi V14 | am5-000310 | E77 · 23 · image45.png | 1105 × 1042 | 3 | 白PCB、银色分块护罩、双加固长槽。与 Raphael 第 113 行同图。 |  |
| 78 · NZXT N7 B650E | am5-000311 | E78 · 18 · image30.png | 920 × 1102 | 3 | NZXT竖字、白色开孔盖板、三长槽。与 Raphael 第 115 行同图。 | 图示为白色 N7 B650E。不同表的芯片组标注有差异。 |
| 79 · Asus Prime B650M-A WiFi (B650M-A II略) | am5-000312 | E79 · 118 · image299.png | 1014 × 988 | 3 | PRIME B650M-A WIFI丝印、四内存槽。与 Raphael 第 117 行同图。 |  |
| 80 · Asus Prime B650M-K | am5-000313 | E80 · 206 · image18.png | 927 × 988 | 3 | PRIME B650M-K丝印、两内存槽。与 Raphael 第 118 行同图。 |  |
| 81 · Msi B650M Gaming Plus WiFi | am5-000314 | E81 · 39 · image101.png | 1018 × 997 | 3 | 银龙、GAMING加号、四内存槽。与 Raphael 第 121 行同图。 |  |
| 82 · Msi Pro B650M-P | am5-000315 | E82 · 70 · image200.png | 897 × 864 | 3 | PRO B650M-P丝印、四内存槽和两短槽。与 Raphael 第 122 行同图。 |  |
| 83 · Msi Pro B650M-B | am5-000316 | E83 · 91 · image157.png | 794 × 866 | 3 | PRO B650M-B丝印、电池在长槽下。与 Raphael 第 125 行同图。 |  |
| 84 · Gigabyte UD B650M DS3H (Rev 1.0-1.2) | am5-000317 | E84 · 41 · image260.png | 788 × 754 | 3 | B650M DS3H、两处大块灰纹装甲、右上无标框。与 Raphael 第 127 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 85 · Gigabyte UD B650M DS3H (Rev 1.3) | am5-000318 | E85 · 162 · image232.png | 1003 × 986 | 3 | B650M DS3H、两处灰纹装甲、右上黄框。与 Raphael 第 128 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 86 · Gigabyte UD B650M K | am5-000319 | E86 · 104 · image263.png | 1080 × 1014 | 3 | B650M K丝印、长槽下黑色散热片有斜纹。与 Raphael 第 129 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 87 · Gigabyte UD B650M D3HP | am5-000320 | E87 · 161 · image110.png | 1038 × 980 | 3 | B650M D3HP丝印、黑色长槽和灰黑斜纹。与 Raphael 第 131 行同图。 |  |
| 88 · Gigabyte B650M Gaming WiFi | am5-000321 | E88 · 130 · image194.png | 961 × 982 | 3 | 白色护罩、B650M GAMING WIFI丝印。与 Raphael 第 132 行同图。 |  |
| 89 · Gigabyte UD B650M D2H | am5-000322 | E89 · 19 · image137.png | 946 × 959 | 3 | B650M D2H丝印、CPU左侧斜纹鳍片。与 Raphael 第 133 行同图。 |  |
| 90 · Gigabyte UD B650M S2H | am5-000323 | E90 · 90 · image42.png | 1026 × 1002 | 3 | B650M S2H丝印、CPU左侧无鳍片。与 Raphael 第 134 行同图。 |  |
| 91 · Asrock B650M-H/M.2+ | am5-000324 | E91 · 43 · image206.png | 1082 × 1140 | 3 | 黑白斜纹、B650M-H/M.2+、银框长槽。与 Raphael 第 135 行同图。 |  |
| 92 · Biostar B650MP-E Pro | am5-000325 | E92 · 127 · image234.png | 1000 × 928 | 3 | B650MP-E PRO丝印、白色BIOSTAR散热块。与 Raphael 第 136 行同图。 |  |
| 93 · Biostar B650MT | am5-000326 | E93 · 179 · image182.png | 949 × 946 | 3 | B650MT与BIOSTAR竖字、双槽黑板。与 Raphael 第 137 行同图。 |  |
| 94 · 魔固B650 Plus (WiFi板型略) | am5-000327 | E94 · 2 · image64.png | 974 × 1083 | 3 | 橙红色魔固B650PLUS、两条黑色散热片。与 Raphael 第 145 行同图。 |  |
| 95 · Asus Tuf Gaming A620M-Plus WiFi (非Wi-Fi板型略) | am5-000328 | E95 · 175 · image313.png | 1043 × 1014 | 3 | 黑黄TUF、A620M-PLUS WIFI丝印。与 Raphael 第 147 行同图。 |  |
| 96 · Asus Prime A620M-A | am5-000329 | E96 · 212 · image82.png | 891 × 868 | 3 | 银色PRIME、A620M-A丝印、四内存槽。与 Raphael 第 148 行同图。 |  |
| 97 · Asus A620M-AYW WiFi | am5-000330 | E97 · 191 · image281.png | 909 × 1003 | 3 | 银白AYW、A620M-AYW WIFI丝印。与 Raphael 第 149 行同图。 |  |
| 98 · Asus Prime A620M-E | am5-000331 | E98 · 137 · image269.png | 998 × 993 | 3 | PRIME A620M-E丝印、银框长槽。与 Raphael 第 150 行同图。 |  |
| 99 · Asus Prime A620M-K | am5-000332 | E99 · 69 · image239.png | 1001 × 1000 | 3 | PRIME A620M-K丝印、黑色长槽。与 Raphael 第 151 行同图。 |  |
| 100 · Msi Pro A620M-E | am5-000333 | E100 · 196 · image65.png | 865 × 952 | 3 | PRO A620M-E竖字、银框长槽。与 Raphael 第 152 行同图。 |  |
| 101 · Gigabyte A620M Gaming X | am5-000334 | E101 · 183 · image306.png | 1007 × 989 | 3 | A620M GAMING X竖字、长槽下散热片。与 Raphael 第 153 行同图。 |  |
| 102 · Gigabyte UD A620M S2H | am5-000335 | E102 · 8 · image33.png | 1079 × 1058 | 3 | A620M S2H竖字、左侧突出VGA。与 Raphael 第 154 行同图。 |  |
| 103 · Gigabyte UD A620M H | am5-000336 | E103 · 57 · image115.png | 1032 × 1005 | 3 | A620M H竖字、左侧无VGA。与 Raphael 第 155 行同图。 |  |
| 104 · Asrock A620M-H/M.2 | am5-000337 | E104 · 73 · image130.png | 1015 × 1062 | 3 | A620M-H/M.2竖字、银框长槽。与 Raphael 第 156 行同图。 |  |
| 105 · Biostar A620MP-E Pro | am5-000338 | E105 · 134 · image210.png | 1010 × 948 | 3 | A620MP-E PRO丝印、银色BIOSTAR散热块。与 Raphael 第 157 行同图。 |  |
| 106 · Asrock X600-ITX | am5-000339 | E106 · 106 · image165.png | 1350 × 1125 | 3 | X600-ITX竖字、方板、右侧有额外接口。与 Raphael 第 160 行同图。 | DeskMeet X600 准系统用板，前置接口与常规 ITX 不同。 |

### Phoenix 2 后置接口

| 目标行与型号 | 编号 | 原始位置 | 尺寸 | 引用次数 | 核对依据 | 图注 |
| --- | --- | --- | --- | ---: | --- | --- |
| 12 · Asus Rog Crosshair X670E Extreme | am5-000245 | BD12 · 81 · image217.jpeg | 1181 × 348 | 3 | 左双键、10G和2.5G双网口、下排四C。与 Raphael 第 25 行同图。 |  |
| 13 · Msi MEG X670E Godlike | am5-000246 | BD13 · 27 · image266.jpeg | 913 × 281 | 3 | 白字MEG、三键、双网口、双C。与 Raphael 第 26 行同图。 |  |
| 14 · Msi MEG X670E Ace | am5-000247 | BD14 · 12 · image233.jpeg | 924 × 278 | 3 | 金字MEG、三键、10G单网口、三C。与 Raphael 第 27 行同图。 |  |
| 15 · Gigabyte X670E Aorus Xtreme | am5-000248 | BD15 · 92 · image119.png | 1032 × 316 | 3 | 左双键、天线、四黑口竖排、双C。与 Raphael 第 28 行同图。 |  |
| 16 · Gigabyte X670E Aorus Master | am5-000249 | BD16 · 176 · image93.png | 862 × 272 | 3 | 左小圆键、天线、右四蓝口竖排。与 Raphael 第 29 行同图。 |  |
| 17 · Asrock X670E Taichi (&Carrara Ver) | am5-000250 | BD17 · 1 · image27.png | 1367 × 430 | 3 | 左双键、蓝网口配黄USB、下方双C。与 Raphael 第 30 行同图。 | 原表列有 DP，图中只见 HDMI。请核对相应手册。 |
| 18 · Asus Rog Crosshair X670E Hero | am5-000251 | BD18 · 60 · image143.png | 1123 × 328 | 3 | 左双键、四C并列、单2.5G网口。与 Raphael 第 31 行同图。 |  |
| 19 · Asus Rog Strix X670E-E Gaming WiFi | am5-000252 | BD19 · 136 · image154.png | 1119 × 335 | 3 | 左DP和HDMI、三C、网口右侧三红口。与 Raphael 第 32 行同图。 |  |
| 20 · Asus Rog Strix X670E-F Gaming WiFi | am5-000253 | BD20 · 61 · image29.png | 1125 × 328 | 3 | 黑挡板、三C、双黑口与下方按键。与 Raphael 第 33 行同图。 |  |
| 21 · Asus Rog Strix X670E-A Gaming WiFi | am5-000254 | BD21 · 143 · image128.png | 1125 × 329 | 3 | 银色挡板、左双显示口、两C。与 Raphael 第 34 行同图。 |  |
| 22 · Asus ProArt X670E-Creator | am5-000255 | BD22 · 142 · image275.png | 1009 × 308 | 3 | ProArt字样、DP IN、双网口和三C。与 Raphael 第 35 行同图。 | DP IN 为视频输入，使用条件见显示输出说明。 |
| 23 · Asus Tuf Gaming X670E-Plus WiFi (非Wi-Fi板型略) | am5-000256 | BD23 · 169 · image279.png | 1125 × 333 | 3 | 黑色TUF挡板、双C、天线与五音频。与 Raphael 第 36 行同图。 |  |
| 24 · Asus Prime X670E-Pro WiFi | am5-000257 | BD24 · 56 · image229.png | 1009 × 302 | 3 | 白色PRIME挡板、下排三C、右四蓝口。与 Raphael 第 37 行同图。 |  |
| 25 · Asus Prime X670-P WiFi (非Wi-Fi板型略) | am5-000258 | BD25 · 68 · image264.png | 1018 × 275 | 3 | 裸接口左PS/2、四蓝口、右双天线。与 Raphael 第 38 行同图。 |  |
| 26 · Msi Mpg X670E Carbon WiFi | am5-000259 | BD26 · 7 · image295.png | 1059 × 338 | 3 | MPG三键、双显示口、双C、双天线。与 Raphael 第 39 行同图。 |  |
| 27 · Msi Mag X670E Tomahawk WiFi | am5-000260 | BD27 · 198 · image150.png | 1022 × 321 | 3 | MAG黑挡板、四蓝口、左右各一C。与 Raphael 第 40 行同图。 |  |
| 28 · Msi Mag X670E Gaming Plus WiFi | am5-000261 | BD28 · 184 · image250.png | 1195 × 362 | 3 | 银色GAMING加号、四蓝四黑口两列。与 Raphael 第 41 行同图。 |  |
| 29 · Msi Pro X670-P WiFi | am5-000262 | BD29 · 139 · image286.png | 889 × 243 | 3 | 裸接口、中央四蓝口、两C分列两侧。与 Raphael 第 42 行同图。 |  |
| 30 · Gigabyte X670E Aorus Pro X | am5-000263 | BD30 · 221 · image88.png | 1034 × 321 | 3 | 银底AORUS、左天线、四黑四蓝口。与 Raphael 第 43 行同图。 |  |
| 31 · Gigabyte X670 Aorus Elite Ax | am5-000264 | BD31 · 215 · image59.png | 777 × 244 | 4 | AORUS、左天线、中央黑蓝各四口、红网口。与 Raphael 第 45 行同图。 | X670 AORUS ELITE AX 不同修订版共用原表接口图。 |
| 32 · Gigabyte X670 Gaming X Ax | am5-000265 | BD32 · 208 · image175.png | 775 × 255 | 3 | GAMING灰挡板、左天线、黑蓝各四口。与 Raphael 第 46 行同图。 |  |
| 33 · Asrock X670E PG Lightning | am5-000266 | BD33 · 124 · image87.png | 1367 × 422 | 3 | PG红黑挡板、蓝网口下双黄口、右下按钮。与 Raphael 第 47 行同图。 |  |
| 34 · Asrock X670E Pro RS | am5-000267 | BD34 · 146 · image26.png | 1360 × 433 | 3 | PRO SERIES斜纹、左圆键、右蓝网口。与 Raphael 第 48 行同图。 |  |
| 35 · Asrock X670E Steel Legend WiFi | am5-000268 | BD35 · 126 · image317.png | 1354 × 422 | 3 | 同色迷彩、左天线、黑蓝双网口。与 Raphael 第 49 行同图。 |  |
| 36 · Biostar X670E VALKYRIE | am5-000269 | BD36 · 185 · image225.png | 1370 × 416 | 3 | 金字VALKYRIE、天线横排、四蓝口。与 Raphael 第 50 行同图。 | 原表列为预留无线插槽，天线孔不代表已安装无线模块。 |
| 37 · Asus Crosshair X670E Gene | am5-000270 | BD37 · 87 · image185.png | 1027 × 309 | 3 | 左双键、PS/2、三C、右侧天线。与 Raphael 第 51 行同图。 |  |
| 38 · Asus Rog Strix X670E-I Gaming WiFi | am5-000271 | BD38 · 166 · image235.png | 1460 × 445 | 3 | ROG黑挡板、双C、斜通风口、无音频孔。与 Raphael 第 52 行同图。 |  |
| 39 · Asus Rog Strix B650E-E Gaming WiFi | am5-000272 | BD39 · 96 · image132.png | 1412 × 425 | 3 | ROG、左DP和HDMI、五红口与双C。与 Raphael 第 70 行同图。 |  |
| 40 · Asus Rog Strix B650E-F Gaming WiFi | am5-000273 | BD40 · 83 · image246.png | 1413 × 432 | 3 | ROG、左四蓝口、右侧两C。与 Raphael 第 71 行同图。 |  |
| 41 · Asus Rog Strix B650-A Gaming WiFi | am5-000274 | BD41 · 33 · image188.png | 1412 × 423 | 3 | 白色ROG、四黑口、双C、天线。与 Raphael 第 72 行同图。 |  |
| 42 · Asus Tuf Gaming B650-Plus WiFi (非Wi-Fi板型略) | am5-000275 | BD42 · 37 · image170.png | 1013 × 308 | 3 | TUF挡板、四黑口居中、双C、天线。与 Raphael 第 73 行同图。 |  |
| 43 · Asus Prime B650-Plus | am5-000276 | BD43 · 97 · image81.png | 1035 × 267 | 3 | 裸接口、左双显示口、右五音频与光纤。与 Raphael 第 74 行同图。 |  |
| 44 · Asus Tuf Gaming B650M-PLUS WiFi (非Wi-Fi板型略) | am5-000277 | BD44 · 200 · image252.png | 1012 × 297 | 3 | TUF挡板、左双显示口、双天线、五音频。与 Raphael 第 75 行同图。 |  |
| 45 · Asus Tuf Gaming B650M-E WiFi (非Wi-Fi板型略) | am5-000278 | BD45 · 140 · image10.png | 1021 × 321 | 3 | TUF挡板、左三个显示口、PS/2、三音频。与 Raphael 第 76 行同图。 |  |
| 46 · Asus Rog Strix B650E-I Gaming WiFi | am5-000279 | BD46 · 193 · image2.png | 1125 × 342 | 3 | 黑挡板左上ROG、斜通风孔、双C、三音频。与 Raphael 第 77 行同图。 |  |
| 47 · Gigabyte B650E Aorus Master | am5-000280 | BD47 · 128 · image133.png | 1097 × 331 | 3 | 左双键、双天线、四蓝口、红网口。与 Raphael 第 78 行同图。 |  |
| 48 · Gigabyte B650E Aorus Elite x Ax Ice | am5-000281 | BD48 · 102 · image55.png | 1051 × 333 | 3 | 白挡板、左独立天线、四黑四蓝口。与 Raphael 第 80 行同图。 | 原表对同一 Type-C 的速率标注有差异，不能据图判断是否支持 USB4。 |
| 49 · Gigabyte B650 Aero G | am5-000282 | BD49 · 112 · image223.png | 1020 × 318 | 3 | 白色AERO、左天线、DP IN、右四蓝口。与 Raphael 第 81 行同图。 | DP IN 为视频输入，使用条件见显示输出说明。 |
| 50 · Gigabyte B650 Aorus Pro Ax (Rev 1.0/1.1) | am5-000283 | BD50 · 153 · image108.png | 1062 × 331 | 3 | 黑色AORUS、单HDMI、四黑四蓝口。与 Raphael 第 82 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 51 · Gigabyte B650 Aorus Elite Ax (Rev 1.0-1.2) | am5-000284 | BD51 · 164 · image122.png | 1095 × 349 | 3 | 黑色AORUS、DP加HDMI、四黑四蓝口。与 Raphael 第 83 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 52 · Gigabyte B650 Gaming X Ax(Rev 1.0-1.5) (非Wi-Fi板型略) | am5-000285 | BD52 · 88 · image276.png | 1114 × 342 | 3 | GAMING挡板、左PS/2、天线、右红网口。与 Raphael 第 84 行同图。 | 图与较早修订版共用，不能确认涵盖至 Rev 1.5。 |
| 53 · Gigabyte B650 Eagle AX | am5-000286 | BD53 · 6 · image253.png | 1058 × 330 | 3 | EAGLE、左双显示口、PS/2、中央天线。与 Raphael 第 85 行同图。 |  |
| 54 · Gigabyte B650M Aorus Elite Ax (Rev 1.3) (非Wi-Fi板型略) | am5-000287 | BD54 · 172 · image183.png | 1054 × 321 | 6 | AORUS、左双天线、四黑四蓝口、红网口。与 Raphael 第 86 行同图。 | B650M AORUS ELITE AX 不同修订版共用原表接口图。 |
| 55 · Gigabyte B650M Aorus Elite Ax (Rev 1.0-1.2) | am5-000288 | BD55 · 49 · image183.png | 1054 × 321 | 6 | AORUS、左双天线、四黑四蓝口、红网口。与 Raphael 第 87 行同图。 | B650M AORUS ELITE AX 不同修订版共用原表接口图。 |
| 56 · Gigabyte B650M Aorus Pro Ax (Rev 1.0-1.2) | am5-000289 | BD56 · 173 · image39.png | 1070 × 321 | 3 | AORUS、左天线、四黑四蓝口、右光纤。与 Raphael 第 88 行同图。 | 外观仅供参考，请另核对 PCB 修订号。 |
| 57 · Gigabyte B650M Aorus Elite Ax ICE | am5-000290 | BD57 · 100 · image172.png | 1018 × 328 | 3 | 银色AORUS、左天线、四黑四蓝口。与 Raphael 第 89 行同图。 |  |
| 58 · Gigabyte B650I Aorus Ultra | am5-000291 | BD58 · 152 · image197.png | 1127 × 341 | 3 | AORUS、左双显示口、中央音频、右天线。与 Raphael 第 90 行同图。 |  |
| 59 · Msi Mpg B650 Carbon WiFi | am5-000292 | BD59 · 9 · image256.jpeg | 922 × 272 | 3 | 黑色MPG挡板、左双键、四红口竖排。与 Raphael 第 91 行同图。 |  |
| 60 · Msi Mpg B650 Edge WiFi | am5-000293 | BD60 · 28 · image216.png | 822 × 246 | 3 | 白色MPG挡板、左单键、四蓝口竖排。与 Raphael 第 92 行同图。 |  |
| 61 · Msi Mag B650 Tomahawk WIFi | am5-000294 | BD61 · 211 · image257.png | 1125 × 343 | 3 | MAG黑挡板、左双显示口、四蓝口和右天线。与 Raphael 第 93 行同图。 |  |
| 62 · Msi MAG B650M Mortar WiFi | am5-000295 | BD62 · 53 · image287.png | 1074 × 327 | 3 | MAG挡板、左双显示口、四蓝口、右天线。与 Raphael 第 96 行同图。 |  |
| 63 · Msi B650M Ape WiFi | am5-000296 | BD63 · 101 · image174.png | 1125 × 345 | 3 | 银色MSI挡板、双C、右天线与三音频。与 Raphael 第 97 行同图。 |  |
| 64 · Msi Pro B650M-A WiFi | am5-000297 | BD64 · 214 · image307.png | 1292 × 344 | 3 | 裸接口、中央四蓝口、右天线、三音频。与 Raphael 第 98 行同图。 |  |
| 65 · Msi Mpg B650I Edge WiFi | am5-000298 | BD65 · 213 · image191.png | 1258 × 395 | 3 | 银白MPG、单HDMI、右天线、三音频。与 Raphael 第 99 行同图。 |  |
| 66 · Asrock B650E Steel Legend WiFi | am5-000299 | BD66 · 178 · image3.png | 1354 × 430 | 3 | 迷彩挡板、天线居左、右四蓝口。与 Raphael 第 100 行同图。 |  |
| 67 · Asrock B650E PG Riptide WiFi | am5-000300 | BD67 · 182 · image155.png | 1140 × 350 | 3 | 黑色PG、天线居左、右蓝网口下双黄口。与 Raphael 第 101 行同图。 |  |
| 68 · Asrock B650 LiveMixer | am5-000301 | BD68 · 120 · image278.png | 892 × 274 | 3 | 橙红涂鸦、双显示口和三列USB。与 Raphael 第 102 行同图。 |  |
| 69 · Asrock B650 Pro RS | am5-000302 | BD69 · 222 · image104.png | 1354 × 423 | 3 | 银色PRO、左双显示口、无天线。与 Raphael 第 103 行同图。 |  |
| 70 · Asrock B650 PG Lightning | am5-000303 | BD70 · 15 · image166.png | 1365 × 418 | 3 | 灰黑PG、红色斜纹区、右侧独立按钮。与 Raphael 第 104 行同图。 |  |
| 71 · Asrock B650M PG Riptide | am5-000304 | BD71 · 44 · image169.png | 1367 × 428 | 3 | 黑色PG、左双显示口、蓝网口下双黄口。与 Raphael 第 105 行同图。 |  |
| 72 · Asrock B650E PG-ITX WiFi | am5-000305 | BD72 · 192 · image60.png | 1359 × 432 | 3 | 黑银PG、左蓝网口、双黄口、最右天线。与 Raphael 第 107 行同图。 |  |
| 73 · Biostar Racing B650M-Silver | am5-000306 | BD73 · 186 · image43.png | 1208 × 308 | 3 | 裸接口、左双显示口、PS/2、蓝口下单C。与 Raphael 第 108 行同图。 |  |
| 74 · Biostar Racing B650E GTQ | am5-000307 | BD74 · 76 · image16.png | 1420 × 434 | 3 | RACING黑挡板、天线孔、PS/2、右金边音频。与 Raphael 第 109 行同图。 | 原表列为预留无线插槽，天线孔不代表已安装无线模块。 |
| 75 · Colorful CVN B650 Frozen V14 | am5-000308 | BD75 · 13 · image46.png | 1011 × 307 | 3 | CVN白挡板、中央四蓝口、六音频。与 Raphael 第 110 行同图。 |  |
| 76 · Colorful CVN B650M Frozen V14 | am5-000309 | BD76 · 74 · image148.png | 1102 × 335 | 3 | CVN白挡板、中央四黑口、六音频。与 Raphael 第 111 行同图。 |  |
| 77 · Colorful Battle-AX B650M-White WiFi V14 | am5-000310 | BD77 · 103 · image90.png | 1103 × 295 | 3 | 裸接口、左双显示口、四黑口、天线、六音频。与 Raphael 第 113 行同图。 |  |
| 78 · NZXT N7 B650E | am5-000311 | BD78 · 135 · image226.png | 581 × 173 | 3 | NZXT白字、双键、蓝网口和右四蓝口。与 Raphael 第 115 行同图。 | 图示为白色 N7 B650E。不同表的芯片组标注有差异。 |
| 79 · Asus Prime B650M-A WiFi (B650M-A II略) | am5-000312 | BD79 · 147 · image5.png | 1052 × 262 | 3 | 裸接口、左VGA、PS/2、右天线。与 Raphael 第 117 行同图。 |  |
| 80 · Asus Prime B650M-K | am5-000313 | BD80 · 35 · image156.png | 927 × 262 | 3 | 裸接口、左PS/2、VGA和HDMI、四黑口。与 Raphael 第 118 行同图。 |  |
| 81 · Msi B650M Gaming Plus WiFi | am5-000314 | BD81 · 190 · image121.png | 1288 × 400 | 3 | 白色GAMING加号、左双显示口、天线和三音频。与 Raphael 第 121 行同图。 |  |
| 82 · Msi Pro B650M-P | am5-000315 | BD82 · 3 · image14.png | 1163 × 310 | 3 | 裸接口、VGA和PS/2、右侧双红口。与 Raphael 第 122 行同图。 |  |
| 83 · Msi Pro B650M-B | am5-000316 | BD83 · 163 · image20.png | 1160 × 320 | 4 | 裸接口、VGA、双PS/2、四蓝口。与 Raphael 第 125 行同图。 | PRO B650M-B 与 PRO B650M-E共用原表接口图。 |
| 84 · Gigabyte UD B650M DS3H (Rev 1.0-1.2) | am5-000317 | BD84 · 21 · image178.png | 1119 × 288 | 6 | 裸接口、左PS/2、双DP、红网口。与 Raphael 第 127 行同图。 | B650M DS3H 不同修订版共用原表接口图。 |
| 85 · Gigabyte UD B650M DS3H (Rev 1.3) | am5-000318 | BD85 · 20 · image178.png | 1119 × 288 | 6 | 裸接口、左PS/2、双DP、红网口。与 Raphael 第 128 行同图。 | B650M DS3H 不同修订版共用原表接口图。 |
| 86 · Gigabyte UD B650M K | am5-000319 | BD86 · 154 · image63.png | 1103 × 270 | 4 | 裸接口、左双显示口、PS/2、红网口。与 Raphael 第 129 行同图。 | B650M K 不同修订版共用原表接口图。 |
| 87 · Gigabyte UD B650M D3HP | am5-000320 | BD87 · 110 · image186.png | 1079 × 262 | 3 | 裸接口、左三显示口、PS/2、红网口。与 Raphael 第 131 行同图。 |  |
| 88 · Gigabyte B650M Gaming WiFi | am5-000321 | BD88 · 40 · image35.png | 1027 × 312 | 3 | 银色挡板、天线下VGA、PS/2和红网口。与 Raphael 第 132 行同图。 |  |
| 89 · Gigabyte UD B650M D2H | am5-000322 | BD89 · 119 · image187.png | 1075 × 281 | 3 | 裸接口、左PS/2、单HDMI、红网口。与 Raphael 第 133 行同图。 |  |
| 90 · Gigabyte UD B650M S2H | am5-000323 | BD90 · 4 · image193.png | 1081 × 279 | 3 | 裸接口、左PS/2、VGA、DP与HDMI。与 Raphael 第 134 行同图。 |  |
| 91 · Asrock B650M-H/M.2+ | am5-000324 | BD91 · 26 · image294.png | 1351 × 373 | 3 | 裸接口、左双显示口、中间按键与单C。与 Raphael 第 135 行同图。 |  |
| 92 · Biostar B650MP-E Pro | am5-000325 | BD92 · 116 · image179.png | 1460 × 358 | 3 | 裸接口、左双显示口、PS/2、最右天线孔。与 Raphael 第 136 行同图。 | 原表列为预留无线插槽，天线孔不代表已安装无线模块。 |
| 93 · Biostar B650MT | am5-000326 | BD93 · 194 · image107.png | 1481 × 382 | 3 | 裸接口、HDMI与DP横排、四蓝口。与 Raphael 第 137 行同图。 |  |
| 94 · 魔固B650 Plus (WiFi板型略) | am5-000327 | BD94 · 42 · image24.png | 997 × 298 | 3 | 黑挡板、VGA、双HDMI加DP、天线孔。与 Raphael 第 145 行同图。 | 原表列为预留无线插槽，天线孔不代表已安装无线模块。 |
| 95 · Asus Tuf Gaming A620M-Plus WiFi (非Wi-Fi板型略) | am5-000328 | BD95 · 59 · image173.png | 951 × 254 | 3 | 裸接口、三显示口、PS/2、右天线。与 Raphael 第 147 行同图。 |  |
| 96 · Asus Prime A620M-A | am5-000329 | BD96 · 66 · image146.png | 921 × 248 | 3 | 裸接口、左VGA在双显示口上方、PS/2。与 Raphael 第 148 行同图。 |  |
| 97 · Asus A620M-AYW WiFi | am5-000330 | BD97 · 121 · image44.png | 847 × 236 | 3 | 裸接口、左双显示口、四黑口、右天线。与 Raphael 第 149 行同图。 |  |
| 98 · Asus Prime A620M-E | am5-000331 | BD98 · 47 · image164.png | 659 × 157 | 3 | 裸接口、左VGA在双显示口上方、四黑口。与 Raphael 第 150 行同图。 |  |
| 99 · Asus Prime A620M-K | am5-000332 | BD99 · 220 · image23.png | 921 × 236 | 3 | 裸接口、左横排HDMI和VGA、PS/2。与 Raphael 第 151 行同图。 |  |
| 100 · Msi Pro A620M-E | am5-000333 | BD100 · 52 · image129.png | 1170 × 294 | 3 | 裸接口、VGA、双PS/2、四蓝口。与 Raphael 第 152 行同图。 |  |
| 101 · Gigabyte A620M Gaming X | am5-000334 | BD101 · 174 · image251.png | 1130 × 282 | 3 | 裸接口、左双显示口、PS/2、红口下单C。与 Raphael 第 153 行同图。 |  |
| 102 · Gigabyte UD A620M S2H | am5-000335 | BD102 · 216 · image254.png | 1072 × 273 | 3 | 裸接口、左PS/2、有VGA、右双显示口。与 Raphael 第 154 行同图。 |  |
| 103 · Gigabyte UD A620M H | am5-000336 | BD103 · 54 · image38.png | 1028 × 254 | 3 | 裸接口、左PS/2、无VGA、右双显示口。与 Raphael 第 155 行同图。 |  |
| 104 · Asrock A620M-H/M.2 | am5-000337 | BD104 · 131 · image79.png | 1270 × 346 | 3 | 裸接口、左双显示口、独立单C。与 Raphael 第 156 行同图。 |  |
| 105 · Biostar A620MP-E Pro | am5-000338 | BD105 · 171 · image315.png | 1347 × 344 | 3 | 裸接口、左双显示口、PS/2、最右天线孔。与 Raphael 第 157 行同图。 | 原表列为预留无线插槽，天线孔不代表已安装无线模块。 |
| 106 · Asrock X600-ITX | am5-000339 | BD106 · 187 · image277.png | 1448 × 423 | 3 | 银色开孔挡板、左三个显示口、右蓝网口。与 Raphael 第 160 行同图。 |  |

## 全部排除项

| 工作表 | 原始位置 | 结论 |
| --- | --- | --- |
| Raphael | BQ9 · 7 · image7.png | 表头图标，不属于产品数据。 |
| Raphael | H8 · 11 · image11.png | 表头图标，不属于产品数据。 |
| Raphael | BC8 · 21 · image21.png | 表头图标，不属于产品数据。 |
| Raphael | BG9 · 22 · image21.png | 表头图标，不属于产品数据。 |
| Raphael | BP9 · 35 · image34.png | 表头图标，不属于产品数据。 |
| Raphael | BO9 · 42 · image41.png | 表头图标，不属于产品数据。 |
| Raphael | U9 · 50 · image48.png | 表头图标，不属于产品数据。 |
| Raphael | BA8 · 59 · image56.png | 表头图标，不属于产品数据。 |
| Raphael | BJ9 · 60 · image57.png | 表头图标，不属于产品数据。 |
| Raphael | L9 · 76 · image73.png | 表头图标，不属于产品数据。 |
| Raphael | BQ9 · 88 · image85.png | 表头图标，不属于产品数据。 |
| Raphael | W8 · 100 · image97.png | 表头图标，不属于产品数据。 |
| Raphael | BE141 · 104 · image100.png | 挡板 WIFI 两孔均空，未见天线座。AU141 另提非 Wi-Fi 版，无法确认属于 Wi-Fi 款。 |
| Raphael | J9 · 110 · image106.png | 表头图标，不属于产品数据。 |
| Raphael | AV9 · 113 · image109.png | 表头图标，不属于产品数据。 |
| Raphael | BM9 · 139 · image135.png | 表头图标，不属于产品数据。 |
| Raphael | BI9 · 147 · image142.png | 表头图标，不属于产品数据。 |
| Raphael | BH9 · 157 · image152.png | 表头图标，不属于产品数据。 |
| Raphael | AU8 · 166 · image161.png | 表头图标，不属于产品数据。 |
| Raphael | BL9 · 208 · image201.png | 表头图标，不属于产品数据。 |
| Raphael | BD8 · 215 · image208.png | 表头图标，不属于产品数据。 |
| Raphael | Z9 · 219 · image212.png | 表头图标，不属于产品数据。 |
| Raphael | Y9 · 226 · image219.png | 表头图标，不属于产品数据。 |
| Raphael | AW9 · 227 · image220.png | 表头图标，不属于产品数据。 |
| Raphael | E141 · 228 · image221.png | 板上仅见 B650M 字样，无线模块插槽为空。AU141 另提非 Wi-Fi 版，无法确认属于 Wi-Fi 款。 |
| Raphael | M8 · 229 · image222.png | 表头图标，不属于产品数据。 |
| Raphael | AO6 · 281 · image273.png | 表头图标，不属于产品数据。 |
| Raphael | I9 · 282 · image274.png | 表头图标，不属于产品数据。 |
| Raphael | A1 · 291 · image282.jpeg | 表头图标，不属于产品数据。 |
| Raphael | AX8 · 292 · image283.png | 表头图标，不属于产品数据。 |
| Raphael | BB8 · 293 · image284.png | 表头图标，不属于产品数据。 |
| Raphael | AF6 · 302 · image293.png | 表头图标，不属于产品数据。 |
| Raphael | AS5 · 315 · image305.png | 表头图标，不属于产品数据。 |
| Raphael | BU9 · 327 · image316.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | W8 · 1 · image97.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | J9 · 3 · image106.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | AV9 · 11 · image220.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | AZ8 · 23 · image56.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | BA8 · 26 · image284.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | AW8 · 30 · image283.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | A1 · 37 · image282.jpeg | 表头图标，不属于产品数据。 |
| Phoenix 1 | BT9 · 42 · image316.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | BP9 · 64 · image7.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | BN9 · 66 · image41.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | L9 · 69 · image73.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | BO9 · 71 · image34.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | BF9 · 81 · image21.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | BB8 · 82 · image21.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | AN6 · 83 · image273.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | Y9 · 96 · image219.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | Z9 · 103 · image212.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | AE6 · 104 · image293.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | BP9 · 114 · image85.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | BL9 · 130 · image135.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | BC8 · 133 · image208.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | BI9 · 134 · image57.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | H8 · 152 · image11.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | BK9 · 153 · image201.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | AR5 · 157 · image305.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | AT8 · 159 · image161.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | BH9 · 167 · image142.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | AU9 · 174 · image109.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | I9 · 183 · image274.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | M8 · 190 · image222.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | BG9 · 193 · image152.png | 表头图标，不属于产品数据。 |
| Phoenix 1 | U9 · 196 · image48.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | Y9 · 5 · image219.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | AV9 · 10 · image220.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | BT9 · 17 · image316.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | AR5 · 36 · image305.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | BK9 · 38 · image201.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | A1 · 46 · image282.jpeg | 表头图标，不属于产品数据。 |
| Phoenix 2 | AT8 · 48 · image161.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | AW8 · 51 · image283.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | J9 · 63 · image106.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | BF9 · 71 · image21.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | BB8 · 72 · image21.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | BO9 · 75 · image34.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | BA8 · 77 · image284.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | BH9 · 79 · image142.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | BN9 · 85 · image41.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | W8 · 89 · image97.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | H8 · 93 · image11.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | BC8 · 99 · image208.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | M8 · 111 · image222.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | AU9 · 113 · image109.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | AN6 · 114 · image273.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | BP9 · 148 · image7.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | I9 · 165 · image274.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | Z9 · 180 · image212.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | AE6 · 181 · image293.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | AZ8 · 189 · image56.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | BG9 · 202 · image152.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | L9 · 203 · image73.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | BP9 · 207 · image85.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | U9 · 210 · image48.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | BI9 · 218 · image57.png | 表头图标，不属于产品数据。 |
| Phoenix 2 | BL9 · 219 · image135.png | 表头图标，不属于产品数据。 |
