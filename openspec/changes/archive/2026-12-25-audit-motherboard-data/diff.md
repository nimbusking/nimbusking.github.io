# 主板公开数据逐字段核对

基线提交为 `0c6e8bf54a72e7eea382aabc8ab07181218f7a5d`。依据 [参数清单](accepted.json) 的 2470 项和 [链接清单](links.json) 的 412 项，合并 27 项同字段校订，共 2855 个字段。链接清单中 410 项替换地址，另有 2 项只校正现用手册标签。

原值与新值按清单的类型显示。网址表示跳转目标。标签与跳转分别核对，同一字段只计一次。

## LGA1700 共 479 条记录，校订 423 项，补充 98 项，跳转变化 237 项，归一化变化 106 项。

| ID | 字段 | 类别 | 原值 | 新值 | 跳转、归一化与批注 |
| --- | --- | --- | --- | --- | --- |
| lga1700-000003 | audio_codec_dac | 校订 | <code>"SupremeFX\nALC4080\nwith\nSAVITECH\nSV3H712 AMP"</code> | <code>"ROG\nALC4050\n+\nESS SABRE9260Q\n(DAC)"</code> |  |
| lga1700-000003 | audio_jacks | 校订 | <code>"3x"</code> | <code>"2x"</code> |  |
| lga1700-000003 | manual_en | 校订 | <code>"Version V2 Sep 2022 E21241"</code> | <code>"Version V2 Sep 2022 E21241"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-I_GAMING_WIFI/E21241_ROG_STRIX_Z790-I_GAMING_WIFI_UM_V2_WEB.pdf?model=ROG%20STRIX%20Z790-I%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-I_GAMING_WIFI/E21241_ROG_STRIX_Z790-I_GAMING_WIFI_UM_V2_WEB.pdf"</code> |
| lga1700-000003 | manual_zh_cn | 校订 | <code>"第二版 2022年9月 C21241"</code> | <code>"第二版 2022年9月 C21241"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-I_GAMING_WIFI/C21241_ROG_STRIX_Z790-I_GAMING_WIFI_V2_WEB.pdf?model=ROG%20STRIX%20Z790-I%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-I_GAMING_WIFI/C21241_ROG_STRIX_Z790-I_GAMING_WIFI_V2_WEB.pdf"</code> |
| lga1700-000008 | manual_en | 校订 | <code>"231016"</code> | <code>"251022"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/IB76B-MDT(B760M-SILVER)_(EN+RU+KR+TC)_231016.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IB76B-MDT(B760M-SILVER)_(EN+RU+KR+TC)_251022.pdf"</code> |
| lga1700-000009 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb) or SATA(6Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)*\n*M2_3 is on the back of motherboard"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe3.0 x4 (32Gb) or SATA(6Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)*\n*M2_3 is on the back of motherboard"</code> |  |
| lga1700-000010 | manual_en | 校订 | <code>"Version V2 Sep 2021 E19233"</code> | <code>"Version V2 Sep 2021 E19233"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z690-I_GAMING_WIFI/E19233_ROG_STRIX_Z690-I_GAMING_WIFI_UM_V2_WEB.pdf?model=ROG%20STRIX%20Z690-I%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z690-I_GAMING_WIFI/E19233_ROG_STRIX_Z690-I_GAMING_WIFI_UM_V2_WEB.pdf"</code> |
| lga1700-000010 | manual_zh_cn | 校订 | <code>"第二版 2021年10月 C19233"</code> | <code>"第二版 2021年10月 C19233"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z690-I_GAMING_WIFI/C19233_ROG_STRIX_Z690-I_GAMING_WIFI_UM_V2_WEB.pdf?model=ROG%20STRIX%20Z690-I%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z690-I_GAMING_WIFI/C19233_ROG_STRIX_Z690-I_GAMING_WIFI_UM_V2_WEB.pdf"</code> |
| lga1700-000015 | manual_en | 校订 | <code>"231016"</code> | <code>"250910"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/IB66A-MDT_IB66B-MDT(B660GTQ%EF%BD%9CB660M-SILVER)_(EN+RU+KR+TC)_231016.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IB66A-MDT_IB66B-MDT(B660GTQ%EF%BD%9CB660M-SILVER)_(EN+RU+KR+TC)_250910.pdf"</code> |
| lga1700-000021 | manual_en | 校订 | <code>"First Edition Aug 2022 E20614"</code> | <code>"First Edition Aug 2022 E20614"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_EXTREME/E20614_ROG_MAXIMUS_Z790_EXTREME_UM_WEB.pdf?model=ROG%20MAXIMUS%20Z790%20EXTREME"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_EXTREME/E20614_ROG_MAXIMUS_Z790_EXTREME_UM_WEB.pdf"</code> |
| lga1700-000021 | manual_zh_cn | 校订 | <code>"第一版 2022年8月 C20614"</code> | <code>"第一版 2022年8月 C20614"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_EXTREME/C20614_ROG_MAXIMUS_Z790_EXTREME_WEB.pdf?model=ROG%20MAXIMUS%20Z790%20EXTREME"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_EXTREME/C20614_ROG_MAXIMUS_Z790_EXTREME_WEB.pdf"</code> |
| lga1700-000027 | manual_zh_cn | 校订 | <code>"第二版 2022年4月 C20161"</code> | <code>"第二版 2022年4月 C20161"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z690_EXTREME/C20161_ROG_MAXIMUS_Z690_EXTREME_UM_V2_WEB.pdf?model=ROG%20MAXIMUS%20Z690%20EXTREME"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z690_EXTREME/C20161_ROG_MAXIMUS_Z690_EXTREME_UM_V2_WEB.pdf"</code> |
| lga1700-000028 | manual_en | 校订 | <code>"First Edition Oct 2023 E22481"</code> | <code>"First Edition Oct 2023 E22481"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_APEX_ENCORE/E22481_ROG_MAXIMUS_Z790_APEX_ENCORE_EM_WEB.pdf?model=ROG%20MAXIMUS%20Z790%20APEX%20ENCORE"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_APEX_ENCORE/E22481_ROG_MAXIMUS_Z790_APEX_ENCORE_EM_WEB.pdf"</code> |
| lga1700-000028 | manual_zh_cn | 校订 | <code>"第一版 2023年10月 C22481"</code> | <code>"第一版 2023年10月 C22481"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_APEX_ENCORE/C22481_ROG_MAXIMUS_Z790_APEX_ENCORE_EM_WEB.pdf?model=ROG%20MAXIMUS%20Z790%20APEX%20ENCORE"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_APEX_ENCORE/C22481_ROG_MAXIMUS_Z790_APEX_ENCORE_EM_WEB.pdf"</code> |
| lga1700-000029 | manual_en | 校订 | <code>"First Edition Dec 2022 E21511"</code> | <code>"First Edition Dec 2022 E21511"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_APEX/E21511_ROG_MAXIMUS_Z790_APEX_UM_WEB.pdf?model=ROG%20MAXIMUS%20Z790%20APEX"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_APEX/E21511_ROG_MAXIMUS_Z790_APEX_UM_WEB.pdf"</code> |
| lga1700-000029 | manual_zh_cn | 校订 | <code>"第二版 2023年8月 C22502"</code> | <code>"第二版 2023年8月 C22502"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_APEX/C22502_ROG_MAXIMUS_Z790_APEX_UM_V2_WEB.pdf?model=ROG%20MAXIMUS%20Z790%20APEX"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_APEX/C22502_ROG_MAXIMUS_Z790_APEX_UM_V2_WEB.pdf"</code> |
| lga1700-000030 | manual_en | 校订 | <code>"First Edition Sep 2021 E19080"</code> | <code>"First Edition Sep 2021 E19080"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z690_APEX/E19080_ROG_MAXIMUS_Z690_APEX_UM_WEB.pdf?model=ROG%20MAXIMUS%20Z690%20APEX"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z690_APEX/E19080_ROG_MAXIMUS_Z690_APEX_UM_WEB.pdf"</code> |
| lga1700-000030 | manual_zh_cn | 校订 | <code>"第二版 2023年8月 C22501"</code> | <code>"第二版 2023年8月 C22501"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z690_APEX/C22501_ROG_MAXIMUS_Z690_APEX_UM_V2_WEB.pdf?model=ROG%20MAXIMUS%20Z690%20APEX"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z690_APEX/C22501_ROG_MAXIMUS_Z690_APEX_UM_V2_WEB.pdf"</code> |
| lga1700-000031 | manual_en | 校订 | <code>"Version V3 Dec 2022 E21512"</code> | <code>"Version V3 Dec 2022 E21512"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_HERO/E21512_ROG_MAXIMUS_Z790_HERO_UM_V3_WEB.pdf?model=ROG%20MAXIMUS%20Z790%20HERO"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_HERO/E21512_ROG_MAXIMUS_Z790_HERO_UM_V3_WEB.pdf"</code> |
| lga1700-000031 | manual_zh_cn | 校订 | <code>"第三版 2022年12月 C21512"</code> | <code>"第三版 2022年12月 C21512"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_HERO/C21512_ROG_MAXIMUS_Z790_HERO_V3_WEB.pdf?model=ROG%20MAXIMUS%20Z790%20HERO"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_HERO/C21512_ROG_MAXIMUS_Z790_HERO_V3_WEB.pdf"</code> |
| lga1700-000032 | manual_en | 校订 | <code>"First Edition Sep 2023 E22400"</code> | <code>"First Edition Sep 2023 E22400"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_FORMULA/E22400_ROG_MAXIMUS_Z790_FORMULA_EM_WEB.pdf?model=ROG%20MAXIMUS%20Z790%20FORMULA"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_FORMULA/E22400_ROG_MAXIMUS_Z790_FORMULA_EM_WEB.pdf"</code> |
| lga1700-000032 | manual_zh_cn | 校订 | <code>"第一版 2023年9月 C22400"</code> | <code>"第一版 2023年9月 C22400"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_FORMULA/C22400_ROG_MAXIMUS_Z790_FORMULA_EM_WEB.pdf?model=ROG%20MAXIMUS%20Z790%20FORMULA"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_FORMULA/C22400_ROG_MAXIMUS_Z790_FORMULA_EM_WEB.pdf"</code> |
| lga1700-000033 | manual_zh_cn | 校订 | <code>"第一版 2023年9月 C22500"</code> | <code>"第一版 2023年10月 C22500"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_DARK_HERO/C22500_ROG_MAXIMUS_Z790_DARK_HERO_WEB.pdf?model=ROG%20MAXIMUS%20Z790%20DARK%20HERO"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_DARK_HERO/C22500_ROG_MAXIMUS_Z790_DARK_HERO_WEB.pdf"</code> |
| lga1700-000033 | manual_en | 校订 | <code>"First Edition Sep 2023 E22500"</code> | <code>"First Edition Sep 2023 E22500"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_DARK_HERO/E22500_ROG_MAXIMUS_Z790_DARK_HERO_EM_WEB.pdf?model=ROG%20MAXIMUS%20Z790%20DARK%20HERO"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z790_DARK_HERO/E22500_ROG_MAXIMUS_Z790_DARK_HERO_EM_WEB.pdf"</code> |
| lga1700-000036 | manual_en | 校订 | <code>"Version V3 Mar 2023 E21832"</code> | <code>"Version V3 Mar 2023 E21832"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z690_FORMULA/E21832_ROG_MAXIMUS_Z690_FORMULA_UM_V3_WEB.pdf?model=ROG%20MAXIMUS%20Z690%20FORMULA"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z690_FORMULA/E21832_ROG_MAXIMUS_Z690_FORMULA_UM_V3_WEB.pdf"</code> |
| lga1700-000036 | manual_zh_cn | 校订 | <code>"第一版 2021年9月 C19106"</code> | <code>"第一版 2021年9月 C19106"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z690_FORMULA/C19106_ROG_MAXIMUS_Z690_FORMULA_UM_WEB.pdf?model=ROG%20MAXIMUS%20Z690%20FORMULA"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z690_FORMULA/C19106_ROG_MAXIMUS_Z690_FORMULA_UM_WEB.pdf"</code> |
| lga1700-000037 | manual_en | 校订 | <code>"Version V3 Apr 2022 E20159"</code> | <code>"Version V3 Apr 2022 E20159"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z690_HERO/E20159_ROG_MAXIMUS_Z690_HERO_UM_V3_WEB.pdf?model=ROG%20MAXIMUS%20Z690%20HERO"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z690_HERO/E20159_ROG_MAXIMUS_Z690_HERO_UM_V3_WEB.pdf"</code> |
| lga1700-000037 | manual_zh_cn | 校订 | <code>"第三版 2022年4月 C20159"</code> | <code>"第三版 2022年4月 C20159"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z690_HERO/C20159_ROG_MAXIMUS_Z690_HERO_UM_V3_WEB.pdf?model=ROG%20MAXIMUS%20Z690%20HERO"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z690_HERO/C20159_ROG_MAXIMUS_Z690_HERO_UM_V3_WEB.pdf"</code> |
| lga1700-000043 | manual_en | 校订 | <code>"231017"</code> | <code>"260211"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/IZ79B-ADT_IB76A-ADT(Z790A-SILVER%EF%BD%9CB760A-SILVER)_(EN+RU+KR+TC)_231017.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IZ79B-ADT_IB76A-ADT(Z790A-SILVER%EF%BD%9CB760A-SILVER)_(EN+RU+KR+TC)_260211.pdf"</code> |
| lga1700-000044 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_4 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)\nBandwidth Shared:\n**在M2_4处使用SATA M.2会使SATA 8接口失效"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)\nM2_4 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)\nBandwidth Shared:\n**在M2_4处使用SATA M.2会使SATA 8接口失效"</code> |  |
| lga1700-000045 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_4 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)\nBandwidth Shared:\n**在M2_4处使用SATA M.2会使SATA 8接口失效"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)\nM2_4 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)\nBandwidth Shared:\n**在M2_4处使用SATA M.2会使SATA 8接口失效"</code> |  |
| lga1700-000046 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:--------------------\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_1) &#124; M2_2\nSlot 5:[PCIe 3.0 x  1] (PCIEX1_2) &#124; M2_3\nSlot 6:[PCIe 3.0 x16] (PCIEX1_3)\nSlot 7:[PCIe 3.0 x16] (PCIEX4)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:--------------------\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_2) &#124; M2_2\nSlot 5:[PCIe 3.0 x  1] (PCIEX1_3) &#124; M2_3\nSlot 6:[PCIe 3.0 x16] (PCIEX1_4)\nSlot 7:[PCIe 3.0 x16] (PCIEX4)"</code> |  |
| lga1700-000048 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)*\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_4 [by PCH]: PCIe4.0 x4 (64Gb)\nBandwidth Shared:\n*使用M2_4时会使SATA3 2&amp;3接口失效"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)*\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_4 [by PCH]: PCIe4.0 x4 (64Gb)\nBandwidth Shared:\n*使用M2_2时会使SATA3 2&amp;3接口失效"</code> |  |
| lga1700-000051 | manual_en | 校订 | <code>"231017"</code> | <code>"260211"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/IZ79B-ADT_IB76A-ADT(Z790A-SILVER%EF%BD%9CB760A-SILVER)_(EN+RU+KR+TC)_231017.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IZ79B-ADT_IB76A-ADT(Z790A-SILVER%EF%BD%9CB760A-SILVER)_(EN+RU+KR+TC)_260211.pdf"</code> |
| lga1700-000053 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_4 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)\nBandwidth Shared:\n**在M2_4处使用SATA M.2会使SATA 8接口失效"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)\nM2_4 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)\nBandwidth Shared:\n**在M2_4处使用SATA M.2会使SATA 8接口失效"</code> |  |
| lga1700-000054 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_4 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)\nBandwidth Shared:\n**在M2_4处使用SATA M.2会使SATA 8接口失效"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)\nM2_4 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)\nBandwidth Shared:\n**在M2_4处使用SATA M.2会使SATA 8接口失效"</code> |  |
| lga1700-000055 | audio_codec_dac | 校订 | <code>"Realtek\nALC4080"</code> | <code>"Realtek\nALC4080 (后置)\n+\nALC897 (前置)"</code> |  |
| lga1700-000055 | ethernet | 校订 | <code>"LAN1:\nMarvell AQtion\nAQC113(10GbE)\nLAN2:\nIntel I225-V \n(2.5GbE)"</code> | <code>"LAN1:\nIntel 2.5GbE\nLAN2:\nMarvell AQtion AQC113C (10GbE)"</code> |  |
| lga1700-000057 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)*\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_4 [by PCH]: PCIe4.0 x4 (64Gb)\nBandwidth Shared:\n*使用M2_4时会使SATA3 2&amp;3接口失效"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)*\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_4 [by PCH]: PCIe4.0 x4 (64Gb)\nBandwidth Shared:\n*使用M2_2时会使SATA3 2&amp;3接口失效"</code> |  |
| lga1700-000058 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)*\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_4 [by PCH]: PCIe4.0 x4 (64Gb)\nBandwidth Shared:\n*使用M2_4时会使SATA3 2&amp;3接口失效"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)*\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_4 [by PCH]: PCIe4.0 x4 (64Gb)\nBandwidth Shared:\n*使用M2_2时会使SATA3 2&amp;3接口失效"</code> |  |
| lga1700-000059 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:--------------------\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_1) &#124; M2_2\nSlot 5:[PCIe 3.0 x  1] (PCIEX1_2) &#124; M2_3\nSlot 6:[PCIe 3.0 x16] (PCIEX1_3)\nSlot 7:[PCIe 3.0 x16] (PCIEX4)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:--------------------\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_2) &#124; M2_2\nSlot 5:[PCIe 3.0 x  1] (PCIEX1_3) &#124; M2_3\nSlot 6:[PCIe 3.0 x16] (PCIEX1_4)\nSlot 7:[PCIe 3.0 x16] (PCIEX4)"</code> |  |
| lga1700-000060 | pcie3_x1 | 校订 | <code>"1*\nopen"</code> | <code>"2*\nopen"</code> |  |
| lga1700-000061 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe3.0 x4 (32Gb) or SATA (6Gb)**\nBandwidth Shared:\n*使用M2_2将使PCIEX4插槽失效\n**在M2_3处使用SATA M.2会使SATA_4接口失效"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe3.0 x4 (32Gb) or SATA (6Gb)**\nBandwidth Shared:\n*使用M2_2将使PCIEX4插槽失效\n**在M2_3处使用SATA M.2会使SATA_8接口失效"</code> |  |
| lga1700-000061 | manual_en | 校订 | <code>"231017"</code> | <code>"260213"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/IZ69B-ADT(Z690GTA)_(EN+RU+KR+TC)_231017.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IZ69B-ADT(Z690GTA)_(EN+RU+KR+TC)_260213.pdf"</code> |
| lga1700-000062 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe3.0 x4 (32Gb) or SATA (6Gb)**\nBandwidth Shared:\n*使用M2_2将使PCIEX4插槽失效\n**在M2_3处使用SATA M.2会使SATA_4接口失效"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe3.0 x4 (32Gb) or SATA (6Gb)**\nBandwidth Shared:\n*使用M2_2将使PCIEX4插槽失效\n**在M2_3处使用SATA M.2会使SATA_8接口失效"</code> |  |
| lga1700-000062 | manual_en | 校订 | <code>"231017"</code> | <code>"260213"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/IZ69D-ADT(Z690A-SILVER)_(EN+RU+KR+TC)_231017.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IZ69D-ADT(Z690A-SILVER)_(EN+RU+KR+TC)_260213.pdf"</code> |
| lga1700-000063 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe3.0 x4 (32Gb) or SATA (6Gb)**\nBandwidth Shared:\n*使用M2_2将使PCIEX4插槽失效\n**在M2_3处使用SATA M.2会使SATA_4接口失效"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe3.0 x4 (32Gb) or SATA (6Gb)**\nBandwidth Shared:\n*使用M2_2将使PCIEX4插槽失效\n**在M2_3处使用SATA M.2会使SATA_8接口失效"</code> |  |
| lga1700-000063 | manual_en | 校订 | <code>"231016"</code> | <code>"250910"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/IB66A-ADT(B660GTA)_(EN+RU+KR+TC)_231016.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IB66A-ADT(B660GTA)_(EN+RU+KR+TC)_250910.pdf"</code> |
| lga1700-000064 | manual_en | 校订 | <code>"Version V3 Nov 2023 E22929"</code> | <code>"Version V3 Nov 2023 E22929"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-E_GAMING_WIFI_II/E22929_ROG_STRIX_Z790-E_GAMING_WIFI_II_EM_V3_WEB.pdf?model=ROG%20STRIX%20Z790-E%20GAMING%20WIFI%20II"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-E_GAMING_WIFI_II/E22929_ROG_STRIX_Z790-E_GAMING_WIFI_II_EM_V3_WEB.pdf"</code> |
| lga1700-000064 | manual_zh_cn | 校订 | <code>"第二版 2023年11月 C22929"</code> | <code>"第二版 2023年11月 C22929"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-E_GAMING_WIFI_II/C22929_ROG_STRIX_Z790-E_GAMING_WIFI_II_EM_V3_WEB.pdf?model=ROG%20STRIX%20Z790-E%20GAMING%20WIFI%20II"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-E_GAMING_WIFI_II/C22929_ROG_STRIX_Z790-E_GAMING_WIFI_II_EM_V3_WEB.pdf"</code> |
| lga1700-000065 | manual_zh_cn | 校订 | <code>"第二版 2023年3月 C21883"</code> | <code>"第二版 2023年5月 C21883"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-E_GAMING_WIFI/C21883_ROG_STRIX_Z790-E_GAMING_WIFI_UM_V2_WEB.pdf?model=ROG%20STRIX%20Z790-E%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-E_GAMING_WIFI/C21883_ROG_STRIX_Z790-E_GAMING_WIFI_UM_V2_WEB.pdf"</code> |
| lga1700-000065 | manual_en | 校订 | <code>"Revised Edition Mar 2023 E21883"</code> | <code>"Revised Edition Mar 2023 E21883"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-E_GAMING_WIFI/E21883_ROG_STRIX_Z790-E_GAMING_WIFI_UM_V2_draft1.pdf?model=ROG%20STRIX%20Z790-E%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-E_GAMING_WIFI/E21883_ROG_STRIX_Z790-E_GAMING_WIFI_UM_V2_draft1.pdf"</code> |
| lga1700-000070 | manual_en | 校订 | <code>"First Edition Sep 2021 E18536"</code> | <code>"First Edition Sep 2021 E18785"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z690_APEX/E19080_ROG_MAXIMUS_Z690_APEX_UM_WEB.pdf?model=ROG%20MAXIMUS%20Z690%20APEX"</code> → <code>"https://dlcdnets.asus.com/pub/ASUS/mb/LGA1700/ROG_STRIX_Z690-E_GAMING_WIFI/E18785_ROG_STRIX_Z690-E_GAMING_WIFI_UM_WEB.pdf"</code> |
| lga1700-000070 | manual_zh_cn | 校订 | <code>"第一版 2022年7月 C20785"</code> | <code>"第一版 2022年7月 C20536"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_MAXIMUS_Z690_APEX/C22501_ROG_MAXIMUS_Z690_APEX_UM_V2_WEB.pdf?model=ROG%20MAXIMUS%20Z690%20APEX"</code> → <code>"https://dlcdnets.asus.com/pub/ASUS/mb/LGA1700/ROG_STRIX_Z690-E_GAMING_WIFI/C20536_ROG_STRIX_Z690-E_GAMING_WIFI_UM_V2_WEB.pdf"</code> |
| lga1700-000070 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:--------------------\nSlot 4:[PCIe 3.0 x  1] (PCIEX1)\nSlot 5:[PCIe 3.0 x  4] (PCIEX4)\nSlot 6:-M2_2 &#124; M2_3--\nSlot 7:[PCIe 4.0 x16] (PCIEX4&amp;X4)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:--------------------\nSlot 4:[PCIe 3.0 x  1] (PCIEX1)\nSlot 5:[PCIe 3.0 x16] (PCIEX4)\nSlot 6:-M2_2 &#124; M2_3--\nSlot 7:[PCIe 4.0 x16] (PCIEX4&amp;X4)"</code> |  |
| lga1700-000074 | manual_en | 校订 | <code>"231017"</code> | <code>"260211"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/IZ79A-ADT(Z790%20VALKYRIE)_(EN+RU+KR+TC)_231017.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IZ79A-ADT(Z790%20VALKYRIE)_(EN+RU+KR+TC)_260211.pdf"</code> |
| lga1700-000075 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:------M2_2------\nSlot 3:[PCIe 5.0 x16] (PCIEX16)\nSlot 4:------M2_3------\nSlot 5:[PCIe 3.0 x  1] (PCIEX1)\nSlot 6:-M2_4 &#124; M2_5--\nSlot 7:[PCIe 4.0 x  4] (PCIEX4)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:------M2_2------\nSlot 3:[PCIe 5.0 x16] (PCIEX16)\nSlot 4:------M2_3------\nSlot 5:[PCIe 3.0 x  1] (PCIEX1)\nSlot 6:-M2_4 &#124; M2_5--\nSlot 7:[PCIe 4.0 x16] (PCIEX4)"</code> |  |
| lga1700-000076 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:------M2_2------\nSlot 3:[PCIe 5.0 x16] (PCIEX16)\nSlot 4:------M2_3------\nSlot 5:[PCIe 3.0 x  1] (PCIEX1)\nSlot 6:-M2_4 &#124; M2_5--\nSlot 7:[PCIe 4.0 x  4] (PCIEX4)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:------M2_2------\nSlot 3:[PCIe 5.0 x16] (PCIEX16)\nSlot 4:------M2_3------\nSlot 5:[PCIe 3.0 x  1] (PCIEX1)\nSlot 6:-M2_4 &#124; M2_5--\nSlot 7:[PCIe 4.0 x16] (PCIEX4)"</code> |  |
| lga1700-000077 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:------M2_2------\nSlot 3:[PCIe 5.0 x16] (PCIEX16)\nSlot 4:------M2_3------\nSlot 5:[PCIe 3.0 x  1] (PCIEX1)\nSlot 6:-M2_4 &#124; M2_5--\nSlot 7:[PCIe 4.0 x  4] (PCIEX4)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:------M2_2------\nSlot 3:[PCIe 5.0 x16] (PCIEX16)\nSlot 4:------M2_3------\nSlot 5:[PCIe 3.0 x  1] (PCIEX1)\nSlot 6:-M2_4 &#124; M2_5--\nSlot 7:[PCIe 4.0 x16] (PCIEX4)"</code> |  |
| lga1700-000078 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:------M2_2------\nSlot 3:[PCIe 5.0 x16] (PCIEX16)\nSlot 4:------M2_3------\nSlot 5:[PCIe 3.0 x  1] (PCIEX1)\nSlot 6:-M2_4 &#124; M2_5--\nSlot 7:[PCIe 4.0 x  4] (PCIEX4)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:------M2_2------\nSlot 3:[PCIe 5.0 x16] (PCIEX16)\nSlot 4:------M2_3------\nSlot 5:[PCIe 3.0 x  1] (PCIEX1)\nSlot 6:-M2_4 &#124; M2_5--\nSlot 7:[PCIe 4.0 x16] (PCIEX4)"</code> |  |
| lga1700-000081 | audio_codec_dac | 校订 | <code>"Realtek\nALC4082\n+\nESS SABRE\nES9218 PQ\n(DAC)"</code> | <code>"Realtek\nALC4082\n+\nESS SABRE9018Q2C\n(DAC/HPA)"</code> |  |
| lga1700-000084 | manual_en | 校订 | <code>"231017"</code> | <code>"260213"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/IZ69A-ADT_IZ69C-ADT(Z690%20VALKYRIE%EF%BD%9CZ690A%20VALKYRIE)_(EN+RU+KR+TC)_231017.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IZ69A-ADT_IZ69C-ADT(Z690%20VALKYRIE%EF%BD%9CZ690A%20VALKYRIE)_(EN+RU+KR+TC)_260213.pdf"</code> |
| lga1700-000088 | manual_en | 校订 | <code>"231017"</code> | <code>"260213"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/IZ69A-ADT_IZ69C-ADT(Z690%20VALKYRIE%EF%BD%9CZ690A%20VALKYRIE)_(EN+RU+KR+TC)_231017.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IZ69A-ADT_IZ69C-ADT(Z690%20VALKYRIE%EF%BD%9CZ690A%20VALKYRIE)_(EN+RU+KR+TC)_260213.pdf"</code> |
| lga1700-000094 | board_size | 校订 | <code>"mATX\n226 x 195"</code> | <code>"mATX\n226 x 193"</code> |  |
| lga1700-000094 | cpu_power_connectors | 校订 | <code>"1x 8-pin"</code> | <code>"1x 4-pin"</code> |  |
| lga1700-000094 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000094 | manual_en | 校订 | <code>"First Edition Feb 2022 E19850"</code> | <code>"First Edition Feb 2022 E19850"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-R_D4/E19850_PRIME_H610M-R_D4_WEB.pdf?model=PRIME%20H610M-R%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-R_D4/E19850_PRIME_H610M-R_D4_WEB.pdf"</code> |
| lga1700-000094 | manual_zh_cn | 校订 | <code>"第一版 2022年2月 C19850"</code> | <code>"第一版 2022年2月 C19850"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-R_D4/C19850_PRIME_H610M-R_D4_UM_12P_WEB.pdf?model=PRIME%20H610M-R%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-R_D4/C19850_PRIME_H610M-R_D4_UM_12P_WEB.pdf"</code> |
| lga1700-000095 | board_size | 校订 | <code>"mATX\n226 x 195"</code> | <code>"mATX\n226 x 193"</code> |  |
| lga1700-000095 | cpu_power_connectors | 校订 | <code>"1x 8-pin"</code> | <code>"1x 4-pin"</code> |  |
| lga1700-000095 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000095 | manual_en | 校订 | <code>"First Edition Mar 2022 E19851"</code> | <code>"First Edition Mar 2022 E19851"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-F_D4/E19851_PRIME_H610M-F_D4_WEB.pdf?model=PRIME%20H610M-F%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-F_D4/E19851_PRIME_H610M-F_D4_WEB.pdf"</code> |
| lga1700-000095 | manual_zh_cn | 校订 | <code>"第一版 2022年3月 C19851"</code> | <code>"第一版 2022年3月 C19851"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-F_D4/C19851_PRIME_H610M-F_D4_UM_12P_WEB.pdf?model=PRIME%20H610M-F%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-F_D4/C19851_PRIME_H610M-F_D4_UM_12P_WEB.pdf"</code> |
| lga1700-000096 | cpu_power_connectors | 校订 | <code>"1x 8-pin"</code> | <code>"1x 4-pin"</code> |  |
| lga1700-000096 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000096 | manual_en | 校订 | <code>"First Edition July 2023 E22280"</code> | <code>"First Edition July 2023 E22280"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-R/E22280_PRIME_H610M-R_UM_WEB.pdf?model=PRIME%20H610M-R"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-R/E22280_PRIME_H610M-R_UM_WEB.pdf"</code> |
| lga1700-000096 | manual_zh_cn | 校订 | <code>"第一版 2023年7月 C22280"</code> | <code>"第一版 2023年7月 C22280"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-R/C22280_PRIME_H610M-R_UM_12P_WEB.pdf?model=PRIME%20H610M-R"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-R/C22280_PRIME_H610M-R_UM_12P_WEB.pdf"</code> |
| lga1700-000097 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000098 | board_size | 校订 | <code>"mATX\n228 x 198"</code> | <code>"mATX\n236 x 208"</code> |  |
| lga1700-000098 | manual_en | 校订 | <code>"240201"</code> | <code>"250821"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/IH61V-MDS(H610MHC-E)_(EN+RU+KR+TC)_240201.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IH61V-MDS(H610MHC-E)_(EN+RU+KR+TC)_250821.pdf"</code> |
| lga1700-000099 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000100 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000101 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000103 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000104 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000105 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000106 | manual_en | 校订 | <code>"First Edition Nov 2023 E22921"</code> | <code>"First Edition Nov 2023 E22921"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/B760M-AYW_WIFI/E22921_B760M-AYW_WIFI_UM_WEB.pdf?model=B760M-AYW%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/B760M-AYW_WIFI/E22921_B760M-AYW_WIFI_UM_WEB.pdf"</code> |
| lga1700-000106 | manual_zh_cn | 校订 | <code>"第一版 2023年6月 C22100"</code> | <code>"第一版 2023年6月 C22100"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/B760M-AYW_WIFI/C22100_B760M-AYW_WIFI_UM_12P_WEB.pdf?model=B760M-AYW%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/B760M-AYW_WIFI/C22100_B760M-AYW_WIFI_UM_12P_WEB.pdf"</code> |
| lga1700-000107 | manual_en | 校订 | <code>"First Edition Nov 2022 E21337"</code> | <code>"First Edition Nov 2022 E21337"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/Pro_B760M-C/E21337_Pro_B760M-C_UM_WEB.pdf?model=Pro%20B760M-C-CSM"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/Pro_B760M-C/E21337_Pro_B760M-C_UM_WEB.pdf"</code> |
| lga1700-000108 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)"</code> | <code>"M2_1 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)"</code> |  |
| lga1700-000108 | manual_zh_cn | 校订 | <code>"版本1.0 2023年9月"</code> | <code>"https://download.asrock.com/Manual/B760M-H2M.2_CN.pdf"</code> | 链接 <code>"https://download.asrock.com/Manual/B760M-HDVM.2%20D4_CN.pdf"</code> → 新值 |
| lga1700-000109 | manual_zh_cn | 校订 | <code>"第一版 2022年1月 C19827"</code> | <code>"第一版 2022年2月 C19827"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/Pro_B660M-C2_D4/C19827_Pro_B660M-C2_D4_UM_12P_WEB.pdf?model=Pro%20B660M-C2%20D4-CSM"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/Pro_B660M-C2_D4/C19827_Pro_B660M-C2_D4_UM_12P_WEB.pdf"</code> |
| lga1700-000109 | manual_en | 校订 | <code>"First Edition Jan 2022 E19827"</code> | <code>"First Edition Jan 2022 E19827"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/Pro_B660M-C2_D4/E19827_Pro_B660M-C2_D4_UM_WEB_020922.pdf?model=Pro%20B660M-C2%20D4-CSM"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/Pro_B660M-C2_D4/E19827_Pro_B660M-C2_D4_UM_WEB_020922.pdf"</code> |
| lga1700-000111 | pcb_layers | 补充 | <code>"TBD"</code> | <code>8</code> | pcb_layers <code>{"value":null,"status":"unknown"}</code> → <code>{"value":8,"status":"known"}</code> |
| lga1700-000112 | manual_zh_cn | 校订 | <code>"第一版 2022年6月 C22190"</code> | <code>"第一版 2023年6月 C22190"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/H610M-AYW_D4/C22190_H610M-AYW_D4_UM_12P_WEB.pdf?model=H610M-AYW%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/H610M-AYW_D4/C22190_H610M-AYW_D4_UM_12P_WEB.pdf"</code> |
| lga1700-000113 | ethernet | 校订 | <code>"LAN1:\nRealtek RTL8111H\n(1GbE)"</code> | <code>"LAN1:\nIntel (1GbE)"</code> |  |
| lga1700-000118 | memory_type | 校订 | <code>"DDR4"</code> | <code>"DDR5"</code> | memory <code>"DDR4"</code> → <code>"DDR5"</code> |
| lga1700-000119 | m2_layout | 校订 | <code>"M2_1 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)*\nBandwidth Shared:\n*在M2_1插槽内使用SATA M.2会使SATA3_0接口失效"</code> | <code>"M2_1 [by PCH]: PCIe3.0 x4 (32Gb) or SATA (6Gb)*\nBandwidth Shared:\n*在M2_1插槽内使用SATA M.2会使SATA3_0接口失效"</code> |  |
| lga1700-000124 | manual_en | 校订 | <code>"First Edition Nov 2022 E21314"</code> | <code>"First Edition Nov 2022 E21314"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z790M-PLUS/E21314_PRIME_Z790M-PLUS_UM_WEB.pdf?model=PRIME%20Z790M-PLUS"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z790M-PLUS/E21314_PRIME_Z790M-PLUS_UM_WEB.pdf"</code> |
| lga1700-000124 | manual_zh_cn | 校订 | <code>"第一版 2022年11月 C21314"</code> | <code>"第一版 2022年11月 C21314"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z790M-PLUS/C21314_PRIME_Z790M-PLUS_UM_WEB.pdf?model=PRIME%20Z790M-PLUS"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z790M-PLUS/C21314_PRIME_Z790M-PLUS_UM_WEB.pdf"</code> |
| lga1700-000125 | dimm_slots | 校订 | <code>4</code> | <code>2</code> | slots <code>"4"</code> → <code>"2"</code> |
| lga1700-000127 | pcie3_x1 | 校订 | <code>"2*\nopen"</code> | <code>"1*\nopen"</code> |  |
| lga1700-000127 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:------M2_2------\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_1)\nSlot 5:[PCIe 4.0 x16] (PCIEX4)\nSlot 6:------M2_3------\nSlot 7:[PCIe 3.0 x  1] (PCIEX1_2)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:------M2_2------\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_1)\nSlot 5:[PCIe 4.0 x16] (PCIEX4)\nSlot 6:------M2_3------\nSlot 7:[PCIe 3.0 x16] (PCIEX1_2)"</code> |  |
| lga1700-000127 | pcie_x16_bandwidth | 校订 | <code>"x16/x4"</code> | <code>"x16/x4/x1"</code> |  |
| lga1700-000127 | pcie_x16_count | 校订 | <code>"2x"</code> | <code>"3x"</code> | pcie_x16_count <code>{"value":2,"status":"known"}</code> → <code>{"value":3,"status":"known"}</code> |
| lga1700-000127 | pcie_x16_generations | 校订 | <code>"1:PCIe 5.0\n1:PCIe 4.0"</code> | <code>"1:PCIe 5.0\n1:PCIe 4.0\n1:PCIe 3.0"</code> |  |
| lga1700-000128 | manual_en | 校订 | <code>"Version V2 Jan 2022 E19859"</code> | <code>"Version V2 Jan 2022 E19859"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF%20GAMING%20B660M-PLUS%20WIFI/E19859_TUF_GAMING_B660M-PLUS_WIFI_UM_v2_WEB.pdf?model=TUF%20GAMING%20B660M-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF%20GAMING%20B660M-PLUS%20WIFI/E19859_TUF_GAMING_B660M-PLUS_WIFI_UM_v2_WEB.pdf"</code> |
| lga1700-000128 | manual_zh_cn | 校订 | <code>"第一版 2021年11月 C19476"</code> | <code>"第一版 2021年11月 C19476"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF%20GAMING%20B660M-PLUS%20WIFI/C19476_TUF_GAMING_B660M-PLUS_WIFI_UM_12P_WEB.pdf?model=TUF%20GAMING%20B660M-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF%20GAMING%20B660M-PLUS%20WIFI/C19476_TUF_GAMING_B660M-PLUS_WIFI_UM_12P_WEB.pdf"</code> |
| lga1700-000129 | pcie3_x1 | 校订 | <code>1</code> | <code>"-"</code> |  |
| lga1700-000129 | pcie4_x1 | 校订 | <code>"-"</code> | <code>1</code> |  |
| lga1700-000129 | pcie_layout | 校订 | <code>"Slot 1:[PCIe 4.0 x16] (PCIEX16)\nSlot 2:--------------------\nSlot 3:[PCIe 3.0 x  1] (PCIEX1) &#124; M2_2\nSlot 4:[PCIe 4.0 x16] (PCIEX4) "</code> | <code>"Slot 1:[PCIe 4.0 x16] (PCIEX16)\nSlot 2:--------------------\nSlot 3:[PCIe 4.0 x  1] (PCIEX1) &#124; M2_2\nSlot 4:[PCIe 4.0 x16] (PCIEX4) "</code> |  |
| lga1700-000129 | manual_en | 校订 | <code>"First Edition Feb 2023 E21678"</code> | <code>"First Edition Feb 2023 E21678"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760M-E_D4/E21678_TUF_GAMING_B760M-E_D4_UM_WEB.pdf?model=TUF%20GAMING%20B760M-E%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760M-E_D4/E21678_TUF_GAMING_B760M-E_D4_UM_WEB.pdf"</code> |
| lga1700-000129 | manual_zh_cn | 校订 | <code>"第一版 2023年2月 C21678"</code> | <code>"第一版 2023年2月 C21678"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760M-E_D4/C21678_TUF_GAMING_B760M-E_D4_UM_12P_WEB.pdf?model=TUF%20GAMING%20B760M-E%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760M-E_D4/C21678_TUF_GAMING_B760M-E_D4_UM_12P_WEB.pdf"</code> |
| lga1700-000130 | manual_en | 校订 | <code>"Version V3 Jan 2022 E19700"</code> | <code>"Version V3 Dec 2021 E19700"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF%20GAMING%20B660M-PLUS%20WIFI%20D4/E19700_TUF_GAMING_B660M-PLUS_WIFI_D4_UM_v3_WEB.pdf?model=TUF%20GAMING%20B660M-PLUS%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF%20GAMING%20B660M-PLUS%20WIFI%20D4/E19700_TUF_GAMING_B660M-PLUS_WIFI_D4_UM_v3_WEB.pdf"</code> |
| lga1700-000130 | manual_zh_cn | 校订 | <code>"第一版 2021年9月 C18759"</code> | <code>"第一版 2021年9月 C18759"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF%20GAMING%20B660M-PLUS%20WIFI%20D4/C18759_TUF_GAMING_B660M-PLUS_WIFI_D4_UM_12P_WEB.pdf?model=TUF%20GAMING%20B660M-PLUS%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF%20GAMING%20B660M-PLUS%20WIFI%20D4/C18759_TUF_GAMING_B660M-PLUS_WIFI_D4_UM_12P_WEB.pdf"</code> |
| lga1700-000131 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x2 (32Gb)"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x2 (32Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)"</code> |  |
| lga1700-000132 | manual_zh_cn | 校订 | <code>"第一版 2022年9月 C21165"</code> | <code>"第二版 2022年9月 C21165"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20Z790M-PLUS%20D4/C21165_PRIME_Z790M-PLUS_D4_UM_v2_WEB.pdf?model=PRIME%20Z790M-PLUS%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20Z790M-PLUS%20D4/C21165_PRIME_Z790M-PLUS_D4_UM_v2_WEB.pdf"</code> |
| lga1700-000132 | manual_en | 校订 | <code>"Version V2 Sep 2022 E21165"</code> | <code>"Version V2 Sep 2022 E21165"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20Z790M-PLUS%20D4/E21165_PRIME_Z790M-PLUS_D4_UM_V2_WEB.pdf?model=PRIME%20Z790M-PLUS%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20Z790M-PLUS%20D4/E21165_PRIME_Z790M-PLUS_D4_UM_V2_WEB.pdf"</code> |
| lga1700-000133 | manual_en | 校订 | <code>"First Edition Aug 2021 E18711"</code> | <code>"First Edition Aug 2021 E18711"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z690M-PLUS_D4/E18711_PRIME_Z690M-PLUS_D4_UM_WEB.pdf?model=PRIME%20Z690M-PLUS%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z690M-PLUS_D4/E18711_PRIME_Z690M-PLUS_D4_UM_WEB.pdf"</code> |
| lga1700-000133 | manual_zh_cn | 校订 | <code>"第一版 2021年8月 C18711"</code> | <code>"第一版 2021年8月 C18711"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z690M-PLUS_D4/C18711_PRIME_Z690M-PLUS_D4_UM_WEB.PDF?model=PRIME%20Z690M-PLUS%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z690M-PLUS_D4/C18711_PRIME_Z690M-PLUS_D4_UM_WEB.PDF"</code> |
| lga1700-000134 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000134 | manual_en | 校订 | <code>"First Edition Feb 2023 E21665"</code> | <code>"First Edition Feb 2023 E21665"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760M-A/E21665_PRIME_B760M-A_UM_WEB.pdf?model=PRIME%20B760M-A"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760M-A/E21665_PRIME_B760M-A_UM_WEB.pdf"</code> |
| lga1700-000134 | manual_zh_cn | 校订 | <code>"第一版 2023年2月 C21665"</code> | <code>"第一版 2023年2月 C21665"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760M-A/C21665_PRIME_B760M-A_UM_12P_WEB.pdf?model=PRIME%20B760M-A"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760M-A/C21665_PRIME_B760M-A_UM_12P_WEB.pdf"</code> |
| lga1700-000135 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000136 | fan_headers | 校订 | <code>"3x"</code> | <code>"2x"</code> |  |
| lga1700-000136 | rgb_12v | 校订 | <code>"X"</code> | <code>1</code> |  |
| lga1700-000136 | rgb_5v | 校订 | <code>3</code> | <code>2</code> |  |
| lga1700-000136 | manual_zh_cn | 校订 | <code>"第一版 2022年12月 C21411"</code> | <code>"第一版 2022年12月 C21411"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/B760M-AYW_WIFI_D4/C21411_B760M-AYW_WIFI_D4_UM_12P_WEB.pdf?model=B760M-AYW%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/B760M-AYW_WIFI_D4/C21411_B760M-AYW_WIFI_D4_UM_12P_WEB.pdf"</code> |
| lga1700-000137 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000137 | manual_en | 校订 | <code>"First Edition Apr 2023 E21845"</code> | <code>"First Edition Apr 2023 E21845"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760M-K/E21845_PRIME_B760M-K_UM_WEB.pdf?model=PRIME%20B760M-K"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760M-K/E21845_PRIME_B760M-K_UM_WEB.pdf"</code> |
| lga1700-000137 | manual_zh_cn | 校订 | <code>"第一版 2023年4月 C21845"</code> | <code>"第一版 2023年4月 C21845"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760M-K/C21845_PRIME_B760M-K_12P_WEB.pdf?model=PRIME%20B760M-K"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760M-K/C21845_PRIME_B760M-K_12P_WEB.pdf"</code> |
| lga1700-000138 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000138 | manual_en | 校订 | <code>"First Edition Apr 2023 E21895"</code> | <code>"First Edition Apr 2023 E21895"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/EX-B760M-V5/E21895_EX-B760M-V5_UM_WEB.pdf?model=EX-B760M-V5"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/EX-B760M-V5/E21895_EX-B760M-V5_UM_WEB.pdf"</code> |
| lga1700-000139 | rear_usb_a_480m | 校订 | <code>4</code> | <code>2</code> |  |
| lga1700-000139 | rear_usb_total | 校订 | <code>"8A"</code> | <code>"6A"</code> | rear_usb_total <code>{"a":8,"c":0}</code> → <code>{"a":6,"c":0}</code> |
| lga1700-000139 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000139 | manual_zh_cn | 校订 | <code>"第一版 2023年4月 C21919"</code> | <code>"第一版 2023年4月 C21919"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/B760M-T/C21919_B760M-T_UM_12P_WEB.pdf?model=B760M-T"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/B760M-T/C21919_B760M-T_UM_12P_WEB.pdf"</code> |
| lga1700-000140 | manual_zh_cn | 校订 | <code>"第一版 2023年4月 C21915"</code> | <code>"第一版 2023年4月 C21915"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/B760M-P/C21915_B760M-P_UM_12P_WEB.pdf?model=B760M-P"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/B760M-P/C21915_B760M-P_UM_12P_WEB.pdf"</code> |
| lga1700-000141 | manual_zh_cn | 校订 | <code>"第一版 2022年11月 C21318"</code> | <code>"第一版 2022年10月 C21318"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/B760M-P_D4/C21318_B760M-P_D4_UM_12P_WEB.pdf?model=B760M-P%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/B760M-P_D4/C21318_B760M-P_D4_UM_12P_WEB.pdf"</code> |
| lga1700-000144 | rear_usb_c | 校订 | <code>"1x10G"</code> | <code>"1x  5G"</code> |  |
| lga1700-000145 | rear_usb_c | 校订 | <code>"1x10G"</code> | <code>"1x  5G"</code> |  |
| lga1700-000146 | ethernet | 校订 | <code>"LAN1:\nIntel I225-V \n(2.5GbE)"</code> | <code>"Intel 2.5GbE (红色)\nIntel 1GbE (黑色)"</code> |  |
| lga1700-000147 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000148 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000149 | pcie3_x1 | 校订 | <code>1</code> | <code>2</code> |  |
| lga1700-000149 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000150 | pcie3_x1 | 校订 | <code>1</code> | <code>2</code> |  |
| lga1700-000150 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000151 | pcie3_x1 | 校订 | <code>1</code> | <code>2</code> |  |
| lga1700-000151 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000152 | board_size | 校订 | <code>"mATX\n244 x 225"</code> | <code>"mATX\n230 x 215"</code> |  |
| lga1700-000152 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000153 | board_size | 校订 | <code>"mATX\n244 x 225"</code> | <code>"mATX\n230 x 215"</code> |  |
| lga1700-000153 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000154 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000155 | pcie3_x1 | 校订 | <code>1</code> | <code>2</code> |  |
| lga1700-000155 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000156 | board_size | 校订 | <code>"mATX\n244 x 225"</code> | <code>"mATX\n230 x 215"</code> |  |
| lga1700-000156 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000157 | board_size | 校订 | <code>"mATX\n244 x 225"</code> | <code>"mATX\n230 x 215"</code> |  |
| lga1700-000157 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000159 | pcie3_x1 | 校订 | <code>1</code> | <code>2</code> |  |
| lga1700-000159 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000160 | pcie3_x1 | 校订 | <code>1</code> | <code>2</code> |  |
| lga1700-000160 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000161 | board_size | 校订 | <code>"mATX\n244 x 225"</code> | <code>"mATX\n230 x 215"</code> |  |
| lga1700-000161 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000162 | pcie3_x1 | 校订 | <code>1</code> | <code>2</code> |  |
| lga1700-000162 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000163 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000165 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000167 | pcie3_x1 | 校订 | <code>1</code> | <code>2</code> |  |
| lga1700-000167 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000168 | rear_usb_c | 校订 | <code>"1x10G"</code> | <code>"1x  5G"</code> |  |
| lga1700-000170 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000170 | manual_en | 校订 | <code>"231108"</code> | <code>"250912"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/IH61U-MDS(H610MHP%202.0)_(EN+RU+KR+TC)_231108.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IH61U-MDS(H610MHP%202.0)_(EN+RU+KR+TC)_250912.pdf"</code> |
| lga1700-000171 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000171 | manual_en | 校订 | <code>"231017"</code> | <code>"250912"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/H610MX-E%EF%BD%9CH610MX%EF%BD%9CH610MH-E%EF%BD%9CH610MH%EF%BD%9CH610MHP%EF%BD%9CH610MHC%EF%BD%9CH610MX2-E%EF%BD%9CH610MH2%EF%BD%9CH610MHP2_(EN+RU+KR+TC)_231017.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/H610MX-E%EF%BD%9CH610MX%EF%BD%9CH610MH-E%EF%BD%9CH610MH%EF%BD%9CH610MHP%EF%BD%9CH610MHC%EF%BD%9CH610MX2-E%EF%BD%9CH610MH2%EF%BD%9CH610MHP2_(EN+RU+KR+TC)_250912.pdf"</code> |
| lga1700-000172 | manual_zh_cn | 校订 | <code>"第一版 2022年1月 C19969"</code> | <code>"第一版 2022年1月 C19699"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/Pro%20H610M-C%20D4/C19699_Pro_H610M-C_D4_UM_12P_WEB.pdf?model=Pro%20H610M-C%20D4-CSM"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/Pro%20H610M-C%20D4/C19699_Pro_H610M-C_D4_UM_12P_WEB.pdf"</code> |
| lga1700-000172 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000172 | manual_en | 校订 | <code>"Version V2 Feb 2022 E19939"</code> | <code>"Version V2 Feb 2022 E19939"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/Pro_H610M-C_D4/E19939_Pro_H610M-C_D4_UM_V2_WEB.pdf?model=Pro%20H610M-C%20D4-CSM"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/Pro_H610M-C_D4/E19939_Pro_H610M-C_D4_UM_V2_WEB.pdf"</code> |
| lga1700-000174 | manual_en | 校订 | <code>"Version V3 Jan 2022 E19794"</code> | <code>"Version V3 Jan 2022 E19794"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20H670-PLUS%20D4/E19794_PRIME_H670-PLUS_D4_UM_v3_WEB.pdf?model=PRIME%20H670-PLUS%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20H670-PLUS%20D4/E19794_PRIME_H670-PLUS_D4_UM_v3_WEB.pdf"</code> |
| lga1700-000174 | manual_zh_cn | 校订 | <code>"第二版 2021年9月 C19363"</code> | <code>"第二版 2021年9月 C19363"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20H670-PLUS%20D4/C19363_PRIME_H670-PLUS_D4_UM_V2_12P_WEB.pdf?model=PRIME%20H670-PLUS%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20H670-PLUS%20D4/C19363_PRIME_H670-PLUS_D4_UM_V2_12P_WEB.pdf"</code> |
| lga1700-000175 | manual_en | 校订 | <code>"First Edition Nov 2021 E19124"</code> | <code>"First Edition Nov 2021 E19433"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20H610M-K%20D4/E19433_PRIME_H610M-K_D4_UM_WEB.pdf?model=PRIME%20H610M-K%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20H610M-K%20D4/E19433_PRIME_H610M-K_D4_UM_WEB.pdf"</code> |
| lga1700-000175 | manual_zh_cn | 校订 | <code>"第一版 2021年11月 C19124"</code> | <code>"第一版 2021年11月 C19433"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20H610M-K%20D4/C19433_PRIME_H610M-K_D4_UM_12P_WEB.pdf?model=PRIME%20H610M-K%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20H610M-K%20D4/C19433_PRIME_H610M-K_D4_UM_12P_WEB.pdf"</code> |
| lga1700-000175 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000176 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000176 | manual_en | 校订 | <code>"First Edition Oct 2021 E19123"</code> | <code>"First Edition Oct 2021 E19123"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20H610M-E%20D4/E19123_PRIME_H610M-E_D4_UM_WEB.pdf?model=PRIME%20H610M-E%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20H610M-E%20D4/E19123_PRIME_H610M-E_D4_UM_WEB.pdf"</code> |
| lga1700-000176 | manual_zh_cn | 校订 | <code>"第一版 2021年10月 C19123"</code> | <code>"第一版 2021年10月 C19123"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20H610M-E%20D4/C19123_PRIME_H610M-E_D4_UM_12P_WEB.pdf?model=PRIME%20H610M-E%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20H610M-E%20D4/C19123_PRIME_H610M-E_D4_UM_12P_WEB.pdf"</code> |
| lga1700-000177 | manual_en | 校订 | <code>"First Edition Nov 2021 E19058"</code> | <code>"First Edition Oct 2021 E19058"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20H610M-D%20D4/E19058_PRIME_H610M-D_D4_UM_WEB.pdf?model=PRIME%20H610M-D%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20H610M-D%20D4/E19058_PRIME_H610M-D_D4_UM_WEB.pdf"</code> |
| lga1700-000177 | manual_zh_cn | 校订 | <code>"第一版 2021年11月 C19058"</code> | <code>"第一版 2021年10月 C19058"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20H610M-D%20D4/C19058_PRIME_H610M-D_D4_UM_12P_WEB.pdf?model=PRIME%20H610M-D%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20H610M-D%20D4/C19058_PRIME_H610M-D_D4_UM_12P_WEB.pdf"</code> |
| lga1700-000177 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000179 | manual_en | 校订 | <code>"First Edition Sep 2021 E19122"</code> | <code>"First Edition Sep 2021 E19122"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20H610M-A%20D4/E19122_PRIME_H610M-A_D4_UM_WEB.pdf?model=PRIME%20H610M-A%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20H610M-A%20D4/E19122_PRIME_H610M-A_D4_UM_WEB.pdf"</code> |
| lga1700-000179 | manual_zh_cn | 校订 | <code>"第一版 2021年9月 C19122"</code> | <code>"第一版 2021年9月 C19122"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20H610M-A%20D4/C19122_PRIME_H610M-A_D4_UM_12P_WEB.pdf?model=PRIME%20H610M-A%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20H610M-A%20D4/C19122_PRIME_H610M-A_D4_UM_12P_WEB.pdf"</code> |
| lga1700-000180 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000180 | manual_zh_cn | 校订 | <code>"第一版 2023年11月 C22714"</code> | <code>"第一版 2023年11月 C22714"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760M-R_D4/C22714_PRIME_B760M-R_D4_UM_WEB.pdf?model=PRIME%20B760M-R%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760M-R_D4/C22714_PRIME_B760M-R_D4_UM_WEB.pdf"</code> |
| lga1700-000180 | manual_en | 校订 | <code>"First Edition Oct 2023 E22714"</code> | <code>"Revised Edition v2 Mar 2024 E23554"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760M-R_D4/E22714_PRIME_B760M-R_D4_UM_WEB.pdf?model=PRIME%20B760M-R%20D4"</code> → <code>"https://dlcdnets.asus.com/pub/ASUS/mb/LGA1700/PRIME_B760M-R_D4/E23554_PRIME_B760M-R_D4_UM_v2_WEB.pdf"</code> |
| lga1700-000181 | fan_headers | 校订 | <code>"3x"</code> | <code>"2x"</code> |  |
| lga1700-000181 | manual_zh_cn | 校订 | <code>"第一版 2022年11月 C21253"</code> | <code>"第一版 2022年10月 C21253"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760M-K_D4/C21253_PRIME_B760M-K_D4_UM_12P_WEB.pdf?model=PRIME%20B760M-K%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760M-K_D4/C21253_PRIME_B760M-K_D4_UM_12P_WEB.pdf"</code> |
| lga1700-000181 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000181 | manual_en | 校订 | <code>"First Edition Nov 2022 E21253"</code> | <code>"First Edition Nov 2022 E21253"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760M-K_D4/E21253_PRIME_B760M-K_D4_UM_WEB.pdf?model=PRIME%20B760M-K%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760M-K_D4/E21253_PRIME_B760M-K_D4_UM_WEB.pdf"</code> |
| lga1700-000182 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000183 | manual_en | 校订 | <code>"First Edition Oct 2022 E21502"</code> | <code>"First Edition Oct 2022 E21052"</code> |  |
| lga1700-000183 | manual_zh_cn | 校订 | <code>"第一版 2022年10月 C21502"</code> | <code>"第一版 2022年10月 C21052"</code> |  |
| lga1700-000184 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000184 | manual_en | 校订 | <code>"First Edition Oct 2021 E19200"</code> | <code>"First Edition Oct 2021 E19200"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20B660M-K%20D4/E19200_PRIME_B660M-K_D4_UM_WEB.PDF?model=PRIME%20B660M-K%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20B660M-K%20D4/E19200_PRIME_B660M-K_D4_UM_WEB.PDF"</code> |
| lga1700-000185 | manual_en | 校订 | <code>"Version V2 Feb 2022 E19950"</code> | <code>"Version V2 Feb 2022 E19950"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20B660M-A%20WIFI%20D4/E19950_PRIME_B660M-A_WIFI_D4_UM_V2_WEB.pdf?model=PRIME%20B660M-A%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20B660M-A%20WIFI%20D4/E19950_PRIME_B660M-A_WIFI_D4_UM_V2_WEB.pdf"</code> |
| lga1700-000185 | manual_zh_cn | 校订 | <code>"第一版 2021年10月 C19286"</code> | <code>"第一版 2021年10月 C19286"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20B660M-A%20WIFI%20D4/C19286_PRIME_B660M-A_WIFI_D4_UM_12P_WEB.pdf?model=PRIME%20B660M-A%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20B660M-A%20WIFI%20D4/C19286_PRIME_B660M-A_WIFI_D4_UM_12P_WEB.pdf"</code> |
| lga1700-000186 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000186 | manual_en | 校订 | <code>"First Edition Sep 2021 E19186"</code> | <code>"First Edition Sep 2021 E19186"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20B660M-A%20D4/E19186_PRIME_B660M-A_D4_UM_WEB.pdf?model=PRIME%20B660M-A%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20B660M-A%20D4/E19186_PRIME_B660M-A_D4_UM_WEB.pdf"</code> |
| lga1700-000186 | manual_zh_cn | 校订 | <code>"第一版 2021年9月 C19186"</code> | <code>"第一版 2021年9月 C19186"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20B660M-A%20D4/C19186_PRIME_B660M-A_D4_UM_12P_WEB_0924.pdf?model=PRIME%20B660M-A%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20B660M-A%20D4/C19186_PRIME_B660M-A_D4_UM_12P_WEB_0924.pdf"</code> |
| lga1700-000187 | manual_en | 校订 | <code>"Version V2 Jan 2022 E19795"</code> | <code>"Version V2 Jan 2022 E19795"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20B660-PLUS%20D4/E19795_PRIME_B660-PLUS_D4_UM_v2_WEB.pdf?model=PRIME%20B660-PLUS%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20B660-PLUS%20D4/E19795_PRIME_B660-PLUS_D4_UM_v2_WEB.pdf"</code> |
| lga1700-000187 | manual_zh_cn | 校订 | <code>"第一版 2021年10月 C18757"</code> | <code>"第一版 2021年10月 C18757"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20B660-PLUS%20D4/C18757_PRIME_B660-PLUS_D4_UM_12P_WEB.pdf?model=PRIME%20B660-PLUS%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20B660-PLUS%20D4/C18757_PRIME_B660-PLUS_D4_UM_12P_WEB.pdf"</code> |
| lga1700-000188 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000188 | manual_en | 校订 | <code>"First Edition Nov 2021 E19506"</code> | <code>"First Edition Nov 2021 E19506"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/EX-H610M-V3%20D4/E19506_EX-H610M-V3_D4_WEB.pdf?model=EX-H610M-V3%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/EX-H610M-V3%20D4/E19506_EX-H610M-V3_D4_WEB.pdf"</code> |
| lga1700-000188 | manual_zh_cn | 校订 | <code>"第一版 2021年11月 C19506"</code> | <code>"第一版 2021年11月 C19506"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/EX-H610M-V3%20D4/C19506_EX-H610M-V3_D4_UM_2pages_WEB.pdf?model=EX-H610M-V3%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/EX-H610M-V3%20D4/C19506_EX-H610M-V3_D4_UM_2pages_WEB.pdf"</code> |
| lga1700-000189 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000190 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000190 | manual_en | 校订 | <code>"First Edition Apr 2022 E20061"</code> | <code>"First Edition Apr 2022 E20061"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/EX-B660M-V5_PRO_D4/E20061_EX-B660M-V5_PRO_D4_UM_WEB.pdf?model=EX-B660M-V5%20PRO%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/EX-B660M-V5_PRO_D4/E20061_EX-B660M-V5_PRO_D4_UM_WEB.pdf"</code> |
| lga1700-000191 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000191 | manual_en | 校订 | <code>"First Edition Oct 2021 E19257"</code> | <code>"First Edition Oct 2021 E19257"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/EX-B660M-V5_D4/E19257_EX-B660M-V5_D4_UM_WEB.pdf?model=EX-B660M-V5%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/EX-B660M-V5_D4/E19257_EX-B660M-V5_D4_UM_WEB.pdf"</code> |
| lga1700-000192 | fan_headers | 校订 | <code>"3x"</code> | <code>"2x"</code> |  |
| lga1700-000192 | product_page | 校订 | <code>"ASUS B760M-T D4"</code> | <code>"https://www.asus.com.cn/motherboards-components/motherboards/others/b760m-t-d4/"</code> | 链接 <code>"https://www.asus.com.cn/motherboards-components/motherboards/othhttps:/www.asus.com.cn/motherboards-components/motherboards/others/b760m-t-d4/ers/b760m-t/"</code> → 新值 |
| lga1700-000192 | rear_usb_a_480m | 校订 | <code>4</code> | <code>2</code> |  |
| lga1700-000192 | rear_usb_total | 校订 | <code>"8A"</code> | <code>"6A"</code> | rear_usb_total <code>{"a":8,"c":0}</code> → <code>{"a":6,"c":0}</code> |
| lga1700-000192 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000192 | manual_zh_cn | 校订 | <code>"第一版 2022年11月 C21460"</code> | <code>"第一版 2022年11月 C21460"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/B760M-T_D4/C21460_B760M-T_D4_UM_12P_WEB.pdf?model=B760M-T%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/B760M-T_D4/C21460_B760M-T_D4_UM_12P_WEB.pdf"</code> |
| lga1700-000193 | fan_headers | 校订 | <code>"4x"</code> | <code>"2x"</code> |  |
| lga1700-000193 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000193 | manual_zh_cn | 校订 | <code>"第一版 2021年10月 C19273"</code> | <code>"第一版 2021年10月 C19273"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/B660M-T%20D4/C19273_B660M-T_D4_UM_12P_WEB.PDF?model=B660M-T%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/B660M-T%20D4/C19273_B660M-T_D4_UM_12P_WEB.PDF"</code> |
| lga1700-000194 | manual_zh_cn | 校订 | <code>"第一版 2021年10月 C19272"</code> | <code>"第一版 2021年10月 C19272"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/B660M-P%20D4/C19272_B660M-P_UM_12P_WEB_1012.pdf?model=B660M-P%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/B660M-P%20D4/C19272_B660M-P_UM_12P_WEB_1012.pdf"</code> |
| lga1700-000195 | manual_zh_cn | 校订 | <code>"第一版 2021年10月 C19274"</code> | <code>"第一版 2021年10月 C19274"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/B660M-N%20D4/C19274_B660M-N_D4_UM_12P_WEB_1013.pdf?model=B660M-N%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/B660M-N%20D4/C19274_B660M-N_D4_UM_12P_WEB_1013.pdf"</code> |
| lga1700-000196 | manual_en | 校订 | <code>"First Edition July 2023 E22144"</code> | <code>"First Edition July 2023 E22144"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-A_WIFI/E22144_PRIME_H610M-A_WIFI_UM_WEB.pdf?model=PRIME%20H610M-A%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-A_WIFI/E22144_PRIME_H610M-A_WIFI_UM_WEB.pdf"</code> |
| lga1700-000196 | manual_zh_cn | 校订 | <code>"第一版 2023年7月 C22144"</code> | <code>"第一版 2023年7月 C22144"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-A_WIFI/C22144_PRIME_H610M-A_WIFI_UM_WEB_0808.pdf?model=PRIME%20H610M-A%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-A_WIFI/C22144_PRIME_H610M-A_WIFI_UM_WEB_0808.pdf"</code> |
| lga1700-000197 | rgb_5v | 校订 | <code>"X"</code> | <code>3</code> |  |
| lga1700-000197 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000197 | manual_en | 校订 | <code>"First Edition May 2023 E21966"</code> | <code>"First Edition May 2023 E21966"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-E/E21966_PRIME_H610M-E_UM_WEB.pdf?model=PRIME%20H610M-E"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-E/E21966_PRIME_H610M-E_UM_WEB.pdf"</code> |
| lga1700-000197 | manual_zh_cn | 校订 | <code>"第一版 2023年5月 C21966"</code> | <code>"第一版 2023年5月 C21966"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-E/C21966_PRIME_H610M-E_UM_WEB.pdf?model=PRIME%20H610M-E"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-E/C21966_PRIME_H610M-E_UM_WEB.pdf"</code> |
| lga1700-000198 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000198 | manual_en | 校订 | <code>"First Edition Aug 2023 E22216"</code> | <code>"First Edition Aug 2023 E22216"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-K_ARGB/E22216_PRIME_H610M-K_ARGB_UM_WEB.pdf?model=PRIME%20H610M-K%20ARGB"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-K_ARGB/E22216_PRIME_H610M-K_ARGB_UM_WEB.pdf"</code> |
| lga1700-000198 | manual_zh_cn | 校订 | <code>"第一版 2023年8月 C22216"</code> | <code>"第一版 2023年8月 C22216"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-K_ARGB/C22216_PRIME_H610M-K_ARGB_UM_12P_WEB.pdf?model=PRIME%20H610M-K%20ARGB"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-K_ARGB/C22216_PRIME_H610M-K_ARGB_UM_12P_WEB.pdf"</code> |
| lga1700-000199 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000199 | manual_en | 校订 | <code>"First Edition Aug 2023 E22451"</code> | <code>"First Edition Aug 2023 E22451"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-D/E22451_PRIME_H610M-D_UM_WEB.pdf?model=PRIME%20H610M-D"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-D/E22451_PRIME_H610M-D_UM_WEB.pdf"</code> |
| lga1700-000199 | manual_zh_cn | 校订 | <code>"第一版 2023年8月 C22451"</code> | <code>"第一版 2023年8月 C22451"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-D/C22451_PRIME_H610M-D_UM_WEB.pdf?model=PRIME%20H610M-D"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_H610M-D/C22451_PRIME_H610M-D_UM_WEB.pdf"</code> |
| lga1700-000200 | product_page | 校订 | <code>"ASUS Pro H610M-C-CSM"</code> | <code>"https://www.asus.com/motherboards-components/motherboards/csm/pro-h610m-c-csm/"</code> | 链接 <code>"https://www.asus.com.cn/motherboards-components/motherboards/business/pro-h610m-c-d4-csm/"</code> → 新值 |
| lga1700-000200 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000200 | manual_en | 校订 | <code>"Version V2 Feb 2022 E19938"</code> | <code>"Version V2 Feb 2022 E19938"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/Pro_H610M-C/E19938_Pro_H610M-C_UM_V2_WEB.pdf?model=Pro%20H610M-C-CSM"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/Pro_H610M-C/E19938_Pro_H610M-C_UM_V2_WEB.pdf"</code> |
| lga1700-000200 | manual_zh_cn | 校订 | <code>"第一版 2022年1月 C19647"</code> | <code>"第一版 2022年1月 C19647"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/Pro_H610M-C/C19647_Pro_H610M-C_UM_12P_WEB.pdf?model=Pro%20H610M-C-CSM"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/Pro_H610M-C/C19647_Pro_H610M-C_UM_12P_WEB.pdf"</code> |
| lga1700-000203 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000204 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000205 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000206 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000207 | product_page | 校订 | <code>"NZXT N7 Z690"</code> | <code>"NZXT N7 Z690"</code> | 链接 <code>"https://nzxt.com/product/n7-z690"</code> → <code>"https://support.nzxt.com/hc/en-us/articles/37693508967323-N7-Z690-Specs"</code> |
| lga1700-000207 | manual_en | 校订 | <code>"Version 1.2 Jan 2022"</code> | <code>"Version 1.2 Jan 2022"</code> | 链接 <code>"https://www.datocms-assets.com/34299/1654053397-motherboards_n7_z690_digital-manual_en_2201.pdf"</code> → <code>"https://cdn-g.nzxt.com/dl/1654053397-motherboards_n7_z690_digital-manual_en_2201.pdf"</code> |
| lga1700-000207 | manual_zh_cn | 校订 | <code>"第二版 2022年1月"</code> | <code>"版本1.2 2022年1月"</code> | 链接 <code>"https://www.datocms-assets.com/34299/1654053570-motherboards_n7_z690_digital-manual_sc_2201.pdf"</code> → <code>"https://cdn-g.nzxt.com/dl/1654053570-motherboards_n7_z690_digital-manual_sc_2201.pdf"</code> |
| lga1700-000211 | manual_en | 校订 | <code>"First Edition June 2023 E22107"</code> | <code>"First Edition June 2023 E22107"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ProArt_B760-CREATOR_WIFI/E22107_ProArt_B760-CREATOR_WIFI_UM_WEB.pdf?model=ProArt%20B760-CREATOR%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ProArt_B760-CREATOR_WIFI/E22107_ProArt_B760-CREATOR_WIFI_UM_WEB.pdf"</code> |
| lga1700-000211 | manual_zh_cn | 校订 | <code>"第一版 2023年6月 C22107"</code> | <code>"第一版 2023年6月 C22107"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ProArt_B760-CREATOR_WIFI/C22107_ProArt_B760-CREATOR_WIFI_UM_WEB.pdf?model=ProArt%20B760-CREATOR%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ProArt_B760-CREATOR_WIFI/C22107_ProArt_B760-CREATOR_WIFI_UM_WEB.pdf"</code> |
| lga1700-000212 | manual_en | 校订 | <code>"First Edition Mar 2023 E21817"</code> | <code>"First Edition Mar 2023 E21817"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ProArt_B760-CREATOR/E21817_ProArt_B760-CREATOR_UM_WEB.pdf?model=ProArt%20B760-CREATOR"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ProArt_B760-CREATOR/E21817_ProArt_B760-CREATOR_UM_WEB.pdf"</code> |
| lga1700-000212 | manual_zh_cn | 校订 | <code>"第一版 2023年3月 C21817"</code> | <code>"第一版 2023年3月 C21817"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ProArt_B760-CREATOR/C21817_ProArt_B760-CREATOR_UM_WEB.pdf?model=ProArt%20B760-CREATOR"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ProArt_B760-CREATOR/C21817_ProArt_B760-CREATOR_UM_WEB.pdf"</code> |
| lga1700-000213 | manual_en | 校订 | <code>"First Edition Jan 2023 E21513"</code> | <code>"First Edition Jan 2023 E21513"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760-PLUS_WIFI/E21513_TUF_GAMING_B760-PLUS_WIFI_UM_WEB.pdf?model=TUF%20GAMING%20B760-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760-PLUS_WIFI/E21513_TUF_GAMING_B760-PLUS_WIFI_UM_WEB.pdf"</code> |
| lga1700-000213 | manual_zh_cn | 校订 | <code>"第一版 2023年1月 C21513"</code> | <code>"第一版 2023年1月 C21513"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760-PLUS_WIFI/C21513_TUF_GAMING_B760-PLUS_WIFI_UM_12P_update_WEB.pdf?model=TUF%20GAMING%20B760-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760-PLUS_WIFI/C21513_TUF_GAMING_B760-PLUS_WIFI_UM_12P_update_WEB.pdf"</code> |
| lga1700-000214 | manual_zh_cn | 校订 | <code>"第一版 2023年8月 C22228"</code> | <code>"第一版 2023年8月 C22226"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TX_GAMING_B760-BTF_WIFI/C22226_TX_GAMING_B760M_BTF_WIFI_UM_12P_WEB.pdf?model=TX%20GAMING%20B760-BTF%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TX_GAMING_B760-BTF_WIFI/C22226_TX_GAMING_B760M_BTF_WIFI_UM_12P_WEB.pdf"</code> |
| lga1700-000215 | audio_jacks | 校订 | <code>"3x"</code> | <code>"5x"</code> |  |
| lga1700-000215 | manual_zh_cn | 校订 | <code>"第一版 2023年11月 C22905"</code> | <code>"第一版 2024年1月 C22905"</code> |  |
| lga1700-000215 | spdif | 校订 | <code>"X"</code> | <code>1</code> |  |
| lga1700-000216 | audio_codec_dac | 校订 | <code>"SupermeFX\nS1220A\nwith\nSAVITECH\nSV3H712 AMP"</code> | <code>"SupremeFX\nS1220A\nwith\nSAVITECH\nSV3H712 AMP"</code> |  |
| lga1700-000216 | manual_zh_cn | 校订 | <code>"第一版 2023年2月 C21538"</code> | <code>"第一版 2023年3月 C21538"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B760-G_GAMING_WIFI/C21538_ROG_STRIX_B760-G_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B760-G%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B760-G_GAMING_WIFI/C21538_ROG_STRIX_B760-G_GAMING_WIFI_UM_WEB.pdf"</code> |
| lga1700-000216 | manual_en | 校订 | <code>"First Edition Feb 2023 E21538"</code> | <code>"First Edition Feb 2023 E21538"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B760-G_GAMING_WIFI/E21538_ROG_STRIX_B760-G_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B760-G%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B760-G_GAMING_WIFI/E21538_ROG_STRIX_B760-G_GAMING_WIFI_UM_WEB.pdf"</code> |
| lga1700-000217 | manual_en | 校订 | <code>"First Edition Feb 2023 E21633"</code> | <code>"First Edition Feb 2023 E21633"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760M-PLUS_WIFI/E21633_TUF_GAMING_B760M-PLUS_WIFI_UM_WEB.pdf?model=TUF%20GAMING%20B760M-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760M-PLUS_WIFI/E21633_TUF_GAMING_B760M-PLUS_WIFI_UM_WEB.pdf"</code> |
| lga1700-000217 | manual_zh_cn | 校订 | <code>"第一版 2023年2月 C21633"</code> | <code>"第一版 2023年2月 C21633"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760M-PLUS_WIFI/C21633_TUF_GAMING_B760M-PLUS_WIFI_UM_12P_WEB.pdf?model=TUF%20GAMING%20B760M-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760M-PLUS_WIFI/C21633_TUF_GAMING_B760M-PLUS_WIFI_UM_12P_WEB.pdf"</code> |
| lga1700-000218 | cpu_power_connectors | 校订 | <code>"1x 8-pin\n1x 4-pin"</code> | <code>"2x 8-pin"</code> |  |
| lga1700-000218 | manual_zh_cn | 校订 | <code>"第一版 2023年3月 C21825"</code> | <code>"第一版 2023年3月 C21825"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TX_GAMING_B760M_WIFI/C21825_TX_GAMING_B760M_WIFI_UM_12P_WEB.pdf?model=TX%20GAMING%20B760M%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TX_GAMING_B760M_WIFI/C21825_TX_GAMING_B760M_WIFI_UM_12P_WEB.pdf"</code> |
| lga1700-000219 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (32Gb)* *\nBandwidth Shared:\n*使用M2_3会使PCIEX4插槽失效\n*M2_3 is on the back of motherboard"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)* *\nBandwidth Shared:\n*使用M2_3会使PCIEX4插槽失效\n*M2_3 is on the back of motherboard"</code> |  |
| lga1700-000219 | manual_zh_cn | 校订 | <code>"第一版 2023年8月 C22298"</code> | <code>"第一版 2023年7月 C22298"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760M-BTF_WIFI/C22298_TUF_GAMING_B760M-BTF_WIFI_UM_12P_WEB.pdf?model=TUF%20GAMING%20B760M-BTF%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760M-BTF_WIFI/C22298_TUF_GAMING_B760M-BTF_WIFI_UM_12P_WEB.pdf"</code> |
| lga1700-000219 | manual_en | 校订 | <code>"First Edition Aug 2023 E22298"</code> | <code>"First Edition Aug 2023 E22298"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760M-BTF_WIFI/E22298_TUF_GAMING_B760M-BTF_WIFI_UM_WEB.pdf?model=TUF%20GAMING%20B760M-BTF%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760M-BTF_WIFI/E22298_TUF_GAMING_B760M-BTF_WIFI_UM_WEB.pdf"</code> |
| lga1700-000225 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)*\nBandwidth Shared:\n*在M2_3插槽内使用SATA M.2会使SATA 7接口失效"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)*\nBandwidth Shared:\n*在M2_3插槽内使用SATA M.2会使SATA 8接口失效"</code> |  |
| lga1700-000226 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)*\nBandwidth Shared:\n*在M2_3插槽内使用SATA M.2会使SATA 7接口失效"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)*\nBandwidth Shared:\n*在M2_3插槽内使用SATA M.2会使SATA 8接口失效"</code> |  |
| lga1700-000229 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:--------------------\nSlot 4:--------------------\nSlot 5:[PCIe 3.0 x16] (PCIEX4)\nSlot 6:-M2_2 &#124; M2_3--\nSlot 7:[PCIe 3.0 x  1] (PCIEX1)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 4.0 x16] (PCIEX16)\nSlot 3:--------------------\nSlot 4:--------------------\nSlot 5:[PCIe 3.0 x16] (PCIEX4)\nSlot 6:-M2_2 &#124; M2_3--\nSlot 7:[PCIe 3.0 x  1] (PCIEX1)"</code> |  |
| lga1700-000230 | rgb_12v | 校订 | <code>1</code> | <code>2</code> |  |
| lga1700-000243 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x2 (32Gb)"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x2 (32Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)"</code> |  |
| lga1700-000243 | manual_en | 校订 | <code>"First Edition Oct 2021 E19549"</code> | <code>"First Edition Nov 2021 E19549"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B660-A_GAMING_WIFI/E19549_ROG_STRIX_B660-A_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B660-A%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B660-A_GAMING_WIFI/E19549_ROG_STRIX_B660-A_GAMING_WIFI_UM_WEB.pdf"</code> |
| lga1700-000243 | manual_zh_cn | 校订 | <code>"第一版 2021年11月 C19549"</code> | <code>"第一版 2021年12月 C19549"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B660-A_GAMING_WIFI/C19549_ROG_STRIX_B660-A_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B660-A%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B660-A_GAMING_WIFI/C19549_ROG_STRIX_B660-A_GAMING_WIFI_UM_WEB.pdf"</code> |
| lga1700-000243 | product_page | 校订 | <code>"ASUS Rog Strix Z690-A Gaming WiFi"</code> | <code>"ASUS Rog Strix B660-A Gaming WiFi"</code> |  |
| lga1700-000244 | audio_codec_dac | 校订 | <code>"SupermeFX\nS1220A\nwith\nSAVITECH\nSV3H712 AMP"</code> | <code>"SupremeFX\nS1220A\nwith\nSAVITECH\nSV3H712 AMP"</code> |  |
| lga1700-000244 | cpu_power_connectors | 校订 | <code>"1x 8-pin\n1x 4-pin"</code> | <code>"1x 8-pin"</code> |  |
| lga1700-000244 | manual_en | 校订 | <code>"Version V2 Jan 2022 E19760"</code> | <code>"Version V2 Jan 2022 E19760"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B660-G_GAMING_WIFI/E19760_ROG_STRIX_B660-G_GAMING_WIFI_V2_WEB.pdf?model=ROG%20STRIX%20B660-G%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B660-G_GAMING_WIFI/E19760_ROG_STRIX_B660-G_GAMING_WIFI_V2_WEB.pdf"</code> |
| lga1700-000244 | manual_zh_cn | 校订 | <code>"第二版 2022年1月 C19760"</code> | <code>"第二版 2022年1月 C19760"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B660-G_GAMING_WIFI/C19760_ROG_STRIX_B660-G_GAMING_WIFI_UM_v2_WEB.pdf?model=ROG%20STRIX%20B660-G%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B660-G_GAMING_WIFI/C19760_ROG_STRIX_B660-G_GAMING_WIFI_UM_v2_WEB.pdf"</code> |
| lga1700-000245 | front_usb_c | 校订 | <code>"1x10G"</code> | <code>"1x  5G"</code> |  |
| lga1700-000245 | manual_zh_cn | 校订 | <code>"第一版 2022年10月 C21295"</code> | <code>"第一版 2022年11月 C21295"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760M-PLUS_WIFI_D4/C21295_TUF_GAMING_B760M-PLUS_WIFI_D4_UM_12P_WEB.pdf?model=TUF%20GAMING%20B760M-PLUS%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760M-PLUS_WIFI_D4/C21295_TUF_GAMING_B760M-PLUS_WIFI_D4_UM_12P_WEB.pdf"</code> |
| lga1700-000245 | manual_en | 校订 | <code>"First Edition Oct 2022 E21295"</code> | <code>"First Edition Oct 2022 E21295"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760M-PLUS_WIFI_D4/E21295_TUF_GAMING_B760M-PLUS_WIFI_D4_UM_WEB.pdf?model=TUF%20GAMING%20B760M-PLUS%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760M-PLUS_WIFI_D4/E21295_TUF_GAMING_B760M-PLUS_WIFI_D4_UM_WEB.pdf"</code> |
| lga1700-000246 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (32Gb)* *\nBandwidth Shared:\n*使用M2_3会使PCIEX4插槽失效\n*M2_3 is on the back of motherboard"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)* *\nBandwidth Shared:\n*使用M2_3会使PCIEX4插槽失效\n*M2_3 is on the back of motherboard"</code> |  |
| lga1700-000246 | manual_en | 校订 | <code>"First Edition Feb 2023 E21632"</code> | <code>"First Edition Feb 2023 E21632"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760M-BTF_WIFI_D4/E21632_TUF_GAMING_B760M-BTF_WIFI_D4_UM_WEB.pdf?model=TUF%20GAMING%20B760M-BTF%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760M-BTF_WIFI_D4/E21632_TUF_GAMING_B760M-BTF_WIFI_D4_UM_WEB.pdf"</code> |
| lga1700-000246 | manual_zh_cn | 校订 | <code>"第一版 2023年2月 C21632"</code> | <code>"第一版 2023年2月 C21632"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760M-BTF_WIFI_D4/C21632_TUF_GAMING_B760M-BTF_WIFI_D4_UM_WEB.pdf?model=TUF%20GAMING%20B760M-BTF%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760M-BTF_WIFI_D4/C21632_TUF_GAMING_B760M-BTF_WIFI_D4_UM_WEB.pdf"</code> |
| lga1700-000247 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:--------------------\nSlot 4:--------------------\nSlot 5:[PCIe 3.0 x16] (PCIEX4)\nSlot 6:-M2_2 &#124; M2_3--\nSlot 7:[PCIe 3.0 x  1] (PCIEX1)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 4.0 x16] (PCIEX16)\nSlot 3:--------------------\nSlot 4:--------------------\nSlot 5:[PCIe 3.0 x16] (PCIEX4)\nSlot 6:-M2_2 &#124; M2_3--\nSlot 7:[PCIe 3.0 x  1] (PCIEX1)"</code> |  |
| lga1700-000248 | front_usb_c | 校订 | <code>"1x10G"</code> | <code>"1x  5G"</code> |  |
| lga1700-000248 | product_page | 校订 | <code>"ASUS Tuf Gaming B760M WiFi D4"</code> | <code>"ASUS TX Gaming B760M WiFi D4"</code> |  |
| lga1700-000248 | manual_zh_cn | 校订 | <code>"第一版 2022年11月 C21489"</code> | <code>"第一版 2022年11月 C21489"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TX_GAMING_B760M_WIFI_D4/C21489_TX_GAMING_B760M_WIFI_D4_UM_12P_WEB.pdf?model=TX%20GAMING%20B760M%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TX_GAMING_B760M_WIFI_D4/C21489_TX_GAMING_B760M_WIFI_D4_UM_12P_WEB.pdf"</code> |
| lga1700-000249 | manual_en | 校订 | <code>"First Edition Nov 2022 E21224"</code> | <code>"First Edition Nov 2022 E21224"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760-PLUS_WIFI_D4/E21224_TUF_GAMING_B760-PLUS_WIFI_D4_UM_WEB.pdf?model=TUF%20GAMING%20B760-PLUS%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760-PLUS_WIFI_D4/E21224_TUF_GAMING_B760-PLUS_WIFI_D4_UM_WEB.pdf"</code> |
| lga1700-000249 | manual_zh_cn | 校订 | <code>"第一版 2022年11月 C21224"</code> | <code>"第一版 2022年11月 C21224"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760-PLUS_WIFI_D4/C21224_TUF_GAMING_B760-PLUS_WIFI_D4_UM_12P_WEB.pdf?model=TUF%20GAMING%20B760-PLUS%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_B760-PLUS_WIFI_D4/C21224_TUF_GAMING_B760-PLUS_WIFI_D4_UM_12P_WEB.pdf"</code> |
| lga1700-000252 | audio_codec_dac | 校订 | <code>"SupermeFX\nS1220A\nwith\nSAVITECH\nSV3H712 AMP"</code> | <code>"SupremeFX\nS1220A\nwith\nSAVITECH\nSV3H712 AMP"</code> |  |
| lga1700-000253 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x2 (32Gb)"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x2 (32Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)"</code> |  |
| lga1700-000253 | product_page | 校订 | <code>"ASUS Rog Strix Z690-A Gaming WiFi D4"</code> | <code>"ASUS Rog Strix B660-A Gaming WiFi D4"</code> |  |
| lga1700-000253 | manual_en | 校订 | <code>"Version V3 Feb 2022 E19959"</code> | <code>"Version V3 Feb 2022 E19959"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG%20STRIX%20B660-A%20GAMING%20WIFI%20D4/E19959_ROG_STRIX_B660-A_GAMING_WIFI_D4_UM_v3_WEB.pdf?model=ROG%20STRIX%20B660-A%20GAMING%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG%20STRIX%20B660-A%20GAMING%20WIFI%20D4/E19959_ROG_STRIX_B660-A_GAMING_WIFI_D4_UM_v3_WEB.pdf"</code> |
| lga1700-000253 | manual_zh_cn | 校订 | <code>"第三版 2022年2月 C19959"</code> | <code>"第三版 2022年2月 C19959"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG%20STRIX%20B660-A%20GAMING%20WIFI%20D4/C19959_ROG_STRIX_B660-A_GAMING_WIFI_D4_UM_v3_WEB.pdf?model=ROG%20STRIX%20B660-A%20GAMING%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG%20STRIX%20B660-A%20GAMING%20WIFI%20D4/C19959_ROG_STRIX_B660-A_GAMING_WIFI_D4_UM_v3_WEB.pdf"</code> |
| lga1700-000263 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe3.0 x4 (32Gb)"</code> | <code>"M2_1 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe3.0 x4 (32Gb)"</code> |  |
| lga1700-000264 | pcie3_x1 | 校订 | <code>"2*\nopen"</code> | <code>"-"</code> |  |
| lga1700-000264 | pcie4_x1 | 校订 | <code>"-"</code> | <code>"2*\nopen"</code> |  |
| lga1700-000264 | pcie_layout | 校订 | <code>"Slot 1:[PCIe 4.0 x16] (PCIEX16)\nSlot 2:[PCIe 3.0 x  1] (PCIEX1_1) \nSlot 3:[PCI] (PCI_1)\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_2) &#124; M2_2"</code> | <code>"Slot 1:[PCIe 5.0 x16] (PCIEX16)\nSlot 2:[PCIe 4.0 x  1] (PCIEX1_1) \nSlot 3:[PCI] (PCI_1)\nSlot 4:[PCIe 4.0 x  1] (PCIEX1_2) &#124; M2_2"</code> |  |
| lga1700-000264 | rear_usb_a_10g | 校订 | <code>"X"</code> | <code>2</code> |  |
| lga1700-000264 | rear_usb_a_5g | 校订 | <code>4</code> | <code>2</code> |  |
| lga1700-000264 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000265 | m2_layout | 校订 | <code>"M2_1 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)*\nBandwidth Shared:\n*在M2_1处使用SATA M.2会使SATA_4接口失效"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb) or SATA (6Gb)*\nBandwidth Shared:\n*在M2_1处使用SATA M.2会使SATA_4接口失效"</code> |  |
| lga1700-000265 | manual_en | 校订 | <code>"231016"</code> | <code>"250911"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/IB76A-IDS(B760NH-E)_(EN+RU+KR+TC)_231016.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IB76A-IDS(B760NH-E)_(EN+RU+KR+TC)_250911.pdf"</code> |
| lga1700-000268 | front_usb_c | 校订 | <code>"X"</code> | <code>"1x  5G"</code> |  |
| lga1700-000268 | pcie4_x1 | 校订 | <code>"-"</code> | <code>1</code> |  |
| lga1700-000269 | pcie4_x1 | 校订 | <code>"-"</code> | <code>1</code> |  |
| lga1700-000270 | pcie3_x1 | 校订 | <code>"2*\nopen"</code> | <code>"1*\nopen"</code> |  |
| lga1700-000270 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:------M2_2------\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_1)\nSlot 5:[PCIe 4.0 x16] (PCIEX4)\nSlot 6:M2_WiFi &#124; M2_3\nSlot 7:[PCIe 3.0 x  1] (PCIEX1_2)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 4.0 x16] (PCIEX16)\nSlot 3:------M2_2------\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_1)\nSlot 5:[PCIe 4.0 x16] (PCIEX4)\nSlot 6:M2_WiFi &#124; M2_3\nSlot 7:[PCIe 3.0 x16] (PCIEX1_2)"</code> |  |
| lga1700-000270 | pcie_x16_bandwidth | 校订 | <code>"x16/x4"</code> | <code>"x16/x4/x1"</code> |  |
| lga1700-000270 | pcie_x16_count | 校订 | <code>"2x"</code> | <code>"3x"</code> | pcie_x16_count <code>{"value":2,"status":"known"}</code> → <code>{"value":3,"status":"known"}</code> |
| lga1700-000270 | pcie_x16_generations | 校订 | <code>"1:PCIe 5.0\n1:PCIe 4.0"</code> | <code>"2:PCIe 4.0\n1:PCIe 3.0"</code> |  |
| lga1700-000270 | rear_usb_c | 校订 | <code>"1x10G"</code> | <code>"1x  5G"</code> |  |
| lga1700-000274 | manual_en | 校订 | <code>"First Edition Aug 2022 E20425"</code> | <code>"First Edition Aug 2022 E20425"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z790-P_WIFI/E20425_PRIME_Z790-P_WIFI_UM_WEB.pdf?model=PRIME%20Z790-P%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z790-P_WIFI/E20425_PRIME_Z790-P_WIFI_UM_WEB.pdf"</code> |
| lga1700-000274 | manual_zh_cn | 校订 | <code>"第一版 2022年8月 C20425"</code> | <code>"第一版 2022年8月 C20425"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z790-P_WIFI/C20425_PRIME_Z790-P_WIFI_UM_WEB_0916.pdf?model=PRIME%20Z790-P%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z790-P_WIFI/C20425_PRIME_Z790-P_WIFI_UM_WEB_0916.pdf"</code> |
| lga1700-000275 | manual_en | 校订 | <code>"First Edition July 2023 E22101"</code> | <code>"First Edition July 2023 E22101"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z790-V_WIFI/E22101_PRIME_Z790-V_WIFI_UM_WEB.pdf?model=PRIME%20Z790-V%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z790-V_WIFI/E22101_PRIME_Z790-V_WIFI_UM_WEB.pdf"</code> |
| lga1700-000275 | manual_zh_cn | 校订 | <code>"第一版 2023年7月 C22101"</code> | <code>"第一版 2023年7月 C22101"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z790-V_WIFI/C22101_PRIME_Z790-V_WIFI_UM_WEB.pdf?model=PRIME%20Z790-V%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z790-V_WIFI/C22101_PRIME_Z790-V_WIFI_UM_WEB.pdf"</code> |
| lga1700-000281 | manual_en | 校订 | <code>"First Edition Feb 2023 E21494"</code> | <code>"First Edition Feb 2023 E21494"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B760-A_GAMING_WIFI/E21494_ROG_STRIX_B760-A_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B760-A%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B760-A_GAMING_WIFI/E21494_ROG_STRIX_B760-A_GAMING_WIFI_UM_WEB.pdf"</code> |
| lga1700-000281 | manual_zh_cn | 校订 | <code>"第二版 2023年6月 C22214"</code> | <code>"第二版 2023年6月 C22214"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B760-A_GAMING_WIFI/C22214_ROG_STRIX_B760-A_GAMING_WIFI_UM_V2_WEB.pdf?model=ROG%20STRIX%20B760-A%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B760-A_GAMING_WIFI/C22214_ROG_STRIX_B760-A_GAMING_WIFI_UM_V2_WEB.pdf"</code> |
| lga1700-000282 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)"</code> |  |
| lga1700-000287 | front_usb_c | 校订 | <code>"1x10G"</code> | <code>"1x  5G"</code> |  |
| lga1700-000287 | rear_usb_c | 校订 | <code>"1x10G"</code> | <code>"1x  5G"</code> |  |
| lga1700-000289 | manual_en | 校订 | <code>"First Edition Dec 2021 E19574"</code> | <code>"First Edition Dec 2021 E19574"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_Z690-PLUS_WIFI/E19574_TUF_GAMING_Z690-PLUS_WIFI_UM_WEB.pdf?model=TUF%20GAMING%20Z690-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_Z690-PLUS_WIFI/E19574_TUF_GAMING_Z690-PLUS_WIFI_UM_WEB.pdf"</code> |
| lga1700-000289 | manual_zh_cn | 校订 | <code>"第一版 2021年12月 C19574"</code> | <code>"第一版 2021年12月 C19574"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_Z690-PLUS_WIFI/C19574_TUF_GAMING_Z690-PLUS_WIFI_UM_WEB.pdf?model=TUF%20GAMING%20Z690-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_Z690-PLUS_WIFI/C19574_TUF_GAMING_Z690-PLUS_WIFI_UM_WEB.pdf"</code> |
| lga1700-000290 | manual_en | 校订 | <code>"Version V2 Oct 2021 E19402"</code> | <code>"Version V2 Oct 2021 E19402"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z690-P_WIFI/E19402_PRIME_Z690-P_WIFI_V2_UM_PRINT.pdf?model=PRIME%20Z690-P%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z690-P_WIFI/E19402_PRIME_Z690-P_WIFI_V2_UM_PRINT.pdf"</code> |
| lga1700-000290 | manual_zh_cn | 校订 | <code>"第一版 2021年8月 C18812"</code> | <code>"第一版 2021年8月 C18812"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z690-P_WIFI/C18812_PRIME_Z690-P_WIFI_UM_PRINT.pdf?model=PRIME%20Z690-P%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z690-P_WIFI/C18812_PRIME_Z690-P_WIFI_UM_PRINT.pdf"</code> |
| lga1700-000292 | rear_usb_c | 校订 | <code>"1x10G"</code> | <code>"1x20G"</code> |  |
| lga1700-000294 | rear_usb_c | 校订 | <code>"1x10G"</code> | <code>"1x20G"</code> |  |
| lga1700-000295 | rear_usb_c | 校订 | <code>"1x10G"</code> | <code>"1x20G"</code> |  |
| lga1700-000296 | rear_usb_c | 校订 | <code>"1x10G"</code> | <code>"1x20G"</code> |  |
| lga1700-000297 | rear_usb_c | 校订 | <code>"1x10G"</code> | <code>"1x20G"</code> |  |
| lga1700-000299 | manual_en | 校订 | <code>"Version V3 Nov 2021 E19393"</code> | <code>"Version V3 Oct 2021 E19393"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_Z690-PLUS_WIFI_D4/E19393_TUF_GAMING_Z690-PLUS_WIFI_D4_UM_V3_WEB.pdf?model=TUF%20GAMING%20Z690-PLUS%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_Z690-PLUS_WIFI_D4/E19393_TUF_GAMING_Z690-PLUS_WIFI_D4_UM_V3_WEB.pdf"</code> |
| lga1700-000299 | manual_zh_cn | 校订 | <code>"第三版 2021年11月 C19393"</code> | <code>"第三版 2021年11月 C19393"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_Z690-PLUS_WIFI_D4/C19393_TUF_GAMING_Z690-PLUS_WIFI_D4_UM_V3_WEB.pdf?model=TUF%20GAMING%20Z690-PLUS%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_Z690-PLUS_WIFI_D4/C19393_TUF_GAMING_Z690-PLUS_WIFI_D4_UM_V3_WEB.pdf"</code> |
| lga1700-000302 | manual_en | 校订 | <code>"First Edition Sep 2022 E20550"</code> | <code>"First Edition Sep 2022 E20550"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z790-P_WIFI_D4/E20550_PRIME_Z790-P_WIFI_D4_UM_WEB.pdf?model=PRIME%20Z790-P%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z790-P_WIFI_D4/E20550_PRIME_Z790-P_WIFI_D4_UM_WEB.pdf"</code> |
| lga1700-000302 | manual_zh_cn | 校订 | <code>"第一版 2022年9月 C20550"</code> | <code>"第一版 2022年9月 C20550"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z790-P_WIFI_D4/C20550_PRIME_Z790-P_WIFI_D4_UM_WEB.pdf?model=PRIME%20Z790-P%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z790-P_WIFI_D4/C20550_PRIME_Z790-P_WIFI_D4_UM_WEB.pdf"</code> |
| lga1700-000304 | front_usb_c | 校订 | <code>"1x10G"</code> | <code>"1x  5G"</code> |  |
| lga1700-000308 | manual_en | 校订 | <code>"Version 2 Jul 2023"</code> | <code>"Version 2 Jul 2023"</code> | 链接 <code>"https://www.datocms-assets.com/34299/1689319342-motherboards_n5_z690_digital-manual-230703-en.pdf"</code> → <code>"https://cdn-g.nzxt.com/dl/Motherboards_N5_Z690_Digital%20Manual-230703-EN.pdf"</code> |
| lga1700-000308 | manual_zh_cn | 校订 | <code>"第二版 2023年7月"</code> | <code>"第二版 2023年7月"</code> | 链接 <code>"https://www.datocms-assets.com/34299/1689321284-motherboards_n5_z690_digital-manual-230703-sc.pdf"</code> → <code>"https://cdn-g.nzxt.com/dl/1689321284-motherboards_n5_z690_digital-manual-230703-sc.pdf"</code> |
| lga1700-000310 | pcie_layout | 校订 | <code>"Slot 1:[PCIe 5.0 x16] (PCIEX16)"</code> | <code>"Slot 1:[PCIe 4.0 x16] (PCIEX16)"</code> |  |
| lga1700-000310 | pcie_x16_generations | 校订 | <code>"1:PCIe 5.0"</code> | <code>"1:PCIe 4.0"</code> |  |
| lga1700-000313 | manual_en | 校订 | <code>"First Edition Feb 2023 E21693"</code> | <code>"First Edition Feb 2023 E21693"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760M-A_WIFI/E21693_PRIME_B760M-A_WIFI_UM_WEB.pdf?model=PRIME%20B760M-A%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760M-A_WIFI/E21693_PRIME_B760M-A_WIFI_UM_WEB.pdf"</code> |
| lga1700-000313 | manual_zh_cn | 校订 | <code>"第一版 2023年2月 C21693"</code> | <code>"第一版 2023年2月 C21693"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760M-A_WIFI/C21693_PRIME_B760M-A_WIFI_UM_12P_WEB.pdf?model=PRIME%20B760M-A%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760M-A_WIFI/C21693_PRIME_B760M-A_WIFI_UM_12P_WEB.pdf"</code> |
| lga1700-000314 | audio_codec_dac | 校订 | <code>"SupermeFX\nS1220A\nwith\nSAVITECH\nSV3H712 AMP"</code> | <code>"SupremeFX\nS1220A\nwith\nSAVITECH\nSV3H712 AMP"</code> |  |
| lga1700-000314 | manual_en | 校订 | <code>"First Edition Oct 2022 E21225"</code> | <code>"First Edition Oct 2022 E21225"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B760-I_GAMING_WIFI/E21225_ROG_STRIX_B760-I_GAMING_WIFI_UM_WEB_1219.pdf?model=ROG%20STRIX%20B760-I%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B760-I_GAMING_WIFI/E21225_ROG_STRIX_B760-I_GAMING_WIFI_UM_WEB_1219.pdf"</code> |
| lga1700-000314 | manual_zh_cn | 校订 | <code>"第一版 2022年10月 C21225"</code> | <code>"第一版 2022年10月 C21225"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B760-I_GAMING_WIFI/C21225_ROG_STRIX_B760-I_GAMING_WIFI_UM_WEB_1219.pdf?model=ROG%20STRIX%20B760-I%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B760-I_GAMING_WIFI/C21225_ROG_STRIX_B760-I_GAMING_WIFI_UM_WEB_1219.pdf"</code> |
| lga1700-000315 | front_usb_c | 校订 | <code>"1x  5G"</code> | <code>"1x10G"</code> |  |
| lga1700-000315 | pcie_layout | 校订 | <code>"Slot 1:[PCIe 3.0 x  1] (PCIEX1_1) &#124; M2_1\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:------M2_2------\nSlot 4:------M2_3------\nSlot 5:[PCIe 3.0 x  4] (PCIEX4_1)\nSlot 6:[PCIe 3.0 x  1] (PCIEX1_2) &#124; M2_4\nSlot 7:[PCIe 3.0 x  4] (PCIEX4_2)"</code> | <code>"Slot 1:[PCIe 3.0 x  1] (PCIEX1_1) &#124; M2_1\nSlot 2:[PCIe 4.0 x16] (PCIEX16)\nSlot 3:------M2_2------\nSlot 4:------M2_3------\nSlot 5:[PCIe 3.0 x  4] (PCIEX4_1)\nSlot 6:[PCIe 3.0 x  1] (PCIEX1_2) &#124; M2_4\nSlot 7:[PCIe 3.0 x  4] (PCIEX4_2)"</code> |  |
| lga1700-000315 | rear_usb_a_480m | 校订 | <code>"X"</code> | <code>4</code> |  |
| lga1700-000315 | rear_usb_a_5g | 校订 | <code>6</code> | <code>2</code> |  |
| lga1700-000317 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe3.0 x4 (32Gb)"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)"</code> |  |
| lga1700-000318 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000322 | ethernet | 校订 | <code>"LAN1:\nIntel I219-V (1GbE)"</code> | <code>"LAN1:\nRealtek RTL8125B\n(2.5GbE)"</code> |  |
| lga1700-000322 | manual_en | 校订 | <code>"231016"</code> | <code>"250911"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/B760MZ-E%20PRO%20%7C%20B760MX-E%20PRO%20%7C%20B760MH-E%20PRO%20%7C%20B760MP-E%20PRO_(EN+RU+KR+TC)_231016.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/B760MZ-E%20PRO%EF%BD%9CB760MX-E%20PRO%EF%BD%9CB760MH-E%20PRO%EF%BD%9CB760MP-E%20PRO_(EN+RU+KR+TC)_250911.pdf"</code> |
| lga1700-000323 | manual_en | 校订 | <code>"231016"</code> | <code>"250911"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/B760MX-E%20%7C%20B760MX2-E_(EN+RU+KR+TC)_231016.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IB76B-MDS_IB76F-MDS(B760MX-E%EF%BD%9CB760MX2-E)_(EN+RU+KR+TC)_250911.pdf"</code> |
| lga1700-000324 | manual_en | 校订 | <code>"231016"</code> | <code>"250911"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/B760MX-E%20%7C%20B760MX2-E_(EN+RU+KR+TC)_231016.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IB76B-MDS_IB76F-MDS(B760MX-E%EF%BD%9CB760MX2-E)_(EN+RU+KR+TC)_250911.pdf"</code> |
| lga1700-000325 | manual_en | 校订 | <code>"231016"</code> | <code>"250911"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/IB76A-IDT(B760T-SILVER)_(EN+RU+KR+TC)_231016.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IB76A-IDT(B760T-SILVER)_(EN+RU+KR+TC)_250911.pdf"</code> |
| lga1700-000326 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000327 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 4.0 x16] (PCIEX16)\nSlot 3:[PCIe 3.0 x16] (PCIEX1_1)\nSlot 4:------M2_2------\nSlot 5:[PCIe 3.0 x16] (PCIEX1_2)\nSlot 6:[PCIe 3.0 x16] (PCIEX1_3)\nSlot 7:[PCIe 3.0 x16] (PCIEX1_4)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 4.0 x16] (PCIEX16)\nSlot 3:[PCIe 3.0 x16] (PCIEX1_1)\nSlot 4:------M2_2------\nSlot 5:[PCIe 3.0 x16] (PCIEX1_3)\nSlot 6:[PCIe 3.0 x16] (PCIEX1_4)\nSlot 7:[PCIe 3.0 x16] (PCIEX1_5)"</code> |  |
| lga1700-000327 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000328 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 4.0 x16] (PCIEX16)\nSlot 3:[PCIe 3.0 x16] (PCIEX1_1)\nSlot 4:------M2_2------\nSlot 5:[PCIe 3.0 x16] (PCIEX1_2)\nSlot 6:[PCIe 3.0 x16] (PCIEX1_3)\nSlot 7:[PCIe 3.0 x16] (PCIEX1_4)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 4.0 x16] (PCIEX16)\nSlot 3:[PCIe 3.0 x16] (PCIEX1_1)\nSlot 4:------M2_2------\nSlot 5:[PCIe 3.0 x16] (PCIEX1_3)\nSlot 6:[PCIe 3.0 x16] (PCIEX1_4)\nSlot 7:[PCIe 3.0 x16] (PCIEX1_5)"</code> |  |
| lga1700-000329 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 4.0 x16] (PCIEX16)\nSlot 3:[PCIe 3.0 x16] (PCIEX1_1)\nSlot 4:------M2_2------\nSlot 5:[PCIe 3.0 x16] (PCIEX1_2)\nSlot 6:[PCIe 3.0 x16] (PCIEX1_3)\nSlot 7:[PCIe 3.0 x16] (PCIEX1_4)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 4.0 x16] (PCIEX16)\nSlot 3:[PCIe 3.0 x16] (PCIEX1_1)\nSlot 4:------M2_2------\nSlot 5:[PCIe 3.0 x16] (PCIEX1_3)\nSlot 6:[PCIe 3.0 x16] (PCIEX1_4)\nSlot 7:[PCIe 3.0 x16] (PCIEX1_5)"</code> |  |
| lga1700-000331 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe3.0 x4 (32Gb)"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)"</code> |  |
| lga1700-000331 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000334 | rgb_5v | 校订 | <code>3</code> | <code>2</code> |  |
| lga1700-000337 | rear_usb_a_10g | 校订 | <code>"X"</code> | <code>4</code> |  |
| lga1700-000337 | rear_usb_a_5g | 校订 | <code>4</code> | <code>"X"</code> |  |
| lga1700-000337 | manual_en | 校订 | <code>"231016"</code> | <code>"250910"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/IB66A-IDT_IB66B-IDT(B660GTN%EF%BD%9CB660T-SILVER)_(EN+RU+KR+TC)_231016.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IB66A-IDT_IB66B-IDT(B660GTN%EF%BD%9CB660T-SILVER)_(EN+RU+KR+TC)_250910.pdf"</code> |
| lga1700-000338 | rear_usb_a_10g | 校订 | <code>"X"</code> | <code>4</code> |  |
| lga1700-000338 | rear_usb_a_5g | 校订 | <code>4</code> | <code>"X"</code> |  |
| lga1700-000338 | manual_en | 校订 | <code>"231016"</code> | <code>"250910"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/IB66A-IDT_IB66B-IDT(B660GTN%EF%BD%9CB660T-SILVER)_(EN+RU+KR+TC)_231016.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IB66A-IDT_IB66B-IDT(B660GTN%EF%BD%9CB660T-SILVER)_(EN+RU+KR+TC)_250910.pdf"</code> |
| lga1700-000339 | manual_en | 校订 | <code>"231017"</code> | <code>"250912"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/H610MX-E%EF%BD%9CH610MX%EF%BD%9CH610MH-E%EF%BD%9CH610MH%EF%BD%9CH610MHP%EF%BD%9CH610MHC%EF%BD%9CH610MX2-E%EF%BD%9CH610MH2%EF%BD%9CH610MHP2_(EN+RU+KR+TC)_231017.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/H610MX-E%EF%BD%9CH610MX%EF%BD%9CH610MH-E%EF%BD%9CH610MH%EF%BD%9CH610MHP%EF%BD%9CH610MHC%EF%BD%9CH610MX2-E%EF%BD%9CH610MH2%EF%BD%9CH610MHP2_(EN+RU+KR+TC)_250912.pdf"</code> |
| lga1700-000340 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000340 | manual_en | 校订 | <code>"231017"</code> | <code>"250912"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/H610MX-E%EF%BD%9CH610MX%EF%BD%9CH610MH-E%EF%BD%9CH610MH%EF%BD%9CH610MHP%EF%BD%9CH610MHC%EF%BD%9CH610MX2-E%EF%BD%9CH610MH2%EF%BD%9CH610MHP2_(EN+RU+KR+TC)_231017.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/H610MX-E%EF%BD%9CH610MX%EF%BD%9CH610MH-E%EF%BD%9CH610MH%EF%BD%9CH610MHP%EF%BD%9CH610MHC%EF%BD%9CH610MX2-E%EF%BD%9CH610MH2%EF%BD%9CH610MHP2_(EN+RU+KR+TC)_250912.pdf"</code> |
| lga1700-000341 | manual_en | 校订 | <code>"231016"</code> | <code>"250911"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/IB76M-MDS(B760MXC%20PRO%202.0)_(EN+RU+KR+TC)_231016.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IB76M-MDS(B760MXC%20PRO%202.0)_(EN+RU+KR+TC)_250911.pdf"</code> |
| lga1700-000342 | memory_type | 校订 | <code>"DDR4"</code> | <code>"DDR5"</code> | memory <code>"DDR4"</code> → <code>"DDR5"</code> |
| lga1700-000342 | manual_en | 校订 | <code>"231016"</code> | <code>"250911"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/IB76G-MDS(B760MXC%20PRO)_(EN+RU+KR+TC)_231016.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IB76G-MDS(B760MXC%20PRO)_(EN+RU+KR+TC)_250911.pdf"</code> |
| lga1700-000343 | manual_en | 校订 | <code>"231016"</code> | <code>"250911"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/IB76N-MDS_IB76P-MDS(B760MXC2%20PRO%20D4%EF%BD%9CB760MX2-E%20PRO%20D4)_(EN+RU+KR+TC)_231016.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IB76N-MDS_IB76P-MDS(B760MXC2%20PRO%20D4%EF%BD%9CB760MX2-E%20PRO%20D4)_(EN+RU+KR+TC)_250911.pdf"</code> |
| lga1700-000344 | manual_en | 校订 | <code>"231016"</code> | <code>"260827"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/B760MX-E%20D4%EF%BD%9CB760MH%20D4%EF%BD%9CB760MX2-E%20D4_(EN+RU+KR+TC)_231016.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/B760MX-E%20D4%EF%BD%9CB760MH%20D4%EF%BD%9CB760MX2-E%20D4_(EN+RU+KR+TC)_260827.pdf"</code> |
| lga1700-000345 | manual_zh_cn | 校订 | <code>"231016"</code> | <code>"https://www.biostar.com.tw/upload/Manual/B760MX-E%20D4%EF%BD%9CB760MH%20D4%EF%BD%9CB760MX2-E%20D4_CN_231016.pdf"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/B760MX-E%20%7C%20B760MX2-E_CN_231016.pdf"</code> → 新值 |
| lga1700-000345 | manual_en | 校订 | <code>"231016"</code> | <code>"260827"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/B760MX-E%20%7C%20B760MX2-E_(EN+RU+KR+TC)_231016.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/B760MX-E%20D4%EF%BD%9CB760MH%20D4%EF%BD%9CB760MX2-E%20D4_(EN+RU+KR+TC)_260827.pdf"</code> |
| lga1700-000346 | manual_zh_cn | 校订 | <code>"231016"</code> | <code>"https://www.biostar.com.tw/upload/Manual/B760MX-E%20D4%EF%BD%9CB760MH%20D4%EF%BD%9CB760MX2-E%20D4_CN_231016.pdf"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/B760MX-E%20%7C%20B760MX2-E_CN_231016.pdf"</code> → 新值 |
| lga1700-000346 | vga | 校订 | <code>"2*"</code> | <code>1</code> |  |
| lga1700-000346 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000346 | manual_en | 校订 | <code>"231016"</code> | <code>"260827"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/B760MX-E%20%7C%20B760MX2-E_(EN+RU+KR+TC)_231016.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/B760MX-E%20D4%EF%BD%9CB760MH%20D4%EF%BD%9CB760MX2-E%20D4_(EN+RU+KR+TC)_260827.pdf"</code> |
| lga1700-000347 | manual_en | 校订 | <code>"231016"</code> | <code>"250910"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/IB66E-MDS(B660MXC%20PRO)_(EN+RU+KR+TC)_231016.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IB66E-MDS(B660MXC%20PRO)_(EN+RU+KR+TC)_250910.pdf"</code> |
| lga1700-000348 | manual_en | 校订 | <code>"231016"</code> | <code>"250910"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/IB66A-MDS_IB66B-MDS(B660MX-E%20PRO%EF%BD%9CB660MH-E%20PRO)_(EN+RU+KR+TC)_231016.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/IB66A-MDS_IB66B-MDS(B660MX-E%20PRO%EF%BD%9CB660MH-E%20PRO)_(EN+RU+KR+TC)_250910.pdf"</code> |
| lga1700-000349 | manual_en | 校订 | <code>"231016"</code> | <code>"250910"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/B660MX-E%EF%BD%9CB660MH-E%EF%BD%9CB660MX2-E_(EN+RU+KR+TC)_231016.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/B660MX-E%EF%BD%9CB660MH-E%EF%BD%9CB660MX2-E_(EN+RU+KR+TC)_250910.pdf"</code> |
| lga1700-000350 | audio_codec_dac | 校订 | <code>"SupermeFX\nS1220A\nwith\nSAVITECH\nSV3H712 AMP"</code> | <code>"SupremeFX\nS1220A\nwith\nSAVITECH\nSV3H712 AMP"</code> |  |
| lga1700-000350 | manual_en | 校订 | <code>"First Edition Sep 2021 E19190"</code> | <code>"First Edition Sep 2021 E19190"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG%20STRIX%20B660-I%20GAMING%20WIFI/E19190_ROG_STRIX_B660-I_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B660-I%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG%20STRIX%20B660-I%20GAMING%20WIFI/E19190_ROG_STRIX_B660-I_GAMING_WIFI_UM_WEB.pdf"</code> |
| lga1700-000350 | manual_zh_cn | 校订 | <code>"第一版 2021年10月 C19190"</code> | <code>"第一版 2021年10月 C19190"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG%20STRIX%20B660-I%20GAMING%20WIFI/C19190_ROG_STRIX_B660-I_GAMING_WIFI_UM_WEB.PDF?model=ROG%20STRIX%20B660-I%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG%20STRIX%20B660-I%20GAMING%20WIFI/C19190_ROG_STRIX_B660-I_GAMING_WIFI_UM_WEB.PDF"</code> |
| lga1700-000351 | manual_en | 校订 | <code>"First Edition Nov 2021 E19059"</code> | <code>"First Edition Nov 2021 E19059"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF%20GAMING%20B660M-E%20D4/E19059_TUF_GAMING_B660M-E_D4_UM_WEB.pdf?model=TUF%20GAMING%20B660M-E%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF%20GAMING%20B660M-E%20D4/E19059_TUF_GAMING_B660M-E_D4_UM_WEB.pdf"</code> |
| lga1700-000351 | manual_zh_cn | 校订 | <code>"第一版 2021年9月 C19059"</code> | <code>"第一版 2021年9月 C19059"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF%20GAMING%20B660M-E%20D4/C19059_TUF_GAMING_B660M-E_D4_UM_12P_WEB.pdf?model=TUF%20GAMING%20B660M-E%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF%20GAMING%20B660M-E%20D4/C19059_TUF_GAMING_B660M-E_D4_UM_12P_WEB.pdf"</code> |
| lga1700-000352 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000353 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 4.0 x16] (PCIEX16)\nSlot 3:[PCIe 3.0 x16] (PCIEX1_1)\nSlot 4:------M2_2------\nSlot 5:[PCIe 3.0 x16] (PCIEX4)\nSlot 6:[PCIe 3.0 x16] (PCIEX1_2)\nSlot 7:[PCIe 3.0 x16] (PCIEX1_3)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 4.0 x16] (PCIEX16)\nSlot 3:[PCIe 3.0 x16] (PCIEX1_1)\nSlot 4:------M2_2------\nSlot 5:[PCIe 3.0 x16] (PCIEX4)\nSlot 6:[PCIe 3.0 x16] (PCIEX1_3)\nSlot 7:[PCIe 3.0 x16] (PCIEX1_4)"</code> |  |
| lga1700-000356 | manual_zh_cn | 校订 | <code>"第一版 2023年1月 C21602"</code> | <code>"第一版 2023年2月 C21602"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760-PLUS/C21602_PRIME_B760-PLUS_UM_12P_WEB.pdf?model=PRIME%20B760-PLUS"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760-PLUS/C21602_PRIME_B760-PLUS_UM_12P_WEB.pdf"</code> |
| lga1700-000356 | memory_type | 校订 | <code>"DDR4"</code> | <code>"DDR5"</code> | memory <code>"DDR4"</code> → <code>"DDR5"</code> |
| lga1700-000356 | pcie_layout | 校订 | <code>"Slot 1:[PCIe 3.0 x  1] (PCIEX1_1)\nSlot 2:[PCIe 4.0 x16] (PCIEX16)\nSlot 3:----M2_WiFi----\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_2)\nSlot 5:[PCIe 4.0 x16] (PCIEX4)\nSlot 6:-M2_2 &#124; M2_3--\nSlot 7:--------------------"</code> | <code>"Slot 1:[PCIe 3.0 x  1] (PCIEX1_1)\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:----M2_WiFi----\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_2)\nSlot 5:[PCIe 4.0 x16] (PCIEX4)\nSlot 6:-M2_2 &#124; M2_3--\nSlot 7:--------------------"</code> |  |
| lga1700-000356 | manual_en | 校订 | <code>"First Edition Jan 2023 E21602"</code> | <code>"First Edition Jan 2023 E21602"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760-PLUS/E21602_PRIME_B760-PLUS_UM_WEB.pdf?model=PRIME%20B760-PLUS"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_B760-PLUS/E21602_PRIME_B760-PLUS_UM_WEB.pdf"</code> |
| lga1700-000357 | ethernet | 校订 | <code>"LAN1:\nIntel I219-V (1GbE)"</code> | <code>"LAN1:\nDragon RTL8125BG\n(2.5GbE)"</code> |  |
| lga1700-000364 | manual_en | 校订 | <code>"Version V3 Nov 2023 E22962"</code> | <code>"Version V3 Nov 2023 E22962"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-F_GAMING_WIFI_II/E22962_ROG_STRIX_Z790-F_GAMING_WIFI_II_EM_V3_WEB.pdf?model=ROG%20STRIX%20Z790-F%20GAMING%20WIFI%20II"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-F_GAMING_WIFI_II/E22962_ROG_STRIX_Z790-F_GAMING_WIFI_II_EM_V3_WEB.pdf"</code> |
| lga1700-000364 | manual_zh_cn | 校订 | <code>"第一版 2023年10月 C22398"</code> | <code>"第一版 2023年10月 C22398"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-F_GAMING_WIFI_II/C22398_ROG_STRIX_Z790-F_GAMING_WIFI_II_WEB.pdf?model=ROG%20STRIX%20Z790-F%20GAMING%20WIFI%20II"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-F_GAMING_WIFI_II/C22398_ROG_STRIX_Z790-F_GAMING_WIFI_II_WEB.pdf"</code> |
| lga1700-000365 | manual_en | 校订 | <code>"First Edition Aug 2022 E20600"</code> | <code>"First Edition Aug 2022 E20600"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG%20STRIX%20Z790-F%20GAMING%20WIFI/E20600_ROG_STRIX_Z790-F_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20Z790-F%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG%20STRIX%20Z790-F%20GAMING%20WIFI/E20600_ROG_STRIX_Z790-F_GAMING_WIFI_UM_WEB.pdf"</code> |
| lga1700-000365 | manual_zh_cn | 校订 | <code>"第一版 2022年8月 C20600"</code> | <code>"第一版 2022年8月 C20600"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG%20STRIX%20Z790-F%20GAMING%20WIFI/C20600_ROG_STRIX_Z790-F_GAMING_WEB.pdf?model=ROG%20STRIX%20Z790-F%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG%20STRIX%20Z790-F%20GAMING%20WIFI/C20600_ROG_STRIX_Z790-F_GAMING_WEB.pdf"</code> |
| lga1700-000366 | manual_zh_cn | 校订 | <code>"第一版 2023年12月 C22093"</code> | <code>"第三版 2023年12月 C22093"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-A_GAMING_WIFI_S/C23094_ROG_STRIX_Z790-A_GAMING_WIFI_S_EM_V3_WEB.pdf?model=ROG%20STRIX%20Z790-A%20GAMING%20WIFI%20S"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-A_GAMING_WIFI_S/C23094_ROG_STRIX_Z790-A_GAMING_WIFI_S_EM_V3_WEB.pdf"</code> |
| lga1700-000367 | manual_en | 校订 | <code>"First Edition Nov 2022 E21367"</code> | <code>"First Edition Nov 2022 E21367"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-A_GAMING_WIFI/E21367_ROG_STRIX_Z790-A_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20Z790-A%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-A_GAMING_WIFI/E21367_ROG_STRIX_Z790-A_GAMING_WIFI_UM_WEB.pdf"</code> |
| lga1700-000367 | manual_zh_cn | 校订 | <code>"第一版 2022年11月 C21367"</code> | <code>"第一版 2022年11月 C21367"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-A_GAMING_WIFI/C21367_ROG_STRIX_Z790-A_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20Z790-A%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-A_GAMING_WIFI/C21367_ROG_STRIX_Z790-A_GAMING_WIFI_UM_WEB.pdf"</code> |
| lga1700-000368 | manual_en | 校订 | <code>"Version V2 Dec 2022 E21579"</code> | <code>"Version V2 Dec 2022 E21579"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-H_GAMING_WIFI/E21579_ROG_STRIX_Z790-H_GAMING_WIFI_UM_V2_WEB.pdf?model=ROG%20STRIX%20Z790-H%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-H_GAMING_WIFI/E21579_ROG_STRIX_Z790-H_GAMING_WIFI_UM_V2_WEB.pdf"</code> |
| lga1700-000368 | manual_zh_cn | 校订 | <code>"第二版 2023年1月 C21579"</code> | <code>"第二版 2023年1月 C21579"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-H_GAMING_WIFI/C21579_ROG_STRIX_Z790-H_GAMING_WIFI_V2_WEB.pdf?model=ROG%20STRIX%20Z790-H%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-H_GAMING_WIFI/C21579_ROG_STRIX_Z790-H_GAMING_WIFI_V2_WEB.pdf"</code> |
| lga1700-000369 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb) or SATA(6Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_4 [by PCH]: PCIe4.0 x4 (64Gb)"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_4 [by PCH]: PCIe4.0 x4 (64Gb) or SATA(6Gb)"</code> |  |
| lga1700-000369 | manual_zh_cn | 校订 | <code>"第一版 2023年12月 C22903"</code> | <code>"第一版 2024年1月 C22903"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_Z790-BTF_WIFI/C22903_TUF_GAMING_Z790-BTF_WIFI_UM_WEB.pdf?model=TUF%20GAMING%20Z790-BTF%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_Z790-BTF_WIFI/C22903_TUF_GAMING_Z790-BTF_WIFI_UM_WEB.pdf"</code> |
| lga1700-000369 | wifi | 校订 | <code>"Intel\nWi-Fi 7 BE200\n(5.76Gbps)"</code> | <code>"Intel\nWi-Fi 7 BE200\n(2.4Gbps)"</code> |  |
| lga1700-000369 | manual_en | 校订 | <code>"First Edition Dec 2023 E22903"</code> | <code>"First Edition Dec 2023 E22903"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_Z790-BTF_WIFI/E22903_TUF_GAMING_Z790-BTF_WIFI_UM_WEB.pdf?model=TUF%20GAMING%20Z790-BTF%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_Z790-BTF_WIFI/E22903_TUF_GAMING_Z790-BTF_WIFI_UM_WEB.pdf"</code> |
| lga1700-000370 | manual_en | 校订 | <code>"Version V2 Jan 2024 E23332"</code> | <code>"Version V2 Jan 2024 E23332"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_Z790-PRO_WIFI/E23332_TUF_GAMING_Z790-PRO_WIFI_UM_V2_WEB.pdf?model=TUF%20GAMING%20Z790-PRO%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_Z790-PRO_WIFI/E23332_TUF_GAMING_Z790-PRO_WIFI_UM_V2_WEB.pdf"</code> |
| lga1700-000370 | manual_zh_cn | 校订 | <code>"第二版 2024年1月 C23332"</code> | <code>"第二版 2024年1月 C23332"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_Z790-PRO_WIFI/C23332_TUF_GAMING_Z790-PRO_WIFI_UM_V2_WEB.pdf?model=TUF%20GAMING%20Z790-PRO%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_Z790-PRO_WIFI/C23332_TUF_GAMING_Z790-PRO_WIFI_UM_V2_WEB.pdf"</code> |
| lga1700-000371 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb) or SATA(6Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_4 [by PCH]: PCIe4.0 x4 (64Gb)"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_4 [by PCH]: PCIe4.0 x4 (64Gb) or SATA(6Gb)"</code> |  |
| lga1700-000371 | manual_en | 校订 | <code>"First Edition Nov 2022 E21279"</code> | <code>"First Edition Nov 2022 E21279"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_Z790-PLUS_WIFI/E21279_TUF_GAMING_Z790-PLUS_WIFI_UM_WEB.pdf?model=TUF%20GAMING%20Z790-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_Z790-PLUS_WIFI/E21279_TUF_GAMING_Z790-PLUS_WIFI_UM_WEB.pdf"</code> |
| lga1700-000371 | manual_zh_cn | 校订 | <code>"第一版 2022年11月 C21279"</code> | <code>"第一版 2022年11月 C21279"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_Z790-PLUS_WIFI/C21279_TUG_GAMING_Z790-PLUS_WIFI_UM_WEB.pdf?model=TUF%20GAMING%20Z790-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF_GAMING_Z790-PLUS_WIFI/C21279_TUG_GAMING_Z790-PLUS_WIFI_UM_WEB.pdf"</code> |
| lga1700-000372 | manual_en | 校订 | <code>"Version V3 Oct 2022 E21270"</code> | <code>"Version V3 Oct 2022 E21270"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20Z790-A%20WIFI/E21270_PRIME_Z790-A_WIFI_UM_V3_WEB.pdf?model=PRIME%20Z790-A%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20Z790-A%20WIFI/E21270_PRIME_Z790-A_WIFI_UM_V3_WEB.pdf"</code> |
| lga1700-000372 | manual_zh_cn | 校订 | <code>"第三版 2022年10月 C21270"</code> | <code>"第三版 2022年10月 C21270"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20Z790-A%20WIFI/C21270_PRIME_Z790-A_WIFI_UM_v3_WEB.pdf?model=PRIME%20Z790-A%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME%20Z790-A%20WIFI/C21270_PRIME_Z790-A_WIFI_UM_v3_WEB.pdf"</code> |
| lga1700-000378 | manual_zh_cn | 校订 | <code>"第二版 2022年11月 C21380"</code> | <code>"第二版 2022年10月 C21380"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B760-F_GAMING_WIFI/C21380_ROG_STRIX_B760-F_GAMING_WIFI_UM_v2_WEB_1130.pdf?model=ROG%20STRIX%20B760-F%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B760-F_GAMING_WIFI/C21380_ROG_STRIX_B760-F_GAMING_WIFI_UM_v2_WEB_1130.pdf"</code> |
| lga1700-000378 | manual_en | 校订 | <code>"Version V2 Nov 2022 E21380"</code> | <code>"Version V2 Nov 2022 E21380"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B760-F_GAMING_WIFI/E21380_ROG_STRIX_B760-F_GAMING_WIFI_UM_V2_WEB.pdf?model=ROG%20STRIX%20B760-F%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_B760-F_GAMING_WIFI/E21380_ROG_STRIX_B760-F_GAMING_WIFI_UM_V2_WEB.pdf"</code> |
| lga1700-000379 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:--------------------\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_1) &#124; M2_2\nSlot 5:[PCIe 3.0 x  1] (PCIEX1_2) &#124; M2_3\nSlot 6:[PCIe 3.0 x16] (PCIEX1_3)\nSlot 7:[PCIe 3.0 x16] (PCIEX4)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:--------------------\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_2) &#124; M2_2\nSlot 5:[PCIe 3.0 x  1] (PCIEX1_3) &#124; M2_3\nSlot 6:[PCIe 3.0 x16] (PCIEX1_4)\nSlot 7:[PCIe 3.0 x16] (PCIEX4)"</code> |  |
| lga1700-000382 | manual_en | 校订 | <code>"First Edition Aug 2021 E18933"</code> | <code>"First Edition Aug 2021 E18933"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ProArt_Z690-CREATOR_WIFI/E18933_ProArt_Z690-CREATOR_WIFI_UM_WEB.pdf?model=ProArt%20Z690-CREATOR%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ProArt_Z690-CREATOR_WIFI/E18933_ProArt_Z690-CREATOR_WIFI_UM_WEB.pdf"</code> |
| lga1700-000382 | manual_zh_cn | 校订 | <code>"第一版 2021年9月 C18933"</code> | <code>"第一版 2021年9月 C18933"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ProArt_Z690-CREATOR_WIFI/C18933_ProArt_Z690-CREATOR_WIFI_UM_WEB.pdf?model=ProArt%20Z690-CREATOR%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ProArt_Z690-CREATOR_WIFI/C18933_ProArt_Z690-CREATOR_WIFI_UM_WEB.pdf"</code> |
| lga1700-000383 | manual_en | 校订 | <code>"Version V2 Aug 2021 E19165"</code> | <code>"Version V2 Aug 2021 E19165"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z690-F_GAMING_WIFI/E19165_ROG_STRIX_Z690-F_GAMING_WIFI_UM_V2_WEB.pdf?model=ROG%20STRIX%20Z690-F%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z690-F_GAMING_WIFI/E19165_ROG_STRIX_Z690-F_GAMING_WIFI_UM_V2_WEB.pdf"</code> |
| lga1700-000383 | manual_zh_cn | 校订 | <code>"第二版 2021年8月 C19165"</code> | <code>"第二版 2021年8月 C19165"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z690-F_GAMING_WIFI/C19165_ROG_STRIX_Z690-F_GAMING_WIFI_UM_V2_WEB.pdf?model=ROG%20STRIX%20Z690-F%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z690-F_GAMING_WIFI/C19165_ROG_STRIX_Z690-F_GAMING_WIFI_UM_V2_WEB.pdf"</code> |
| lga1700-000384 | manual_en | 校订 | <code>"Version V2 Feb 2022 E19960"</code> | <code>"Version V2 Feb 2022 E19960"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z690-A_GAMING_WIFI/E19960_ROG_STRIX_Z690-A_GAMING_WIFI_UM_V2_WEB.pdf?model=ROG%20STRIX%20Z690-A%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z690-A_GAMING_WIFI/E19960_ROG_STRIX_Z690-A_GAMING_WIFI_UM_V2_WEB.pdf"</code> |
| lga1700-000384 | manual_zh_cn | 校订 | <code>"第二版 2022年2月 C19960"</code> | <code>"第二版 2022年2月 C19960"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z690-A_GAMING_WIFI/C19960_ROG_STRIX_Z690-A_GAMING_WIFI_UM_V2_WEB.pdf?model=ROG%20STRIX%20Z690-A%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z690-A_GAMING_WIFI/C19960_ROG_STRIX_Z690-A_GAMING_WIFI_UM_V2_WEB.pdf"</code> |
| lga1700-000385 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000385 | manual_en | 校订 | <code>"First Edition Aug 2021 E18708"</code> | <code>"First Edition Aug 2021 E18708"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z690-A/E18708_PRIME_Z690-A_UM_WEB.pdf?model=PRIME%20Z690-A"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z690-A/E18708_PRIME_Z690-A_UM_WEB.pdf"</code> |
| lga1700-000385 | manual_zh_cn | 校订 | <code>"第一版 2021年8月 C18708"</code> | <code>"第一版 2021年8月 C18708"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z690-A/C18708_PRIME_Z690-A_UM_WEB.pdf?model=PRIME%20Z690-A"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/PRIME_Z690-A/C18708_PRIME_Z690-A_UM_WEB.pdf"</code> |
| lga1700-000388 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe3.0 x4 (32Gb)"</code> |  |
| lga1700-000392 | manual_en | 校订 | <code>"First Edition Sep 2021 E19230"</code> | <code>"First Edition Sep 2021 E19230"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG%20STRIX%20B660-F%20GAMING%20WIFI/E19230_ROG_STRIX_B660-F_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B660-F%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG%20STRIX%20B660-F%20GAMING%20WIFI/E19230_ROG_STRIX_B660-F_GAMING_WIFI_UM_WEB.pdf"</code> |
| lga1700-000392 | manual_zh_cn | 校订 | <code>"第一版 2021年10月 C19230"</code> | <code>"第一版 2021年10月 C19230"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG%20STRIX%20B660-F%20GAMING%20WIFI/C19230_ROG_STRIX_B660-F_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B660-F%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG%20STRIX%20B660-F%20GAMING%20WIFI/C19230_ROG_STRIX_B660-F_GAMING_WIFI_UM_WEB.pdf"</code> |
| lga1700-000393 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb) or SATA(6Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_4 [by PCH]: PCIe4.0 x4 (64Gb)"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_4 [by PCH]: PCIe4.0 x4 (64Gb) or SATA(6Gb)"</code> |  |
| lga1700-000393 | manual_en | 校订 | <code>"First Edition Aug 2022 E20581"</code> | <code>"First Edition Aug 2022 E20581"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF%20GAMING%20Z790-PLUS%20WIFI%20D4/E20581_TUF_GAMING_Z790-PLUS_WIFI_D4_UM_WEB_082622.pdf?model=TUF%20GAMING%20Z790-PLUS%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF%20GAMING%20Z790-PLUS%20WIFI%20D4/E20581_TUF_GAMING_Z790-PLUS_WIFI_D4_UM_WEB_082622.pdf"</code> |
| lga1700-000393 | manual_zh_cn | 校订 | <code>"第一版 2022年8月 C20581"</code> | <code>"第一版 2022年8月 C20581"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/TUF%20GAMING%20Z790-PLUS%20WIFI%20D4/C20581_TUG_GAMING_Z790-PLUS_WIFI_D4_UM_WEB.pdf?model=TUF%20GAMING%20Z790-PLUS%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/TUF%20GAMING%20Z790-PLUS%20WIFI%20D4/C20581_TUG_GAMING_Z790-PLUS_WIFI_D4_UM_WEB.pdf"</code> |
| lga1700-000394 | manual_zh_cn | 校订 | <code>"第一版 2022年8月 C20739"</code> | <code>"第一版 2022年9月 C20739"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-A_GAMING_WIFI_D4/C20739_ROG_STRIX_Z790-A_GAMING_WIFI_D4_UM_WEB.pdf?model=ROG%20STRIX%20Z790-A%20GAMING%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-A_GAMING_WIFI_D4/C20739_ROG_STRIX_Z790-A_GAMING_WIFI_D4_UM_WEB.pdf"</code> |
| lga1700-000394 | manual_en | 校订 | <code>"First Edition Aug 2022 E20739"</code> | <code>"First Edition Aug 2022 E20739"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-A_GAMING_WIFI_D4/E20739_ROG_STRIX_Z790-A_GAMING_WIFI_D4_UM_WEB.pdf?model=ROG%20STRIX%20Z790-A%20GAMING%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z790-A_GAMING_WIFI_D4/E20739_ROG_STRIX_Z790-A_GAMING_WIFI_D4_UM_WEB.pdf"</code> |
| lga1700-000395 | manual_en | 校订 | <code>"Version V6 Feb 2022 E19937"</code> | <code>"Version V6 Feb 2022 E19937"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z690-A_GAMING_WIFI_D4/E19937_ROG_STRIX_Z690-A_GAMING_WIFI_D4_UM_V6_WEB.pdf?model=ROG%20STRIX%20Z690-A%20GAMING%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z690-A_GAMING_WIFI_D4/E19937_ROG_STRIX_Z690-A_GAMING_WIFI_D4_UM_V6_WEB.pdf"</code> |
| lga1700-000395 | manual_zh_cn | 校订 | <code>"第六版 2022年2月 C19937"</code> | <code>"第六版 2022年2月 C19937"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z690-A_GAMING_WIFI_D4/C19937_ROG_STRIX_Z690-A_GAMING_WIFI_D4_UM_V6_WEB.pdf?model=ROG%20STRIX%20Z690-A%20GAMING%20WIFI%20D4"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ROG_STRIX_Z690-A_GAMING_WIFI_D4/C19937_ROG_STRIX_Z690-A_GAMING_WIFI_D4_UM_V6_WEB.pdf"</code> |
| lga1700-000398 | sata_non_native | 补充 | <code>null</code> | <code>"-"</code> | 已解决 <code>"原表留空"</code> |
| lga1700-000398 | manual_en | 校订 | <code>"Version 4.3 Apr 2023"</code> | <code>"Version 4.4 Oct 2023"</code> | 链接 <code>"https://www.datocms-assets.com/34299/1683790750-motherboards_n7-z790_digital-manual_230419_v5.pdf"</code> → <code>"https://cdn-g.nzxt.com/dl/1702633502-motherboards_n7-z790_digital-manual_231129-v5.pdf"</code> |
| lga1700-000398 | manual_zh_cn | 校订 | <code>"Version 4.3 Apr 2023"</code> | <code>"Version 4.4 Oct 2023"</code> | 链接 <code>"https://www.datocms-assets.com/34299/1683790750-motherboards_n7-z790_digital-manual_230419_v5.pdf"</code> → <code>"https://cdn-g.nzxt.com/dl/1702633502-motherboards_n7-z790_digital-manual_231129-v5.pdf"</code> |
| lga1700-000399 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000400 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000402 | product_page | 校订 | <code>"MSI Pro H610M-G DDR4"</code> | <code>"https://www.msi.cn/Motherboard/PRO-H610M-G-DDR4"</code> | 链接 <code>"https://www.msi.cn/Motherboard/PRO-H610M-G"</code> → 新值 |
| lga1700-000404 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000405 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000406 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000407 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000408 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000409 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000410 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000412 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000413 | rgb_12v | 校订 | <code>"X"</code> | <code>1</code> |  |
| lga1700-000413 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000414 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000415 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb) or SATA (6Gb)*\nBandwidth Shared:\n*在M2_1插槽内使用SATA M.2会使SATA 5接口失效"</code> | <code>"M2_1 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)*\nBandwidth Shared:\n*在M2_1插槽内使用SATA M.2会使SATA 5接口失效"</code> |  |
| lga1700-000415 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000416 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000417 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000419 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000421 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000422 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000423 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000424 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000425 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000426 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000427 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000428 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000429 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000432 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000433 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000437 | pcie3_x1 | 校订 | <code>"-"</code> | <code>2</code> |  |
| lga1700-000437 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:--------------------\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_1) &#124; M2_2\nSlot 5:[PCIe 3.0 x  1] (PCIEX1_2) &#124; M2_3\nSlot 6:[PCIe 3.0 x16] (PCIEX1_3)\nSlot 7:[PCIe 4.0 x16] (PCIEX4)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:--------------------\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_2) &#124; M2_2\nSlot 5:[PCIe 3.0 x  1] (PCIEX1_3) &#124; M2_3\nSlot 6:[PCIe 3.0 x16] (PCIEX1_4)\nSlot 7:[PCIe 4.0 x16] (PCIEX4)"</code> |  |
| lga1700-000439 | audio_codec_dac | 校订 | <code>"Realtek\nALC1200"</code> | <code>"Realtek\nALC1220"</code> |  |
| lga1700-000442 | pcie3_x1 | 校订 | <code>1</code> | <code>2</code> |  |
| lga1700-000442 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:------M2_2------\nSlot 4:------M2_3------\nSlot 5:[PCIe 3.0 x16] (PCIEX4_1)\nSlot 6:[PCIe 3.0 x  1] (PCIEX1) &#124; M2_4\nSlot 7:[PCIe 3.0 x  4] (PCIEX4_2)"</code> | <code>"Slot 1:[PCIe 3.0 x  1] (PCIEX1_1) &#124; M2_1\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:------M2_2------\nSlot 4:------M2_3------\nSlot 5:[PCIe 3.0 x16] (PCIEX4_1)\nSlot 6:[PCIe 3.0 x  1] (PCIEX1_2) &#124; M2_4\nSlot 7:[PCIe 3.0 x  4] (PCIEX4_2)"</code> |  |
| lga1700-000443 | rgb_12v | 校订 | <code>1</code> | <code>2</code> |  |
| lga1700-000443 | usb_19pin | 校订 | <code>"1x"</code> | <code>"2x"</code> |  |
| lga1700-000443 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000444 | manual_en | 校订 | <code>"Version 1.4 May 2023"</code> | <code>"https://download.msi.com/archive/mnu_exe/mb/PROB660M-AWIFIDDR4_PROB660M-ADDR4100x150.pdf"</code> | 链接 <code>"https://www.msi.cn/Motherboard/PRO-B660M-A-WIFI-DDR4"</code> → 新值 |
| lga1700-000444 | manual_zh_cn | 校订 | <code>"第五版 2023年5月"</code> | <code>"https://download.msi.com/archive/mnu_exe/mb/PROB660M-AWIFIDDR4_PROB660M-ADDR4100x150.pdf"</code> | 链接 <code>"https://www.msi.cn/Motherboard/PRO-B660M-A-WIFI-DDR4"</code> → 新值 |
| lga1700-000445 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:--------------------\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_1)\nSlot 5:[PCIe 3.0 x16] (PCIEX4)\nSlot 6:[PCIe 3.0 x  1] (PCIEX1_2) &#124; \n           M2_WiFi &#124; M2_2\nSlot 7:[PCIe 3.0 x  1] (PCIEX1_3)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 4.0 x16] (PCIEX16)\nSlot 3:--------------------\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_1)\nSlot 5:[PCIe 3.0 x16] (PCIEX4)\nSlot 6:[PCIe 3.0 x  1] (PCIEX1_2) &#124; \n           M2_WiFi &#124; M2_2\nSlot 7:[PCIe 3.0 x  1] (PCIEX1_3)"</code> |  |
| lga1700-000445 | usb2_9pin | 校订 | <code>"2x"</code> | <code>"1x"</code> |  |
| lga1700-000447 | usb_19pin | 校订 | <code>"1x"</code> | <code>"2x"</code> |  |
| lga1700-000448 | usb_19pin | 校订 | <code>"1x"</code> | <code>"2x"</code> |  |
| lga1700-000450 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:--------------------\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_1)\nSlot 5:[PCIe 3.0 x16] (PCIEX4)\nSlot 6:[PCIe 3.0 x  1] (PCIEX1_2) &#124; \n           M2_WiFi &#124; M2_2\nSlot 7:[PCIe 3.0 x  1] (PCIEX1_3)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 4.0 x16] (PCIEX16)\nSlot 3:--------------------\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_1)\nSlot 5:[PCIe 3.0 x16] (PCIEX4)\nSlot 6:[PCIe 3.0 x  1] (PCIEX1_2) &#124; \n           M2_WiFi &#124; M2_2\nSlot 7:[PCIe 3.0 x  1] (PCIEX1_3)"</code> |  |
| lga1700-000450 | usb2_9pin | 校订 | <code>"2x"</code> | <code>"1x"</code> |  |
| lga1700-000451 | wifi | 补充 | <code>"-"</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1700-000457 | audio_codec_dac | 校订 | <code>"Realtek\nALC897"</code> | <code>"Realtek\nALC892/897"</code> |  |
| lga1700-000467 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:------M2_2------\nSlot 4:------M2_3------\nSlot 5:------M2_4------\nSlot 6:[PCIe 4.0 x16] (PCIEX4_1)\nSlot 7:[PCIe 3.0 x16] (PCIEX4_2)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:------M2_2------\nSlot 4:------M2_3------\nSlot 5:------M2_4------\nSlot 6:[PCIe 4.0 x16] (PCIEX4_1)\nSlot 7:[PCIe 4.0 x16] (PCIEX4_2)"</code> |  |
| lga1700-000467 | pcie_x16_generations | 校订 | <code>"1:PCIe 5.0\n1:PCIe 4.0\n1:PCIe 3.0"</code> | <code>"1:PCIe 5.0\n2:PCIe 4.0"</code> |  |
| lga1700-000468 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:------M2_2------\nSlot 4:------M2_3------\nSlot 5:------M2_4------\nSlot 6:[PCIe 4.0 x16] (PCIEX4_1)\nSlot 7:[PCIe 3.0 x16] (PCIEX4_2)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:------M2_2------\nSlot 4:------M2_3------\nSlot 5:------M2_4------\nSlot 6:[PCIe 4.0 x16] (PCIEX4_1)\nSlot 7:[PCIe 4.0 x16] (PCIEX4_2)"</code> |  |
| lga1700-000468 | pcie_x16_generations | 校订 | <code>"1:PCIe 5.0\n1:PCIe 4.0\n1:PCIe 3.0"</code> | <code>"1:PCIe 5.0\n2:PCIe 4.0"</code> |  |
| lga1700-000469 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:------M2_2------\nSlot 4:------M2_3------\nSlot 5:------M2_4------\nSlot 6:[PCIe 4.0 x16] (PCIEX4_1)\nSlot 7:[PCIe 3.0 x16] (PCIEX4_2)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:------M2_2------\nSlot 4:------M2_3------\nSlot 5:------M2_4------\nSlot 6:[PCIe 4.0 x16] (PCIEX4_1)\nSlot 7:[PCIe 4.0 x16] (PCIEX4_2)"</code> |  |
| lga1700-000469 | pcie_x16_generations | 校订 | <code>"1:PCIe 5.0\n1:PCIe 4.0\n1:PCIe 3.0"</code> | <code>"1:PCIe 5.0\n2:PCIe 4.0"</code> |  |
| lga1700-000470 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:------M2_2------\nSlot 4:------M2_3------\nSlot 5:------M2_4------\nSlot 6:[PCIe 4.0 x16] (PCIEX4_1)\nSlot 7:[PCIe 3.0 x16] (PCIEX4_2)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:------M2_2------\nSlot 4:------M2_3------\nSlot 5:------M2_4------\nSlot 6:[PCIe 4.0 x16] (PCIEX4_1)\nSlot 7:[PCIe 4.0 x16] (PCIEX4_2)"</code> |  |
| lga1700-000470 | pcie_x16_generations | 校订 | <code>"1:PCIe 5.0\n1:PCIe 4.0\n1:PCIe 3.0"</code> | <code>"1:PCIe 5.0\n2:PCIe 4.0"</code> |  |
| lga1700-000471 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:------M2_2------\nSlot 4:------M2_3------\nSlot 5:------M2_4------\nSlot 6:[PCIe 4.0 x16] (PCIEX4_1)\nSlot 7:[PCIe 3.0 x16] (PCIEX4_2)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:------M2_2------\nSlot 4:------M2_3------\nSlot 5:------M2_4------\nSlot 6:[PCIe 4.0 x16] (PCIEX4_1)\nSlot 7:[PCIe 4.0 x16] (PCIEX4_2)"</code> |  |
| lga1700-000471 | pcie_x16_generations | 校订 | <code>"1:PCIe 5.0\n1:PCIe 4.0\n1:PCIe 3.0"</code> | <code>"1:PCIe 5.0\n2:PCIe 4.0"</code> |  |
| lga1700-000473 | pcie3_x1 | 校订 | <code>"-"</code> | <code>2</code> |  |
| lga1700-000473 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:--------------------\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_1) &#124; M2_2\nSlot 5:[PCIe 3.0 x  1] (PCIEX1_2) &#124; M2_3\nSlot 6:[PCIe 3.0 x16] (PCIEX1_3)\nSlot 7:[PCIe 4.0 x16] (PCIEX4)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:--------------------\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_2) &#124; M2_2\nSlot 5:[PCIe 3.0 x  1] (PCIEX1_3) &#124; M2_3\nSlot 6:[PCIe 3.0 x16] (PCIEX1_4)\nSlot 7:[PCIe 4.0 x16] (PCIEX4)"</code> |  |
| lga1700-000475 | pcie3_x1 | 校订 | <code>"-"</code> | <code>2</code> |  |
| lga1700-000475 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:--------------------\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_1) &#124; M2_2\nSlot 5:[PCIe 3.0 x  1] (PCIEX1_2) &#124; M2_3\nSlot 6:[PCIe 3.0 x16] (PCIEX1_3)\nSlot 7:[PCIe 4.0 x16] (PCIEX4)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:--------------------\nSlot 4:[PCIe 3.0 x  1] (PCIEX1_2) &#124; M2_2\nSlot 5:[PCIe 3.0 x  1] (PCIEX1_3) &#124; M2_3\nSlot 6:[PCIe 3.0 x16] (PCIEX1_4)\nSlot 7:[PCIe 4.0 x16] (PCIEX4)"</code> |  |
| lga1700-000476 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_4 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)*\nBandwidth Shared:\n*在M2_4处使用PCIe M.2会使SATA3 2&amp;3接口失效"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_3 [by PCH]: PCIe4.0 x4 (64Gb)\nM2_4 [by PCH]: PCIe4.0 x4 (64Gb) or SATA (6Gb)"</code> |  |
| lga1700-000476 | pcie_layout | 校订 | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:------M2_2------\nSlot 4:------M2_3------\nSlot 5:------M2_4------\nSlot 6:[PCIe 4.0 x16] (PCIEX4_1)\nSlot 7:[PCIe 3.0 x16] (PCIEX4_2)"</code> | <code>"Slot 1:------M2_1------\nSlot 2:[PCIe 5.0 x16] (PCIEX16)\nSlot 3:------M2_2------\nSlot 4:------M2_3------\nSlot 5:------M2_4------\nSlot 6:[PCIe 4.0 x16] (PCIEX4_1)\nSlot 7:[PCIe 4.0 x16] (PCIEX4_2)"</code> |  |
| lga1700-000476 | pcie_x16_generations | 校订 | <code>"1:PCIe 5.0\n1:PCIe 4.0\n1:PCIe 3.0"</code> | <code>"1:PCIe 5.0\n2:PCIe 4.0"</code> |  |
| lga1700-000476 | sata_count | 校订 | <code>"6x*"</code> | <code>"4x"</code> | sata_count <code>{"value":6,"status":"conditional"}</code> → <code>{"value":4,"status":"known"}</code> |
| lga1700-000479 | manual_en | 校订 | <code>"First Edition Oct 2022 E20704"</code> | <code>"First Edition Oct 2022 E20704"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ProArt_Z790-CREATOR_WIFI/E20704_ProArt_Z790-CREATOR_WIFI_UM_WEB.pdf?model=ProArt%20Z790-CREATOR%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ProArt_Z790-CREATOR_WIFI/E20704_ProArt_Z790-CREATOR_WIFI_UM_WEB.pdf"</code> |
| lga1700-000479 | manual_zh_cn | 校订 | <code>"第一版 2022年10月 C20704"</code> | <code>"第一版 2022年10月 C20704"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/LGA1700/ProArt_Z790-CREATOR_WIFI/C20704_ProArt_Z790-CREATOR_WIFI_WEB.pdf?model=ProArt%20Z790-CREATOR%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/LGA1700/ProArt_Z790-CREATOR_WIFI/C20704_ProArt_Z790-CREATOR_WIFI_WEB.pdf"</code> |

