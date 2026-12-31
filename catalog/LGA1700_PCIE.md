# LGA1700 显卡长槽第三方资料核查

2026-12-31 核查 PCIe 5.0 筛选中原列“未确认”的 **80 款**。其中昂达 62 款、精粤 15 款、铭瑄 3 款。77 款有一条长槽，另 3 款有两条。编号为永久 ID 的数字部分，例如 853 对应 `lga1700-000853`。多版同列时，编号与版本顺序一致。

**7 款补入第三方标称代数，73 款保留未确认。80 款均未查到能单独确认长槽电气位宽的证据。** 标注 x16 可能只说明插槽长度。下表所列代数来自第三方规格、产品报道或汇编，未当作负载下的协商结果。仅有芯片组能力、整板 PCI-E 标准、M.2 或另一条短槽的代数，不据此推定显卡槽。

| PCIe 5.0 筛选 | 单槽 x16 | 双槽 | 通道待确认 | 不支持 | 未确认 | 合计 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 补查前 | 445 | 54 | 10 | 637 | 80 | 1,226 |
| 补查后 | 445 | 54 | 11 | 643 | 73 | 1,226 |

## 已补代数的 7 款

[补录数据](facts/lga1700.json)保留原文片段和出处。第三方值在列表中带星号。按现有筛选规则，标称 4.0 的 6 款归入“不支持”5.0，标称 5.0 的 1 款归入“通道待确认”。实际位宽均留空。