## AM5 共 339 条记录，校订 216 项，补充 32 项，跳转变化 162 项，归一化变化 17 项。

| ID | 字段 | 类别 | 原值 | 新值 | 跳转、归一化与批注 |
| --- | --- | --- | --- | --- | --- |
| am5-000001 | manual_zh_cn | 补充 | <code>null</code> | <code>"版本1.3 2026年2月"</code> | 链接 <code>null</code> → <code>"https://download.msi.cn/archive/mnu_exe/mb/MEGX870EGODLIKE_SChinese.pdf"</code> |
| am5-000004 | rear_usb_total | 校订 | <code>"8A4C"</code> | <code>"9A4C"</code> | rear_usb_total <code>{"a":8,"c":4}</code> → <code>{"a":9,"c":4}</code> |
| am5-000004 | rear_usb_a_10g | 校订 | <code>8</code> | <code>9</code> |  |
| am5-000004 | manual_zh_cn | 补充 | <code>null</code> | <code>"第四版 2025年7月 C26676"</code> | 链接 <code>null</code> → <code>"https://dlcdnets.asus.com/pub/ASUS/mb/SocketAM5/ROG_STRIX_X870E-E_GAMING_WIFI/C26676_ROG_STRIX_X870E-E_GAMING_WIFI_EM_V4_WEB.pdf"</code> |
| am5-000005 | manual_en | 补充 | <code>null</code> | <code>"First Edition Oct 2024 E23930"</code> | 链接 <code>null</code> → <code>"https://dlcdnets.asus.com/pub/ASUS/mb/SocketAM5/ProArt_X870E-CREATOR_WIFI/E23930_ProArt_X870E-CREATOR_WIFI_EM_WEB.pdf"</code> |
| am5-000005 | manual_zh_cn | 补充 | <code>null</code> | <code>"第一版 2024年9月 C23930"</code> | 链接 <code>null</code> → <code>"https://dlcdnets.asus.com/pub/ASUS/mb/SocketAM5/ProArt_X870E-CREATOR_WIFI/C23930_ProArt_X870E-CREATOR_WIFI_EM_WEB.pdf"</code> |
| am5-000010 | manual_zh_cn | 补充 | <code>null</code> | <code>"版本1.2 2026年3月"</code> | 链接 <code>null</code> → <code>"https://download.msi.cn/archive/mnu_exe/mb/MPGX870ECARBONWIFI_SChinese.pdf"</code> |
| am5-000011 | usb2_9pin | 校订 | <code>"2.5x*"</code> | <code>"2x"</code> |  |
| am5-000011 | rgb_5v | 校订 | <code>"4*"</code> | <code>3</code> |  |
| am5-000013 | manual_en | 校订 | <code>"24.09.24"</code> | <code>"26.02.10"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/AX87A-A5T(X870E%20VALKYRIE)_(EN+RU+KR+TC)_240924.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/AX87A-A5T(X870E%20VALKYRIE)_(EN+RU+KR+TC)_260210.pdf"</code> |
| am5-000014 | pcie3_x4 | 补充 | <code>null</code> | <code>"-"</code> |  |
| am5-000014 | manual_en | 校订 | <code>"Version V2 Sep 2022 E21195"</code> | <code>"Version V2 Sep 2022 E21195"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_CROSSHAIR_X670E_EXTREME/E21195_ROG_CROSSHAIR_X670E_EXTREME_UM_V2_WEB.pdf?model=ROG%20CROSSHAIR%20X670E%20EXTREME"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_CROSSHAIR_X670E_EXTREME/E21195_ROG_CROSSHAIR_X670E_EXTREME_UM_V2_WEB.pdf"</code> |
| am5-000014 | manual_zh_cn | 校订 | <code>"第二版 2022年9月 C21195"</code> | <code>"第二版 2022年9月 C21195"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_CROSSHAIR_X670E_EXTREME/C21195_ROG_CROSSHAIR_X670E_EXTREME_V2_WEB.pdf?model=ROG%20CROSSHAIR%20X670E%20EXTREME"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_CROSSHAIR_X670E_EXTREME/C21195_ROG_CROSSHAIR_X670E_EXTREME_V2_WEB.pdf"</code> |
| am5-000016 | fan_headers | 校订 | <code>"9x"</code> | <code>"8x"</code> |  |
| am5-000020 | manual_en | 校订 | <code>"Version V3 Sep 2022 E21169"</code> | <code>"Version V3 Sep 2022 E21169"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20HERO/E21169_ROG_CROSSHAIR_X670E_HERO_UM_V3_WEB.pdf?model=ROG%20CROSSHAIR%20X670E%20HERO"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20HERO/E21169_ROG_CROSSHAIR_X670E_HERO_UM_V3_WEB.pdf"</code> |
| am5-000020 | manual_zh_cn | 校订 | <code>"第二版 2022年7月 C20506"</code> | <code>"第二版 2022年7月 C20506"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20HERO/C20506_ROG_CROSSHAIR_X670E_HERO_V2_WEB.pdf?model=ROG%20CROSSHAIR%20X670E%20HERO"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20HERO/C20506_ROG_CROSSHAIR_X670E_HERO_V2_WEB.pdf"</code> |
| am5-000023 | manual_zh_cn | 校订 | <code>"第二版 2023年11月 C21442"</code> | <code>"第二版 2023年11月 C21442"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/ROG_STRIX_X670E-A_GAMING_WIFI/C21442_ROG_STRIX_X670E-A_GAMING_WIFI_UM_V2_WEB.pdf?model=ROG%20STRIX%20X670E-A%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/ROG_STRIX_X670E-A_GAMING_WIFI/C21442_ROG_STRIX_X670E-A_GAMING_WIFI_UM_V2_WEB.pdf"</code> |
| am5-000025 | rear_usb_a_5g | 校订 | <code>4</code> | <code>5</code> |  |
| am5-000039 | manual_en | 校订 | <code>"24.01.29"</code> | <code>"26.02.10"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/AX67A-A5T(X670E%20VALKYRIE)_(EN+RU+KR+TC)_240129.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/AX67A-A5T(X670E%20VALKYRIE)_(EN+RU+KR+TC)_260210.pdf"</code> |
| am5-000040 | rear_usb_c | 校订 | <code>"2xUSB4\n1x20G"</code> | <code>"2xUSB4\n1x10G"</code> |  |
| am5-000040 | manual_en | 校订 | <code>"Version V2 Sep 2022 E21171"</code> | <code>"Version V2 Sep 2022 E21171"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20GENE/E21171_ROG_CROSSHAIR_X670E_GENE_UM_V2_WEB.pdf?model=ROG%20CROSSHAIR%20X670E%20GENE"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20GENE/E21171_ROG_CROSSHAIR_X670E_GENE_UM_V2_WEB.pdf"</code> |
| am5-000040 | manual_zh_cn | 校订 | <code>"第二版 2022年9月 C21171"</code> | <code>"第二版 2022年9月 C21171"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20GENE/C21171_ROG_CROSSHAIR_X670E_GENE_UM_V2_WEB.pdf?model=ROG%20CROSSHAIR%20X670E%20GENE"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20GENE/C21171_ROG_CROSSHAIR_X670E_GENE_UM_V2_WEB.pdf"</code> |
| am5-000041 | sata_count | 补充 | <code>"2x\nOn\nRog\nFps-II\nCard"</code> | <code>"0x*"</code> | 批注 附卡可提供 2 口<br>sata_count <code>{"value":null,"status":"unknown","onCard":2}</code> → <code>{"value":0,"status":"conditional"}</code> |
| am5-000041 | audio_jacks | 校订 | <code>"1x\non \nHive"</code> | <code>"2x\non \nHive"</code> |  |
| am5-000041 | manual_en | 校订 | <code>"Version V2 Aug 2022 E20630"</code> | <code>"Version V2 Aug 2022 E20630"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_X670E-I_GAMING_WIFI/E20630_ROG_STRIX_X670E-I_GAMING_WIFI_UM_V2_WEB.pdf?model=ROG%20STRIX%20X670E-I%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_X670E-I_GAMING_WIFI/E20630_ROG_STRIX_X670E-I_GAMING_WIFI_UM_V2_WEB.pdf"</code> |
| am5-000041 | manual_zh_cn | 校订 | <code>"第二版 2022年8月 C20630"</code> | <code>"第二版 2022年8月 C20630"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_X670E-I_GAMING_WIFI/C20630_ROG_STRIX_X670E-I_GAMING_WIFI_V2_WEB.pdf?model=ROG%20STRIX%20X670E-I%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_X670E-I_GAMING_WIFI/C20630_ROG_STRIX_X670E-I_GAMING_WIFI_V2_WEB.pdf"</code> |
| am5-000042 | sata_count | 补充 | <code>"2x\nOn\nRog\nFps\nCard"</code> | <code>"0x*"</code> | 批注 附卡可提供 2 口<br>sata_count <code>{"value":null,"status":"unknown","onCard":2}</code> → <code>{"value":0,"status":"conditional"}</code> |
| am5-000042 | manual_zh_cn | 补充 | <code>null</code> | <code>"第一版 2024年10月 C24082"</code> | 链接 <code>null</code> → <code>"https://dlcdnets.asus.com/pub/ASUS/mb/SocketAM5/ROG_STRIX_X870-I_GAMING_WIFI/C24082_ROG_STRIX_X870-I_GAMING_WIFI_EM_WEB.pdf"</code> |
| am5-000043 | manual_en | 补充 | <code>null</code> | <code>"First Edition Sep 2024 E24078"</code> | 链接 <code>null</code> → <code>"https://dlcdnets.asus.com/pub/ASUS/mb/SocketAM5/ROG_STRIX_X870-F_GAMING_WIFI/E24078_ROG_STRIX_X870-F_GAMING_WIFI_EM_WEB.pdf"</code> |
| am5-000053 | manual_zh_cn | 补充 | <code>null</code> | <code>"版本1.1 2026年11月"</code> | 链接 <code>null</code> → <code>"https://download.msi.cn/archive/mnu_exe/mb/MAGX870TOMAHAWKWIFI_SChinese.pdf"</code> |
| am5-000054 | vcore_mosfet | 补充 | <code>"TBD"</code> | <code>"SPS\n60A"</code> |  |
| am5-000054 | manual_zh_cn | 补充 | <code>null</code> | <code>"版本2.2 2025年2月"</code> | 链接 <code>null</code> → <code>"https://download.msi.cn/archive/mnu_exe/mb/X870GAMINGPLUSWIFI_SChinese.pdf"</code> |
| am5-000055 | manual_zh_cn | 补充 | <code>null</code> | <code>"版本1.1 2025年2月"</code> | 链接 <code>null</code> → <code>"https://download.msi.cn/archive/mnu_exe/mb/PROX870-PWIFI_SChinese.pdf"</code> |
| am5-000059 | manual_en | 校订 | <code>"First Edition July 2022 E20246"</code> | <code>"First Edition July 2022 E20246"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650E-E%20GAMING%20WIFI/E20246_ROG_STRIX_B650E-E_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B650E-E%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650E-E%20GAMING%20WIFI/E20246_ROG_STRIX_B650E-E_GAMING_WIFI_UM_WEB.pdf"</code> |
| am5-000059 | manual_zh_cn | 校订 | <code>"第一版 2022年9月 C20246"</code> | <code>"第一版 2022年9月 C20246"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650E-E%20GAMING%20WIFI/C20246_ROG_STRIX_B650E-E_GAMING_WIFI_UM_WEB_0902.pdf?model=ROG%20STRIX%20B650E-E%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650E-E%20GAMING%20WIFI/C20246_ROG_STRIX_B650E-E_GAMING_WIFI_UM_WEB_0902.pdf"</code> |
| am5-000060 | manual_en | 校订 | <code>"Version V2 Sep 2022 E21240"</code> | <code>"Version V2 Sep 2022 E21240"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-F_GAMING_WIFI/E21240_ROG_STRIX_B650E-F_GAMING_WIFI_UM_V2_WEB.pdf?model=ROG%20STRIX%20B650E-F%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-F_GAMING_WIFI/E21240_ROG_STRIX_B650E-F_GAMING_WIFI_UM_V2_WEB.pdf"</code> |
| am5-000060 | manual_zh_cn | 校订 | <code>"第一版 2022年9月 C20247"</code> | <code>"第一版 2022年9月 C20247"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-F_GAMING_WIFI/C20247_ROG_STRIX_B650E-F_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B650E-F%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-F_GAMING_WIFI/C20247_ROG_STRIX_B650E-F_GAMING_WIFI_UM_WEB.pdf"</code> |
| am5-000061 | pcie4_x4 | 补充 | <code>null</code> | <code>"-"</code> |  |
| am5-000061 | spdif | 校订 | <code>1</code> | <code>"X"</code> |  |
| am5-000061 | manual_en | 校订 | <code>"First Edition Sep 2022 E20248"</code> | <code>"First Edition Sep 2022 E20248"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650-A%20GAMING%20WIFI/E20268_ROG_STRIX_B650-A_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B650-A%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650-A%20GAMING%20WIFI/E20268_ROG_STRIX_B650-A_GAMING_WIFI_UM_WEB.pdf"</code> |
| am5-000061 | manual_zh_cn | 校订 | <code>"第一版 2022年8月 C20248"</code> | <code>"第一版 2022年8月 C20248"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650-A%20GAMING%20WIFI/C20268_ROG_STRIX_B650-A_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B650-A%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650-A%20GAMING%20WIFI/C20268_ROG_STRIX_B650-A_GAMING_WIFI_UM_WEB.pdf"</code> |
| am5-000062 | pcie4_x4 | 补充 | <code>null</code> | <code>"-"</code> |  |
| am5-000062 | manual_en | 校订 | <code>"Version V3 Apr 2023 E21902"</code> | <code>"Version V3 Apr 2023 E21902"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF%20GAMING%20B650-PLUS%20WIFI/E21902_TUF_GAMING_B650-PLUS_WIFI_UM_V3_WEB.pdf?model=TUF%20GAMING%20B650-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF%20GAMING%20B650-PLUS%20WIFI/E21902_TUF_GAMING_B650-PLUS_WIFI_UM_V3_WEB.pdf"</code> |
| am5-000062 | manual_zh_cn | 校订 | <code>"第一版 2022年11月 C20730"</code> | <code>"第一版 2022年11月 C20730"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF%20GAMING%20B650-PLUS%20WIFI/C20730_TUF_GAMING_B650-PLUS_WIFI_UM_v2_12P_WEB.pdf?model=TUF%20GAMING%20B650-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF%20GAMING%20B650-PLUS%20WIFI/C20730_TUF_GAMING_B650-PLUS_WIFI_UM_v2_12P_WEB.pdf"</code> |
| am5-000063 | spdif | 校订 | <code>"X"</code> | <code>1</code> |  |
| am5-000063 | manual_en | 校订 | <code>"First Edition Aug 2022 E20333"</code> | <code>"First Edition Aug 2022 E20333"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650-PLUS/E20333_PRIME_B650-PLUS_UM_WEB.pdf?model=PRIME%20B650-PLUS"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650-PLUS/E20333_PRIME_B650-PLUS_UM_WEB.pdf"</code> |
| am5-000063 | manual_zh_cn | 校订 | <code>"第一版 2022年8月 C20333"</code> | <code>"第一版 2022年8月 C20333"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650-PLUS/C20333_PRIME_B650-PLUS_UM_WEB.pdf?model=PRIME%20B650-PLUS"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650-PLUS/C20333_PRIME_B650-PLUS_UM_WEB.pdf"</code> |
| am5-000064 | manual_en | 校订 | <code>"First Edition Aug 2022 E20197"</code> | <code>"First Edition Aug 2022 E20197"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF_GAMING_B650M-PLUS_WIFI/E20197_TUF_GAMING_B650M-PLUS_WIFI_UM_WEB.pdf?model=TUF%20GAMING%20B650M-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF_GAMING_B650M-PLUS_WIFI/E20197_TUF_GAMING_B650M-PLUS_WIFI_UM_WEB.pdf"</code> |
| am5-000064 | manual_zh_cn | 校订 | <code>"第一版 2022年8月 C20197"</code> | <code>"第一版 2022年8月 C20197"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF_GAMING_B650M-PLUS_WIFI/C20197_TUF_GAMING_B650M-PLUS_WIFI_UM_12P_WEB.pdf?model=TUF%20GAMING%20B650M-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF_GAMING_B650M-PLUS_WIFI/C20197_TUF_GAMING_B650M-PLUS_WIFI_UM_12P_WEB.pdf"</code> |
| am5-000065 | manual_zh_cn | 校订 | <code>"第一版 2023年4月 C21820"</code> | <code>"第一版 2023年4月 C21820"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_B650M-E_WIFI/C21820_TUF_GAMING_B650M-E_WIFI_UM_12P_WEB.pdf?model=TUF%20GAMING%20B650M-E%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_B650M-E_WIFI/C21820_TUF_GAMING_B650M-E_WIFI_UM_12P_WEB.pdf"</code> |
| am5-000065 | manual_en | 校订 | <code>"First Edition Apr 2023 E21820"</code> | <code>"Revised Edition V2 Feb 2024 E23366"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_B650M-E_WIFI/E21820_TUF_GAMING_B650M-E_WIFI_UM_WEB.pdf?model=TUF%20GAMING%20B650M-E%20WIFI"</code> → <code>"https://dlcdnets.asus.com/pub/ASUS/mb/SocketAM5/TUF_GAMING_B650M-E_WIFI/E23366_TUF_GAMING_B650M-E_WIFI_V2_WEB.pdf"</code> |
| am5-000066 | manual_en | 校订 | <code>"First Edition Sep 2022 E20253"</code> | <code>"First Edition Sep 2022 E20253"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-I_GAMING_WIFI/E20253_ROG_STRIX_B650E-I_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B650E-I%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-I_GAMING_WIFI/E20253_ROG_STRIX_B650E-I_GAMING_WIFI_UM_WEB.pdf"</code> |
| am5-000066 | manual_zh_cn | 校订 | <code>"第一版 2022年9月 C20253"</code> | <code>"第一版 2022年9月 C20253"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-I_GAMING_WIFI/C20253_ROG_STRIX_B650E-I_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B650E-I%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-I_GAMING_WIFI/C20253_ROG_STRIX_B650E-I_GAMING_WIFI_UM_WEB.pdf"</code> |
| am5-000074 | manual_en | 校订 | <code>"Rev. 1002 Jan 2024"</code> | <code>"Rev. 1103"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b650-eagle-ax_ud-ac_1002_e.pdf?v=6374658e7c527373e6a080ff09835a5c"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b650-eagle-ax_ud-ac_1103_e.pdf?v=962abfd065d97cd25c57eaba65e0c6eb"</code> |
| am5-000074 | manual_zh_cn | 校订 | <code>"Rev. 1002 2024年1月"</code> | <code>"Rev. 1103"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b650-eagle-ax_ud-ac_1002_sc.pdf?v=bec4c0683843d66b23e8d1c0b3a10431"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b650-eagle-ax_ud-ac_1103_sc.pdf?v=99ccecc60edb2bf2936976d19c4ddddc"</code> |
| am5-000090 | manual_zh_cn | 校订 | <code>"版本1.0 2022年7月"</code> | <code>"https://download.asrock.com/Manual/B650E%20PG%20Riptide%20WiFi_CN.pdf"</code> | 已解决 <code>"文件名为 TC，未确认是简体中文手册。"</code><br>链接 <code>null</code> → 新值 |
| am5-000092 | audio_jacks | 校订 | <code>"2x"</code> | <code>"3x"</code> |  |
| am5-000092 | spdif | 校订 | <code>1</code> | <code>"X"</code> |  |
| am5-000097 | manual_en | 校订 | <code>"24.01.29"</code> | <code>"25.09.17"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/AB65B-M5T(B650M-SILVER)_(EN+RU+KR+TC)_240129.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/AB65B-M5T(B650M-SILVER)_(EN+RU+KR+TC)_250917.pdf"</code> |
| am5-000098 | manual_en | 校订 | <code>"24.01.29"</code> | <code>"25.09.17"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/AB65A-M5T(B650EGTQ)_(EN+RU+KR+TC)_240129.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/AB65A-M5T(B650EGTQ)_(EN+RU+KR+TC)_250917.pdf"</code> |
| am5-000104 | rear_usb_c | 校订 | <code>"1x20G"</code> | <code>"1x10G"</code> |  |
| am5-000104 | manual_en | 校订 | <code>"Version 3.3 Apr 2023"</code> | <code>"Version 3.3 Apr 2023"</code> | 链接 <code>"https://www.datocms-assets.com/34299/1683790896-motherboards_n7-b650e_digital-manual_230419_v5.pdf"</code> → <code>"https://cdn-g.nzxt.com/dl/1683790896-motherboards_n7-b650e_digital-manual_230419_v5.pdf"</code> |
| am5-000104 | manual_zh_cn | 校订 | <code>"版本3.3 2023年4月"</code> | <code>"版本3.3 2023年4月"</code> | 链接 <code>"https://www.datocms-assets.com/34299/1683790896-motherboards_n7-b650e_digital-manual_230419_v5.pdf"</code> → <code>"https://cdn-g.nzxt.com/dl/1683790896-motherboards_n7-b650e_digital-manual_230419_v5.pdf"</code> |
| am5-000106 | manual_en | 校订 | <code>"Version V2 Nov 2022 E21388"</code> | <code>"Version V2 Nov 2022 E21388"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650M-A_WIFI/E21388_PRIME_B650M-A_WIFI_UM_V2_WEB.pdf?model=PRIME%20B650M-A%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650M-A_WIFI/E21388_PRIME_B650M-A_WIFI_UM_V2_WEB.pdf"</code> |
| am5-000106 | manual_zh_cn | 校订 | <code>"第一版 2022年9月 C20571"</code> | <code>"第一版 2022年9月 C20571"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650M-A_WIFI/C20571_PRIME_B650M-A_WIFI_UM_WEB.pdf?model=PRIME%20B650M-A%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650M-A_WIFI/C20571_PRIME_B650M-A_WIFI_UM_WEB.pdf"</code> |
| am5-000107 | manual_en | 校订 | <code>"First Edition May 2023 E21896"</code> | <code>"First Edition May 2023 E21896"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-K/E21896_PRIME_B650M-K_UM_WEB_051223.pdf?model=PRIME%20B650M-K"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-K/E21896_PRIME_B650M-K_UM_WEB_051223.pdf"</code> |
| am5-000107 | manual_zh_cn | 校订 | <code>"第一版 2023年5月 C21896"</code> | <code>"第一版 2023年5月 C21896"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-K/C21896_PRIME_B650M-K_UM_12P_WEB.pdf?model=PRIME%20B650M-K"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-K/C21896_PRIME_B650M-K_UM_12P_WEB.pdf"</code> |
| am5-000108 | manual_en | 校订 | <code>"First Edition Nov 2023 E22817"</code> | <code>"First Edition Nov 2023 E22817"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-R/E22817_PRIME_B650M-R_UM_WEB.pdf?model=PRIME%20B650M-R"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-R/E22817_PRIME_B650M-R_UM_WEB.pdf"</code> |
| am5-000108 | manual_zh_cn | 校订 | <code>"第一版 2023年11月 C22817"</code> | <code>"第一版 2023年11月 C22817"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-R/C22817_PRIME_B650M-R_UM_WEB.pdf?model=PRIME%20B650M-R"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-R/C22817_PRIME_B650M-R_UM_WEB.pdf"</code> |
| am5-000109 | board_size | 校订 | <code>"mATX\n226 x 221"</code> | <code>"mATX\n226 x 218"</code> |  |
| am5-000112 | pcie3_x1 | 校订 | <code>4</code> | <code>1</code> |  |
| am5-000113 | pcie3_x1 | 校订 | <code>4</code> | <code>1</code> |  |
| am5-000113 | manual_en | 补充 | <code>null</code> | <code>"Version 1.3 Dec 2024"</code> | 链接 <code>null</code> → <code>"https://download.msi.cn/archive/mnu_exe/mb/B650MGAMINGWIFI_EN.pdf"</code> |
| am5-000113 | manual_zh_cn | 补充 | <code>null</code> | <code>"版本1.3 2024年12月"</code> | 链接 <code>null</code> → <code>"https://download.msi.cn/archive/mnu_exe/mb/B650MGAMINGWIFI_SC.pdf"</code> |
| am5-000125 | manual_en | 校订 | <code>"24.02.05"</code> | <code>"25.09.17"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/AB65B-M5S(B650MP-E%20PRO)_(EN+RU+KR+TC)_240205.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/AB65B-M5S(B650MP-E%20PRO)_(EN+RU+KR+TC)_250917.pdf"</code> |
| am5-000126 | manual_en | 校订 | <code>"24.01.26"</code> | <code>"25.09.17"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/AB65C-M5S(B650MT)_(EN+RU+KR+TC)_240126.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/AB65C-M5S(B650MT)_(EN+RU+KR+TC)_250917.pdf"</code> |
| am5-000127 | pcie_x16_count | 校订 | <code>"2x"</code> | <code>"1x"</code> | pcie_x16_count <code>{"value":2,"status":"known"}</code> → <code>{"value":1,"status":"known"}</code> |
| am5-000128 | pcie_x16_count | 校订 | <code>"2x"</code> | <code>"1x"</code> | pcie_x16_count <code>{"value":2,"status":"known"}</code> → <code>{"value":1,"status":"known"}</code> |
| am5-000129 | pcie_x16_count | 校订 | <code>"2x"</code> | <code>"1x"</code> | pcie_x16_count <code>{"value":2,"status":"known"}</code> → <code>{"value":1,"status":"known"}</code> |
| am5-000129 | rgb_12v | 校订 | <code>1</code> | <code>0</code> |  |
| am5-000130 | pcie_x16_count | 校订 | <code>"2x"</code> | <code>"1x"</code> | pcie_x16_count <code>{"value":2,"status":"known"}</code> → <code>{"value":1,"status":"known"}</code> |
| am5-000132 | form_factor | 校订 | <code>"Mini-ITX"</code> | <code>"M-ATX"</code> | 已解决 <code>"板型列为 Mini-ITX，尺寸列标为 mATX 244 × 210。筛选保留原表板型，请核对实物。"</code><br>form <code>"itx"</code> → <code>"matx"</code> |
| am5-000133 | pcie_x16_generations | 校订 | <code>"1:PCIe 5.0"</code> | <code>"1:PCIe 4.0"</code> |  |
| am5-000133 | pcie_layout | 校订 | <code>"Slot 1:[PCIe 5.0 x16] (PCIEX16)"</code> | <code>"Slot 1:[PCIe 4.0 x16] (PCIEX16)"</code> |  |
| am5-000135 | front_usb_c | 校订 | <code>"1x10G"</code> | <code>"1x  5G"</code> |  |
| am5-000136 | manual_en | 校订 | <code>"First Edition Mar 2023 E21751"</code> | <code>"First Edition Mar 2023 E21751"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_A620M-PLUS_WIFI/E21751_TUF_GAMING_A620M-PLUS_WIFI_UM_WEB_032423.pdf?model=TUF%20GAMING%20A620M-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_A620M-PLUS_WIFI/E21751_TUF_GAMING_A620M-PLUS_WIFI_UM_WEB_032423.pdf"</code> |
| am5-000136 | manual_zh_cn | 校订 | <code>"第一版 2023年3月 C21751"</code> | <code>"第一版 2023年3月 C21751"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_A620M-PLUS_WIFI/C21751_TUF_GAMING_A620M-PLUS_WIFI_UM_WEB_0320.pdf?model=TUF%20GAMING%20A620M-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_A620M-PLUS_WIFI/C21751_TUF_GAMING_A620M-PLUS_WIFI_UM_WEB_0320.pdf"</code> |
| am5-000137 | manual_en | 校订 | <code>"First Edition Mar 2023 E21802"</code> | <code>"First Edition Mar 2023 E21802"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-A/E21802_PRIME_A620M-A_UM_WEB.pdf?model=PRIME%20A620M-A"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-A/E21802_PRIME_A620M-A_UM_WEB.pdf"</code> |
| am5-000137 | manual_zh_cn | 校订 | <code>"第一版 2023年3月 C21802"</code> | <code>"第一版 2023年3月 C21802"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-A/C21802_PRIME_A620M-A_UM_WEB.pdf?model=PRIME%20A620M-A"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-A/C21802_PRIME_A620M-A_UM_WEB.pdf"</code> |
| am5-000138 | manual_zh_cn | 校订 | <code>"第一版 2023年8月 C22288"</code> | <code>"第一版 2023年8月 C22288"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/A620M-AYW_WIFI/C22288_A620M-AYW_WIFI_UM_V1_12P_WEB.pdf?model=A620M-AYW%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/A620M-AYW_WIFI/C22288_A620M-AYW_WIFI_UM_V1_12P_WEB.pdf"</code> |
| am5-000139 | manual_en | 校订 | <code>"First Edition May 2023 E21944"</code> | <code>"First Edition May 2023 E21944"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-E/E21944_PRIME_A620M-E_UM_WEB.pdf?model=PRIME%20A620M-E"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-E/E21944_PRIME_A620M-E_UM_WEB.pdf"</code> |
| am5-000139 | manual_zh_cn | 校订 | <code>"第一版 2023年5月 C21944"</code> | <code>"第一版 2023年5月 C21944"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-E/C21944_PRIME_A620M-E_UM_WEB.pdf?model=PRIME%20A620M-E"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-E/C21944_PRIME_A620M-E_UM_WEB.pdf"</code> |
| am5-000140 | manual_en | 校订 | <code>"First Edition May 2023 E21945"</code> | <code>"First Edition May 2023 E21945"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-K/E21945_PRIME_A620M-K_UM_WEB.pdf?model=PRIME%20A620M-K"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-K/E21945_PRIME_A620M-K_UM_WEB.pdf"</code> |
| am5-000140 | manual_zh_cn | 校订 | <code>"第一版 2023年5月 C21945"</code> | <code>"第一版 2023年5月 C21945"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-K/C21945_PRIME_A620M-K_UM_WEB.pdf?model=PRIME%20A620M-K"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-K/C21945_PRIME_A620M-K_UM_WEB.pdf"</code> |
| am5-000146 | manual_en | 校订 | <code>"24.02.05"</code> | <code>"25.09.16"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/AA62A-M5S(A620MP-E%20PRO)_(EN+RU+KR+TC)_240205.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/AA62A-M5S(A620MP-E%20PRO)_(EN+RU+KR+TC)_250916.pdf"</code> |
| am5-000147 | pcie_x16_count | 校订 | <code>"2x"</code> | <code>"1x"</code> | pcie_x16_count <code>{"value":2,"status":"known"}</code> → <code>{"value":1,"status":"known"}</code> |
| am5-000148 | pcie_x16_count | 校订 | <code>"2x"</code> | <code>"1x"</code> | pcie_x16_count <code>{"value":2,"status":"known"}</code> → <code>{"value":1,"status":"known"}</code> |
| am5-000149 | front_usb_c | 校订 | <code>"1x10G\nport"</code> | <code>"1x5G\nport"</code> |  |
| am5-000150 | pcie3_x4 | 补充 | <code>null</code> | <code>"-"</code> |  |
| am5-000150 | manual_en | 校订 | <code>"Version V2 Sep 2022 E21195"</code> | <code>"Version V2 Sep 2022 E21195"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_CROSSHAIR_X670E_EXTREME/E21195_ROG_CROSSHAIR_X670E_EXTREME_UM_V2_WEB.pdf?model=ROG%20CROSSHAIR%20X670E%20EXTREME"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_CROSSHAIR_X670E_EXTREME/E21195_ROG_CROSSHAIR_X670E_EXTREME_UM_V2_WEB.pdf"</code> |
| am5-000150 | manual_zh_cn | 校订 | <code>"第二版 2022年9月 C21195"</code> | <code>"第二版 2022年9月 C21195"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_CROSSHAIR_X670E_EXTREME/C21195_ROG_CROSSHAIR_X670E_EXTREME_V2_WEB.pdf?model=ROG%20CROSSHAIR%20X670E%20EXTREME"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_CROSSHAIR_X670E_EXTREME/C21195_ROG_CROSSHAIR_X670E_EXTREME_V2_WEB.pdf"</code> |
| am5-000152 | fan_headers | 校订 | <code>"9x"</code> | <code>"8x"</code> |  |
| am5-000155 | displayport | 校订 | <code>1</code> | <code>"X"</code> | 已解决 <code>"相同型号的 DisplayPort 在 Raphael 标为 X，在两个 Phoenix 表标为 1。请按实物与手册核对。"</code> |
| am5-000156 | manual_en | 校订 | <code>"Version V3 Sep 2022 E21169"</code> | <code>"Version V3 Sep 2022 E21169"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20HERO/E21169_ROG_CROSSHAIR_X670E_HERO_UM_V3_WEB.pdf?model=ROG%20CROSSHAIR%20X670E%20HERO"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20HERO/E21169_ROG_CROSSHAIR_X670E_HERO_UM_V3_WEB.pdf"</code> |
| am5-000156 | manual_zh_cn | 校订 | <code>"第二版 2022年7月 C20506"</code> | <code>"第二版 2022年7月 C20506"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20HERO/C20506_ROG_CROSSHAIR_X670E_HERO_V2_WEB.pdf?model=ROG%20CROSSHAIR%20X670E%20HERO"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20HERO/C20506_ROG_CROSSHAIR_X670E_HERO_V2_WEB.pdf"</code> |
| am5-000159 | manual_zh_cn | 校订 | <code>"第二版 2023年11月 C21442"</code> | <code>"第二版 2023年11月 C21442"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/ROG_STRIX_X670E-A_GAMING_WIFI/C21442_ROG_STRIX_X670E-A_GAMING_WIFI_UM_V2_WEB.pdf?model=ROG%20STRIX%20X670E-A%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/ROG_STRIX_X670E-A_GAMING_WIFI/C21442_ROG_STRIX_X670E-A_GAMING_WIFI_UM_V2_WEB.pdf"</code> |
| am5-000161 | rear_usb_a_5g | 校订 | <code>4</code> | <code>5</code> |  |
| am5-000174 | pcie4_x1 | 补充 | <code>null</code> | <code>"-"</code> |  |
| am5-000174 | pcie3_x1 | 补充 | <code>null</code> | <code>"-"</code> |  |
| am5-000174 | manual_en | 校订 | <code>"24.01.29"</code> | <code>"26.02.10"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/AX67A-A5T(X670E%20VALKYRIE)_(EN+RU+KR+TC)_240129.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/AX67A-A5T(X670E%20VALKYRIE)_(EN+RU+KR+TC)_260210.pdf"</code> |
| am5-000175 | rear_usb_c | 校订 | <code>"2xUSB4\n1x20G"</code> | <code>"2xUSB4\n1x10G"</code> |  |
| am5-000175 | manual_en | 校订 | <code>"Version V2 Sep 2022 E21171"</code> | <code>"Version V2 Sep 2022 E21171"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20GENE/E21171_ROG_CROSSHAIR_X670E_GENE_UM_V2_WEB.pdf?model=ROG%20CROSSHAIR%20X670E%20GENE"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20GENE/E21171_ROG_CROSSHAIR_X670E_GENE_UM_V2_WEB.pdf"</code> |
| am5-000175 | manual_zh_cn | 校订 | <code>"第二版 2022年9月 C21171"</code> | <code>"第二版 2022年9月 C21171"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20GENE/C21171_ROG_CROSSHAIR_X670E_GENE_UM_V2_WEB.pdf?model=ROG%20CROSSHAIR%20X670E%20GENE"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20GENE/C21171_ROG_CROSSHAIR_X670E_GENE_UM_V2_WEB.pdf"</code> |
| am5-000176 | sata_count | 补充 | <code>"2x\nOn\nRog\nFps-II\nCard"</code> | <code>"0x*"</code> | 批注 附卡可提供 2 口<br>sata_count <code>{"value":null,"status":"unknown","onCard":2}</code> → <code>{"value":0,"status":"conditional"}</code> |
| am5-000176 | audio_jacks | 校订 | <code>"1x\non \nHive"</code> | <code>"2x\non \nHive"</code> |  |
| am5-000176 | manual_en | 校订 | <code>"Version V2 Aug 2022 E20630"</code> | <code>"Version V2 Aug 2022 E20630"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_X670E-I_GAMING_WIFI/E20630_ROG_STRIX_X670E-I_GAMING_WIFI_UM_V2_WEB.pdf?model=ROG%20STRIX%20X670E-I%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_X670E-I_GAMING_WIFI/E20630_ROG_STRIX_X670E-I_GAMING_WIFI_UM_V2_WEB.pdf"</code> |
| am5-000176 | manual_zh_cn | 校订 | <code>"第二版 2022年8月 C20630"</code> | <code>"第二版 2022年8月 C20630"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_X670E-I_GAMING_WIFI/C20630_ROG_STRIX_X670E-I_GAMING_WIFI_V2_WEB.pdf?model=ROG%20STRIX%20X670E-I%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_X670E-I_GAMING_WIFI/C20630_ROG_STRIX_X670E-I_GAMING_WIFI_V2_WEB.pdf"</code> |
| am5-000177 | manual_en | 校订 | <code>"First Edition July 2022 E20246"</code> | <code>"First Edition July 2022 E20246"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650E-E%20GAMING%20WIFI/E20246_ROG_STRIX_B650E-E_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B650E-E%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650E-E%20GAMING%20WIFI/E20246_ROG_STRIX_B650E-E_GAMING_WIFI_UM_WEB.pdf"</code> |
| am5-000177 | manual_zh_cn | 校订 | <code>"第一版 2022年9月 C20246"</code> | <code>"第一版 2022年9月 C20246"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650E-E%20GAMING%20WIFI/C20246_ROG_STRIX_B650E-E_GAMING_WIFI_UM_WEB_0902.pdf?model=ROG%20STRIX%20B650E-E%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650E-E%20GAMING%20WIFI/C20246_ROG_STRIX_B650E-E_GAMING_WIFI_UM_WEB_0902.pdf"</code> |
| am5-000178 | manual_en | 校订 | <code>"Version V2 Sep 2022 E21240"</code> | <code>"Version V2 Sep 2022 E21240"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-F_GAMING_WIFI/E21240_ROG_STRIX_B650E-F_GAMING_WIFI_UM_V2_WEB.pdf?model=ROG%20STRIX%20B650E-F%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-F_GAMING_WIFI/E21240_ROG_STRIX_B650E-F_GAMING_WIFI_UM_V2_WEB.pdf"</code> |
| am5-000178 | manual_zh_cn | 校订 | <code>"第一版 2022年9月 C20247"</code> | <code>"第一版 2022年9月 C20247"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-F_GAMING_WIFI/C20247_ROG_STRIX_B650E-F_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B650E-F%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-F_GAMING_WIFI/C20247_ROG_STRIX_B650E-F_GAMING_WIFI_UM_WEB.pdf"</code> |
| am5-000179 | spdif | 校订 | <code>1</code> | <code>"X"</code> |  |
| am5-000179 | manual_en | 校订 | <code>"First Edition Sep 2022 E20248"</code> | <code>"First Edition Sep 2022 E20248"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650-A%20GAMING%20WIFI/E20268_ROG_STRIX_B650-A_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B650-A%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650-A%20GAMING%20WIFI/E20268_ROG_STRIX_B650-A_GAMING_WIFI_UM_WEB.pdf"</code> |
| am5-000179 | manual_zh_cn | 校订 | <code>"第一版 2022年8月 C20248"</code> | <code>"第一版 2022年8月 C20248"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650-A%20GAMING%20WIFI/C20268_ROG_STRIX_B650-A_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B650-A%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650-A%20GAMING%20WIFI/C20268_ROG_STRIX_B650-A_GAMING_WIFI_UM_WEB.pdf"</code> |
| am5-000180 | pcie4_x4 | 补充 | <code>null</code> | <code>"-"</code> |  |
| am5-000180 | manual_en | 校订 | <code>"Version V3 Apr 2023 E21902"</code> | <code>"Version V3 Apr 2023 E21902"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF%20GAMING%20B650-PLUS%20WIFI/E21902_TUF_GAMING_B650-PLUS_WIFI_UM_V3_WEB.pdf?model=TUF%20GAMING%20B650-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF%20GAMING%20B650-PLUS%20WIFI/E21902_TUF_GAMING_B650-PLUS_WIFI_UM_V3_WEB.pdf"</code> |
| am5-000180 | manual_zh_cn | 校订 | <code>"第一版 2022年11月 C20730"</code> | <code>"第一版 2022年11月 C20730"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF%20GAMING%20B650-PLUS%20WIFI/C20730_TUF_GAMING_B650-PLUS_WIFI_UM_v2_12P_WEB.pdf?model=TUF%20GAMING%20B650-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF%20GAMING%20B650-PLUS%20WIFI/C20730_TUF_GAMING_B650-PLUS_WIFI_UM_v2_12P_WEB.pdf"</code> |
| am5-000181 | pcie4_x4 | 补充 | <code>null</code> | <code>"-"</code> |  |
| am5-000181 | spdif | 校订 | <code>"X"</code> | <code>1</code> |  |
| am5-000181 | manual_en | 校订 | <code>"First Edition Aug 2022 E20333"</code> | <code>"First Edition Aug 2022 E20333"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650-PLUS/E20333_PRIME_B650-PLUS_UM_WEB.pdf?model=PRIME%20B650-PLUS"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650-PLUS/E20333_PRIME_B650-PLUS_UM_WEB.pdf"</code> |
| am5-000181 | manual_zh_cn | 校订 | <code>"第一版 2022年8月 C20333"</code> | <code>"第一版 2022年8月 C20333"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650-PLUS/C20333_PRIME_B650-PLUS_UM_WEB.pdf?model=PRIME%20B650-PLUS"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650-PLUS/C20333_PRIME_B650-PLUS_UM_WEB.pdf"</code> |
| am5-000182 | manual_en | 校订 | <code>"First Edition Aug 2022 E20197"</code> | <code>"First Edition Aug 2022 E20197"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF_GAMING_B650M-PLUS_WIFI/E20197_TUF_GAMING_B650M-PLUS_WIFI_UM_WEB.pdf?model=TUF%20GAMING%20B650M-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF_GAMING_B650M-PLUS_WIFI/E20197_TUF_GAMING_B650M-PLUS_WIFI_UM_WEB.pdf"</code> |
| am5-000182 | manual_zh_cn | 校订 | <code>"第一版 2022年8月 C20197"</code> | <code>"第一版 2022年8月 C20197"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF_GAMING_B650M-PLUS_WIFI/C20197_TUF_GAMING_B650M-PLUS_WIFI_UM_12P_WEB.pdf?model=TUF%20GAMING%20B650M-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF_GAMING_B650M-PLUS_WIFI/C20197_TUF_GAMING_B650M-PLUS_WIFI_UM_12P_WEB.pdf"</code> |
| am5-000183 | manual_zh_cn | 校订 | <code>"第一版 2023年4月 C21820"</code> | <code>"第一版 2023年4月 C21820"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_B650M-E_WIFI/C21820_TUF_GAMING_B650M-E_WIFI_UM_12P_WEB.pdf?model=TUF%20GAMING%20B650M-E%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_B650M-E_WIFI/C21820_TUF_GAMING_B650M-E_WIFI_UM_12P_WEB.pdf"</code> |
| am5-000183 | manual_en | 校订 | <code>"First Edition Apr 2023 E21820"</code> | <code>"Revised Edition V2 Feb 2024 E23366"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_B650M-E_WIFI/E21820_TUF_GAMING_B650M-E_WIFI_UM_WEB.pdf?model=TUF%20GAMING%20B650M-E%20WIFI"</code> → <code>"https://dlcdnets.asus.com/pub/ASUS/mb/SocketAM5/TUF_GAMING_B650M-E_WIFI/E23366_TUF_GAMING_B650M-E_WIFI_V2_WEB.pdf"</code> |
| am5-000184 | manual_en | 校订 | <code>"First Edition Sep 2022 E20253"</code> | <code>"First Edition Sep 2022 E20253"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-I_GAMING_WIFI/E20253_ROG_STRIX_B650E-I_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B650E-I%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-I_GAMING_WIFI/E20253_ROG_STRIX_B650E-I_GAMING_WIFI_UM_WEB.pdf"</code> |
| am5-000184 | manual_zh_cn | 校订 | <code>"第一版 2022年9月 C20253"</code> | <code>"第一版 2022年9月 C20253"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-I_GAMING_WIFI/C20253_ROG_STRIX_B650E-I_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B650E-I%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-I_GAMING_WIFI/C20253_ROG_STRIX_B650E-I_GAMING_WIFI_UM_WEB.pdf"</code> |
| am5-000185 | pcie_x16_bandwidth | 校订 | <code>"x8/x4/x2\nBandwidth Shared:\n*当使用M2_C或M2_D时，PCIEX8插槽将会从x16降为x8模式"</code> | <code>"x8/x4/x2"</code> |  |
| am5-000191 | manual_en | 校订 | <code>"Rev. 1002 Jan 2024"</code> | <code>"Rev. 1103"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b650-eagle-ax_ud-ac_1002_e.pdf?v=6374658e7c527373e6a080ff09835a5c"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b650-eagle-ax_ud-ac_1103_e.pdf?v=962abfd065d97cd25c57eaba65e0c6eb"</code> |
| am5-000191 | manual_zh_cn | 校订 | <code>"Rev. 1002 2024年1月"</code> | <code>"Rev. 1103"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b650-eagle-ax_ud-ac_1002_sc.pdf?v=bec4c0683843d66b23e8d1c0b3a10431"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b650-eagle-ax_ud-ac_1103_sc.pdf?v=99ccecc60edb2bf2936976d19c4ddddc"</code> |
| am5-000201 | displayport | 补充 | <code>"TBD"</code> | <code>1</code> |  |
| am5-000205 | manual_zh_cn | 校订 | <code>"版本1.0 2022年7月"</code> | <code>"https://download.asrock.com/Manual/B650E%20PG%20Riptide%20WiFi_CN.pdf"</code> | 已解决 <code>"文件名为 TC，未确认是简体中文手册。"</code><br>链接 <code>null</code> → 新值 |
| am5-000207 | audio_jacks | 校订 | <code>"2x"</code> | <code>"3x"</code> |  |
| am5-000207 | spdif | 校订 | <code>1</code> | <code>"X"</code> |  |
| am5-000211 | manual_en | 校订 | <code>"24.01.29"</code> | <code>"25.09.17"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/AB65B-M5T(B650M-SILVER)_(EN+RU+KR+TC)_240129.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/AB65B-M5T(B650M-SILVER)_(EN+RU+KR+TC)_250917.pdf"</code> |
| am5-000212 | manual_en | 校订 | <code>"24.01.29"</code> | <code>"25.09.17"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/AB65A-M5T(B650EGTQ)_(EN+RU+KR+TC)_240129.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/AB65A-M5T(B650EGTQ)_(EN+RU+KR+TC)_250917.pdf"</code> |
| am5-000216 | rear_usb_c | 校订 | <code>"1x20G"</code> | <code>"1x10G"</code> |  |
| am5-000216 | manual_en | 校订 | <code>"Version 3.3 Apr 2023"</code> | <code>"Version 3.3 Apr 2023"</code> | 链接 <code>"https://www.datocms-assets.com/34299/1683790896-motherboards_n7-b650e_digital-manual_230419_v5.pdf"</code> → <code>"https://cdn-g.nzxt.com/dl/1683790896-motherboards_n7-b650e_digital-manual_230419_v5.pdf"</code> |
| am5-000216 | manual_zh_cn | 校订 | <code>"版本3.3 2023年4月"</code> | <code>"版本3.3 2023年4月"</code> | 链接 <code>"https://www.datocms-assets.com/34299/1683790896-motherboards_n7-b650e_digital-manual_230419_v5.pdf"</code> → <code>"https://cdn-g.nzxt.com/dl/1683790896-motherboards_n7-b650e_digital-manual_230419_v5.pdf"</code> |
| am5-000217 | manual_en | 校订 | <code>"Version V2 Nov 2022 E21388"</code> | <code>"Version V2 Nov 2022 E21388"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650M-A_WIFI/E21388_PRIME_B650M-A_WIFI_UM_V2_WEB.pdf?model=PRIME%20B650M-A%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650M-A_WIFI/E21388_PRIME_B650M-A_WIFI_UM_V2_WEB.pdf"</code> |
| am5-000217 | manual_zh_cn | 校订 | <code>"第一版 2022年9月 C20571"</code> | <code>"第一版 2022年9月 C20571"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650M-A_WIFI/C20571_PRIME_B650M-A_WIFI_UM_WEB.pdf?model=PRIME%20B650M-A%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650M-A_WIFI/C20571_PRIME_B650M-A_WIFI_UM_WEB.pdf"</code> |
| am5-000218 | manual_en | 校订 | <code>"First Edition May 2023 E21896"</code> | <code>"First Edition May 2023 E21896"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-K/E21896_PRIME_B650M-K_UM_WEB_051223.pdf?model=PRIME%20B650M-K"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-K/E21896_PRIME_B650M-K_UM_WEB_051223.pdf"</code> |
| am5-000218 | manual_zh_cn | 校订 | <code>"第一版 2023年5月 C21896"</code> | <code>"第一版 2023年5月 C21896"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-K/C21896_PRIME_B650M-K_UM_12P_WEB.pdf?model=PRIME%20B650M-K"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-K/C21896_PRIME_B650M-K_UM_12P_WEB.pdf"</code> |
| am5-000230 | manual_en | 校订 | <code>"24.02.05"</code> | <code>"25.09.17"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/AB65B-M5S(B650MP-E%20PRO)_(EN+RU+KR+TC)_240205.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/AB65B-M5S(B650MP-E%20PRO)_(EN+RU+KR+TC)_250917.pdf"</code> |
| am5-000231 | manual_en | 校订 | <code>"24.01.26"</code> | <code>"25.09.17"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/AB65C-M5S(B650MT)_(EN+RU+KR+TC)_240126.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/AB65C-M5S(B650MT)_(EN+RU+KR+TC)_250917.pdf"</code> |
| am5-000233 | manual_en | 校订 | <code>"First Edition Mar 2023 E21751"</code> | <code>"First Edition Mar 2023 E21751"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_A620M-PLUS_WIFI/E21751_TUF_GAMING_A620M-PLUS_WIFI_UM_WEB_032423.pdf?model=TUF%20GAMING%20A620M-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_A620M-PLUS_WIFI/E21751_TUF_GAMING_A620M-PLUS_WIFI_UM_WEB_032423.pdf"</code> |
| am5-000233 | manual_zh_cn | 校订 | <code>"第一版 2023年3月 C21751"</code> | <code>"第一版 2023年3月 C21751"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_A620M-PLUS_WIFI/C21751_TUF_GAMING_A620M-PLUS_WIFI_UM_WEB_0320.pdf?model=TUF%20GAMING%20A620M-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_A620M-PLUS_WIFI/C21751_TUF_GAMING_A620M-PLUS_WIFI_UM_WEB_0320.pdf"</code> |
| am5-000234 | manual_en | 校订 | <code>"First Edition Mar 2023 E21802"</code> | <code>"First Edition Mar 2023 E21802"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-A/E21802_PRIME_A620M-A_UM_WEB.pdf?model=PRIME%20A620M-A"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-A/E21802_PRIME_A620M-A_UM_WEB.pdf"</code> |
| am5-000234 | manual_zh_cn | 校订 | <code>"第一版 2023年3月 C21802"</code> | <code>"第一版 2023年3月 C21802"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-A/C21802_PRIME_A620M-A_UM_WEB.pdf?model=PRIME%20A620M-A"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-A/C21802_PRIME_A620M-A_UM_WEB.pdf"</code> |
| am5-000235 | manual_zh_cn | 校订 | <code>"第一版 2023年8月 C22288"</code> | <code>"第一版 2023年8月 C22288"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/A620M-AYW_WIFI/C22288_A620M-AYW_WIFI_UM_V1_12P_WEB.pdf?model=A620M-AYW%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/A620M-AYW_WIFI/C22288_A620M-AYW_WIFI_UM_V1_12P_WEB.pdf"</code> |
| am5-000236 | manual_en | 校订 | <code>"First Edition May 2023 E21944"</code> | <code>"First Edition May 2023 E21944"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-E/E21944_PRIME_A620M-E_UM_WEB.pdf?model=PRIME%20A620M-E"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-E/E21944_PRIME_A620M-E_UM_WEB.pdf"</code> |
| am5-000236 | manual_zh_cn | 校订 | <code>"第一版 2023年5月 C21944"</code> | <code>"第一版 2023年5月 C21944"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-E/C21944_PRIME_A620M-E_UM_WEB.pdf?model=PRIME%20A620M-E"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-E/C21944_PRIME_A620M-E_UM_WEB.pdf"</code> |
| am5-000237 | manual_en | 校订 | <code>"First Edition May 2023 E21945"</code> | <code>"First Edition May 2023 E21945"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-K/E21945_PRIME_A620M-K_UM_WEB.pdf?model=PRIME%20A620M-K"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-K/E21945_PRIME_A620M-K_UM_WEB.pdf"</code> |
| am5-000237 | manual_zh_cn | 校订 | <code>"第一版 2023年5月 C21945"</code> | <code>"第一版 2023年5月 C21945"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-K/C21945_PRIME_A620M-K_UM_WEB.pdf?model=PRIME%20A620M-K"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-K/C21945_PRIME_A620M-K_UM_WEB.pdf"</code> |
| am5-000240 | pcie4_x4 | 校订 | <code>"1*\nopen"</code> | <code>"-"</code> |  |
| am5-000241 | pcie4_x4 | 校订 | <code>"1*\nopen"</code> | <code>"-"</code> |  |
| am5-000243 | manual_en | 校订 | <code>"24.02.05"</code> | <code>"25.09.16"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/AA62A-M5S(A620MP-E%20PRO)_(EN+RU+KR+TC)_240205.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/AA62A-M5S(A620MP-E%20PRO)_(EN+RU+KR+TC)_250916.pdf"</code> |
| am5-000244 | front_usb_c | 校订 | <code>"1x10G\nport"</code> | <code>"1x5G\nport"</code> |  |
| am5-000245 | pcie3_x4 | 补充 | <code>null</code> | <code>"-"</code> |  |
| am5-000245 | manual_en | 校订 | <code>"Version V2 Sep 2022 E21195"</code> | <code>"Version V2 Sep 2022 E21195"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_CROSSHAIR_X670E_EXTREME/E21195_ROG_CROSSHAIR_X670E_EXTREME_UM_V2_WEB.pdf?model=ROG%20CROSSHAIR%20X670E%20EXTREME"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_CROSSHAIR_X670E_EXTREME/E21195_ROG_CROSSHAIR_X670E_EXTREME_UM_V2_WEB.pdf"</code> |
| am5-000245 | manual_zh_cn | 校订 | <code>"第二版 2022年9月 C21195"</code> | <code>"第二版 2022年9月 C21195"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_CROSSHAIR_X670E_EXTREME/C21195_ROG_CROSSHAIR_X670E_EXTREME_V2_WEB.pdf?model=ROG%20CROSSHAIR%20X670E%20EXTREME"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_CROSSHAIR_X670E_EXTREME/C21195_ROG_CROSSHAIR_X670E_EXTREME_V2_WEB.pdf"</code> |
| am5-000247 | fan_headers | 校订 | <code>"9x"</code> | <code>"8x"</code> |  |
| am5-000250 | displayport | 校订 | <code>1</code> | <code>"X"</code> | 已解决 <code>"相同型号的 DisplayPort 在 Raphael 标为 X，在两个 Phoenix 表标为 1。请按实物与手册核对。"</code> |
| am5-000251 | manual_en | 校订 | <code>"Version V3 Sep 2022 E21169"</code> | <code>"Version V3 Sep 2022 E21169"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20HERO/E21169_ROG_CROSSHAIR_X670E_HERO_UM_V3_WEB.pdf?model=ROG%20CROSSHAIR%20X670E%20HERO"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20HERO/E21169_ROG_CROSSHAIR_X670E_HERO_UM_V3_WEB.pdf"</code> |
| am5-000251 | manual_zh_cn | 校订 | <code>"第二版 2022年7月 C20506"</code> | <code>"第二版 2022年7月 C20506"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20HERO/C20506_ROG_CROSSHAIR_X670E_HERO_V2_WEB.pdf?model=ROG%20CROSSHAIR%20X670E%20HERO"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20HERO/C20506_ROG_CROSSHAIR_X670E_HERO_V2_WEB.pdf"</code> |
| am5-000254 | manual_zh_cn | 校订 | <code>"第二版 2023年11月 C21442"</code> | <code>"第二版 2023年11月 C21442"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/ROG_STRIX_X670E-A_GAMING_WIFI/C21442_ROG_STRIX_X670E-A_GAMING_WIFI_UM_V2_WEB.pdf?model=ROG%20STRIX%20X670E-A%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/ROG_STRIX_X670E-A_GAMING_WIFI/C21442_ROG_STRIX_X670E-A_GAMING_WIFI_UM_V2_WEB.pdf"</code> |
| am5-000256 | rear_usb_a_5g | 校订 | <code>4</code> | <code>5</code> |  |
| am5-000259 | m2_count | 校订 | <code>"4x"</code> | <code>"3x"</code> | m2_count <code>{"value":4,"status":"known"}</code> → <code>{"value":3,"status":"known"}</code> |
| am5-000259 | m2_layout | 校订 | <code>"M2_A [by CPU]: PCIe4.0 x4 (64Gb)\nM2_B [by CPU]: PCIe4.0 x2 (32Gb)\nM2_C [by FCH]: PCIe4.0 x4 (64Gb)\nM2_D [by FCH]: PCIe4.0 x4 (64Gb)"</code> | <code>"M2_A [by CPU]: PCIe4.0 x4 (64Gb)\nM2_B：不可用\nM2_C [by FCH]: PCIe4.0 x4 (64Gb)\nM2_D [by FCH]: PCIe4.0 x4 (64Gb)"</code> |  |
| am5-000269 | pcie4_x1 | 补充 | <code>null</code> | <code>"-"</code> |  |
| am5-000269 | pcie3_x1 | 补充 | <code>null</code> | <code>"-"</code> |  |
| am5-000269 | manual_en | 校订 | <code>"24.01.29"</code> | <code>"26.02.10"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/AX67A-A5T(X670E%20VALKYRIE)_(EN+RU+KR+TC)_240129.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/AX67A-A5T(X670E%20VALKYRIE)_(EN+RU+KR+TC)_260210.pdf"</code> |
| am5-000270 | rear_usb_c | 校订 | <code>"2xUSB4\n1x20G"</code> | <code>"2xUSB4\n1x10G"</code> |  |
| am5-000270 | manual_en | 校订 | <code>"Version V2 Sep 2022 E21171"</code> | <code>"Version V2 Sep 2022 E21171"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20GENE/E21171_ROG_CROSSHAIR_X670E_GENE_UM_V2_WEB.pdf?model=ROG%20CROSSHAIR%20X670E%20GENE"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20GENE/E21171_ROG_CROSSHAIR_X670E_GENE_UM_V2_WEB.pdf"</code> |
| am5-000270 | manual_zh_cn | 校订 | <code>"第二版 2022年9月 C21171"</code> | <code>"第二版 2022年9月 C21171"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20GENE/C21171_ROG_CROSSHAIR_X670E_GENE_UM_V2_WEB.pdf?model=ROG%20CROSSHAIR%20X670E%20GENE"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20CROSSHAIR%20X670E%20GENE/C21171_ROG_CROSSHAIR_X670E_GENE_UM_V2_WEB.pdf"</code> |
| am5-000271 | sata_count | 补充 | <code>"2x\nOn\nRog\nFps-II\nCard"</code> | <code>"0x*"</code> | 批注 附卡可提供 2 口<br>sata_count <code>{"value":null,"status":"unknown","onCard":2}</code> → <code>{"value":0,"status":"conditional"}</code> |
| am5-000271 | audio_jacks | 校订 | <code>"1x\non \nHive"</code> | <code>"2x\non \nHive"</code> |  |
| am5-000271 | manual_en | 校订 | <code>"Version V2 Aug 2022 E20630"</code> | <code>"Version V2 Aug 2022 E20630"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_X670E-I_GAMING_WIFI/E20630_ROG_STRIX_X670E-I_GAMING_WIFI_UM_V2_WEB.pdf?model=ROG%20STRIX%20X670E-I%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_X670E-I_GAMING_WIFI/E20630_ROG_STRIX_X670E-I_GAMING_WIFI_UM_V2_WEB.pdf"</code> |
| am5-000271 | manual_zh_cn | 校订 | <code>"第二版 2022年8月 C20630"</code> | <code>"第二版 2022年8月 C20630"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_X670E-I_GAMING_WIFI/C20630_ROG_STRIX_X670E-I_GAMING_WIFI_V2_WEB.pdf?model=ROG%20STRIX%20X670E-I%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_X670E-I_GAMING_WIFI/C20630_ROG_STRIX_X670E-I_GAMING_WIFI_V2_WEB.pdf"</code> |
| am5-000272 | manual_en | 校订 | <code>"First Edition July 2022 E20246"</code> | <code>"First Edition July 2022 E20246"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650E-E%20GAMING%20WIFI/E20246_ROG_STRIX_B650E-E_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B650E-E%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650E-E%20GAMING%20WIFI/E20246_ROG_STRIX_B650E-E_GAMING_WIFI_UM_WEB.pdf"</code> |
| am5-000272 | manual_zh_cn | 校订 | <code>"第一版 2022年9月 C20246"</code> | <code>"第一版 2022年9月 C20246"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650E-E%20GAMING%20WIFI/C20246_ROG_STRIX_B650E-E_GAMING_WIFI_UM_WEB_0902.pdf?model=ROG%20STRIX%20B650E-E%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650E-E%20GAMING%20WIFI/C20246_ROG_STRIX_B650E-E_GAMING_WIFI_UM_WEB_0902.pdf"</code> |
| am5-000273 | manual_en | 校订 | <code>"Version V2 Sep 2022 E21240"</code> | <code>"Version V2 Sep 2022 E21240"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-F_GAMING_WIFI/E21240_ROG_STRIX_B650E-F_GAMING_WIFI_UM_V2_WEB.pdf?model=ROG%20STRIX%20B650E-F%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-F_GAMING_WIFI/E21240_ROG_STRIX_B650E-F_GAMING_WIFI_UM_V2_WEB.pdf"</code> |
| am5-000273 | manual_zh_cn | 校订 | <code>"第一版 2022年9月 C20247"</code> | <code>"第一版 2022年9月 C20247"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-F_GAMING_WIFI/C20247_ROG_STRIX_B650E-F_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B650E-F%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-F_GAMING_WIFI/C20247_ROG_STRIX_B650E-F_GAMING_WIFI_UM_WEB.pdf"</code> |
| am5-000274 | spdif | 校订 | <code>1</code> | <code>"X"</code> |  |
| am5-000274 | manual_en | 校订 | <code>"First Edition Sep 2022 E20248"</code> | <code>"First Edition Sep 2022 E20248"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650-A%20GAMING%20WIFI/E20268_ROG_STRIX_B650-A_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B650-A%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650-A%20GAMING%20WIFI/E20268_ROG_STRIX_B650-A_GAMING_WIFI_UM_WEB.pdf"</code> |
| am5-000274 | manual_zh_cn | 校订 | <code>"第一版 2022年8月 C20248"</code> | <code>"第一版 2022年8月 C20248"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650-A%20GAMING%20WIFI/C20268_ROG_STRIX_B650-A_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B650-A%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG%20STRIX%20B650-A%20GAMING%20WIFI/C20268_ROG_STRIX_B650-A_GAMING_WIFI_UM_WEB.pdf"</code> |
| am5-000275 | pcie4_x4 | 补充 | <code>null</code> | <code>"-"</code> |  |
| am5-000275 | manual_en | 校订 | <code>"Version V3 Apr 2023 E21902"</code> | <code>"Version V3 Apr 2023 E21902"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF%20GAMING%20B650-PLUS%20WIFI/E21902_TUF_GAMING_B650-PLUS_WIFI_UM_V3_WEB.pdf?model=TUF%20GAMING%20B650-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF%20GAMING%20B650-PLUS%20WIFI/E21902_TUF_GAMING_B650-PLUS_WIFI_UM_V3_WEB.pdf"</code> |
| am5-000275 | manual_zh_cn | 校订 | <code>"第一版 2022年11月 C20730"</code> | <code>"第一版 2022年11月 C20730"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF%20GAMING%20B650-PLUS%20WIFI/C20730_TUF_GAMING_B650-PLUS_WIFI_UM_v2_12P_WEB.pdf?model=TUF%20GAMING%20B650-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF%20GAMING%20B650-PLUS%20WIFI/C20730_TUF_GAMING_B650-PLUS_WIFI_UM_v2_12P_WEB.pdf"</code> |
| am5-000276 | pcie4_x4 | 补充 | <code>null</code> | <code>"-"</code> |  |
| am5-000276 | spdif | 校订 | <code>"X"</code> | <code>1</code> |  |
| am5-000276 | manual_en | 校订 | <code>"First Edition Aug 2022 E20333"</code> | <code>"First Edition Aug 2022 E20333"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650-PLUS/E20333_PRIME_B650-PLUS_UM_WEB.pdf?model=PRIME%20B650-PLUS"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650-PLUS/E20333_PRIME_B650-PLUS_UM_WEB.pdf"</code> |
| am5-000276 | manual_zh_cn | 校订 | <code>"第一版 2022年8月 C20333"</code> | <code>"第一版 2022年8月 C20333"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650-PLUS/C20333_PRIME_B650-PLUS_UM_WEB.pdf?model=PRIME%20B650-PLUS"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650-PLUS/C20333_PRIME_B650-PLUS_UM_WEB.pdf"</code> |
| am5-000277 | manual_en | 校订 | <code>"First Edition Aug 2022 E20197"</code> | <code>"First Edition Aug 2022 E20197"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF_GAMING_B650M-PLUS_WIFI/E20197_TUF_GAMING_B650M-PLUS_WIFI_UM_WEB.pdf?model=TUF%20GAMING%20B650M-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF_GAMING_B650M-PLUS_WIFI/E20197_TUF_GAMING_B650M-PLUS_WIFI_UM_WEB.pdf"</code> |
| am5-000277 | manual_zh_cn | 校订 | <code>"第一版 2022年8月 C20197"</code> | <code>"第一版 2022年8月 C20197"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF_GAMING_B650M-PLUS_WIFI/C20197_TUF_GAMING_B650M-PLUS_WIFI_UM_12P_WEB.pdf?model=TUF%20GAMING%20B650M-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/TUF_GAMING_B650M-PLUS_WIFI/C20197_TUF_GAMING_B650M-PLUS_WIFI_UM_12P_WEB.pdf"</code> |
| am5-000278 | manual_zh_cn | 校订 | <code>"第一版 2023年4月 C21820"</code> | <code>"第一版 2023年4月 C21820"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_B650M-E_WIFI/C21820_TUF_GAMING_B650M-E_WIFI_UM_12P_WEB.pdf?model=TUF%20GAMING%20B650M-E%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_B650M-E_WIFI/C21820_TUF_GAMING_B650M-E_WIFI_UM_12P_WEB.pdf"</code> |
| am5-000278 | manual_en | 校订 | <code>"First Edition Apr 2023 E21820"</code> | <code>"Revised Edition V2 Feb 2024 E23366"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_B650M-E_WIFI/E21820_TUF_GAMING_B650M-E_WIFI_UM_WEB.pdf?model=TUF%20GAMING%20B650M-E%20WIFI"</code> → <code>"https://dlcdnets.asus.com/pub/ASUS/mb/SocketAM5/TUF_GAMING_B650M-E_WIFI/E23366_TUF_GAMING_B650M-E_WIFI_V2_WEB.pdf"</code> |
| am5-000279 | manual_en | 校订 | <code>"First Edition Sep 2022 E20253"</code> | <code>"First Edition Sep 2022 E20253"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-I_GAMING_WIFI/E20253_ROG_STRIX_B650E-I_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B650E-I%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-I_GAMING_WIFI/E20253_ROG_STRIX_B650E-I_GAMING_WIFI_UM_WEB.pdf"</code> |
| am5-000279 | manual_zh_cn | 校订 | <code>"第一版 2022年9月 C20253"</code> | <code>"第一版 2022年9月 C20253"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-I_GAMING_WIFI/C20253_ROG_STRIX_B650E-I_GAMING_WIFI_UM_WEB.pdf?model=ROG%20STRIX%20B650E-I%20GAMING%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/ROG_STRIX_B650E-I_GAMING_WIFI/C20253_ROG_STRIX_B650E-I_GAMING_WIFI_UM_WEB.pdf"</code> |
| am5-000280 | pcie_x16_bandwidth | 校订 | <code>"x4/x4/x2\nBandwidth Shared:\n*当使用M2_C或M2_D时，PCIEX4插槽将会从x16降为x4模式"</code> | <code>"x4/x4/x2"</code> |  |
| am5-000286 | manual_en | 校订 | <code>"Rev. 1002 Jan 2024"</code> | <code>"Rev. 1103"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b650-eagle-ax_ud-ac_1002_e.pdf?v=6374658e7c527373e6a080ff09835a5c"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b650-eagle-ax_ud-ac_1103_e.pdf?v=962abfd065d97cd25c57eaba65e0c6eb"</code> |
| am5-000286 | manual_zh_cn | 校订 | <code>"Rev. 1002 2024年1月"</code> | <code>"Rev. 1103"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b650-eagle-ax_ud-ac_1002_sc.pdf?v=bec4c0683843d66b23e8d1c0b3a10431"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b650-eagle-ax_ud-ac_1103_sc.pdf?v=99ccecc60edb2bf2936976d19c4ddddc"</code> |
| am5-000293 | m2_count | 校订 | <code>"3x "</code> | <code>"2x"</code> | m2_count <code>{"value":3,"status":"known"}</code> → <code>{"value":2,"status":"known"}</code> |
| am5-000293 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by CPU]: PCIe4.0 x2 (32Gb)\nM2_3 [by FCH]: PCIe4.0 x4 (64Gb)*\nBandwidth Shared:\n*当使用PCIEX2插槽时，M2_3将会从x4降为x2模式"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2：不可用\nM2_3 [by FCH]: PCIe4.0 x4 (64Gb)*\nBandwidth Shared:\n*当使用PCIEX2插槽时，M2_3将会从x4降为x2模式"</code> |  |
| am5-000294 | m2_count | 校订 | <code>"3x "</code> | <code>"2x"</code> | m2_count <code>{"value":3,"status":"known"}</code> → <code>{"value":2,"status":"known"}</code> |
| am5-000294 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by CPU]: PCIe4.0 x2 (32Gb)\nM2_3 [by FCH]: PCIe4.0 x4 (64Gb)*\nBandwidth Shared:\n*当使用PCIEX2插槽时，M2_3将会从x4降为x2模式"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2：不可用\nM2_3 [by FCH]: PCIe4.0 x4 (64Gb)*\nBandwidth Shared:\n*当使用PCIEX2插槽时，M2_3将会从x4降为x2模式"</code> |  |
| am5-000295 | m2_count | 校订 | <code>"2x"</code> | <code>"1x"</code> | m2_count <code>{"value":2,"status":"known"}</code> → <code>{"value":1,"status":"known"}</code> |
| am5-000295 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by CPU]: PCIe4.0 x2 (64Gb)"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2：不可用"</code> |  |
| am5-000296 | displayport | 补充 | <code>"TBD"</code> | <code>1</code> |  |
| am5-000297 | m2_count | 校订 | <code>"2x"</code> | <code>"1x"</code> | m2_count <code>{"value":2,"status":"known"}</code> → <code>{"value":1,"status":"known"}</code> |
| am5-000297 | m2_layout | 校订 | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2 [by CPU]: PCIe4.0 x2 (64Gb)"</code> | <code>"M2_1 [by CPU]: PCIe4.0 x4 (64Gb)\nM2_2：不可用"</code> |  |
| am5-000300 | manual_zh_cn | 校订 | <code>"版本1.0 2022年7月"</code> | <code>"https://download.asrock.com/Manual/B650E%20PG%20Riptide%20WiFi_CN.pdf"</code> | 已解决 <code>"文件名为 TC，未确认是简体中文手册。"</code><br>链接 <code>null</code> → 新值 |
| am5-000302 | audio_jacks | 校订 | <code>"2x"</code> | <code>"3x"</code> |  |
| am5-000302 | spdif | 校订 | <code>1</code> | <code>"X"</code> |  |
| am5-000306 | manual_en | 校订 | <code>"24.01.29"</code> | <code>"25.09.17"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/AB65B-M5T(B650M-SILVER)_(EN+RU+KR+TC)_240129.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/AB65B-M5T(B650M-SILVER)_(EN+RU+KR+TC)_250917.pdf"</code> |
| am5-000307 | manual_en | 校订 | <code>"24.01.29"</code> | <code>"25.09.17"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/AB65A-M5T(B650EGTQ)_(EN+RU+KR+TC)_240129.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/AB65A-M5T(B650EGTQ)_(EN+RU+KR+TC)_250917.pdf"</code> |
| am5-000311 | rear_usb_c | 校订 | <code>"1x20G"</code> | <code>"1x10G"</code> |  |
| am5-000311 | manual_en | 校订 | <code>"Version 3.3 Apr 2023"</code> | <code>"Version 3.3 Apr 2023"</code> | 链接 <code>"https://www.datocms-assets.com/34299/1683790896-motherboards_n7-b650e_digital-manual_230419_v5.pdf"</code> → <code>"https://cdn-g.nzxt.com/dl/1683790896-motherboards_n7-b650e_digital-manual_230419_v5.pdf"</code> |
| am5-000311 | manual_zh_cn | 校订 | <code>"版本3.3 2023年4月"</code> | <code>"版本3.3 2023年4月"</code> | 链接 <code>"https://www.datocms-assets.com/34299/1683790896-motherboards_n7-b650e_digital-manual_230419_v5.pdf"</code> → <code>"https://cdn-g.nzxt.com/dl/1683790896-motherboards_n7-b650e_digital-manual_230419_v5.pdf"</code> |
| am5-000312 | manual_en | 校订 | <code>"Version V2 Nov 2022 E21388"</code> | <code>"Version V2 Nov 2022 E21388"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650M-A_WIFI/E21388_PRIME_B650M-A_WIFI_UM_V2_WEB.pdf?model=PRIME%20B650M-A%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650M-A_WIFI/E21388_PRIME_B650M-A_WIFI_UM_V2_WEB.pdf"</code> |
| am5-000312 | manual_zh_cn | 校订 | <code>"第一版 2022年9月 C20571"</code> | <code>"第一版 2022年9月 C20571"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650M-A_WIFI/C20571_PRIME_B650M-A_WIFI_UM_WEB.pdf?model=PRIME%20B650M-A%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/Socket%20AM5/PRIME_B650M-A_WIFI/C20571_PRIME_B650M-A_WIFI_UM_WEB.pdf"</code> |
| am5-000313 | manual_en | 校订 | <code>"First Edition May 2023 E21896"</code> | <code>"First Edition May 2023 E21896"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-K/E21896_PRIME_B650M-K_UM_WEB_051223.pdf?model=PRIME%20B650M-K"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-K/E21896_PRIME_B650M-K_UM_WEB_051223.pdf"</code> |
| am5-000313 | manual_zh_cn | 校订 | <code>"第一版 2023年5月 C21896"</code> | <code>"第一版 2023年5月 C21896"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-K/C21896_PRIME_B650M-K_UM_12P_WEB.pdf?model=PRIME%20B650M-K"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_B650M-K/C21896_PRIME_B650M-K_UM_12P_WEB.pdf"</code> |
| am5-000325 | manual_en | 校订 | <code>"24.02.05"</code> | <code>"25.09.17"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/AB65B-M5S(B650MP-E%20PRO)_(EN+RU+KR+TC)_240205.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/AB65B-M5S(B650MP-E%20PRO)_(EN+RU+KR+TC)_250917.pdf"</code> |
| am5-000326 | manual_en | 校订 | <code>"24.01.26"</code> | <code>"25.09.17"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/AB65C-M5S(B650MT)_(EN+RU+KR+TC)_240126.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/AB65C-M5S(B650MT)_(EN+RU+KR+TC)_250917.pdf"</code> |
| am5-000328 | manual_en | 校订 | <code>"First Edition Mar 2023 E21751"</code> | <code>"First Edition Mar 2023 E21751"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_A620M-PLUS_WIFI/E21751_TUF_GAMING_A620M-PLUS_WIFI_UM_WEB_032423.pdf?model=TUF%20GAMING%20A620M-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_A620M-PLUS_WIFI/E21751_TUF_GAMING_A620M-PLUS_WIFI_UM_WEB_032423.pdf"</code> |
| am5-000328 | manual_zh_cn | 校订 | <code>"第一版 2023年3月 C21751"</code> | <code>"第一版 2023年3月 C21751"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_A620M-PLUS_WIFI/C21751_TUF_GAMING_A620M-PLUS_WIFI_UM_WEB_0320.pdf?model=TUF%20GAMING%20A620M-PLUS%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/TUF_GAMING_A620M-PLUS_WIFI/C21751_TUF_GAMING_A620M-PLUS_WIFI_UM_WEB_0320.pdf"</code> |
| am5-000329 | manual_en | 校订 | <code>"First Edition Mar 2023 E21802"</code> | <code>"First Edition Mar 2023 E21802"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-A/E21802_PRIME_A620M-A_UM_WEB.pdf?model=PRIME%20A620M-A"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-A/E21802_PRIME_A620M-A_UM_WEB.pdf"</code> |
| am5-000329 | manual_zh_cn | 校订 | <code>"第一版 2023年3月 C21802"</code> | <code>"第一版 2023年3月 C21802"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-A/C21802_PRIME_A620M-A_UM_WEB.pdf?model=PRIME%20A620M-A"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-A/C21802_PRIME_A620M-A_UM_WEB.pdf"</code> |
| am5-000330 | manual_zh_cn | 校订 | <code>"第一版 2023年8月 C22288"</code> | <code>"第一版 2023年8月 C22288"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/A620M-AYW_WIFI/C22288_A620M-AYW_WIFI_UM_V1_12P_WEB.pdf?model=A620M-AYW%20WIFI"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/A620M-AYW_WIFI/C22288_A620M-AYW_WIFI_UM_V1_12P_WEB.pdf"</code> |
| am5-000331 | manual_en | 校订 | <code>"First Edition May 2023 E21944"</code> | <code>"First Edition May 2023 E21944"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-E/E21944_PRIME_A620M-E_UM_WEB.pdf?model=PRIME%20A620M-E"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-E/E21944_PRIME_A620M-E_UM_WEB.pdf"</code> |
| am5-000331 | manual_zh_cn | 校订 | <code>"第一版 2023年5月 C21944"</code> | <code>"第一版 2023年5月 C21944"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-E/C21944_PRIME_A620M-E_UM_WEB.pdf?model=PRIME%20A620M-E"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-E/C21944_PRIME_A620M-E_UM_WEB.pdf"</code> |
| am5-000332 | manual_en | 校订 | <code>"First Edition May 2023 E21945"</code> | <code>"First Edition May 2023 E21945"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-K/E21945_PRIME_A620M-K_UM_WEB.pdf?model=PRIME%20A620M-K"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-K/E21945_PRIME_A620M-K_UM_WEB.pdf"</code> |
| am5-000332 | manual_zh_cn | 校订 | <code>"第一版 2023年5月 C21945"</code> | <code>"第一版 2023年5月 C21945"</code> | 链接 <code>"https://dlsvr04.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-K/C21945_PRIME_A620M-K_UM_WEB.pdf?model=PRIME%20A620M-K"</code> → <code>"https://dlcdnets.asus.com.cn/pub/ASUS/mb/SocketAM5/PRIME_A620M-K/C21945_PRIME_A620M-K_UM_WEB.pdf"</code> |
| am5-000335 | pcie4_x4 | 校订 | <code>"1*\nopen"</code> | <code>"-"</code> |  |
| am5-000336 | pcie4_x4 | 校订 | <code>"1*\nopen"</code> | <code>"-"</code> |  |
| am5-000338 | manual_en | 校订 | <code>"24.02.05"</code> | <code>"25.09.16"</code> | 链接 <code>"https://www.biostar.com.tw/upload/Manual/AA62A-M5S(A620MP-E%20PRO)_(EN+RU+KR+TC)_240205.pdf"</code> → <code>"https://www.biostar-europe.com/upload/Manual/AA62A-M5S(A620MP-E%20PRO)_(EN+RU+KR+TC)_250916.pdf"</code> |
| am5-000339 | front_usb_c | 校订 | <code>"1x10G\nport"</code> | <code>"1x5G\nport"</code> |  |