| 编号 | 型号及修订版 | 标称代数 | 证据与适用范围 |
| --- | --- | --- | --- |
| 853 | 昂达 Z790PRO WiFi B5 (Rev. 1.0) | 5.0 | [ROZETKA 商家规格](https://hard.rozetka.com.ua/ua/610512269/p610512269/)单列显卡槽。[第二张图](https://content.rozetka.com.ua/goods/images/original/675651818.jpg)可读 Ver 1.00，与[厂商板图](http://www.onda.cn/upfiles/20250804061449.jpg)相符。没有找到独立的 Gen5 链路测试。 |
| 919 | 昂达 H610E-B (Rev. 4.0) | 4.0 | [ROZETKA 商家规格](https://hard.rozetka.com.ua/ua/600281323/p600281323/)列出显卡槽和三个 SATA 口。[首图](https://content.rozetka.com.ua/goods/images/original/693298440.jpg)的 Ver 4.00 和条码可与[厂商板图](http://www.onda.cn/upfiles/20240815042527.jpg)对应。仅限此版。 |
| 927 | 昂达 H610SD4-ITX-W (Rev. 1.0) | 4.0 | [超能网报道](https://i.ifeng.com/c/8PIY6PSi0jD)分列显卡槽和 3.0 x4 的 M.2。[配图](https://x0.ifengimg.com/res/2023/F9380E554538C1FA633D5FB05725E4E5614D24BD_size162_w1200_h675.jpg)的 ONDA 散热片和 PCB 型号与[初版](http://www.onda.cn/upfiles/20231122015202.jpg)相符，[新版](http://www.onda.cn/upfiles/20250224035624.jpg)印有 GAMING。 |
| 948 | 精粤 B760I Snow Dream (Rev. V1.3) | 4.0 | [Manuals+](https://manuals.plus/ae/1005005059406458)明确为 DDR4 V1.3，标出显卡槽代数。[秋叶原到货报道](https://www.gdm.or.jp/crew/2023/1114/514138)及[多版本资料](https://oldrigrevive.com/lga1700/motherboards/jginyue-b760i-snow-dream/)同列 4.0。 |
| 987 | 精粤 B760M GAMING WIFI | 4.0 | [Manuals+](https://manuals.plus/ae/1005008599865648)把显卡 x16 槽和开放式 x4 槽分列。AX201、千兆网、双 DP、DDR4 和板型尺寸均与[本款](https://jginyue.com/index/Article/show/cat_id/22/id/220)一致。 |
| 990 | 精粤 B760M-HD/W | 4.0 | [Manuals+](https://manuals.plus/ae/1005008678302536)的 HD-W 明确为四 SATA、DDR4、带无线插座版本，显卡安装段也点名 4.0。[V2.11](https://jginyue.com/index/Article/show/cat_id/22/id/232)只有三个 SATA。 |
| 996 | 精粤 B760M GAMING D4 | 4.0 | [E5450.com](https://e5450.com/socket-1700/jginyue-b760m-gaming/)列出白色 v1.0 的 x16 和 x4 槽，[板图](https://jginyue.com/public/upload/46/9a955bbcaaceb17f05cc32f37c3094.jpg)可读 DDR4、B760M-GAMING V1.0。[3DNews 实机评测](https://3dnews.ru/1089733/kitayskiy-magazinchik-chast-3-pokupaem-na-aliexpress-materinskie-plati)也报告长槽以 4.0 工作，但未明确板号，仅作旁证。 |

## 代数仍未确认的 73 款

[详情页登记](facts/unconfirmed.json)按编号记录原因。下面把有参考价值但未采用的来源也列出。个别商品页仅能读到搜索摘要，已注明。无可靠同版命中时保留原厂资料缺口。

### 铭瑄 · 3 款

| 编号 | 型号及修订版 | 检索结果与保留原因 |
| --- | --- | --- |
| 659 | MS-挑战者 H610M-A | [中关村在线](https://detail.zol.com.cn/1427/1426692/param.shtml)写整板 4.0。[显卡槽评测](https://i.ifeng.com/c/8Dua0UkKdXs)测的是不带 -A 的挑战者 H610M。 |
| 687 | MS-里程碑 H610M 2.5G | [中关村在线](https://detail.zol.com.cn/2107/2106198/param.shtml)并列 4.0、3.0，未分配到插槽。另售的 V3 不作为初版依据。 |
| 690 | MS-H610M 666 WIFI | [参数页](https://detail.zol.com.cn/2107/2106201/param.shtml)并列 4.0、3.0。[i2HARD 实测](https://i2hard.ru/publications/35113/)是另行收录的 WIFI6 版。 |

### 精粤 · 11 款

| 编号 | 型号及修订版 | 检索结果与保留原因 |
| --- | --- | --- |
| 941 | B660M-GAMING | [原规格](https://jginyue.com/index/Article/show/cat_id/22/id/210)只为开放式 x4 槽标 4.0。检索到的同名技嘉板及精粤 B760M 评测均不能替代。 |
| 965 | B760M GAMING D5 | [E5450.com](https://e5450.com/socket-1700/jginyue-b760m-gaming/)写白色 v1.0，[Dolphin](https://www.dolphin.com.bd/shop/mot416-jginyue-motherboard-b760m-gaming-39371)合列 DDR4 和 DDR5。[实物图](https://jginyue.com/public/upload/9d/69932269ccb8e0ab6631fd739cbf7e.png)为 B760M5-GAMING V1.01，[D5 资料](https://manuals.plus/ae/1005007310460310)只明确了 x4 槽的代数。 |
| 972 | B760M GAMING | [本款](https://jginyue.com/index/Article/show/cat_id/22/id/295)为黑色 DDR4。[白色 v1.0 资料](https://e5450.com/socket-1700/jginyue-b760m-gaming/)未覆盖黑色版。 |
| 982 | B760M-HD (Rev. V2.1) | [Linaco](https://www.linaco.vn/products/jginyue-b760m-hd)列 4.0 x16，未区分 V2.1 和普通版。 |
| 983 | B760M-HD/W (Rev. V2.11) | [HD-W 资料](https://manuals.plus/ae/1005008678302536)所列 SATA 数与本版不同，不能套用 990。 |
| 985 | B760M-HD WIFI | [Manuals+ 文档](https://manuals.plus/m/cce775f14617a85b04981b800ef5fdc9834dd637e0a45b9d9fe384ab7edf5953)明确写 4.0 x16，但板型写成 240 × 190 mm，[本款](https://jginyue.com/index/Article/show/cat_id/22/id/228)为 220 × 180 mm。[同款零售页](https://anvietthinh.com/mainboard-jginyue-b760-m-hd-wifi-b760-lga1700-ddr4-wifi-2-m-2-nvme-bao-hanh-36-thang-full-vat-p93405.html)只写显卡槽 x16。 |
| 988 | B760M GAMING (Rev. V2.01) | [V2.01 资料](https://jginyue.com/index/Article/show/cat_id/22/id/218)未写显卡槽代数。[白色 v1.0](https://e5450.com/socket-1700/jginyue-b760m-gaming/)不能覆盖此版。 |
| 997 | B760M-VDH | [装机实录](https://post.smzdm.com/p/apvw5wow/)称首槽为 5.0 x16，但文中说明工程样品 CPU 的首槽不能使用，显卡实际装在第二条 x4 槽。缺少首槽独立佐证。 |
| 999 | B760M-HD version without WiFi interface | [无无线插座版](https://jginyue.com/index/Article/show/cat_id/22/id/6)与普通版分列。[Linaco](https://www.linaco.vn/products/jginyue-b760m-hd)没有注明无 WiFi 接口，不能对应。 |
| 1001 | B660M-VDH (Rev. V1.02) | [V1.02 规格](https://www.jginyue.com/index/Article/show/cat_id/22/id/26)只为 x4 槽注明 4.0，检索未发现能将普通版的 5.0 标注对应到 V1.02 的资料。 |
| 1174 | B760M GAMING D5（黑色） | [黑色 D5](https://jginyue.com/index/Article/show/cat_id/22/id/251)只给出 x4 槽代数。[白色板资料](https://e5450.com/socket-1700/jginyue-b760m-gaming/)不适用。 |

### 昂达 Z790、B760、B660 · 31 款

| 编号 | 型号及修订版 | 检索结果与保留原因 |
| --- | --- | --- |
| 854 | Z790PRO WiFi B4 (Rev. 1.0) | [Mercado Livre 摘要](https://www.mercadolivre.com.br/placa-mae-onda-z790pro-ddr4-wifi-6-lga-1700-multicolor-multicolor/p/MLB2117578863)称 4.0 x16，无法复核对应板图。[Tom’s Hardware](https://www.tomshardware.com/pc-components/motherboards/new-usd110-intel-z790-motherboard-with-ddr4-support-is-a-christmas-gift-to-the-world-amid-the-memory-pricing-crisis-an-affordable-home-for-alder-lake-raptor-lake-and-raptor-lake-refresh-cpus)等报道没有给出显卡槽代数，三条 4.0 M.2 不能代替显卡槽证据。 |
| 843、845 | 魔固B760M-W4（3.0、4.0） | 未找到能对应白色 W4 两版的显卡槽标注。[3.0 版](http://www.onda.cn/MotherBoard_Specifications.aspx?id=702)、[4.0 版](http://www.onda.cn/MotherBoard_Specifications.aspx?id=718)的 M.2 规格不能作为显卡槽代数。 |
| 889、844、894 | B760B4（1.0、3.0、4.0） | [百度爱采购资料](https://b2bwiki.baidu.com/article/727301593838223361)写 4.0 x16 和四个 SATA 口，三版本均为三个 SATA 口。[中关村在线](https://detail.zol.com.cn/series/5/265/param_10831264_0_1.html)未区分修订版。 |
| 923、847 | B760W4（1.0、3.0） | [促销稿](https://diy.zol.com.cn/927/9278563_all.html)称 4.0 x16，未标版本且关联产品为 B760ITX-B4。 |
| 908、849、895 | 魔固B760PRO-B（1.0、2.0、3.0） | [IT之家](https://www.ithome.com/0/788/263.htm)报道的 4.0 x4 指两条 M.2，没有对应三版显卡槽的说明。 |
| 909、846 | 魔固B760PRO-W（1.0、2.0） | [ROZETKA 摘要](https://hard.rozetka.com.ua/ua/605470213/p605470213/)称 4.0 x16，未区分版本。[上市报道](https://post.smzdm.com/p/aov0pe27/)未明确显卡槽代数。 |
| 850 | 魔固B760PRO-B5 (Rev. 1.0) | [ROZETKA](https://hard.rozetka.com.ua/ua/613363802/p613363802/)将 4.0 标在 M.2 项，显卡槽只写 16X。 |
| 851 | 魔固B760PRO-W5 (Rev. 1.0) | [中关村在线促销稿](https://diy.zol.com.cn/940/9404462.html)称 5.0 x16，却将 DDR5 写成 DDR4。[ROZETKA 摘要](https://hard.rozetka.com.ua/ua/600472831/p600472831/)称 4.0 x16，未见同版实测。 |
| 881 | 魔固B760WiFi-B (Rev. 1.0) | [本款](http://www.onda.cn/MotherBoard_Specifications.aspx?id=773)为 AX201、2.5GbE 版本，未找到同版逐槽标注。不能用不带 WiFi 的 PRO-B 代替。 |
| 896 | B760B5 (Rev. 1.0) | [京东商品页](https://item.jd.com/product/7kDu4ig7kc-QvYl91m0-qQ.html)未提供能确认长槽代数的资料，B760B4 和 B760-VH5 规格不通用。 |
| 898 | B760E-B (Rev. 2.02) | [零售页](https://pressplay.kz/tovar/20366/materinskaya-plata-onda-b760e-b-rev2-01)为 2.01，且只标 x16，不能确认 2.02 的代数。 |
| 893 | B760-VH4-W (Rev. 5.0) | [参数页](https://detail.zol.com.cn/series/5/265/param_10831264_0_1.html)未区分修订版。无盘固件名称含 4.0，但没有注明具体插槽。 |
| 880 | B760-VH4-W (Rev. 6.0) | [太平洋产品库](https://g.pconline.com.cn/product/mb/onda/2743919_detail.html)对应 V6，只列 x16、x1。 |
| 897 | B760-VH4-B (Rev. 6.0) | [同版零售页](https://mxt.su/B760-VH4-B-V6)的 4.0 为整板描述，显卡槽只列 x16。 |
| 899 | B760-VH4-B (Rev. 7.00) | [上市报道](https://www.ithome.com/0/666/654.htm)未注明 7.00 版。未查到可核对该版的逐槽参数。 |
| 925 | B760-VH5-W (Rev. 2.0) | [DDR5 版报道](https://beareyes.com.cn/2/lib/202302/23/20230223011.htm)仅列显卡槽 x16，不能把 1.04 固件说明沿用到 2.0 版。 |
| 883 | B760SD4-ITX-W (Rev. 1.0) | [什么值得买促销摘要](https://www.smzdm.com/p/80753644/)称 3.0 x16，未标版本。[中关村在线](https://price.zol.com.cn/820/8204858.html)未能印证，Gen4 固件只点名 B760ITX-B4/W4。 |
| 904 | B760M WIFI 5G-B4 (Rev. 1.0) | [太平洋产品库](https://g.pconline.com.cn/product/mb/onda/1886507.html)和板图均不足以确认代数。另有带“魔固”前缀的同名产品。 |
| 906 | 魔固B760PLUS WiFi 6G-B5 (Rev. 1.0) | [本款](http://www.onda.cn/MotherBoard_Specifications.aspx?id=668)带 WiFi 6G，标注 Gen4 的固件只点名魔固 B760PLUS-B5。未查到覆盖 WiFi 版的第三方证据。 |
| 873、874 | B660-VH-W、B660-VH-B（均为 1.0） | [系列资料](https://tsight.io/articles/9138951)写 4.0 x16，[评测视频简介](https://www.youtube.com/watch?v=Ckxw33NgDt4)也只到 B660-VH，未区分 W、B 和修订版。Gen4 固件仅点名 VH4。 |
| 875、876 | B660PLUS-W、B660PLUS-B（均为 1.0） | 两条长槽。[太平洋产品库](https://g.pconline.com.cn/product/mb/onda/1659407.html)与[驱动之家](https://drivers.mydrivers.com/s-4-1161/h70614-0-0-0-2-1-1.htm)均不能把 Gen4 固件说明对应到具体槽位。 |
| 903 | B760PLUS-W (Rev. 1.0) | 两条长槽。[报道](https://post.smzdm.com/p/az68zrwn/)写的是黑色 PLUS-B，未找到白色版逐槽代数和电气位宽。 |

### 昂达 H610 系列型号 · 28 款

| 编号 | 型号及修订版 | 检索结果与保留原因 |
| --- | --- | --- |
| 842 | H610E-B (Rev. 2.0W) | 型号虽为 H610E-B，[2.0W 版](http://www.onda.cn/MotherBoard_Specifications.aspx?id=704)采用 W680 芯片组。[普通版资料](https://detail.zol.com.cn/2100/2099235/param.shtml)不能通用。 |
| 916、917、861、918、863 | H610E-B（1.0、2.0、2.01、3.0、5.0） | [中关村在线](https://detail.zol.com.cn/2100/2099235/param.shtml)未分版本。[商家首图](https://hard.rozetka.com.ua/ua/600281323/p600281323/)对应另一个 4.00 版。另见 [5.0 版零售资料](https://alfastar.kz/products/materinskaya-plata/onda-h610e-b-rev50)，版本数字不能当作 PCIe 代数。 |
| 860、862、866 | H610E-V（1.0、2.0、2.01） | [2.01 参数](https://alfastar.kz/products/materinskaya-plata/onda-h610e-v-rev201)仅列 x16，另见[2.02 商品页](https://oneit.kz/catalog/149140-materinskaya-plata-onda-h610e-v-rev2-02/)。未查到前三版的逐槽代数。 |
| 920、864 | H610E-W（2.0、2.01） | [ROZETKA](https://hard.rozetka.com.ua/ua/613340126/p613340126/)只明确了 NVMe 的 3.0 x4，显卡槽只标 x16。 |
| 913、859 | H610W4（1.0、2.0） | [中关村在线](https://detail.zol.com.cn/2100/2099229/param.shtml)整板标准列 3.0，未明确对应修订版和插槽。 |
| 914、921 | H610B4（1.0、2.0） | [中关村在线](https://detail.zol.com.cn/2100/2099230/param.shtml)未区分 1.0 和 2.0，未查到逐槽实测。 |
| 865 | H610M WIFI 5G-B4 (Rev. 3.0) | [驱动之家](https://drivers.mydrivers.com/s-4-1161/h73536-0-0-0-2-1-1.htm)没有该版长槽代数，槽旁的 Processor PCI Express 丝印也没有数字。 |
| 855、926 | H610-VH4-W（1.0、3.0） | [促销稿](https://diy.zol.com.cn/867/8672542.html)称 3.0 x16，未区分 1.0 和 3.0。 |
| 936、928、933 | H610-VH4-B（1.0、2.0、4.0） | [参数表](https://detail.zol.com.cn/2100/2099234/param.shtml)未注明修订版，[商家图](https://hard.rozetka.com.ua/596080456/p596080456/)仅对应 3.00。 |
| 867 | H610-VH4-B (Rev. 3.0) | [ROZETKA](https://hard.rozetka.com.ua/596080456/p596080456/)写 4.0 x16，[图中](https://content2.rozetka.com.ua/goods/images/original/693298225.jpg)是 V3.00，但规格写四个 SATA、四个后置 USB，与[本版](http://www.onda.cn/upfiles/20240126034106.jpg)的三个 SATA、六个后置 USB 不符。 |
| 910、911 | H610-VH5-B、H610-VH5-W（均为 1.0） | [Ship7](https://ship7informatica.com.br/5552-placa-mae-onda-h610-vh5-ddr5-lga-1700-m-atx)列 4.0 x16，[配图](https://ship7informatica.com.br/storage/imagens_produtos/01JKXGNX4KQ0ZDRVS0M0S78SBT.jpg)却为 H610M+。[上市报道](https://diy.yesky.com/181/2147446681.shtml)只写 x16。 |
| 934 | H610-VH-W (Rev. 1.0) | [Mercado Libre 摘要](https://www.mercadolibre.cl/placa-madre-onda-h610vhw-intel-h610-ddr4-lga1700/up/MLCU18555609)标题为 H610-VH-W，规格段却是 H610M-D PLUS。[同款促销页](https://www.smzdm.com/p/72335047/)未能印证。 |
| 935 | H610-VH-B (Rev. 1.0) | 未查到[黑色 VH-B](http://www.onda.cn/MotherBoard_Specifications.aspx?id=554)的长槽代数，不能套用 VH4-B 或其他 H610M 系列。 |
| 931 | H610SD4-ITX-W (Rev. 2.0) | [超能网报道](https://i.ifeng.com/c/8PIY6PSi0jD)配图对应初版。[2.0 版](http://www.onda.cn/upfiles/20250224035624.jpg)的散热片和版号不同。 |
| 932 | H610SD4-ITX-B (Rev. 2.0) | [黑色版促销页](https://www.smzdm.com/p/183850532/)无可用的逐槽规格。不能套用白色初版的报道。 |

## 复核入口

后续优先核对印有具体修订号的板图、逐槽规格表和标明测试配置的链路截图。实测时需要能辨认主板版本、插槽位置、显卡支持的最高代数与通道数，以及负载下实际协商的代数和位宽。仅凭一次较低的协商结果不能断定插槽上限。

维护时按[筛选参数补查规则](README.md#补录主板时先查筛选条件)更新事实和待核编号。运行 `node tools/facet-gaps.mjs lga1700` 检查遗漏和过期登记。