## LGA1851 共 353 条记录，校订 46 项，补充 2040 项，跳转变化 56 项，归一化变化 42 项。

| ID | 字段 | 类别 | 原值 | 新值 | 跳转、归一化与批注 |
| --- | --- | --- | --- | --- | --- |
| lga1851-000001 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000001 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000001 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000001 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000001 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000001 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000001 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000001 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000001 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000001 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000001 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000002 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000002 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000002 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000002 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000002 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000002 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000002 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000002 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000002 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000002 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000002 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000002 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000003 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000003 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000003 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000003 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000003 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000003 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000003 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000003 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000003 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000003 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000003 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000003 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000004 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000004 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000004 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000004 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000004 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000004 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000004 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000004 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000004 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000005 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000005 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000005 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000005 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000005 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000005 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000005 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000005 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000005 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000006 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000006 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000006 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000006 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000006 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000006 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000006 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000006 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000006 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000006 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000006 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000007 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000007 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000007 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000007 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000007 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000007 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000007 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000007 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000007 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000007 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000008 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000008 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000008 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000008 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000008 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000008 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000008 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000008 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000008 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000009 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000009 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000009 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000009 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000009 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000009 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000009 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000009 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000009 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000010 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000010 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000010 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000010 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000010 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000010 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000010 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000010 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000010 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000010 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000011 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000011 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000011 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000011 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000011 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000011 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000011 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000011 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000011 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000011 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000011 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000012 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000012 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000012 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000012 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000012 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000012 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000012 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000012 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000012 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000012 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000013 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000013 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000013 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000013 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000013 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000013 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000013 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000013 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000013 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000013 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000014 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000014 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000014 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000014 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000014 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000014 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000014 | cpu_power_connectors | 补充 | <code>null</code> | <code>"X（主板采用 19V 供电）"</code> |  |
| lga1851-000014 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000015 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000015 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000015 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000015 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000015 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000015 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000015 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000015 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000016 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000016 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000016 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000016 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000016 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000016 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000016 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000016 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000016 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000016 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"SafeSlot"</code> |  |
| lga1851-000016 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000017 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000017 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000017 | m2_layout | 校订 | <code>"M.2_1 [CPU] PCIe 5.0 x4 · 2242/2260/2280\nM.2_2 [CPU] PCIe 4.0 x4 · 2242/2260/2280\nM.2_3 [CPU] PCIe 4.0 x2 · 2242/2260/2280"</code> | <code>"M.2_1 [CPU] PCIe 5.0 x4 · 2242/2260/2280\nM.2_2 [芯片组] PCIe 4.0 x4 · 2242/2260/2280\nM.2_3 [芯片组] PCIe 4.0 x2 · 2242/2260/2280"</code> |  |
| lga1851-000017 | hdmi | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000017 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000017 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000017 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000017 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000017 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000018 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000018 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000018 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000018 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000018 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000018 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000018 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000018 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000018 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000019 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000019 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000019 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000019 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000019 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000019 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000019 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000019 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000019 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000019 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000019 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000020 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000020 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000020 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000020 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000020 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000020 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000020 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000020 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000020 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000020 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000021 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000021 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000021 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000021 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000021 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000021 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000021 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000021 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000021 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000021 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000022 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000022 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000022 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000022 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000022 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000022 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000022 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000022 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000022 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000022 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000022 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000023 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000023 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000023 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000023 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000023 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000023 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000023 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000023 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000023 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000024 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000024 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000024 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000024 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000024 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000024 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000024 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000024 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000024 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000025 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000025 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000025 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000025 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000025 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000026 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000026 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000026 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000026 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000026 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000027 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000027 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000027 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000027 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000027 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000028 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000028 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000028 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000028 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000028 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000028 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000028 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000028 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000029 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000029 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000029 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000029 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000029 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000029 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000029 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000029 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000030 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000030 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000030 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000030 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000030 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000031 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000031 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000031 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000031 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000031 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000031 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000031 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000031 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000032 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000032 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000032 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000032 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000032 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000032 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000032 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000032 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000033 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000033 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000033 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000033 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000033 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000033 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000033 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000033 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000033 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000033 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000033 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000034 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000034 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000034 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000034 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000034 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000034 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000034 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000034 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000035 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000035 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000035 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000035 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000035 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000035 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000035 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000035 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000036 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000036 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000036 | m2_layout | 校订 | <code>"M.2_1 [CPU] PCIe 5.0 x4 · 2242/2260/2280\nM.2_2 [CPU] PCIe 4.0 x4 · 2242/2260/2280"</code> | <code>"M.2_1 [CPU] PCIe 5.0 x4 · 2242/2260/2280\nM.2_2 [芯片组] PCIe 4.0 x4 · 2242/2260/2280"</code> |  |
| lga1851-000036 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000036 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000036 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000036 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000037 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000037 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000037 | m2_layout | 校订 | <code>"M.2_1 [CPU] PCIe 5.0 x4 · 2242/2260/2280\nM.2_2 [CPU] PCIe 4.0 x4 · 2242/2260/2280"</code> | <code>"M.2_1 [CPU] PCIe 5.0 x4 · 2242/2260/2280\nM.2_2 [芯片组] PCIe 4.0 x4 · 2242/2260/2280"</code> |  |
| lga1851-000037 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000037 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000037 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000037 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000038 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000038 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000038 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000038 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000038 | io_audio_armor | 补充 | <code>null</code> | <code>"音频保护罩"</code> |  |
| lga1851-000038 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000039 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000039 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000039 | m2_layout | 校订 | <code>"M.2_1 [CPU] PCIe 5.0 x4 · 2242/2260/2280\nM.2_2 [CPU] PCIe 4.0 x4 · 2242/2260/2280"</code> | <code>"M.2_1 [CPU] PCIe 5.0 x4 · 2242/2260/2280\nM.2_2 [芯片组] PCIe 4.0 x4 · 2242/2260/2280"</code> |  |
| lga1851-000039 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000039 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000039 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000040 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000040 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000040 | m2_layout | 校订 | <code>"M.2_1 [CPU] PCIe 5.0 x4 · 2242/2260/2280\nM.2_2 [CPU] PCIe 4.0 x4 · 2242/2260/2280"</code> | <code>"M.2_1 [CPU] PCIe 5.0 x4 · 2242/2260/2280\nM.2_2 [芯片组] PCIe 4.0 x4 · 2242/2260/2280"</code> |  |
| lga1851-000040 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000040 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000040 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000041 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000041 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000041 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000041 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000041 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000041 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000041 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000042 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000042 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000042 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000042 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000042 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000042 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000043 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000043 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000043 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000043 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000043 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000043 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000043 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000043 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000044 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000044 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000044 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000044 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000044 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000044 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000044 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000044 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000045 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000045 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000045 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000045 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000045 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000045 | io_audio_armor | 补充 | <code>null</code> | <code>"音频保护罩"</code> |  |
| lga1851-000045 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000046 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000046 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000046 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000046 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000046 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000046 | io_audio_armor | 补充 | <code>null</code> | <code>"一体式 I/O 保护罩"</code> |  |
| lga1851-000046 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000047 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000047 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000047 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000047 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000047 | io_audio_armor | 补充 | <code>null</code> | <code>"音频保护罩"</code> |  |
| lga1851-000047 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000048 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000048 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000048 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000048 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000048 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000048 | io_audio_armor | 补充 | <code>null</code> | <code>"音频保护罩"</code> |  |
| lga1851-000048 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000049 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000049 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000049 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000049 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000049 | io_audio_armor | 补充 | <code>null</code> | <code>"音频保护罩"</code> |  |
| lga1851-000049 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000050 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000050 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000050 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000050 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000050 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000050 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000050 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000050 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000051 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000051 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000051 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000051 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000051 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000051 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000051 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000052 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000052 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000052 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000052 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000052 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000053 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000053 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000053 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000053 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000054 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000054 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000054 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000054 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000055 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000055 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000055 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000055 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000055 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000055 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000055 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000055 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000056 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000056 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000056 | hdmi | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000056 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000056 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000056 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000057 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000057 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000057 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000057 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000057 | io_audio_armor | 补充 | <code>null</code> | <code>"音频保护罩"</code> |  |
| lga1851-000057 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000058 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000058 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000058 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000058 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000058 | io_audio_armor | 补充 | <code>null</code> | <code>"音频保护罩"</code> |  |
| lga1851-000058 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000059 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000059 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000059 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000059 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000059 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000060 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000060 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000060 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000060 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000061 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000061 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000061 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000061 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000062 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000062 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000062 | hdmi | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000062 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000062 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000062 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000063 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000063 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000063 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000063 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000063 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000063 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000063 | io_audio_armor | 补充 | <code>null</code> | <code>"一体式 I/O 保护罩"</code> |  |
| lga1851-000063 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000064 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000064 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000064 | hdmi | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000064 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000064 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000064 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000064 | io_audio_armor | 补充 | <code>null</code> | <code>"音频保护罩"</code> |  |
| lga1851-000064 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000065 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000065 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000065 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000065 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000065 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000065 | io_audio_armor | 补充 | <code>null</code> | <code>"一体式 I/O 保护罩"</code> |  |
| lga1851-000065 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000066 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000066 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000066 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000066 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000066 | io_audio_armor | 补充 | <code>null</code> | <code>"音频保护罩"</code> |  |
| lga1851-000066 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000067 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000067 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000067 | audio_jacks | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000067 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000067 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000067 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000067 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000067 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000068 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000068 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000068 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000068 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000068 | io_audio_armor | 补充 | <code>null</code> | <code>"音频保护罩"</code> |  |
| lga1851-000068 | vrm_cooling | 补充 | <code>null</code> | <code>"VRM 散热片"</code> |  |
| lga1851-000068 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000069 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000069 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000069 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000069 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000069 | io_audio_armor | 补充 | <code>null</code> | <code>"音频保护罩"</code> |  |
| lga1851-000069 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000070 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000070 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000070 | spdif | 补充 | <code>null</code> | <code>"板载输出接针"</code> |  |
| lga1851-000070 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000070 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000070 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000070 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000071 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000071 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000071 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000071 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000071 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000071 | io_audio_armor | 补充 | <code>null</code> | <code>"音频保护罩"</code> |  |
| lga1851-000071 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000072 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000072 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000072 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000072 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000072 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000072 | io_audio_armor | 补充 | <code>null</code> | <code>"音频保护罩"</code> |  |
| lga1851-000072 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000073 | debug_indicators | 补充 | <code>null</code> | <code>"Q-LED"</code> |  |
| lga1851-000073 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"SafeSlot"</code> |  |
| lga1851-000073 | vrm_cooling | 补充 | <code>null</code> | <code>"VRM 散热片"</code> |  |
| lga1851-000073 | m2_heatsinks | 补充 | <code>null</code> | <code>"有散热片及背板"</code> |  |
| lga1851-000073 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000073 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000073 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000073 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000073 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000074 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000074 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000074 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000074 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000074 | io_audio_armor | 补充 | <code>null</code> | <code>"音频保护罩"</code> |  |
| lga1851-000074 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000075 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000075 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000075 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000075 | m2_layout | 校订 | <code>"M2_1 CPU PCIe 5.0 x4 · 2280/2260\nM2_2 CPU PCIe 4.0 x4 · 2280/2260\nM2_3 PCH PCIe 4.0 x4 · 2280/2260\nM2_4 PCH PCIe 4.0 x4 · 22110/2280\nM2_5 PCH PCIe 4.0 x4 / SATA · 2280/2260\nM2_6 CPU+PCH PCIe 5.0 x4 + PCIe 4.0 x4 · 2280/2242\nM2_1 XPANDER-Z PCIe 5.0 x4 · 2280\nM2_2 XPANDER-Z PCIe 5.0 x4 · 2280"</code> | <code>"M2_1 CPU PCIe 5.0 x4 · 2280/2260\nM2_2 CPU PCIe 4.0 x4 · 2280/2260\nM2_3 PCH PCIe 4.0 x4 · 2280/2260\nM2_4 PCH PCIe 4.0 x4 · 22110/2280/2260\nM2_5 PCH PCIe 4.0 x4 / SATA · 22110/2280/2260（M2_4 装 22110 时限 2280/2260）\nM2_6 CPU+PCH PCIe 5.0 x4 + PCIe 4.0 x4 · 2280/2242\nM2_1 XPANDER-Z PCIe 5.0 x4 · 2280\nM2_2 XPANDER-Z PCIe 5.0 x4 · 2280"</code> |  |
| lga1851-000076 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000076 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000076 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000076 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000077 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000077 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000077 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000078 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000078 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000078 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000078 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000079 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000079 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000079 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000080 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000080 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000080 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000080 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000080 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000080 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000081 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000081 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000081 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000081 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000081 | m2_layout | 校订 | <code>"M2_1 CPU PCIe 5.0 x4 · 2280/2260\nM2_2 PCH PCIe 4.0 x4 · 22110/2280/2260\nM2_3 PCH PCIe 4.0 x4 · 2280/2260/2242\nM2_4 PCH PCIe 4.0 x4 / SATA · 2280/2260/2242"</code> | <code>"M2_1 CPU PCIe 5.0 x4 · 2280/2260\nM2_2 CPU PCIe 4.0 x4 · 22110/2280/2260\nM2_3 PCH PCIe 4.0 x4 · 2280/2260/2242\nM2_4 PCH PCIe 4.0 x4 / SATA · 2280/2260/2242"</code> |  |
| lga1851-000082 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000082 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000082 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000082 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000082 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000083 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000083 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000083 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000083 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000083 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000083 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000084 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000084 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000084 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000084 | m2_layout | 校订 | <code>"M2_1 CPU PCIe 5.0 x4 · 2280/2260\nM2_2 PCH PCIe 4.0 x4 · 22110/2280/2260\nM2_3 PCH PCIe 4.0 x4 · 2280/2260/2242\nM2_4 PCH PCIe 4.0 x4 / SATA · 2280/2260/2242"</code> | <code>"M2_1 CPU PCIe 5.0 x4 · 2280/2260\nM2_2 CPU PCIe 4.0 x4 · 22110/2280/2260\nM2_3 PCH PCIe 4.0 x4 · 2280/2260/2242\nM2_4 PCH PCIe 4.0 x4 / SATA · 2280/2260/2242"</code> |  |
| lga1851-000084 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000085 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000085 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000085 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000085 | m2_layout | 校订 | <code>"M2_1 CPU PCIe 5.0 x4 · 2280/2260\nM2_2 PCH PCIe 4.0 x4 · 22110/2280/2260\nM2_3 PCH PCIe 4.0 x4 · 2280/2260/2242\nM2_4 PCH PCIe 4.0 x4 / SATA · 2280/2260/2242"</code> | <code>"M2_1 CPU PCIe 5.0 x4 · 2280/2260\nM2_2 CPU PCIe 4.0 x4 · 22110/2280/2260\nM2_3 PCH PCIe 4.0 x4 · 2280/2260/2242\nM2_4 PCH PCIe 4.0 x4 / SATA · 2280/2260/2242"</code> |  |
| lga1851-000085 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000086 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000086 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000086 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000086 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000086 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000086 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000087 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000087 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000087 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000087 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000087 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000087 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000088 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000088 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000088 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000088 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000088 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000089 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000089 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000089 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000089 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000090 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000090 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000090 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000090 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000090 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000091 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000091 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000091 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000091 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000092 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000092 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000092 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000092 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000092 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000092 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000093 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000093 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000093 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000093 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000093 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000093 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000094 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000094 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000094 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000094 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000094 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000094 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000095 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000095 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000095 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000095 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000095 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000095 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000096 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000096 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000096 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000096 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000097 | manual_en | 补充 | <code>null</code> | <code>"https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI6E_PROZ890-SWIFI6EWHITE_English.pdf"</code> | 标签 英文手册<br>链接 <code>null</code> → 新值 |
| lga1851-000097 | manual_zh_cn | 补充 | <code>null</code> | <code>"https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI6E_PROZ890-SWIFI6EWHITE_SChinese.pdf"</code> | 标签 简体中文手册<br>链接 <code>null</code> → 新值 |
| lga1851-000097 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000097 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000097 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000097 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000097 | usb_19pin | 补充 | <code>null</code> | <code>"1x"</code> |  |
| lga1851-000097 | usb2_9pin | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000097 | audio_jacks | 补充 | <code>null</code> | <code>"3x"</code> |  |
| lga1851-000097 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000097 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000097 | bios_count | 补充 | <code>null</code> | <code>"1x"</code> |  |
| lga1851-000097 | clear_cmos | 补充 | <code>null</code> | <code>"JBAT1 跳线"</code> |  |
| lga1851-000097 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000097 | thunderbolt_header | 补充 | <code>null</code> | <code>"1x JTBT5_1"</code> |  |
| lga1851-000098 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000098 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000098 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000098 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000098 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000098 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000099 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000099 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000099 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000099 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000099 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000100 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000100 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000100 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000101 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000101 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000101 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000102 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000102 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000102 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000102 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000103 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000103 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000103 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000103 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000103 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000103 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000104 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000104 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000104 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000104 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000104 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000104 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000105 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000105 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000105 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000105 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000105 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000105 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000106 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000106 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000106 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000106 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000106 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000106 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000107 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000107 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000107 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000107 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000107 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000107 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000108 | manual_en | 补充 | <code>null</code> | <code>"https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf"</code> | 标签 英文手册<br>链接 <code>null</code> → 新值 |
| lga1851-000108 | manual_zh_cn | 补充 | <code>null</code> | <code>"https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_SChinese.pdf"</code> | 标签 简体中文手册<br>链接 <code>null</code> → 新值 |
| lga1851-000108 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000108 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000108 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000108 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000108 | usb_19pin | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000108 | usb2_9pin | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000108 | audio_jacks | 补充 | <code>null</code> | <code>"3x"</code> |  |
| lga1851-000108 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000108 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000108 | bios_count | 补充 | <code>null</code> | <code>"1x"</code> |  |
| lga1851-000108 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000108 | thunderbolt_header | 补充 | <code>null</code> | <code>"1x JTBT5_1"</code> |  |
| lga1851-000109 | manual_en | 补充 | <code>null</code> | <code>"https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf"</code> | 标签 英文手册<br>链接 <code>null</code> → 新值 |
| lga1851-000109 | manual_zh_cn | 补充 | <code>null</code> | <code>"https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_SChinese.pdf"</code> | 标签 简体中文手册<br>链接 <code>null</code> → 新值 |
| lga1851-000109 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000109 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000109 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000109 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000109 | usb_19pin | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000109 | usb2_9pin | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000109 | audio_jacks | 补充 | <code>null</code> | <code>"3x"</code> |  |
| lga1851-000109 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000109 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000109 | bios_count | 补充 | <code>null</code> | <code>"1x"</code> |  |
| lga1851-000109 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000109 | thunderbolt_header | 补充 | <code>null</code> | <code>"1x JTBT5_1"</code> |  |
| lga1851-000110 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000110 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000110 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000110 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000110 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000110 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000111 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000111 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000111 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000111 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000111 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000111 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000112 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000112 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000112 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000112 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000113 | manual_en | 补充 | <code>null</code> | <code>"https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf"</code> | 标签 英文手册<br>链接 <code>null</code> → 新值 |
| lga1851-000113 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000113 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000113 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000113 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000113 | usb_19pin | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000113 | usb2_9pin | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000113 | audio_jacks | 补充 | <code>null</code> | <code>"3x"</code> |  |
| lga1851-000113 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000113 | bios_count | 补充 | <code>null</code> | <code>"1x"</code> |  |
| lga1851-000113 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000113 | spdif | 补充 | <code>null</code> | <code>"支持 S/PDIF 输出（接口位置未列）"</code> |  |
| lga1851-000114 | manual_en | 补充 | <code>null</code> | <code>"https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf"</code> | 标签 英文手册<br>链接 <code>null</code> → 新值 |
| lga1851-000114 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000114 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000114 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000114 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000114 | usb_19pin | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000114 | usb2_9pin | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000114 | audio_jacks | 补充 | <code>null</code> | <code>"3x"</code> |  |
| lga1851-000114 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000114 | bios_count | 补充 | <code>null</code> | <code>"1x"</code> |  |
| lga1851-000114 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000114 | spdif | 补充 | <code>null</code> | <code>"支持 S/PDIF 输出（接口位置未列）"</code> |  |
| lga1851-000115 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000115 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000115 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000115 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000115 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000115 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000116 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000116 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000116 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000116 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000116 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000116 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000117 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000117 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000117 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000117 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000117 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000117 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000117 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000117 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000117 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000118 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000118 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000118 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000118 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000118 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000118 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000118 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000118 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000118 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000119 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000119 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000119 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000119 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000119 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000119 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000119 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000119 | m2_heatsinks | 补充 | <code>null</code> | <code>"M.2 Shield Frozr"</code> |  |
| lga1851-000120 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000120 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000120 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000120 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000120 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000120 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000120 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000121 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000121 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000121 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000121 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000121 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000121 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000121 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000121 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000121 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000122 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000122 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000122 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000122 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000122 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000122 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000123 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000123 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000123 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000123 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000123 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000123 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000124 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000124 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000124 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000124 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000124 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000124 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000124 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000125 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000125 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000125 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000125 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000125 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000125 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000125 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000125 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000125 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000125 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000126 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000126 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000126 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000126 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000126 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000126 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000126 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000126 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000127 | audio_jacks | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000127 | fan_headers | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000127 | usb2_9pin | 补充 | <code>null</code> | <code>"1x"</code> |  |
| lga1851-000127 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000127 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000127 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000127 | rear_usb_a_5g | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000127 | rear_usb_a_480m | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000128 | audio_jacks | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000128 | fan_headers | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000128 | usb2_9pin | 补充 | <code>null</code> | <code>"1x"</code> |  |
| lga1851-000128 | rear_usb_a_5g | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000128 | rear_usb_a_480m | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000129 | audio_jacks | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000129 | fan_headers | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000129 | sata_right_angle | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000129 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000129 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000129 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000129 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000129 | usb2_9pin | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000129 | rear_usb_a_480m | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000131 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000132 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000133 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000134 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000135 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000141 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000142 | manual_en | 补充 | <code>null</code> | <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d-h_1002_e.pdf"</code> | 标签 英文手册<br>链接 <code>null</code> → 新值 |
| lga1851-000142 | flash_bios | 补充 | <code>null</code> | <code>"无 Q-Flash Plus 按钮"</code> |  |
| lga1851-000142 | manual_zh_cn | 校订 | <code>"简体中文手册"</code> | <code>"简体中文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d-h_1001_sc.pdf?v=029c8147cce69c65055c4b239aa7758b"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d-h_1002_sc.pdf?v=a0c63f5ff0a4a4fd701d8a28b0cee311"</code> |
| lga1851-000143 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000143 | flash_bios | 补充 | <code>null</code> | <code>"无 Q-Flash Plus 按钮"</code> |  |
| lga1851-000144 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000144 | flash_bios | 补充 | <code>null</code> | <code>"无 Q-Flash Plus 按钮"</code> |  |
| lga1851-000145 | manual_en | 补充 | <code>null</code> | <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d3w_1003_e.pdf"</code> | 标签 英文手册<br>链接 <code>null</code> → 新值 |
| lga1851-000145 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000145 | flash_bios | 补充 | <code>null</code> | <code>"无 Q-Flash Plus 按钮"</code> |  |
| lga1851-000146 | manual_en | 补充 | <code>null</code> | <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf"</code> | 标签 英文手册<br>链接 <code>null</code> → 新值 |
| lga1851-000146 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000146 | manual_zh_cn | 校订 | <code>"简体中文手册"</code> | <code>"简体中文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_1002_sc.pdf?v=d37c0997ba0c61fb56eeda7a045d7849"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_sc.pdf?v=ad54ce7d7e0016a26beb4f4c9396c78b"</code> |
| lga1851-000147 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000147 | manual_en | 校订 | <code>"英文手册"</code> | <code>"英文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2303_e.pdf"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf?v=bb4a374ef252d3d069f4a793a65aba50"</code> |
| lga1851-000148 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000148 | manual_en | 校订 | <code>"英文手册"</code> | <code>"英文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2303_e.pdf"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf?v=bb4a374ef252d3d069f4a793a65aba50"</code> |
| lga1851-000149 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000149 | manual_zh_cn | 校订 | <code>"简体中文手册"</code> | <code>"简体中文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_1002_sc.pdf?v=d37c0997ba0c61fb56eeda7a045d7849"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_sc.pdf?v=ad54ce7d7e0016a26beb4f4c9396c78b"</code> |
| lga1851-000150 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000150 | manual_en | 校订 | <code>"英文手册"</code> | <code>"英文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2303_e.pdf"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf?v=bb4a374ef252d3d069f4a793a65aba50"</code> |
| lga1851-000151 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000151 | manual_en | 校订 | <code>"英文手册"</code> | <code>"英文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2303_e.pdf"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf?v=bb4a374ef252d3d069f4a793a65aba50"</code> |
| lga1851-000154 | manual_en | 补充 | <code>null</code> | <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf"</code> | 标签 英文手册<br>链接 <code>null</code> → 新值 |
| lga1851-000154 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000154 | manual_zh_cn | 校订 | <code>"简体中文手册"</code> | <code>"简体中文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_1002_sc.pdf?v=d37c0997ba0c61fb56eeda7a045d7849"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_sc.pdf?v=ad54ce7d7e0016a26beb4f4c9396c78b"</code> |
| lga1851-000155 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000155 | manual_en | 校订 | <code>"英文手册"</code> | <code>"英文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2303_e.pdf"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf?v=bb4a374ef252d3d069f4a793a65aba50"</code> |
| lga1851-000156 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000156 | manual_en | 校订 | <code>"英文手册"</code> | <code>"英文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1004_e.pdf?v=fdf970d543c6caef6516037a2a514d6e"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_e.pdf?v=a5afefab18fa0e5b9d28c3be52e6128f"</code> |
| lga1851-000156 | manual_zh_cn | 校订 | <code>"简体中文手册"</code> | <code>"简体中文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1004_sc.pdf?v=4a87b2b39d1eb733e26fb5fe4f0b0a68"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_sc.pdf?v=a577eb7a8190bf033004e337fe037c5a"</code> |
| lga1851-000157 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000157 | manual_en | 校订 | <code>"英文手册"</code> | <code>"英文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1004_e.pdf?v=fdf970d543c6caef6516037a2a514d6e"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_e.pdf?v=a5afefab18fa0e5b9d28c3be52e6128f"</code> |
| lga1851-000157 | manual_zh_cn | 校订 | <code>"简体中文手册"</code> | <code>"简体中文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1004_sc.pdf?v=4a87b2b39d1eb733e26fb5fe4f0b0a68"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_sc.pdf?v=a577eb7a8190bf033004e337fe037c5a"</code> |
| lga1851-000158 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000158 | manual_en | 校订 | <code>"英文手册"</code> | <code>"英文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1004_e.pdf?v=fdf970d543c6caef6516037a2a514d6e"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_e.pdf?v=a5afefab18fa0e5b9d28c3be52e6128f"</code> |
| lga1851-000158 | manual_zh_cn | 校订 | <code>"简体中文手册"</code> | <code>"简体中文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1004_sc.pdf?v=4a87b2b39d1eb733e26fb5fe4f0b0a68"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_sc.pdf?v=a577eb7a8190bf033004e337fe037c5a"</code> |
| lga1851-000159 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000159 | manual_en | 校订 | <code>"英文手册"</code> | <code>"英文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1004_e.pdf?v=fdf970d543c6caef6516037a2a514d6e"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_e.pdf?v=a5afefab18fa0e5b9d28c3be52e6128f"</code> |
| lga1851-000159 | manual_zh_cn | 校订 | <code>"简体中文手册"</code> | <code>"简体中文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1004_sc.pdf?v=4a87b2b39d1eb733e26fb5fe4f0b0a68"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_sc.pdf?v=a577eb7a8190bf033004e337fe037c5a"</code> |
| lga1851-000160 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000160 | manual_en | 校订 | <code>"英文手册"</code> | <code>"英文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1004_e.pdf?v=fdf970d543c6caef6516037a2a514d6e"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_e.pdf?v=a5afefab18fa0e5b9d28c3be52e6128f"</code> |
| lga1851-000160 | manual_zh_cn | 校订 | <code>"简体中文手册"</code> | <code>"简体中文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1004_sc.pdf?v=4a87b2b39d1eb733e26fb5fe4f0b0a68"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_sc.pdf?v=a577eb7a8190bf033004e337fe037c5a"</code> |
| lga1851-000162 | manual_en | 补充 | <code>null</code> | <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-x_1001_e.pdf?v=802a327c6d7e513d7ecb6b82a4daa4f1"</code> | 标签 英文手册<br>链接 <code>null</code> → 新值 |
| lga1851-000162 | manual_zh_cn | 补充 | <code>null</code> | <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-x_1001_sc.pdf?v=c707ef7964f6b023f1cce6207486aefe"</code> | 标签 简体中文手册<br>链接 <code>null</code> → 新值 |
| lga1851-000165 | manual_en | 补充 | <code>null</code> | <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d-h_1002_e.pdf"</code> | 标签 英文手册<br>链接 <code>null</code> → 新值 |
| lga1851-000165 | flash_bios | 补充 | <code>null</code> | <code>"无 Q-Flash Plus 按钮"</code> |  |
| lga1851-000165 | manual_zh_cn | 校订 | <code>"简体中文手册"</code> | <code>"简体中文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d-h_1001_sc.pdf?v=029c8147cce69c65055c4b239aa7758b"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d-h_1002_sc.pdf?v=a0c63f5ff0a4a4fd701d8a28b0cee311"</code> |
| lga1851-000168 | manual_zh_cn | 校订 | <code>"简体中文手册"</code> | <code>"简体中文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-power_1001_sc.pdf?v=39bd008feedb3f5a76d0ff7535cfbe5f"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-power_1002_sc.pdf?v=70ad46e2bebddb90ff8f5bfa1e370886"</code> |
| lga1851-000169 | flash_bios | 补充 | <code>null</code> | <code>"无 Q-Flash Plus 按钮"</code> |  |
| lga1851-000169 | manual_en | 校订 | <code>"英文手册"</code> | <code>"英文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-d2hx-si-gen5_1001_e.pdf?v=e629971e6fe0782100345abab130497c"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-d2hx-si-gen5_1002_e.pdf?v=0b45c6769a208a8f35df6ddd29546d13"</code> |
| lga1851-000169 | manual_zh_cn | 校订 | <code>"简体中文手册"</code> | <code>"简体中文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-d2hx-si-gen5_1001_sc.pdf?v=5a326a30d6189e21a1c3f75684f9e0e7"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-d2hx-si-gen5_1002_sc.pdf?v=b3464f190fd4b36b7a4a0703b711aa65"</code> |
| lga1851-000170 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000170 | flash_bios | 补充 | <code>null</code> | <code>"无 Q-Flash Plus 按钮"</code> |  |
| lga1851-000171 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000171 | flash_bios | 补充 | <code>null</code> | <code>"无 Q-Flash Plus 按钮"</code> |  |
| lga1851-000171 | manual_zh_cn | 校订 | <code>"简体中文手册"</code> | <code>"简体中文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-gaming-wf6_1002_sc.pdf?v=f1674c61d29c6b3e61641aa64ec43720"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-gaming-wf6_1003_sc.pdf?v=4be667880e76c077eeb748d4acfb7668"</code> |
| lga1851-000172 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000172 | flash_bios | 补充 | <code>null</code> | <code>"无 Q-Flash Plus 按钮"</code> |  |
| lga1851-000173 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000173 | flash_bios | 补充 | <code>null</code> | <code>"无 Q-Flash Plus 按钮"</code> |  |
| lga1851-000174 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000174 | flash_bios | 补充 | <code>null</code> | <code>"无 Q-Flash Plus 按钮"</code> |  |
| lga1851-000175 | flash_bios | 补充 | <code>null</code> | <code>"无 Q-Flash Plus 按钮"</code> |  |
| lga1851-000176 | flash_bios | 补充 | <code>null</code> | <code>"无 Q-Flash Plus 按钮"</code> |  |
| lga1851-000177 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000177 | flash_bios | 补充 | <code>null</code> | <code>"无 Q-Flash Plus 按钮"</code> |  |
| lga1851-000178 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000178 | flash_bios | 补充 | <code>null</code> | <code>"无 Q-Flash Plus 按钮"</code> |  |
| lga1851-000179 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000179 | flash_bios | 补充 | <code>null</code> | <code>"无 Q-Flash Plus 按钮"</code> |  |
| lga1851-000180 | manual_zh_cn | 校订 | <code>"简体中文手册"</code> | <code>"简体中文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_w880-ai-top_1001_sc.pdf?v=9eee089847c16557929ebc86d1e19187"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_w880-ai-top_1004_sc.pdf?v=f4442d26cf52489597959b4d78af769a"</code> |
| lga1851-000181 | manual_en | 校订 | <code>"英文手册"</code> | <code>"英文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aero-g_1005_e.pdf?v=9fb70808831ff1ca1165269e3ea2c8d6"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aero-g_1006_e.pdf?v=37cd76f70ee7f5e00e796da57a128655"</code> |
| lga1851-000181 | manual_zh_cn | 校订 | <code>"简体中文手册"</code> | <code>"简体中文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aero-g_1005_sc.pdf?v=183c2e990dda38c0a701c4c478379c53"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aero-g_1006_sc.pdf?v=0cfa8f6eea99264283390c9551a2bd4c"</code> |
| lga1851-000183 | debug_indicators | 补充 | <code>null</code> | <code>"CPU / DRAM / VGA / BOOT 状态灯"</code> |  |
| lga1851-000185 | manual_en | 补充 | <code>null</code> | <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-elite-wifi7-plus_1002_e.pdf"</code> | 标签 英文手册<br>链接 <code>null</code> → 新值 |
| lga1851-000185 | manual_zh_cn | 补充 | <code>null</code> | <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-elite-wifi7-plus_1002_sc.pdf"</code> | 标签 简体中文手册<br>链接 <code>null</code> → 新值 |
| lga1851-000185 | debug_indicators | 补充 | <code>null</code> | <code>"CPU / DRAM / VGA / BOOT 状态灯"</code> |  |
| lga1851-000188 | manual_en | 校订 | <code>"英文手册"</code> | <code>"英文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-master-ai-top_102_e_241106.pdf?v=f513bb891ddc9e95db4e006240a6070e"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-master-ai-top_104_e.pdf?v=157e5601ff50ad7bc9a9c6487db3445d"</code> |
| lga1851-000188 | manual_zh_cn | 校订 | <code>"简体中文手册"</code> | <code>"简体中文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-master-ai-top_102_sc_241106.pdf?v=3df8481c4ca66dded73087f51e3ab748"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-master-ai-top_104_sc.pdf?v=a7cbf8eecbebd7324b0f475103cec3af"</code> |
| lga1851-000191 | manual_zh_cn | 补充 | <code>null</code> | <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-tachyon-ice_1003_sc.pdf"</code> | 标签 简体中文手册<br>链接 <code>null</code> → 新值 |
| lga1851-000191 | debug_indicators | 补充 | <code>null</code> | <code>"CPU / DRAM / VGA / BOOT 状态灯"</code> |  |
| lga1851-000192 | manual_zh_cn | 补充 | <code>null</code> | <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-tachyon-ice_1003_sc.pdf"</code> | 标签 简体中文手册<br>链接 <code>null</code> → 新值 |
| lga1851-000192 | debug_indicators | 补充 | <code>null</code> | <code>"CPU / DRAM / VGA / BOOT 状态灯"</code> |  |
| lga1851-000193 | debug_indicators | 补充 | <code>null</code> | <code>"Debug LED"</code> |  |
| lga1851-000193 | io_audio_armor | 补充 | <code>null</code> | <code>"后置 I/O 装甲（带 LCD 面板）"</code> |  |
| lga1851-000194 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000194 | debug_indicators | 补充 | <code>null</code> | <code>"CPU / DRAM / VGA / BOOT 状态灯"</code> |  |
| lga1851-000195 | debug_indicators | 补充 | <code>null</code> | <code>"CPU / DRAM / VGA / BOOT 状态灯"</code> |  |
| lga1851-000196 | debug_indicators | 补充 | <code>null</code> | <code>"CPU / DRAM / VGA / BOOT 状态灯"</code> |  |
| lga1851-000200 | manual_en | 校订 | <code>"英文手册"</code> | <code>"英文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890-ud-series_1003_e.pdf?v=d4005faf8326e45332a219b95f4415a0"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890-ud-series_1303_e.pdf?v=f9025dfc5ec90464e6c6e068ebbad180"</code> |
| lga1851-000200 | manual_zh_cn | 校订 | <code>"简体中文手册"</code> | <code>"简体中文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890-ud-series_1003_sc.pdf?v=0d1df57b7d84e8878d25b7d17a45208b"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890-ud-series_1303_sc.pdf?v=e77a5e1cb4e75f2692da8406a30cd6bc"</code> |
| lga1851-000203 | manual_en | 校订 | <code>"英文手册"</code> | <code>"英文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890-ud-series_1003_e.pdf?v=d4005faf8326e45332a219b95f4415a0"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890-ud-series_1303_e.pdf?v=f9025dfc5ec90464e6c6e068ebbad180"</code> |
| lga1851-000203 | manual_zh_cn | 校订 | <code>"简体中文手册"</code> | <code>"简体中文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890-ud-series_1003_sc.pdf?v=0d1df57b7d84e8878d25b7d17a45208b"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890-ud-series_1303_sc.pdf?v=e77a5e1cb4e75f2692da8406a30cd6bc"</code> |
| lga1851-000208 | debug_indicators | 补充 | <code>null</code> | <code>"CPU / DRAM / VGA / BOOT 状态灯"</code> |  |
| lga1851-000209 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000209 | manual_en | 校订 | <code>"英文手册"</code> | <code>"英文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890m-gaming-x_1002_e.pdf"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890m-gaming-x_1003_e.pdf?v=88993b7bdac005d7463f9be234c0fe7e"</code> |
| lga1851-000209 | manual_zh_cn | 校订 | <code>"简体中文手册"</code> | <code>"简体中文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890m-gaming-x_1002_sc.pdf?v=7637fad18aef39ddbe536c658aa1ad9b"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_z890m-gaming-x_1003_sc.pdf?v=3e17d624822219df7e92aa0ffd2e0e69"</code> |
| lga1851-000345 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000345 | flash_bios | 补充 | <code>null</code> | <code>"无 Q-Flash Plus 按钮"</code> |  |
| lga1851-000345 | manual_zh_cn | 校订 | <code>"简体中文手册"</code> | <code>"简体中文手册"</code> | 链接 <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_q870m-d3h_1001_sc.pdf?v=6119865e755a59a4e5f92e503d2d11bd"</code> → <code>"https://download.gigabyte.com/FileList/Manual/mb_manual_q870m-d3h_1003_sc_260730.pdf?v=5d1a200450823b0e85a0d1b02895ff6c"</code> |
| lga1851-000210 | manual_zh_cn | 补充 | <code>null</code> | <code>"https://download.asrock.com/Manual/Z890%20Taichi%20AQUA_CN.pdf"</code> | 标签 简体中文手册<br>链接 <code>null</code> → 新值 |
| lga1851-000210 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000210 | usb_19pin_right_angle | 补充 | <code>null</code> | <code>"1 个侧向接针"</code> |  |
| lga1851-000210 | m2_heatsinks | 补充 | <code>null</code> | <code>"M2_1 配散热器"</code> |  |
| lga1851-000210 | vrm_cooling | 补充 | <code>null</code> | <code>"可拆卸 VRM 水冷头"</code> |  |
| lga1851-000210 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000210 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000210 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000210 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000210 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000210 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000210 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000210 | hdmi | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000210 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000210 | front_usb_c | 补充 | <code>null</code> | <code>"2× 20 Gb/s"</code> |  |
| lga1851-000211 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000211 | usb_19pin_right_angle | 补充 | <code>null</code> | <code>"1 个侧向接针"</code> |  |
| lga1851-000211 | m2_heatsinks | 补充 | <code>null</code> | <code>"配 M.2 散热器"</code> |  |
| lga1851-000211 | bios_count | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000211 | sata_non_native | 补充 | <code>null</code> | <code>"4x ASMedia ASM1061"</code> |  |
| lga1851-000211 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000211 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000211 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000211 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000211 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000211 | hdmi | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000211 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000212 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000212 | usb_19pin_right_angle | 补充 | <code>null</code> | <code>"1 个侧向接针"</code> |  |
| lga1851-000212 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000212 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000212 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000212 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000212 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000212 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000212 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000212 | m2_heatsinks | 补充 | <code>null</code> | <code>"XXL M.2 Heatsink"</code> |  |
| lga1851-000212 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000213 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000213 | usb_19pin_right_angle | 补充 | <code>null</code> | <code>"1 个侧向接针"</code> |  |
| lga1851-000213 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000213 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000213 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000213 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000213 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000213 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000213 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000213 | m2_heatsinks | 补充 | <code>null</code> | <code>"XXL M.2 Heatsink"</code> |  |
| lga1851-000213 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000214 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000214 | usb_19pin_right_angle | 补充 | <code>null</code> | <code>"1 个侧向接针"</code> |  |
| lga1851-000214 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000214 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000214 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000214 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000214 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000214 | wifi | 校订 | <code>"Wi-Fi 6E"</code> | <code>"Wi-Fi 7"</code> |  |
| lga1851-000214 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000214 | m2_heatsinks | 补充 | <code>null</code> | <code>"XXL M.2 Heatsink"</code> |  |
| lga1851-000214 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000215 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000215 | usb_19pin_right_angle | 补充 | <code>null</code> | <code>"1 个侧向接针"</code> |  |
| lga1851-000215 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000215 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000215 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000215 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000215 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000215 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000215 | m2_heatsinks | 补充 | <code>null</code> | <code>"XXL M.2 Heatsink"</code> |  |
| lga1851-000215 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000216 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000216 | usb_19pin_right_angle | 补充 | <code>null</code> | <code>"1 个侧向接针"</code> |  |
| lga1851-000216 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000216 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000216 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000216 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000216 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000216 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000216 | m2_heatsinks | 补充 | <code>null</code> | <code>"XXL M.2 Heatsink"</code> |  |
| lga1851-000216 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000217 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000217 | usb_19pin_right_angle | 补充 | <code>null</code> | <code>"1 个侧向接针"</code> |  |
| lga1851-000217 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000217 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000217 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000217 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000217 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000217 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000217 | m2_heatsinks | 补充 | <code>null</code> | <code>"XXL M.2 Heatsink"</code> |  |
| lga1851-000217 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000218 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000218 | usb_19pin_right_angle | 补充 | <code>null</code> | <code>"1 个侧向接针"</code> |  |
| lga1851-000218 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000218 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000218 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000218 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000218 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000218 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000218 | m2_heatsinks | 补充 | <code>null</code> | <code>"M.2 Bottom Heatsink"</code> |  |
| lga1851-000218 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000219 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000219 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000219 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000219 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000219 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000219 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000219 | m2_heatsinks | 补充 | <code>null</code> | <code>"M.2 Bottom Heatsink"</code> |  |
| lga1851-000219 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000219 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000219 | usb_19pin_right_angle | 补充 | <code>null</code> | <code>"1 个侧向接针"</code> |  |
| lga1851-000221 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000221 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000221 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000221 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000221 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000221 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000221 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000221 | m2_heatsinks | 补充 | <code>null</code> | <code>"XXL M.2 Heatsink"</code> |  |
| lga1851-000221 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000221 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000228 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000228 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000228 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000228 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000228 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000228 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000228 | m2_heatsinks | 补充 | <code>null</code> | <code>"XXL M.2 Heatsink"</code> |  |
| lga1851-000228 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000228 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000228 | usb_19pin_right_angle | 补充 | <code>null</code> | <code>"1 个侧向接针"</code> |  |
| lga1851-000229 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000229 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000229 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000229 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000229 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000229 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000229 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000229 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000229 | m2_heatsinks | 补充 | <code>null</code> | <code>"M.2 Bottom Heatsink"</code> |  |
| lga1851-000229 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000229 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000229 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000230 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000230 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000230 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000230 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000230 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000230 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000230 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000230 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000230 | m2_heatsinks | 补充 | <code>null</code> | <code>"M.2 Bottom Heatsink"</code> |  |
| lga1851-000230 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000230 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000230 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000231 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000231 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000231 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000231 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000231 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000231 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000231 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000231 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000231 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000231 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000231 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000231 | m2_heatsinks | 补充 | <code>null</code> | <code>"M2_1 配散热器"</code> |  |
| lga1851-000232 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000232 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000232 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000232 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000232 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000232 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000232 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000232 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000232 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000232 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000232 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000232 | m2_heatsinks | 补充 | <code>null</code> | <code>"M2_1 配散热器"</code> |  |
| lga1851-000233 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000233 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000233 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000233 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000233 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000233 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000233 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000233 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000233 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000233 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000233 | m2_heatsinks | 补充 | <code>null</code> | <code>"M.2 Heatsink Toolless Design"</code> |  |
| lga1851-000233 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000233 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000233 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000234 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000234 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000234 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000234 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000234 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000234 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000234 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000234 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000234 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000234 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000234 | m2_heatsinks | 补充 | <code>null</code> | <code>"M.2 Heatsink Toolless Design"</code> |  |
| lga1851-000234 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000234 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000234 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000235 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000235 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000235 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000235 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000235 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000235 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000235 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000235 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000235 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000235 | m2_heatsinks | 补充 | <code>null</code> | <code>"XXL M.2 Heatsink"</code> |  |
| lga1851-000235 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000236 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000236 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000236 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000236 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000236 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000236 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000236 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000236 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000236 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000236 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000236 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000236 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000236 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000236 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000236 | m2_heatsinks | 补充 | <code>null</code> | <code>"M2_1 配散热器"</code> |  |
| lga1851-000238 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000238 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000238 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000238 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000238 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000238 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000238 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000238 | m2_heatsinks | 补充 | <code>null</code> | <code>"XXL M.2 Heatsink"</code> |  |
| lga1851-000238 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000238 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000239 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000239 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000239 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000239 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000239 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000239 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000239 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000239 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000239 | m2_heatsinks | 补充 | <code>null</code> | <code>"M.2 Bottom Heatsink"</code> |  |
| lga1851-000239 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000239 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000239 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000239 | usb_19pin_right_angle | 补充 | <code>null</code> | <code>"1 个侧向接针"</code> |  |
| lga1851-000240 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000240 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000240 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000240 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000240 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000240 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000240 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000240 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000240 | m2_heatsinks | 补充 | <code>null</code> | <code>"M.2 Bottom Heatsink"</code> |  |
| lga1851-000240 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000240 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000240 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000240 | usb_19pin_right_angle | 补充 | <code>null</code> | <code>"1 个侧向接针"</code> |  |
| lga1851-000241 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000241 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000241 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000241 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000241 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000241 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000241 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000241 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000241 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000241 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000241 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000241 | m2_heatsinks | 补充 | <code>null</code> | <code>"M2_1 配散热器"</code> |  |
| lga1851-000242 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000242 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000242 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000242 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000242 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000242 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000242 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000242 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000242 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000242 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000242 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000242 | m2_heatsinks | 补充 | <code>null</code> | <code>"M2_1 配散热器"</code> |  |
| lga1851-000243 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000243 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000243 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000243 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000243 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000243 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000243 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000243 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000243 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000243 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000243 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000243 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000243 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000243 | m2_heatsinks | 补充 | <code>null</code> | <code>"M2_1 配散热器"</code> |  |
| lga1851-000244 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000244 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000244 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000244 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000244 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000244 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000244 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000244 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000244 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000244 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000244 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000244 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000244 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000244 | m2_heatsinks | 补充 | <code>null</code> | <code>"M2_1 配散热器"</code> |  |
| lga1851-000245 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000245 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000245 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000245 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000245 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000245 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000245 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000245 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000245 | m2_heatsinks | 补充 | <code>null</code> | <code>"M.2 Heatsink Toolless Design"</code> |  |
| lga1851-000245 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000245 | sata_right_angle | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000245 | usb_19pin_right_angle | 补充 | <code>null</code> | <code>"1 个侧向接针"</code> |  |
| lga1851-000247 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000247 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000247 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000247 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000247 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000247 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000247 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000247 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000247 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000247 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000247 | m2_heatsinks | 补充 | <code>null</code> | <code>"M2_1 配散热器"</code> |  |
| lga1851-000248 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000248 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000248 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000248 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000248 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000248 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000248 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000248 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000248 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000248 | m2_heatsinks | 补充 | <code>null</code> | <code>"M2_1 配散热器"</code> |  |
| lga1851-000249 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000249 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000249 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000249 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000249 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000249 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000249 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000249 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000249 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000249 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000249 | m2_heatsinks | 补充 | <code>null</code> | <code>"M2_1 配散热器"</code> |  |
| lga1851-000250 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000250 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000250 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000250 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000250 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000250 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000250 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000250 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000250 | m2_heatsinks | 补充 | <code>null</code> | <code>"M2_1 配散热器"</code> |  |
| lga1851-000250 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000251 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000251 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000251 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000251 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000251 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000251 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000251 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000251 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000251 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000251 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000251 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000251 | sata_right_angle | 补充 | <code>null</code> | <code>"4x"</code> |  |
| lga1851-000251 | m2_heatsinks | 补充 | <code>null</code> | <code>"M2_1 配散热器"</code> |  |
| lga1851-000253 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000253 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000253 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000253 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000253 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000253 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000253 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000253 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000253 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000253 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000253 | sata_right_angle | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000254 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000254 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000254 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000254 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000254 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000254 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000254 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000254 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000254 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000254 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000254 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000254 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000254 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000256 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000256 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000256 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000256 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000256 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000256 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000256 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000256 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000256 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000256 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000256 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000256 | sata_right_angle | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000256 | m2_heatsinks | 补充 | <code>null</code> | <code>"M2_1 配散热器"</code> |  |
| lga1851-000257 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000257 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000257 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000257 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000257 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000257 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000257 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000257 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000257 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000257 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000257 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000257 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000257 | sata_right_angle | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000258 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000258 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000258 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000258 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000258 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000258 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000258 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000258 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000258 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000258 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000258 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000258 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000258 | sata_right_angle | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000259 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000259 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000259 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000259 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000259 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000259 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000259 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000259 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000259 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000259 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000259 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000259 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000259 | sata_right_angle | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000260 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000260 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000260 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000260 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000260 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000260 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000260 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000260 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000260 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000260 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000260 | sata_right_angle | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000260 | m2_heatsinks | 补充 | <code>null</code> | <code>"M2_1 配散热器"</code> |  |
| lga1851-000261 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000261 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000261 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000261 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000261 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000261 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000261 | front_usb_c | 补充 | <code>null</code> | <code>"5 Gb/s"</code> |  |
| lga1851-000261 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000261 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000261 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000261 | sata_right_angle | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000261 | m2_heatsinks | 补充 | <code>null</code> | <code>"M2_1 配散热器"</code> |  |
| lga1851-000262 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000262 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000262 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000262 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000262 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000262 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000262 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000262 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000262 | pcie_x16_reinforced | 补充 | <code>null</code> | <code>"PCIe 5.0 加固钢槽"</code> |  |
| lga1851-000262 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000262 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000262 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000262 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000263 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000263 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000263 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000263 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000263 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000263 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000263 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000263 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000263 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000263 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000263 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000263 | sata_right_angle | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000264 | pcie_x16_generations | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000264 | pcie_x16_bandwidth | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000264 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000264 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000264 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000264 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000264 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000264 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000264 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000264 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000264 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000264 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000264 | usb_c_video | 补充 | <code>null</code> | <code>"Thunderbolt 4（可选）"</code> |  |
| lga1851-000267 | pcie_x16_generations | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000267 | pcie_x16_bandwidth | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000267 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000267 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000267 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000267 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000267 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000267 | audio_jacks | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000268 | pcie_x16_generations | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000268 | pcie_x16_bandwidth | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000268 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000268 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000268 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000268 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000268 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000268 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000268 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000268 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000270 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000270 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000270 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000270 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000270 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000270 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000270 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000270 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000270 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000270 | clear_cmos | 补充 | <code>null</code> | <code>"跳线"</code> |  |
| lga1851-000270 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000271 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000271 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000271 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000271 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000271 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000271 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000271 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000271 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000271 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000271 | clear_cmos | 补充 | <code>null</code> | <code>"跳线"</code> |  |
| lga1851-000271 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000272 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000272 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000272 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000272 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000272 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000272 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000272 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000272 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000272 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000272 | clear_cmos | 补充 | <code>null</code> | <code>"跳线"</code> |  |
| lga1851-000272 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000273 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000273 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000273 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000273 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000273 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000274 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000274 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000274 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000274 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000274 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000275 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000275 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000275 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000275 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000275 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000275 | clear_cmos | 补充 | <code>null</code> | <code>"板载接针"</code> |  |
| lga1851-000276 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000276 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000276 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000276 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000276 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000276 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000276 | clear_cmos | 补充 | <code>null</code> | <code>"板载接针"</code> |  |
| lga1851-000277 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000277 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000277 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000277 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000277 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000278 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000278 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000278 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000278 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000278 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000279 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000279 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000279 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000279 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000279 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000280 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000280 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000280 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000280 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000280 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000280 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000280 | clear_cmos | 补充 | <code>null</code> | <code>"板载接针"</code> |  |
| lga1851-000281 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000281 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000281 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000281 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000281 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000281 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000281 | clear_cmos | 补充 | <code>null</code> | <code>"板载按钮"</code> |  |
| lga1851-000282 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000282 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000282 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000282 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000282 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000282 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000282 | clear_cmos | 补充 | <code>null</code> | <code>"板载接针"</code> |  |
| lga1851-000282 | wifi | 补充 | <code>null</code> | <code>"OPT · 直立式 M.2 WiFi/BT 插槽"</code> | wifi <code>"unknown"</code> → <code>"optional"</code> |
| lga1851-000282 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000283 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000283 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000283 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000283 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000283 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000283 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000283 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000283 | clear_cmos | 补充 | <code>null</code> | <code>"板载接针"</code> |  |
| lga1851-000283 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000284 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000284 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000284 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000284 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000284 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000285 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000285 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000285 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000285 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000285 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000285 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000285 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000285 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000285 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000286 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000286 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000286 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000286 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000286 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000286 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000286 | clear_cmos | 补充 | <code>null</code> | <code>"跳线"</code> |  |
| lga1851-000287 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000287 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000287 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000287 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000287 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000287 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000287 | clear_cmos | 补充 | <code>null</code> | <code>"跳线"</code> |  |
| lga1851-000287 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000288 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000288 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000288 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000288 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000288 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000288 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000288 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000288 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000288 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000288 | clear_cmos | 补充 | <code>null</code> | <code>"跳线"</code> |  |
| lga1851-000288 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000289 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000289 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000289 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000289 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000289 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000289 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000289 | clear_cmos | 补充 | <code>null</code> | <code>"跳线"</code> |  |
| lga1851-000289 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000290 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000290 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000290 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000290 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000290 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000290 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000290 | clear_cmos | 补充 | <code>null</code> | <code>"跳线"</code> |  |
| lga1851-000290 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000291 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000291 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000291 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000291 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000291 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000291 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000291 | clear_cmos | 补充 | <code>null</code> | <code>"跳线"</code> |  |
| lga1851-000291 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000292 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000292 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000292 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000292 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000292 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000292 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000292 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000292 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000292 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000292 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000293 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000293 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000293 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000293 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000293 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000293 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000293 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000293 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000293 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000293 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000294 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000294 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000294 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000294 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000294 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000294 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000294 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000294 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000294 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000294 | clear_cmos | 补充 | <code>null</code> | <code>"跳线"</code> |  |
| lga1851-000294 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000295 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000295 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000295 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000295 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000295 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000295 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000295 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000295 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000295 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000295 | clear_cmos | 补充 | <code>null</code> | <code>"跳线"</code> |  |
| lga1851-000295 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000296 | clear_cmos | 补充 | <code>null</code> | <code>"板载接针"</code> |  |
| lga1851-000296 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000296 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000296 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000296 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000296 | rear_usb_total | 补充 | <code>null</code> | <code>"9A2C"</code> | rear_usb_total 未列 → <code>{"a":9,"c":2}</code> |
| lga1851-000296 | rear_usb_c | 补充 | <code>null</code> | <code>"2× 40G"</code> |  |
| lga1851-000296 | rear_usb_a_10g | 补充 | <code>null</code> | <code>9</code> |  |
| lga1851-000296 | rear_usb_a_5g | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000296 | rear_usb_a_480m | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000297 | debug_indicators | 补充 | <code>null</code> | <code>"4x 分布式 Debug 灯"</code> |  |
| lga1851-000297 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000297 | flash_bios | 补充 | <code>null</code> | <code>"后置 BIOS_Flash 按钮"</code> |  |
| lga1851-000297 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000297 | clear_cmos | 补充 | <code>null</code> | <code>"后置按钮 + 板载接针"</code> |  |
| lga1851-000297 | spdif | 补充 | <code>null</code> | <code>"后置光纤"</code> |  |
| lga1851-000297 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000297 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000297 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000297 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000298 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000298 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000298 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000298 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000299 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000299 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000299 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000300 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000300 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000300 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000301 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000301 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000302 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000302 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000304 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000304 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000304 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000305 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000305 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000305 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000306 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000306 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000306 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000307 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000307 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000307 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000308 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000308 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000309 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000309 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000310 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000310 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000310 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000310 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000310 | front_usb_c | 补充 | <code>null</code> | <code>"1× 20G"</code> |  |
| lga1851-000310 | usb_19pin | 补充 | <code>null</code> | <code>1</code> |  |
| lga1851-000310 | usb2_9pin | 补充 | <code>null</code> | <code>1</code> |  |
| lga1851-000311 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000311 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000311 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000311 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000312 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000312 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000312 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000312 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000312 | usb_19pin | 补充 | <code>null</code> | <code>1</code> |  |
| lga1851-000312 | usb2_9pin | 补充 | <code>null</code> | <code>1</code> |  |
| lga1851-000313 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000313 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000313 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000313 | usb_19pin | 补充 | <code>null</code> | <code>1</code> |  |
| lga1851-000313 | usb2_9pin | 补充 | <code>null</code> | <code>2</code> |  |
| lga1851-000314 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000314 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000314 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000314 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000314 | usb_19pin | 补充 | <code>null</code> | <code>1</code> |  |
| lga1851-000314 | usb2_9pin | 补充 | <code>null</code> | <code>1</code> |  |
| lga1851-000315 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000315 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000315 | rear_usb_total | 补充 | <code>null</code> | <code>"1x USB4 40G + 4x USB 5G Type-A + 4x USB 2.0 Type-A"</code> |  |
| lga1851-000315 | rear_usb_a_10g | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000315 | rear_usb_a_5g | 补充 | <code>null</code> | <code>4</code> |  |
| lga1851-000315 | rear_usb_a_480m | 补充 | <code>null</code> | <code>4</code> |  |
| lga1851-000315 | usb_19pin | 补充 | <code>null</code> | <code>1</code> |  |
| lga1851-000315 | usb2_9pin | 补充 | <code>null</code> | <code>1</code> |  |
| lga1851-000316 | displayport | 补充 | <code>null</code> | <code>1</code> |  |
| lga1851-000316 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000317 | displayport | 补充 | <code>null</code> | <code>1</code> |  |
| lga1851-000317 | hdmi | 补充 | <code>null</code> | <code>1</code> |  |
| lga1851-000317 | cpu_power_connectors | 补充 | <code>null</code> | <code>"1×8-pin"</code> |  |
| lga1851-000317 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000317 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000317 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000317 | rear_usb_total | 补充 | <code>null</code> | <code>"6A"</code> | rear_usb_total 未列 → <code>{"a":6,"c":0}</code> |
| lga1851-000317 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000317 | rear_usb_a_10g | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000317 | rear_usb_a_5g | 补充 | <code>null</code> | <code>4</code> |  |
| lga1851-000317 | rear_usb_a_480m | 补充 | <code>null</code> | <code>2</code> |  |
| lga1851-000317 | usb_19pin | 补充 | <code>null</code> | <code>1</code> |  |
| lga1851-000317 | usb2_9pin | 补充 | <code>null</code> | <code>1</code> |  |
| lga1851-000318 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000318 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000318 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000318 | usb_19pin | 补充 | <code>null</code> | <code>1</code> |  |
| lga1851-000318 | usb2_9pin | 补充 | <code>null</code> | <code>1</code> |  |
| lga1851-000319 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000319 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000319 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000319 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000319 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000320 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000320 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000320 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000320 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000321 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000321 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000321 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000321 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000321 | usb_19pin | 补充 | <code>null</code> | <code>1</code> |  |
| lga1851-000321 | usb2_9pin | 补充 | <code>null</code> | <code>1</code> |  |
| lga1851-000322 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000322 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000322 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000322 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000323 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000323 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000323 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000323 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000323 | usb_19pin | 补充 | <code>null</code> | <code>1</code> |  |
| lga1851-000323 | usb2_9pin | 补充 | <code>null</code> | <code>1</code> |  |
| lga1851-000324 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000324 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000324 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000324 | rear_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000324 | usb_19pin | 补充 | <code>null</code> | <code>1</code> |  |
| lga1851-000324 | usb2_9pin | 补充 | <code>null</code> | <code>1</code> |  |
| lga1851-000332 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000332 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000332 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000332 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000333 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000333 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000333 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000333 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000334 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000334 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000334 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000335 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000335 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000336 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000336 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000337 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000337 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000337 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000337 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000337 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000337 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000338 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000338 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000338 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000338 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000338 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000338 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000339 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000339 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000339 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000339 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000339 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000339 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000339 | audio_jacks | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000339 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000339 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000339 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000339 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000339 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000339 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000339 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000340 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000340 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000340 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000340 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000340 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000340 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000340 | audio_jacks | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000340 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000340 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000340 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000340 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000340 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000340 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000340 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000341 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000341 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000341 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000341 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000341 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000341 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000341 | audio_jacks | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000341 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000341 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000341 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000341 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000341 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000341 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000341 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000342 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000342 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000342 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000342 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000342 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000342 | displayport | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000342 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000342 | audio_jacks | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000342 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000342 | usb2_9pin | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000342 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000342 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000342 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000342 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000342 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000342 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000343 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000343 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000343 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000343 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000343 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000343 | vga | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000343 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000343 | audio_jacks | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000343 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000343 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000343 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000343 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000343 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000343 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000343 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000344 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000344 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000344 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000344 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000344 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000344 | usb_c_video | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000344 | audio_jacks | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000344 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000344 | rgb_5v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000344 | rgb_12v | 补充 | <code>null</code> | <code>0</code> |  |
| lga1851-000344 | thunderbolt_header | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000344 | spdif | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000344 | flash_bios | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000344 | wifi | 补充 | <code>null</code> | <code>"NONE"</code> | wifi <code>"unknown"</code> → <code>"none"</code> |
| lga1851-000346 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000346 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000346 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000346 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000346 | spdif | 补充 | <code>null</code> | <code>"后置 S/PDIF 输出"</code> |  |
| lga1851-000346 | clear_cmos | 补充 | <code>null</code> | <code>"后置按钮"</code> |  |
| lga1851-000347 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000347 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000347 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000348 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000348 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000348 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000348 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000348 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000348 | fan_headers | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000348 | cpu_power_connectors | 补充 | <code>null</code> | <code>"1x 8-pin"</code> |  |
| lga1851-000348 | clear_cmos | 补充 | <code>null</code> | <code>"板载接针"</code> |  |
| lga1851-000349 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000350 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000350 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000350 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000350 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000350 | fan_headers | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000350 | cpu_power_connectors | 补充 | <code>null</code> | <code>"1x 8-pin"</code> |  |
| lga1851-000350 | clear_cmos | 补充 | <code>null</code> | <code>"板载接针"</code> |  |
| lga1851-000351 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000351 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000351 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000351 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000351 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000351 | fan_headers | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000351 | cpu_power_connectors | 补充 | <code>null</code> | <code>"1x 8-pin"</code> |  |
| lga1851-000351 | clear_cmos | 补充 | <code>null</code> | <code>"板载接针"</code> |  |
| lga1851-000352 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000352 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000352 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000352 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000352 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000352 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000352 | fan_headers | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000352 | audio_jacks | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000352 | clear_cmos | 补充 | <code>null</code> | <code>"PgUp 热键"</code> |  |
| lga1851-000353 | pcie4_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000353 | pcie3_x4 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000353 | pcie4_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000353 | pcie3_x1 | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000353 | front_usb_c | 补充 | <code>null</code> | <code>"X"</code> |  |
| lga1851-000353 | sata_non_native | 补充 | <code>null</code> | <code>"0x"</code> |  |
| lga1851-000353 | fan_headers | 补充 | <code>null</code> | <code>"2x"</code> |  |
| lga1851-000353 | audio_jacks | 补充 | <code>null</code> | <code>"1x"</code> |  |
| lga1851-000353 | clear_cmos | 补充 | <code>null</code> | <code>"PgUp 热键"</code> |  |
