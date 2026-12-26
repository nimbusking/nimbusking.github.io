# LGA1851 参数校订记录

[资料说明](LGA1851_DATA.md) · [校订清单](platforms/lga1851/overrides.json)

由 `node catalog/tools/corrections.mjs --platform lga1851` 生成。共校订 46 项，补充 2040 项。品牌原始记录未修改。

## EX-B860M-V5 PLUS · lga1851-000001

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/expedition/ex-b860m-v5-plus/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://www.asus.com/motherboards-components/motherboards/expedition/ex-b860m-v5-plus/techspec/>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/EX-B860M-V5_PLUS/E28330_EX_B860M-V5_PLUS_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/EX-B860M-V5_PLUS/E28330_EX_B860M-V5_PLUS_EM_WEB.pdf>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/EX-B860M-V5_PLUS/E28330_EX_B860M-V5_PLUS_EM_WEB.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/EX-B860M-V5_PLUS/E28330_EX_B860M-V5_PLUS_EM_WEB.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/EX-B860M-V5_PLUS/E28330_EX_B860M-V5_PLUS_EM_WEB.pdf>) |
| 无线网络 | 空白 | `NONE` | 共用手册将本型号列为非无线版，未列预留的无线网卡插槽。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/EX-B860M-V5_PLUS/E28330_EX_B860M-V5_PLUS_EM_WEB.pdf>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/expedition/ex-b860m-v5-plus/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/expedition/ex-b860m-v5-plus/techspec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/expedition/ex-b860m-v5-plus/techspec/>) |

## PRIME H810M-X 2.5G-CSM · lga1851-000002

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-x-2-5g-csm/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-x-2-5g-csm/techspec/>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-X_2.5G/E27546_PRIME_H810M-X_2.5G_EM_WEB_updated.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-X_2.5G/E27546_PRIME_H810M-X_2.5G_EM_WEB_updated.pdf>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-X_2.5G/E27546_PRIME_H810M-X_2.5G_EM_WEB_updated.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-X_2.5G/E27546_PRIME_H810M-X_2.5G_EM_WEB_updated.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-X_2.5G/E27546_PRIME_H810M-X_2.5G_EM_WEB_updated.pdf>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-X_2.5G/E27546_PRIME_H810M-X_2.5G_EM_WEB_updated.pdf>) |
| 无线网络 | 空白 | `NONE` | 共用手册将本型号列为非无线版，未列预留的无线网卡插槽。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-X_2.5G/E27546_PRIME_H810M-X_2.5G_EM_WEB_updated.pdf>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-x-2-5g-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-x-2-5g-csm/techspec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-x-2-5g-csm/techspec/>) |

## PRIME H810M-X 2.5G · lga1851-000003

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-x-2-5g/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-x-2-5g/techspec/>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-X_2.5G/E27546_PRIME_H810M-X_2.5G_EM_WEB_updated.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-X_2.5G/E27546_PRIME_H810M-X_2.5G_EM_WEB_updated.pdf>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-X_2.5G/E27546_PRIME_H810M-X_2.5G_EM_WEB_updated.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-X_2.5G/E27546_PRIME_H810M-X_2.5G_EM_WEB_updated.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-X_2.5G/E27546_PRIME_H810M-X_2.5G_EM_WEB_updated.pdf>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-X_2.5G/E27546_PRIME_H810M-X_2.5G_EM_WEB_updated.pdf>) |
| 无线网络 | 空白 | `NONE` | 共用手册将本型号列为非无线版，未列预留的无线网卡插槽。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-X_2.5G/E27546_PRIME_H810M-X_2.5G_EM_WEB_updated.pdf>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-x-2-5g/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-x-2-5g/techspec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-x-2-5g/techspec/>) |

## PRIME H810M-K-CSM · lga1851-000004

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-h810m-k-csm/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-h810m-k-csm/techspec/>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-K/E27454_PRIME_H810M-K_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-K/E27454_PRIME_H810M-K_EM_WEB.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-K/E27454_PRIME_H810M-K_EM_WEB.pdf>) |
| 无线网络 | 空白 | `NONE` | 共用手册将本型号列为非无线版，未列预留的无线网卡插槽。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-K/E27454_PRIME_H810M-K_EM_WEB.pdf>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-h810m-k-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-h810m-k-csm/techspec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-h810m-k-csm/techspec/>) |

## PRIME H810M-K · lga1851-000005

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-k/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-k/techspec/>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-K/E27454_PRIME_H810M-K_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-K/E27454_PRIME_H810M-K_EM_WEB.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-K/E27454_PRIME_H810M-K_EM_WEB.pdf>) |
| 无线网络 | 空白 | `NONE` | 共用手册将本型号列为非无线版，未列预留的无线网卡插槽。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-K/E27454_PRIME_H810M-K_EM_WEB.pdf>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-k/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-k/techspec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-k/techspec/>) |

## Pro H810M-C II-CSM · lga1851-000006

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/business/pro-h810m-c-ii-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/business/pro-h810m-c-ii-csm/techspec/>) |
| 无线网络 | 空白 | `NONE` | 共用手册将本型号列为非无线版，未列预留的无线网卡插槽。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_H810M-C_II/E27358_Pro_H810M-C_II_EM_WEB.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_H810M-C_II/E27358_Pro_H810M-C_II_EM_WEB.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/business/pro-h810m-c-ii-csm/techspec/>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。后置 Type-C 另计。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_H810M-C_II/E27358_Pro_H810M-C_II_EM_WEB.pdf>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_H810M-C_II/E27358_Pro_H810M-C_II_EM_WEB.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_H810M-C_II/E27358_Pro_H810M-C_II_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_H810M-C_II/E27358_Pro_H810M-C_II_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_H810M-C_II/E27358_Pro_H810M-C_II_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/business/pro-h810m-c-ii-csm/techspec/>) |

## Pro Q870I-C-CSM · lga1851-000007

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-q870i-c-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-q870i-c-csm/techspec/>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_Q870I-C/E28586_Pro_Q870I-C_EM_v2_WEB.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-q870i-c-csm/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-q870i-c-csm/techspec/>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_Q870I-C/E28586_Pro_Q870I-C_EM_v2_WEB.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_Q870I-C/E28586_Pro_Q870I-C_EM_v2_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_Q870I-C/E28586_Pro_Q870I-C_EM_v2_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_Q870I-C/E28586_Pro_Q870I-C_EM_v2_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-q870i-c-csm/techspec/>) |

## PRIME H810M-E-CSM · lga1851-000008

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-h810m-e-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-h810m-e-csm/techspec/>) |
| 无线网络 | 空白 | `NONE` | 共用手册将本型号列为非无线版，未列预留的无线网卡插槽。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-E/E26375_PRIME_H810M-E_EM_WEB.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-h810m-e-csm/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-h810m-e-csm/techspec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-E/E26375_PRIME_H810M-E_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-E/E26375_PRIME_H810M-E_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-E/E26375_PRIME_H810M-E_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-h810m-e-csm/techspec/>) |

## PRIME H810M-E · lga1851-000009

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-e/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-e/techspec/>) |
| 无线网络 | 空白 | `NONE` | 共用手册将本型号列为非无线版，未列预留的无线网卡插槽。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-E/E26375_PRIME_H810M-E_EM_WEB.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-e/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-e/techspec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-E/E26375_PRIME_H810M-E_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-E/E26375_PRIME_H810M-E_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-E/E26375_PRIME_H810M-E_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-e/techspec/>) |

## Pro Q870M-C V2-CSM · lga1851-000010

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-q870m-c-v2-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-q870m-c-v2-csm/techspec/>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_Q870M-C_V2-CSM/E26404_Pro_Q870M-C_V2_EM_WEB.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-q870m-c-v2-csm/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-q870m-c-v2-csm/techspec/>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_Q870M-C_V2-CSM/E26404_Pro_Q870M-C_V2_EM_WEB.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_Q870M-C_V2-CSM/E26404_Pro_Q870M-C_V2_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_Q870M-C_V2-CSM/E26404_Pro_Q870M-C_V2_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_Q870M-C_V2-CSM/E26404_Pro_Q870M-C_V2_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-q870m-c-v2-csm/techspec/>) |

## Pro H810M-CT-CSM · lga1851-000011

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-h810m-ct-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-h810m-ct-csm/techspec/>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_H810M-CT-CSM/E26331_Pro_H810M-CT_EM_WEB.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-h810m-ct-csm/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-h810m-ct-csm/techspec/>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_H810M-CT-CSM/E26331_Pro_H810M-CT_EM_WEB.pdf>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_H810M-CT-CSM/E26331_Pro_H810M-CT_EM_WEB.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_H810M-CT-CSM/E26331_Pro_H810M-CT_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_H810M-CT-CSM/E26331_Pro_H810M-CT_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_H810M-CT-CSM/E26331_Pro_H810M-CT_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-h810m-ct-csm/techspec/>) |

## Pro B860M-C-CSM · lga1851-000012

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-b860m-c-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-b860m-c-csm/techspec/>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_B860M-C-CSM/E26283_Pro_B860M-C_EM_WEB.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-b860m-c-csm/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-b860m-c-csm/techspec/>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_B860M-C-CSM/E26283_Pro_B860M-C_EM_WEB.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_B860M-C-CSM/E26283_Pro_B860M-C_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_B860M-C-CSM/E26283_Pro_B860M-C_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_B860M-C-CSM/E26283_Pro_B860M-C_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-b860m-c-csm/techspec/>) |

## Pro B860M-CT-CSM · lga1851-000013

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-b860m-ct-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-b860m-ct-csm/techspec/>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_B860M-CT-CSM/E26281_Pro_B860M-CT_EM_WEB.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-b860m-ct-csm/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-b860m-ct-csm/techspec/>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_B860M-CT-CSM/E26281_Pro_B860M-CT_EM_WEB.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_B860M-CT-CSM/E26281_Pro_B860M-CT_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_B860M-CT-CSM/E26281_Pro_B860M-CT_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_B860M-CT-CSM/E26281_Pro_B860M-CT_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-b860m-ct-csm/techspec/>) |

## Pro H810T-CSM · lga1851-000014

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_H810-CSM/E28838_Pro_H810T_EM_V2_WEB.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/business/pro-h810t-csm/techspec/>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_H810-CSM/E28838_Pro_H810T_EM_V2_WEB.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_H810-CSM/E28838_Pro_H810T_EM_V2_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_H810-CSM/E28838_Pro_H810T_EM_V2_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_H810-CSM/E28838_Pro_H810T_EM_V2_WEB.pdf>) |
| CPU 供电接口 | 空白 | `X（主板采用 19V 供电）` | 完整后置及内部清单仅列 DC 与 2-pin 19V 电源输入，无独立 CPU 供电口。[依据](<https://www.asus.com/motherboards-components/motherboards/business/pro-h810t-csm/techspec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/business/pro-h810t-csm/techspec/>) |

## Pro WS W880-ACE SE · lga1851-000015

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/workstation/pro-ws-w880-ace-se/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/workstation/pro-ws-w880-ace-se/techspec/>) |
| 无线网络 | 空白 | `NONE` | 共用手册将本型号列为非无线版，未列预留的无线网卡插槽。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_WS_W880-ACE_SE/E27677_Pro_WS_W880-ACE_SE_EM_V2_WEB.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_WS_W880-ACE_SE/E27677_Pro_WS_W880-ACE_SE_EM_V2_WEB.pdf>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asus.com/motherboards-components/motherboards/workstation/pro-ws-w880-ace-se/techspec/>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_WS_W880-ACE_SE/E27677_Pro_WS_W880-ACE_SE_EM_V2_WEB.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_WS_W880-ACE_SE/E27677_Pro_WS_W880-ACE_SE_EM_V2_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/workstation/pro-ws-w880-ace-se/techspec/>) |

## Pro Q870M-C-CSM · lga1851-000016

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-q870m-c-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-q870m-c-csm/techspec/>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_Q870M-C/E25627_Pro_Q870M-C_EM_WEB.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-q870m-c-csm/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-q870m-c-csm/techspec/>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_Q870M-C/E25627_Pro_Q870M-C_EM_WEB.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_Q870M-C/E25627_Pro_Q870M-C_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_Q870M-C/E25627_Pro_Q870M-C_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_Q870M-C/E25627_Pro_Q870M-C_EM_WEB.pdf>) |
| 长槽加固情况 | 空白 | `SafeSlot` | 官方概览标注 PCIe 5.0 长槽使用 SafeSlot。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-q870m-c-csm/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/pro-q870m-c-csm/techspec/>) |

## B860M MAX GAMING AX · lga1851-000017

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-max-gaming-ax/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-max-gaming-ax/techspec/>) |
| M.2 槽位明细 | `M.2_1 [CPU] PCIe 5.0 x4 · 2242/2260/2280 / M.2_2 [CPU] PCIe 4.0 x4 · 2242/2260/2280 / M.2_3 [CPU] PCIe 4.0 x2 · 2242/2260/2280` | `M.2_1 [CPU] PCIe 5.0 x4 · 2242/2260/2280 / M.2_2 [芯片组] PCIe 4.0 x4 · 2242/2260/2280 / M.2_3 [芯片组] PCIe 4.0 x2 · 2242/2260/2280` | 厂商将 M.2_2 与 M.2_3 列在 B860 芯片组下，原表误记为 CPU 直连。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-max-gaming-ax/techspec/>) |
| HDMI 输出 | 空白 | `0` | 后置接口清单未列独立 HDMI 端口。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-max-gaming-ax/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-max-gaming-ax/techspec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/B860M_MAX_GAMING_AX/E26925_B860M-MAX_GAMING_AX_EM_V2_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/B860M_MAX_GAMING_AX/E26925_B860M-MAX_GAMING_AX_EM_V2_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/B860M_MAX_GAMING_AX/E26925_B860M-MAX_GAMING_AX_EM_V2_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-max-gaming-ax/techspec/>) |

## B860M AYW GAMING WIFI · lga1851-000018

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-ayw-gaming-wifi/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-ayw-gaming-wifi/techspec/>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-ayw-gaming-wifi/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-ayw-gaming-wifi/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-ayw-gaming-wifi/techspec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/B860M_AYW_GAMING_WIFI/E25137_B860M-AYW_GAMING_WIFI_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/B860M_AYW_GAMING_WIFI/E25137_B860M-AYW_GAMING_WIFI_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/B860M_AYW_GAMING_WIFI/E25137_B860M-AYW_GAMING_WIFI_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-ayw-gaming-wifi/techspec/>) |

## EX-B860M-V5 · lga1851-000019

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/expedition/ex-b860m-v5/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/expedition/ex-b860m-v5/techspec/>) |
| 无线网络 | 空白 | `NONE` | 共用手册将本型号列为非无线版，未列预留的无线网卡插槽。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/EX-B860M-V5/E25499_EX_B860M-V5_EM_WEB.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/EX-B860M-V5/E25499_EX_B860M-V5_EM_WEB.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/expedition/ex-b860m-v5/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/expedition/ex-b860m-v5/techspec/>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/EX-B860M-V5/E25499_EX_B860M-V5_EM_WEB.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/EX-B860M-V5/E25499_EX_B860M-V5_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/EX-B860M-V5/E25499_EX_B860M-V5_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/EX-B860M-V5/E25499_EX_B860M-V5_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/expedition/ex-b860m-v5/techspec/>) |

## B860M-BRO-CSM · lga1851-000020

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/b860m-bro-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/b860m-bro-csm/techspec/>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/b860m-bro-csm/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/b860m-bro-csm/techspec/>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/B860M-E_B860M-BRO/C25187_B860M-BRO_EM_WEB.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/B860M-E_B860M-BRO/C25187_B860M-BRO_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/B860M-E_B860M-BRO/C25187_B860M-BRO_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/B860M-E_B860M-BRO/C25187_B860M-BRO_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/b860m-bro-csm/techspec/>) |
| 无线网络 | 空白 | `NONE` | 厂商接口清单未列无线模块、天线或 Key E 插槽。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/b860m-bro-csm/techspec/>) |

## B860M-BRO · lga1851-000021

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-bro/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-bro/techspec/>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-bro/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-bro/techspec/>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/B860M-E_B860M-BRO/C25187_B860M-BRO_EM_WEB.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/B860M-E_B860M-BRO/C25187_B860M-BRO_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/B860M-E_B860M-BRO/C25187_B860M-BRO_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/B860M-E_B860M-BRO/C25187_B860M-BRO_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-bro/techspec/>) |
| 无线网络 | 空白 | `NONE` | 厂商接口清单未列无线模块、天线或 Key E 插槽。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-bro/techspec/>) |

## EX-B860M-V5-CSM · lga1851-000022

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/ex-b860m-v5-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/ex-b860m-v5-csm/techspec/>) |
| 无线网络 | 空白 | `NONE` | 共用手册将本型号列为非无线版，未列预留的无线网卡插槽。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/EX-B860M-V5/E25499_EX_B860M-V5_EM_WEB.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/EX-B860M-V5/E25499_EX_B860M-V5_EM_WEB.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/ex-b860m-v5-csm/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/ex-b860m-v5-csm/techspec/>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/EX-B860M-V5/E25499_EX_B860M-V5_EM_WEB.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/EX-B860M-V5/E25499_EX_B860M-V5_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/EX-B860M-V5/E25499_EX_B860M-V5_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/EX-B860M-V5/E25499_EX_B860M-V5_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/ex-b860m-v5-csm/techspec/>) |

## B860M-E-CSM · lga1851-000023

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/b860m-e-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/b860m-e-csm/techspec/>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/b860m-e-csm/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/b860m-e-csm/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/b860m-e-csm/techspec/>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/B860M-E_B860M-BRO/C25189_B860M-E_EM_WEB.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/B860M-E_B860M-BRO/C25189_B860M-E_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/B860M-E_B860M-BRO/C25189_B860M-E_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/B860M-E_B860M-BRO/C25189_B860M-E_EM_WEB.pdf>) |

## B860M-E · lga1851-000024

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-e/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-e/techspec/>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-e/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-e/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/others/b860m-e/techspec/>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/B860M-E_B860M-BRO/C25189_B860M-E_EM_WEB.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/B860M-E_B860M-BRO/C25189_B860M-E_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/B860M-E_B860M-BRO/C25189_B860M-E_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/B860M-E_B860M-BRO/C25189_B860M-E_EM_WEB.pdf>) |

## PRIME B860-PLUS-CSM · lga1851-000025

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860-plus-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860-plus-csm/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860-plus-csm/techspec/>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_B860-PLUS/E26846_PRIME_B860-PLUS_EM_v2_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860-plus-csm/techspec/>) |

## PRIME B860-PLUS · lga1851-000026

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860-plus/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860-plus/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860-plus/techspec/>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_B860-PLUS/E26846_PRIME_B860-PLUS_EM_v2_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860-plus/techspec/>) |

## PRIME B860-PLUS WIFI-CSM · lga1851-000027

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860-plus-wifi-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860-plus-wifi-csm/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860-plus-wifi-csm/techspec/>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_B860-PLUS_WIFI/E26847_PRIME_B860-PLUS_WIFI_EM_v2_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860-plus-wifi-csm/techspec/>) |

## PRIME H810M-A-CSM · lga1851-000028

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-h810m-a-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-h810m-a-csm/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-h810m-a-csm/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-h810m-a-csm/techspec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-A/E25268_PRIME_H810M-A_WIFI_PRIME_H810M-A_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-A/E25268_PRIME_H810M-A_WIFI_PRIME_H810M-A_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-A/E25268_PRIME_H810M-A_WIFI_PRIME_H810M-A_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-h810m-a-csm/techspec/>) |

## PRIME H810M-A · lga1851-000029

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-a/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-a/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-a/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-a/techspec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-A/E25268_PRIME_H810M-A_WIFI_PRIME_H810M-A_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-A/E25268_PRIME_H810M-A_WIFI_PRIME_H810M-A_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-A/E25268_PRIME_H810M-A_WIFI_PRIME_H810M-A_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-a/techspec/>) |

## PRIME B860-PLUS WIFI · lga1851-000030

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860-plus-wifi/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860-plus-wifi/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860-plus-wifi/techspec/>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_B860-PLUS_WIFI/E26847_PRIME_B860-PLUS_WIFI_EM_v2_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860-plus-wifi/techspec/>) |

## H810M AYW GAMING WIFI-CSM · lga1851-000031

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/h810m-ayw-gaming-wifi-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/h810m-ayw-gaming-wifi-csm/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/h810m-ayw-gaming-wifi-csm/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/h810m-ayw-gaming-wifi-csm/techspec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/H810M_AYW_GAMING_WIFI/E25432_H810M_AYW_GAMING_WIFI_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/H810M_AYW_GAMING_WIFI/E25432_H810M_AYW_GAMING_WIFI_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/H810M_AYW_GAMING_WIFI/E25432_H810M_AYW_GAMING_WIFI_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/h810m-ayw-gaming-wifi-csm/techspec/>) |

## H810M AYW GAMING WIFI · lga1851-000032

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/others/h810m-ayw-gaming-wifi/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/others/h810m-ayw-gaming-wifi/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/others/h810m-ayw-gaming-wifi/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/others/h810m-ayw-gaming-wifi/techspec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/H810M_AYW_GAMING_WIFI/E25432_H810M_AYW_GAMING_WIFI_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/H810M_AYW_GAMING_WIFI/E25432_H810M_AYW_GAMING_WIFI_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/H810M_AYW_GAMING_WIFI/E25432_H810M_AYW_GAMING_WIFI_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/others/h810m-ayw-gaming-wifi/techspec/>) |

## Pro H810M-C-CSM · lga1851-000033

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/business/pro-h810m-c-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/business/pro-h810m-c-csm/techspec/>) |
| 无线网络 | 空白 | `NONE` | 共用手册将本型号列为非无线版，未列预留的无线网卡插槽。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro%20H810M-C/E25160_Pro_H810M-C_EM_WEB.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro%20H810M-C/E25160_Pro_H810M-C_EM_WEB.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/business/pro-h810m-c-csm/techspec/>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。后置 Type-C 另计。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro%20H810M-C/E25160_Pro_H810M-C_EM_WEB.pdf>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro%20H810M-C/E25160_Pro_H810M-C_EM_WEB.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro%20H810M-C/E25160_Pro_H810M-C_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro%20H810M-C/E25160_Pro_H810M-C_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro%20H810M-C/E25160_Pro_H810M-C_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/business/pro-h810m-c-csm/techspec/>) |

## PRIME H810M-A WIFI-CSM · lga1851-000034

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-h810m-a-wifi-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-h810m-a-wifi-csm/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-h810m-a-wifi-csm/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-h810m-a-wifi-csm/techspec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-A/E25268_PRIME_H810M-A_WIFI_PRIME_H810M-A_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-A/E25268_PRIME_H810M-A_WIFI_PRIME_H810M-A_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-A/E25268_PRIME_H810M-A_WIFI_PRIME_H810M-A_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-h810m-a-wifi-csm/techspec/>) |

## PRIME H810M-A WIFI · lga1851-000035

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-a-wifi/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-a-wifi/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-a-wifi/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-a-wifi/techspec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-A/E25268_PRIME_H810M-A_WIFI_PRIME_H810M-A_EM_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-A/E25268_PRIME_H810M-A_WIFI_PRIME_H810M-A_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_H810M-A/E25268_PRIME_H810M-A_WIFI_PRIME_H810M-A_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-h810m-a-wifi/techspec/>) |

## PRIME B860M-A-CSM · lga1851-000036

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860m-a-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860m-a-csm/techspec/>) |
| M.2 槽位明细 | `M.2_1 [CPU] PCIe 5.0 x4 · 2242/2260/2280 / M.2_2 [CPU] PCIe 4.0 x4 · 2242/2260/2280` | `M.2_1 [CPU] PCIe 5.0 x4 · 2242/2260/2280 / M.2_2 [芯片组] PCIe 4.0 x4 · 2242/2260/2280` | 厂商将 M.2_2 列在 B860 芯片组下，原表误记为 CPU 直连。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860m-a-csm/techspec/>) |
| 无线网络 | 空白 | `NONE` | 共用手册将本型号列为非无线版，未列预留的无线网卡插槽。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_B860M-A_Series/E26878_PRIME_B860M-A_Series_WIFI_EM_V2_WEB.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860m-a-csm/techspec/>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_B860M-A_Series/E26878_PRIME_B860M-A_Series_WIFI_EM_V2_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860m-a-csm/techspec/>) |

## PRIME B860M-A · lga1851-000037

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860m-a/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860m-a/techspec/>) |
| M.2 槽位明细 | `M.2_1 [CPU] PCIe 5.0 x4 · 2242/2260/2280 / M.2_2 [CPU] PCIe 4.0 x4 · 2242/2260/2280` | `M.2_1 [CPU] PCIe 5.0 x4 · 2242/2260/2280 / M.2_2 [芯片组] PCIe 4.0 x4 · 2242/2260/2280` | 厂商将 M.2_2 列在 B860 芯片组下，原表误记为 CPU 直连。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860m-a/techspec/>) |
| 无线网络 | 空白 | `NONE` | 共用手册将本型号列为非无线版，未列预留的无线网卡插槽。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_B860M-A_Series/E26878_PRIME_B860M-A_Series_WIFI_EM_V2_WEB.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860m-a/techspec/>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_B860M-A_Series/E26878_PRIME_B860M-A_Series_WIFI_EM_V2_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860m-a/techspec/>) |

## TUF GAMING B860-PLUS WIFI · lga1851-000038

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b860-plus-wifi/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b860-plus-wifi/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b860-plus-wifi/techspec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/TUF_GAMING_B860-PLUS_WIFI/E25087_TUF_GAMING_B860-PLUS_WIFI_EM_WEB.pdf>) |
| I/O 与音频区装甲 | 空白 | `音频保护罩` | 官方音频特性明确列出 Audio cover，仅记录音频区。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b860-plus-wifi/techspec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b860-plus-wifi/techspec/>) |

## PRIME B860M-A WIFI-CSM · lga1851-000039

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860m-a-wifi-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860m-a-wifi-csm/techspec/>) |
| M.2 槽位明细 | `M.2_1 [CPU] PCIe 5.0 x4 · 2242/2260/2280 / M.2_2 [CPU] PCIe 4.0 x4 · 2242/2260/2280` | `M.2_1 [CPU] PCIe 5.0 x4 · 2242/2260/2280 / M.2_2 [芯片组] PCIe 4.0 x4 · 2242/2260/2280` | 厂商将 M.2_2 列在 B860 芯片组下，原表误记为 CPU 直连。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860m-a-wifi-csm/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860m-a-wifi-csm/techspec/>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_B860M-A_Series/E26878_PRIME_B860M-A_Series_WIFI_EM_V2_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860m-a-wifi-csm/techspec/>) |

## PRIME B860M-A WIFI · lga1851-000040

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860m-a-wifi/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860m-a-wifi/techspec/>) |
| M.2 槽位明细 | `M.2_1 [CPU] PCIe 5.0 x4 · 2242/2260/2280 / M.2_2 [CPU] PCIe 4.0 x4 · 2242/2260/2280` | `M.2_1 [CPU] PCIe 5.0 x4 · 2242/2260/2280 / M.2_2 [芯片组] PCIe 4.0 x4 · 2242/2260/2280` | 厂商将 M.2_2 列在 B860 芯片组下，原表误记为 CPU 直连。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860m-a-wifi/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860m-a-wifi/techspec/>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_B860M-A_Series/E26878_PRIME_B860M-A_Series_WIFI_EM_V2_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860m-a-wifi/techspec/>) |

## TUF GAMING B860M-PLUS · lga1851-000041

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b860m-plus/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b860m-plus/techspec/>) |
| 无线网络 | 空白 | `NONE` | 共用手册将本型号列为非无线版，未列预留的无线网卡插槽。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/TUF_GAMING_B860M-PLUS/E25084_TUF_GAMING_B860M-PLUS_Series_EM_WEB.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b860m-plus/techspec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/TUF_GAMING_B860M-PLUS/E25084_TUF_GAMING_B860M-PLUS_Series_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/TUF_GAMING_B860M-PLUS/E25084_TUF_GAMING_B860M-PLUS_Series_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b860m-plus/techspec/>) |

## TUF GAMING B860M-PLUS WIFI · lga1851-000042

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b860m-plus-wifi/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b860m-plus-wifi/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b860m-plus-wifi/techspec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/TUF_GAMING_B860M-PLUS/E25084_TUF_GAMING_B860M-PLUS_Series_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/TUF_GAMING_B860M-PLUS/E25084_TUF_GAMING_B860M-PLUS_Series_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b860m-plus-wifi/techspec/>) |

## PRIME B860M-K-CSM · lga1851-000043

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860m-k-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860m-k-csm/techspec/>) |
| 无线网络 | 空白 | `NONE` | 共用手册将本型号列为非无线版，未列预留的无线网卡插槽。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_B860M-K/E25139_PRIME_B860M-K_EM_WEB.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860m-k-csm/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860m-k-csm/techspec/>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_B860M-K/E25139_PRIME_B860M-K_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_B860M-K/E25139_PRIME_B860M-K_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-b860m-k-csm/techspec/>) |

## PRIME B860M-K · lga1851-000044

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860m-k/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860m-k/techspec/>) |
| 无线网络 | 空白 | `NONE` | 共用手册将本型号列为非无线版，未列预留的无线网卡插槽。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_B860M-K/E25139_PRIME_B860M-K_EM_WEB.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860m-k/techspec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860m-k/techspec/>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_B860M-K/E25139_PRIME_B860M-K_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME_B860M-K/E25139_PRIME_B860M-K_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-b860m-k/techspec/>) |

## ROG STRIX Z890-H GAMING WIFI · lga1851-000045

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-h-gaming-wifi/spec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-h-gaming-wifi/spec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-h-gaming-wifi/spec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-h-gaming-wifi/spec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_Z890-H_GAMING_WIFI/E25421_ROG_STRIX_Z890-H_GAMING_WIFI_EM_WEB.pdf>) |
| I/O 与音频区装甲 | 空白 | `音频保护罩` | 官方音频特性明确列出 Audio cover，仅记录音频区。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-h-gaming-wifi/spec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-h-gaming-wifi/spec/>) |

## ROG MAXIMUS Z890 HERO BTF · lga1851-000046

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-hero-btf/spec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-hero-btf/spec/>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-hero-btf/spec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-hero-btf/spec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_MAXIMUS_Z890_HERO_BTF/E25945_ROG_MAXIMUS_Z890_HERO_BTF_EM_V2_WEB.pdf>) |
| I/O 与音频区装甲 | 空白 | `一体式 I/O 保护罩` | 规格图文注明 I/O 保护罩与供电散热片一体。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-hero-btf/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-hero-btf/spec/>) |

## ROG STRIX B860-F GAMING WIFI · lga1851-000047

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-b860-f-gaming-wifi/spec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-b860-f-gaming-wifi/spec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-b860-f-gaming-wifi/spec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_B860-F_GAMING_WIFI/E26432_ROG_STRIX_B860-F_GAMING_WIFI_EM_v2_WEB.pdf>) |
| I/O 与音频区装甲 | 空白 | `音频保护罩` | 官方音频特性明确列出 Audio cover，仅记录音频区。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-b860-f-gaming-wifi/spec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-b860-f-gaming-wifi/spec/>) |

## ROG STRIX B860-G GAMING WIFI · lga1851-000048

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-b860-g-gaming-wifi/spec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-b860-g-gaming-wifi/spec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-b860-g-gaming-wifi/spec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_B860-G_GAMING_WIFI/E26434_ROG_STRIX_B860-G_GAMING_WIFI_EM_V2_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。后置雷电端口另计。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_B860-G_GAMING_WIFI/E26434_ROG_STRIX_B860-G_GAMING_WIFI_EM_V2_WEB.pdf>) |
| I/O 与音频区装甲 | 空白 | `音频保护罩` | 官方音频特性明确列出 Audio cover，仅记录音频区。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-b860-g-gaming-wifi/spec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-b860-g-gaming-wifi/spec/>) |

## ROG STRIX B860-A GAMING WIFI · lga1851-000049

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-b860-a-gaming-wifi/spec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-b860-a-gaming-wifi/spec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-b860-a-gaming-wifi/spec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_B860-A_GAMING_WIFI/E26433_ROG_STRIX_B860-A_GAMING_WIFI_EM_V2_WEB.pdf>) |
| I/O 与音频区装甲 | 空白 | `音频保护罩` | 官方音频特性明确列出 Audio cover，仅记录音频区。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-b860-a-gaming-wifi/spec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-b860-a-gaming-wifi/spec/>) |

## Pro WS Z890-ACE SE · lga1851-000050

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/workstation/pro-ws-z890-ace-se/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/workstation/pro-ws-z890-ace-se/techspec/>) |
| 无线网络 | 空白 | `NONE` | 共用手册将本型号列为非无线版，未列预留的无线网卡插槽。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_WS_Z890-ACE%20SE/E25314_Pro_WS_Z890-ACE_SE_EM_WEB.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_WS_Z890-ACE%20SE/E25314_Pro_WS_Z890-ACE_SE_EM_WEB.pdf>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asus.com/motherboards-components/motherboards/workstation/pro-ws-z890-ace-se/techspec/>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_WS_Z890-ACE%20SE/E25314_Pro_WS_Z890-ACE_SE_EM_WEB.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Pro_WS_Z890-ACE%20SE/E25314_Pro_WS_Z890-ACE_SE_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/workstation/pro-ws-z890-ace-se/techspec/>) |

## ROG STRIX B860-I GAMING WIFI · lga1851-000051

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-b860-i-gaming-wifi/spec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-b860-i-gaming-wifi/spec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-b860-i-gaming-wifi/spec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_B860-I_GAMING_WIFI/E26435_STRIX_B860-I_GAMING_WIFI_EM_V4_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。后置雷电端口另计。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_B860-I_GAMING_WIFI/E26435_STRIX_B860-I_GAMING_WIFI_EM_V4_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_B860-I_GAMING_WIFI/E26435_STRIX_B860-I_GAMING_WIFI_EM_V4_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-b860-i-gaming-wifi/spec/>) |

## PRIME Z890-P-CSM · lga1851-000052

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-z890-p-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-z890-p-csm/techspec/>) |
| 无线网络 | 空白 | `NONE` | 共用手册将本型号列为非无线版，未列预留的无线网卡插槽。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME%20Z890-P/E24345_PRIME_Z890-P_EM_WEB.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-z890-p-csm/techspec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-z890-p-csm/techspec/>) |

## PRIME Z890-P WIFI-CSM · lga1851-000053

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-z890-p-wifi-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-z890-p-wifi-csm/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-z890-p-wifi-csm/techspec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-z890-p-wifi-csm/techspec/>) |

## PRIME Z890M-PLUS WIFI-CSM · lga1851-000054

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-z890m-plus-wifi-csm/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-z890m-plus-wifi-csm/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-z890m-plus-wifi-csm/techspec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/csm/prime-z890m-plus-wifi-csm/techspec/>) |

## ProArt Z890-CREATOR WIFI · lga1851-000055

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/proart/proart-z890-creator-wifi/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/proart/proart-z890-creator-wifi/techspec/>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ProArt_Z890-CREATOR_WIFI/E27671_ProArt_Z890-CREATOR_WIFI_EM_V4_WEB.pdf>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asus.com/motherboards-components/motherboards/proart/proart-z890-creator-wifi/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/proart/proart-z890-creator-wifi/techspec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ProArt_Z890-CREATOR_WIFI/E27671_ProArt_Z890-CREATOR_WIFI_EM_V4_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。后置雷电端口另计。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ProArt_Z890-CREATOR_WIFI/E27671_ProArt_Z890-CREATOR_WIFI_EM_V4_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/proart/proart-z890-creator-wifi/techspec/>) |

## Z890 MAX GAMING WIFI7 · lga1851-000056

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/others/z890-max-gaming-wifi7/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/others/z890-max-gaming-wifi7/techspec/>) |
| HDMI 输出 | 空白 | `0` | 后置接口清单未列独立 HDMI 端口。[依据](<https://www.asus.com/motherboards-components/motherboards/others/z890-max-gaming-wifi7/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/others/z890-max-gaming-wifi7/techspec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Z890_MAX_GAMING_WIFI7/E24255_Z890_MAX_GAMING_WIFI7_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/others/z890-max-gaming-wifi7/techspec/>) |

## TUF GAMING Z890-PRO WIFI · lga1851-000057

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-z890-pro-wifi/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-z890-pro-wifi/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-z890-pro-wifi/techspec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/TUF_GAMING_Z890-PRO_WIFI/E24158_TUF_GAMING_Z890-PRO_WIFI_EM_WEB.pdf>) |
| I/O 与音频区装甲 | 空白 | `音频保护罩` | 官方音频特性明确列出 Audio cover，仅记录音频区。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-z890-pro-wifi/techspec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-z890-pro-wifi/techspec/>) |

## TUF GAMING Z890-PLUS WIFI · lga1851-000058

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-z890-plus-wifi/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-z890-plus-wifi/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-z890-plus-wifi/techspec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/TUF_GAMING_Z890-PLUS_WIFI/E24160_TUF_GAMING_Z890-PLUS_WIFI_EM_WEB.pdf>) |
| I/O 与音频区装甲 | 空白 | `音频保护罩` | 官方音频特性明确列出 Audio cover，仅记录音频区。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-z890-plus-wifi/techspec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-z890-plus-wifi/techspec/>) |

## PRIME Z890-P · lga1851-000059

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-z890-p/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-z890-p/techspec/>) |
| 无线网络 | 空白 | `NONE` | 共用手册将本型号列为非无线版，未列预留的无线网卡插槽。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/PRIME%20Z890-P/E24345_PRIME_Z890-P_EM_WEB.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-z890-p/techspec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-z890-p/techspec/>) |

## PRIME Z890M-PLUS WIFI · lga1851-000060

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-z890m-plus-wifi/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-z890m-plus-wifi/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-z890m-plus-wifi/techspec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-z890m-plus-wifi/techspec/>) |

## PRIME Z890-P WIFI · lga1851-000061

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-z890-p-wifi/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-z890-p-wifi/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-z890-p-wifi/techspec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/prime/prime-z890-p-wifi/techspec/>) |

## Z890 AYW GAMING WIFI W · lga1851-000062

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/others/z890-ayw-gaming-wifi-w/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com/motherboards-components/motherboards/others/z890-ayw-gaming-wifi-w/techspec/>) |
| HDMI 输出 | 空白 | `0` | 后置接口清单未列独立 HDMI 端口。[依据](<https://www.asus.com/motherboards-components/motherboards/others/z890-ayw-gaming-wifi-w/techspec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com/motherboards-components/motherboards/others/z890-ayw-gaming-wifi-w/techspec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/Z890_AYW_GAMING_WIFI_W/E24252_Z890_AYW_GAMING_WIFI_W_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com/motherboards-components/motherboards/others/z890-ayw-gaming-wifi-w/techspec/>) |

## ROG MAXIMUS Z890 EXTREME · lga1851-000063

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-extreme/spec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-extreme/spec/>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-extreme/spec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-extreme/spec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_MAXIMUS_Z890_EXTREME/E25942_ROG_MAXIMUS_Z890_EXTREME_EM_V3_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。后置雷电端口另计。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_MAXIMUS_Z890_EXTREME/E25942_ROG_MAXIMUS_Z890_EXTREME_EM_V3_WEB.pdf>) |
| I/O 与音频区装甲 | 空白 | `一体式 I/O 保护罩` | 规格图文注明 I/O 保护罩与供电散热片一体。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-extreme/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-extreme/spec/>) |

## ROG MAXIMUS Z890 APEX · lga1851-000064

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-apex/spec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-apex/spec/>) |
| HDMI 输出 | 空白 | `0` | 后置接口清单未列独立 HDMI 端口。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-apex/spec/>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-apex/spec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-apex/spec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_MAXIMUS_Z890_APEX/E25943_ROG_MAXIMUS_Z890_APEX_EM_V3_WEB.pdf>) |
| I/O 与音频区装甲 | 空白 | `音频保护罩` | 官方音频特性明确列出 Audio cover，仅记录音频区。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-apex/spec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-apex/spec/>) |

## ROG MAXIMUS Z890 HERO · lga1851-000065

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-hero/spec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-hero/spec/>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-hero/spec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-hero/spec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_MAXIMUS_Z890_HERO/E25944_ROG_MAXIMUS_Z890_HERO_EM_V5_WEB.pdf>) |
| I/O 与音频区装甲 | 空白 | `一体式 I/O 保护罩` | 规格图文注明 I/O 保护罩与供电散热片一体。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-hero/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://rog.asus.com/motherboards/rog-maximus/rog-maximus-z890-hero/spec/>) |

## ROG STRIX Z890-F GAMING WIFI · lga1851-000066

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-f-gaming-wifi/spec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-f-gaming-wifi/spec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-f-gaming-wifi/spec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_Z890-F_GAMING_WIFI/E26408_ROG_STRIX_Z890-F_GAMING_WIFI_EM_V2_WEB.pdf>) |
| I/O 与音频区装甲 | 空白 | `音频保护罩` | 官方音频特性明确列出 Audio cover，仅记录音频区。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-f-gaming-wifi/spec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-f-gaming-wifi/spec/>) |

## ROG STRIX Z890-I GAMING WIFI · lga1851-000067

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-i-gaming-wifi/spec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-i-gaming-wifi/spec/>) |
| 3.5 mm 音频接口数 | 空白 | `0x` | 官方明确所有音频功能由外接 ROG Strix Hive II 提供，主板后置接口清单无 3.5 mm 插孔。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-i-gaming-wifi/spec/>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_Z890-I_GAMING_WIFI/E26410_ROG_STRIX_Z890-I_GAMING_WIFI_EM_V2_WEB.pdf>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-i-gaming-wifi/spec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-i-gaming-wifi/spec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_Z890-I_GAMING_WIFI/E26410_ROG_STRIX_Z890-I_GAMING_WIFI_EM_V2_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。后置雷电端口另计。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_Z890-I_GAMING_WIFI/E26410_ROG_STRIX_Z890-I_GAMING_WIFI_EM_V2_WEB.pdf>) |

## ROG STRIX Z890-A GAMING WIFI · lga1851-000068

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-a-gaming-wifi/spec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-a-gaming-wifi/spec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-a-gaming-wifi/spec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG%20STRIX%20Z890-A%20GAMING%20WIFI/E26409_ROG_STRIX_Z890-A_GAMING_WIFI_EM_V2_WEB.pdf>) |
| I/O 与音频区装甲 | 空白 | `音频保护罩` | 官方音频特性明确列出 Audio cover，仅记录音频区。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-a-gaming-wifi/spec/>) |
| 供电散热 | 空白 | `VRM 散热片` | 官方散热说明明确列有 VRM 散热片阵列。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-a-gaming-wifi/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-a-gaming-wifi/spec/>) |

## ROG STRIX Z890-E GAMING WIFI · lga1851-000069

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-e-gaming-wifi/spec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-e-gaming-wifi/spec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-e-gaming-wifi/spec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_Z890-E_GAMING_WIFI/E26193_ROG_STRIX_Z890-E_GAMING_WIFI_EM_V2_WEB.pdf>) |
| I/O 与音频区装甲 | 空白 | `音频保护罩` | 官方音频特性明确列出 Audio cover，仅记录音频区。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-e-gaming-wifi/spec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://rog.asus.com/motherboards/rog-strix/rog-strix-z890-e-gaming-wifi/spec/>) |

## TX GAMING B860M WIFI 天选 · lga1851-000070

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com.cn/motherboards-components/motherboards/others/tx-gaming-b860m-wifi/techspec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asus.com.cn/motherboards-components/motherboards/others/tx-gaming-b860m-wifi/techspec/>) |
| S/PDIF | 空白 | `板载输出接针` | 手册第 1-5 页第 15 项列出板载数字音频接针，布局图标注为 SPDIF_OUT。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/TX_GAMING_B860M_WIFI/C25301_TX_GAMING_B860M_WIFI_EM_WEB.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asus.com.cn/motherboards-components/motherboards/others/tx-gaming-b860m-wifi/techspec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/TX_GAMING_B860M_WIFI/C25301_TX_GAMING_B860M_WIFI_EM_WEB.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/TX_GAMING_B860M_WIFI/C25301_TX_GAMING_B860M_WIFI_EM_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asus.com.cn/motherboards-components/motherboards/others/tx-gaming-b860m-wifi/techspec/>) |

## ROG STRIX Z890-H GAMING WIFI S RO姬 · lga1851-000071

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com.cn/motherboards/rog-strix/rog-strix-z890-h-gaming-wifi-s/spec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com.cn/motherboards/rog-strix/rog-strix-z890-h-gaming-wifi-s/spec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://rog.asus.com.cn/motherboards/rog-strix/rog-strix-z890-h-gaming-wifi-s/spec/>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://rog.asus.com.cn/motherboards/rog-strix/rog-strix-z890-h-gaming-wifi-s/spec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_Z890-H_GAMING_WIFI_S/C25423_ROG_STRIX_Z890-H_GAMING_WIFI_S_EM_WEB.pdf>) |
| I/O 与音频区装甲 | 空白 | `音频保护罩` | 官方音频特性明确列出 Audio cover，仅记录音频区。[依据](<https://rog.asus.com.cn/motherboards/rog-strix/rog-strix-z890-h-gaming-wifi-s/spec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://rog.asus.com.cn/motherboards/rog-strix/rog-strix-z890-h-gaming-wifi-s/spec/>) |

## ROG STRIX B860-G GAMING WIFI S 小吹雪 · lga1851-000072

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com.cn/motherboards/rog-strix/rog-strix-b860-g-gaming-wifi-s/spec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com.cn/motherboards/rog-strix/rog-strix-b860-g-gaming-wifi-s/spec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://rog.asus.com.cn/motherboards/rog-strix/rog-strix-b860-g-gaming-wifi-s/spec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_B860-G_GAMING_WIFI/C26443_ROG_STRIX_B860-G_GAMING_WIFI_S_EM_V2_WEB.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。后置雷电端口另计。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_B860-G_GAMING_WIFI/C26443_ROG_STRIX_B860-G_GAMING_WIFI_S_EM_V2_WEB.pdf>) |
| I/O 与音频区装甲 | 空白 | `音频保护罩` | 官方音频特性明确列出 Audio cover，仅记录音频区。[依据](<https://rog.asus.com.cn/motherboards/rog-strix/rog-strix-b860-g-gaming-wifi-s/spec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://rog.asus.com.cn/motherboards/rog-strix/rog-strix-b860-g-gaming-wifi-s/spec/>) |

## ROG STRIX B860-A GAMING WIFI S 吹雪 · lga1851-000073

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 诊断灯与数码显示 | 空白 | `Q-LED` | 手册列出 CPU、内存、显卡和启动设备四种 Q-LED 指示灯。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_B860-A_GAMING_WIFI_S/C26444_ROG_STRIX_B860-A_GAMING_WIFI_S_EM_V2_WEB.pdf>) |
| 长槽加固情况 | 空白 | `SafeSlot` | 厂商资料列明长槽加固情况。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_B860-A_GAMING_WIFI_S/C26444_ROG_STRIX_B860-A_GAMING_WIFI_S_EM_V2_WEB.pdf>) |
| 供电散热 | 空白 | `VRM 散热片` | 手册的散热设计清单列有 VRM 散热片。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_B860-A_GAMING_WIFI_S/C26444_ROG_STRIX_B860-A_GAMING_WIFI_S_EM_V2_WEB.pdf>) |
| M.2 散热片覆盖 | 空白 | `有散热片及背板` | 手册分别列出 M.2 散热片和散热片背板。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_B860-A_GAMING_WIFI_S/C26444_ROG_STRIX_B860-A_GAMING_WIFI_S_EM_V2_WEB.pdf>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_B860-A_GAMING_WIFI_S/C26444_ROG_STRIX_B860-A_GAMING_WIFI_S_EM_V2_WEB.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_B860-A_GAMING_WIFI_S/C26444_ROG_STRIX_B860-A_GAMING_WIFI_S_EM_V2_WEB.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_B860-A_GAMING_WIFI_S/C26444_ROG_STRIX_B860-A_GAMING_WIFI_S_EM_V2_WEB.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_B860-A_GAMING_WIFI_S/C26444_ROG_STRIX_B860-A_GAMING_WIFI_S_EM_V2_WEB.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG_STRIX_B860-A_GAMING_WIFI_S/C26444_ROG_STRIX_B860-A_GAMING_WIFI_S_EM_V2_WEB.pdf>) |

## ROG STRIX Z890-A GAMING WIFI S 吹雪 · lga1851-000074

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com.cn/motherboards/rog-strix/rog-strix-z890-a-gaming-wifi-s/spec/>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://rog.asus.com.cn/motherboards/rog-strix/rog-strix-z890-a-gaming-wifi-s/spec/>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://rog.asus.com.cn/motherboards/rog-strix/rog-strix-z890-a-gaming-wifi-s/spec/>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://dlcdnets.asus.com/pub/ASUS/mb/LGA1851/ROG%20STRIX%20Z890-A%20GAMING%20WIFI%20S/C26413_ROG_STRIX_Z890-A_GAMING_WIFI_S_EM_V2_WEB.pdf>) |
| I/O 与音频区装甲 | 空白 | `音频保护罩` | 官方音频特性明确列出 Audio cover，仅记录音频区。[依据](<https://rog.asus.com.cn/motherboards/rog-strix/rog-strix-z890-a-gaming-wifi-s/spec/>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://rog.asus.com.cn/motherboards/rog-strix/rog-strix-z890-a-gaming-wifi-s/spec/>) |

## MEG Z890 GODLIKE · lga1851-000075

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MEGZ890GODLIKE_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MEGZ890GODLIKE_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MEGZ890GODLIKE_English.pdf>) |
| M.2 槽位明细 | `M2_1 CPU PCIe 5.0 x4 · 2280/2260 / M2_2 CPU PCIe 4.0 x4 · 2280/2260 / M2_3 PCH PCIe 4.0 x4 · 2280/2260 / M2_4 PCH PCIe 4.0 x4 · 22110/2280 / M2_5 PCH PCIe 4.0 x4 / SATA · 2280/2260 / M2_6 CPU+PCH PCIe 5.0 x4 + PCIe 4.0 x4 · 2280/2242 / M2_1 XPANDER-Z PCIe 5.0 x4 · 2280 / M2_2 XPANDER-Z PCIe 5.0 x4 · 2280` | `M2_1 CPU PCIe 5.0 x4 · 2280/2260 / M2_2 CPU PCIe 4.0 x4 · 2280/2260 / M2_3 PCH PCIe 4.0 x4 · 2280/2260 / M2_4 PCH PCIe 4.0 x4 · 22110/2280/2260 / M2_5 PCH PCIe 4.0 x4 / SATA · 22110/2280/2260（M2_4 装 22110 时限 2280/2260） / M2_6 CPU+PCH PCIe 5.0 x4 + PCIe 4.0 x4 · 2280/2242 / M2_1 XPANDER-Z PCIe 5.0 x4 · 2280 / M2_2 XPANDER-Z PCIe 5.0 x4 · 2280` | 规格表列明 M2_4 和 M2_5 各支持 2260、2280、22110。按手册第 49 页组合表，M2_4 装 22110 时 M2_5 可装 2260 或 2280。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MEGZ890GODLIKE_English.pdf>) |

## MEG Z890 ACE · lga1851-000076

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MEGZ890ACE_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MEGZ890ACE_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MEGZ890ACE_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MEGZ890ACE_English.pdf>) |

## MEG Z890 UNIFY-X · lga1851-000077

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MEGZ890UNIFY-X_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MEGZ890UNIFY-X_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MEGZ890UNIFY-X_English.pdf>) |

## MPG Z890 CARBON WIFI · lga1851-000078

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MPGZ890CARBONWIFI_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MPGZ890CARBONWIFI_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MPGZ890CARBONWIFI_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MPGZ890CARBONWIFI_English.pdf>) |

## MPG Z890 EDGE TI WIFI · lga1851-000079

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MPGZ890EDGETIWIFI_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MPGZ890EDGETIWIFI_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MPGZ890EDGETIWIFI_English.pdf>) |

## MPG Z890I EDGE TI WIFI · lga1851-000080

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MPGZ890IEDGETIWIFI_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MPGZ890IEDGETIWIFI_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MPGZ890IEDGETIWIFI_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MPGZ890IEDGETIWIFI_English.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。后置雷电端口另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MPGZ890IEDGETIWIFI_English.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MPGZ890IEDGETIWIFI_English.pdf>) |

## MAG Z890 TOMAHAWK WIFI II · lga1851-000081

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGZ890TOMAHAWKWIFIII_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGZ890TOMAHAWKWIFIII_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGZ890TOMAHAWKWIFIII_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGZ890TOMAHAWKWIFIII_English.pdf>) |
| M.2 槽位明细 | `M2_1 CPU PCIe 5.0 x4 · 2280/2260 / M2_2 PCH PCIe 4.0 x4 · 22110/2280/2260 / M2_3 PCH PCIe 4.0 x4 · 2280/2260/2242 / M2_4 PCH PCIe 4.0 x4 / SATA · 2280/2260/2242` | `M2_1 CPU PCIe 5.0 x4 · 2280/2260 / M2_2 CPU PCIe 4.0 x4 · 22110/2280/2260 / M2_3 PCH PCIe 4.0 x4 · 2280/2260/2242 / M2_4 PCH PCIe 4.0 x4 / SATA · 2280/2260/2242` | 中英文手册的 M2_2 均列为 CPU 直连，原表写成 PCH。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGZ890TOMAHAWKWIFIII_English.pdf>) |

## MAG Z890 TOMAHAWK WIFI · lga1851-000082

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGZ890TOMAHAWKWIFI_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGZ890TOMAHAWKWIFI_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGZ890TOMAHAWKWIFI_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGZ890TOMAHAWKWIFI_English.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGZ890TOMAHAWKWIFI_English.pdf>) |

## MAG Z890M GAMING PLUS WIFI · lga1851-000083

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGZ890MGAMINGPLUSWIFI_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGZ890MGAMINGPLUSWIFI_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGZ890MGAMINGPLUSWIFI_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGZ890MGAMINGPLUSWIFI_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGZ890MGAMINGPLUSWIFI_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGZ890MGAMINGPLUSWIFI_English.pdf>) |

## Z890 GAMING PLUS WIFI · lga1851-000084

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/Z890GAMINGPLUSWIFI_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/Z890GAMINGPLUSWIFI_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/Z890GAMINGPLUSWIFI_English.pdf>) |
| M.2 槽位明细 | `M2_1 CPU PCIe 5.0 x4 · 2280/2260 / M2_2 PCH PCIe 4.0 x4 · 22110/2280/2260 / M2_3 PCH PCIe 4.0 x4 · 2280/2260/2242 / M2_4 PCH PCIe 4.0 x4 / SATA · 2280/2260/2242` | `M2_1 CPU PCIe 5.0 x4 · 2280/2260 / M2_2 CPU PCIe 4.0 x4 · 22110/2280/2260 / M2_3 PCH PCIe 4.0 x4 · 2280/2260/2242 / M2_4 PCH PCIe 4.0 x4 / SATA · 2280/2260/2242` | 中英文手册的 M2_2 均列为 CPU 直连，原表写成 PCH。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/Z890GAMINGPLUSWIFI_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/Z890GAMINGPLUSWIFI_English.pdf>) |

## Z890 GAMING PLUS WIFI6E · lga1851-000085

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/Z890GAMINGPLUSWIFI6E_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/Z890GAMINGPLUSWIFI6E_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/Z890GAMINGPLUSWIFI6E_English.pdf>) |
| M.2 槽位明细 | `M2_1 CPU PCIe 5.0 x4 · 2280/2260 / M2_2 PCH PCIe 4.0 x4 · 22110/2280/2260 / M2_3 PCH PCIe 4.0 x4 · 2280/2260/2242 / M2_4 PCH PCIe 4.0 x4 / SATA · 2280/2260/2242` | `M2_1 CPU PCIe 5.0 x4 · 2280/2260 / M2_2 CPU PCIe 4.0 x4 · 22110/2280/2260 / M2_3 PCH PCIe 4.0 x4 · 2280/2260/2242 / M2_4 PCH PCIe 4.0 x4 / SATA · 2280/2260/2242` | 中英文手册的 M2_2 均列为 CPU 直连，原表写成 PCH。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/Z890GAMINGPLUSWIFI6E_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/Z890GAMINGPLUSWIFI6E_English.pdf>) |

## Z890 GAMING WIFI · lga1851-000086

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/Z890GAMINGWIFI_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/Z890GAMINGWIFI_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/Z890GAMINGWIFI_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/Z890GAMINGWIFI_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/Z890GAMINGWIFI_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/Z890GAMINGWIFI_English.pdf>) |

## Z890 GAMING WIFI6E · lga1851-000087

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/Z890GAMINGWIFI6E_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/Z890GAMINGWIFI6E_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/Z890GAMINGWIFI6E_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/Z890GAMINGWIFI6E_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/Z890GAMINGWIFI6E_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/Z890GAMINGWIFI6E_English.pdf>) |

## PRO Z890-A WIFI · lga1851-000088

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-AWIFI_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-AWIFI_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-AWIFI_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-AWIFI_English.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-AWIFI_English.pdf>) |

## PRO Z890-P WIFI · lga1851-000089

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-P_PROZ890-PWIFI_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-P_PROZ890-PWIFI_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-P_PROZ890-PWIFI_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-P_PROZ890-PWIFI_English.pdf>) |

## PRO Z890-P · lga1851-000090

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-P_PROZ890-PWIFI_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-P_PROZ890-PWIFI_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-P_PROZ890-PWIFI_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-P_PROZ890-PWIFI_English.pdf>) |
| 无线网络 | 空白 | `NONE` | 共用手册将本型号列为非无线版，未列预留的无线网卡插槽。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-P_PROZ890-PWIFI_English.pdf>) |

## PRO Z890-P WIFI6E · lga1851-000091

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-PWIFI6E_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-PWIFI6E_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-PWIFI6E_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-PWIFI6E_English.pdf>) |

## PRO Z890-S WIFI WHITE · lga1851-000092

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI_PROZ890-SWIFIWHITE_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI_PROZ890-SWIFIWHITE_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI_PROZ890-SWIFIWHITE_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI_PROZ890-SWIFIWHITE_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI_PROZ890-SWIFIWHITE_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI_PROZ890-SWIFIWHITE_English.pdf>) |

## PRO Z890-S WIFI PZ · lga1851-000093

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFIPZ_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFIPZ_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFIPZ_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFIPZ_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFIPZ_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFIPZ_English.pdf>) |

## PRO Z890-VC WIFI6E · lga1851-000094

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-VCWIFI6E_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-VCWIFI6E_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-VCWIFI6E_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-VCWIFI6E_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-VCWIFI6E_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-VCWIFI6E_English.pdf>) |

## PRO Z890-S WIFI · lga1851-000095

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI_PROZ890-SWIFIWHITE_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI_PROZ890-SWIFIWHITE_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI_PROZ890-SWIFIWHITE_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI_PROZ890-SWIFIWHITE_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI_PROZ890-SWIFIWHITE_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI_PROZ890-SWIFIWHITE_English.pdf>) |

## PRO Z890-S WIFI6E W · lga1851-000096

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://storage-asset.msi.com/specSheet/in/mb/PRO%20Z890-S%20WIFI6E%20W.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://storage-asset.msi.com/specSheet/in/mb/PRO%20Z890-S%20WIFI6E%20W.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://storage-asset.msi.com/specSheet/in/mb/PRO%20Z890-S%20WIFI6E%20W.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://storage-asset.msi.com/specSheet/in/mb/PRO%20Z890-S%20WIFI6E%20W.pdf>) |

## PRO Z890-S WIFI6E · lga1851-000097

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 英文手册 | 空白 | `https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI6E_PROZ890-SWIFI6EWHITE_English.pdf` | 厂商手册正文列出本型号。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI6E_PROZ890-SWIFI6EWHITE_English.pdf>) |
| 简体中文手册 | 空白 | `https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI6E_PROZ890-SWIFI6EWHITE_SChinese.pdf` | 厂商手册正文列出本型号。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI6E_PROZ890-SWIFI6EWHITE_SChinese.pdf>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI6E_PROZ890-SWIFI6EWHITE_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI6E_PROZ890-SWIFI6EWHITE_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI6E_PROZ890-SWIFI6EWHITE_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI6E_PROZ890-SWIFI6EWHITE_English.pdf>) |
| USB 19-pin 接针 | 空白 | `1x` | 厂商资料列明 USB 19-pin 接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI6E_PROZ890-SWIFI6EWHITE_English.pdf>) |
| USB 2.0 9-pin 接针 | 空白 | `2x` | 厂商资料列明 USB 2.0 9-pin 接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI6E_PROZ890-SWIFI6EWHITE_English.pdf>) |
| 3.5 mm 音频接口数 | 空白 | `3x` | 厂商资料列明 3.5 mm 音频接口数。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI6E_PROZ890-SWIFI6EWHITE_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI6E_PROZ890-SWIFI6EWHITE_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI6E_PROZ890-SWIFI6EWHITE_English.pdf>) |
| BIOS 数量 | 空白 | `1x` | 厂商资料列明 BIOS 数量。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI6E_PROZ890-SWIFI6EWHITE_English.pdf>) |
| 清除 CMOS | 空白 | `JBAT1 跳线` | 厂商资料列明清除 CMOS 的方法。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI6E_PROZ890-SWIFI6EWHITE_English.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI6E_PROZ890-SWIFI6EWHITE_English.pdf>) |
| 雷电扩展卡接针 | 空白 | `1x JTBT5_1` | 厂商资料列明雷电扩展卡接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROZ890-SWIFI6E_PROZ890-SWIFI6EWHITE_English.pdf>) |

## B860M GAMING PLUS WIFI6E · lga1851-000098

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860MGAMINGPLUSWIFI6E_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860MGAMINGPLUSWIFI6E_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860MGAMINGPLUSWIFI6E_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860MGAMINGPLUSWIFI6E_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860MGAMINGPLUSWIFI6E_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860MGAMINGPLUSWIFI6E_English.pdf>) |

## MPG B860I EDGE TI WIFI · lga1851-000099

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MPGB860IEDGETIWIFI_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MPGB860IEDGETIWIFI_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MPGB860IEDGETIWIFI_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MPGB860IEDGETIWIFI_English.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。后置雷电端口另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MPGB860IEDGETIWIFI_English.pdf>) |

## MAG B860 TOMAHAWK WIFI · lga1851-000100

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGB860TOMAHAWKWIFI_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGB860TOMAHAWKWIFI_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGB860TOMAHAWKWIFI_English.pdf>) |

## MAG B860M MORTAR WIFI · lga1851-000101

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGB860MMORTARWIFI_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGB860MMORTARWIFI_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGB860MMORTARWIFI_English.pdf>) |

## MAG B860M MORTAR · lga1851-000102

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGB860MMORTAR_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGB860MMORTAR_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGB860MMORTAR_English.pdf>) |
| 无线网络 | 空白 | `NONE` | 厂商接口清单未列无线模块、天线或 Key E 插槽。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/MAGB860MMORTAR_English.pdf>) |

## B860 GAMING PLUS WIFI · lga1851-000103

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860GAMINGPLUSWIFI_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860GAMINGPLUSWIFI_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860GAMINGPLUSWIFI_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860GAMINGPLUSWIFI_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860GAMINGPLUSWIFI_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860GAMINGPLUSWIFI_English.pdf>) |

## B860M GAMING PLUS WIFI · lga1851-000104

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860MGAMINGPLUSWIFI_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860MGAMINGPLUSWIFI_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860MGAMINGPLUSWIFI_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860MGAMINGPLUSWIFI_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860MGAMINGPLUSWIFI_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860MGAMINGPLUSWIFI_English.pdf>) |

## B860M GAMING WIFI · lga1851-000105

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860MGAMINGWIFI_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860MGAMINGWIFI_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860MGAMINGWIFI_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860MGAMINGWIFI_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860MGAMINGWIFI_English.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/B860MGAMINGWIFI_English.pdf>) |

## PRO B860-P WIFI · lga1851-000106

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-PWIFI_PROB860-P_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-PWIFI_PROB860-P_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-PWIFI_PROB860-P_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-PWIFI_PROB860-P_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-PWIFI_PROB860-P_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-PWIFI_PROB860-P_English.pdf>) |

## PRO B860-P · lga1851-000107

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-PWIFI_PROB860-P_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-PWIFI_PROB860-P_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-PWIFI_PROB860-P_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-PWIFI_PROB860-P_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-PWIFI_PROB860-P_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-PWIFI_PROB860-P_English.pdf>) |

## PRO B860-VC WIFI · lga1851-000108

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 英文手册 | 空白 | `https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf` | 厂商手册正文列出本型号。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| 简体中文手册 | 空白 | `https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_SChinese.pdf` | 厂商手册正文列出本型号。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_SChinese.pdf>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| USB 19-pin 接针 | 空白 | `2x` | 厂商资料列明 USB 19-pin 接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| USB 2.0 9-pin 接针 | 空白 | `2x` | 厂商资料列明 USB 2.0 9-pin 接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| 3.5 mm 音频接口数 | 空白 | `3x` | 厂商资料列明 3.5 mm 音频接口数。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| BIOS 数量 | 空白 | `1x` | 厂商资料列明 BIOS 数量。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| 雷电扩展卡接针 | 空白 | `1x JTBT5_1` | 厂商资料列明雷电扩展卡接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |

## PRO B860-VC WIFI6E · lga1851-000109

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 英文手册 | 空白 | `https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf` | 厂商手册正文列出本型号。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| 简体中文手册 | 空白 | `https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_SChinese.pdf` | 厂商手册正文列出本型号。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_SChinese.pdf>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| USB 19-pin 接针 | 空白 | `2x` | 厂商资料列明 USB 19-pin 接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| USB 2.0 9-pin 接针 | 空白 | `2x` | 厂商资料列明 USB 2.0 9-pin 接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| 3.5 mm 音频接口数 | 空白 | `3x` | 厂商资料列明 3.5 mm 音频接口数。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| BIOS 数量 | 空白 | `1x` | 厂商资料列明 BIOS 数量。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |
| 雷电扩展卡接针 | 空白 | `1x JTBT5_1` | 厂商资料列明雷电扩展卡接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860-VCWIFI_WIFI6E_English.pdf>) |

## PRO B860M-A WIFI · lga1851-000110

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-AWIFI_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-AWIFI_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-AWIFI_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-AWIFI_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-AWIFI_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-AWIFI_English.pdf>) |

## PRO B860M-A WIFI6E · lga1851-000111

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-AWIFI6E_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-AWIFI6E_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-AWIFI6E_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-AWIFI6E_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-AWIFI6E_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-AWIFI6E_English.pdf>) |

## PRO B860M-P WIFI6E · lga1851-000112

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://storage-asset.msi.com/specSheet/in/mb/PRO%20B860M-P%20WIFI6E.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://storage-asset.msi.com/specSheet/in/mb/PRO%20B860M-P%20WIFI6E.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://storage-asset.msi.com/specSheet/in/mb/PRO%20B860M-P%20WIFI6E.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://storage-asset.msi.com/specSheet/in/mb/PRO%20B860M-P%20WIFI6E.pdf>) |

## PRO B860M-VC WIFI · lga1851-000113

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 英文手册 | 空白 | `https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf` | 厂商手册正文列出本型号。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |
| USB 19-pin 接针 | 空白 | `2x` | 厂商资料列明 USB 19-pin 接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |
| USB 2.0 9-pin 接针 | 空白 | `2x` | 厂商资料列明 USB 2.0 9-pin 接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |
| 3.5 mm 音频接口数 | 空白 | `3x` | 厂商资料列明 3.5 mm 音频接口数。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |
| BIOS 数量 | 空白 | `1x` | 厂商资料列明 BIOS 数量。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |
| S/PDIF | 空白 | `支持 S/PDIF 输出（接口位置未列）` | 手册音频项明确支持 S/PDIF 输出，未指定后置光纤或接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |

## PRO B860M-VC WIFI6E · lga1851-000114

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 英文手册 | 空白 | `https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf` | 厂商手册正文列出本型号。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |
| USB 19-pin 接针 | 空白 | `2x` | 厂商资料列明 USB 19-pin 接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |
| USB 2.0 9-pin 接针 | 空白 | `2x` | 厂商资料列明 USB 2.0 9-pin 接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |
| 3.5 mm 音频接口数 | 空白 | `3x` | 厂商资料列明 3.5 mm 音频接口数。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |
| BIOS 数量 | 空白 | `1x` | 厂商资料列明 BIOS 数量。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |
| S/PDIF | 空白 | `支持 S/PDIF 输出（接口位置未列）` | 手册音频项明确支持 S/PDIF 输出，未指定后置光纤或接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-VCWIFI6E_PROB860M-VCWIFI_English.pdf>) |

## PRO B860M-B WIFI · lga1851-000115

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-BWIFIPROB860M-B_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-BWIFIPROB860M-B_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-BWIFIPROB860M-B_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-BWIFIPROB860M-B_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-BWIFIPROB860M-B_English.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-BWIFIPROB860M-B_English.pdf>) |

## PRO B860M-B · lga1851-000116

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-BWIFIPROB860M-B_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-BWIFIPROB860M-B_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-BWIFIPROB860M-B_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-BWIFIPROB860M-B_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-BWIFIPROB860M-B_English.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-BWIFIPROB860M-B_English.pdf>) |

## PRO B860M-C EX · lga1851-000117

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-CEX_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-CEX_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-CEX_English.pdf>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。后置 Type-C 另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-CEX_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-CEX_English.pdf>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-CEX_English.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-CEX_English.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-CEX_English.pdf>) |
| 无线网络 | 空白 | `NONE` | 厂商接口清单未列无线模块、天线或 Key E 插槽。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-CEX_English.pdf>) |

## PRO B860M-S · lga1851-000118

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-E_PROB860M-S_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-E_PROB860M-S_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-E_PROB860M-S_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-E_PROB860M-S_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-E_PROB860M-S_English.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-E_PROB860M-S_English.pdf>) |
| 无线网络 | 空白 | `NONE` | 厂商接口清单未列无线模块、天线或 Key E 插槽。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-E_PROB860M-S_English.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-E_PROB860M-S_English.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-E_PROB860M-S_English.pdf>) |

## PRO B860M-E · lga1851-000119

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-E_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-E_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-E_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-E_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-E_English.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-E_English.pdf>) |
| 无线网络 | 空白 | `NONE` | 厂商接口清单未列无线模块、天线或 Key E 插槽。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-E_English.pdf>) |
| M.2 散热片覆盖 | 空白 | `M.2 Shield Frozr` | 散热规格明确列出 M.2 Shield Frozr。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-E_English.pdf>) |

## PRO B860M-X · lga1851-000120

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-X_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-X_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-X_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-X_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-X_English.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-X_English.pdf>) |
| 无线网络 | 空白 | `NONE` | 厂商接口清单未列无线模块、天线或 Key E 插槽。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROB860M-X_English.pdf>) |

## PRO H810M-E · lga1851-000121

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-E_PROB860M-S_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-E_PROB860M-S_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-E_PROB860M-S_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-E_PROB860M-S_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-E_PROB860M-S_English.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-E_PROB860M-S_English.pdf>) |
| 无线网络 | 空白 | `NONE` | 厂商接口清单未列无线模块、天线或 Key E 插槽。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-E_PROB860M-S_English.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-E_PROB860M-S_English.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-E_PROB860M-S_English.pdf>) |

## H810M GAMING WIFI6E · lga1851-000122

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/H810MGAMINGWIFI6E_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/H810MGAMINGWIFI6E_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/H810MGAMINGWIFI6E_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/H810MGAMINGWIFI6E_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/H810MGAMINGWIFI6E_English.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/H810MGAMINGWIFI6E_English.pdf>) |

## PRO H810M-B WIFI6E · lga1851-000123

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-B_PROH810M-BWIFI6E_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-B_PROH810M-BWIFI6E_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-B_PROH810M-BWIFI6E_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-B_PROH810M-BWIFI6E_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-B_PROH810M-BWIFI6E_English.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-B_PROH810M-BWIFI6E_English.pdf>) |

## PRO H810M-B · lga1851-000124

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-B_PROH810M-BWIFI6E_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-B_PROH810M-BWIFI6E_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-B_PROH810M-BWIFI6E_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-B_PROH810M-BWIFI6E_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-B_PROH810M-BWIFI6E_English.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-B_PROH810M-BWIFI6E_English.pdf>) |
| 无线网络 | 空白 | `NONE` | 共用手册将本型号列为非无线版，未列预留的无线网卡插槽。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-B_PROH810M-BWIFI6E_English.pdf>) |

## PRO H810M-C EX · lga1851-000125

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-CEX_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-CEX_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-CEX_English.pdf>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。后置 Type-C 另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-CEX_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-CEX_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-CEX_English.pdf>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-CEX_English.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-CEX_English.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-CEX_English.pdf>) |
| 无线网络 | 空白 | `NONE` | 厂商接口清单未列无线模块、天线或 Key E 插槽。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810M-CEX_English.pdf>) |

## PRO H810I WIFI · lga1851-000126

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810IWIFI_English.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810IWIFI_English.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810IWIFI_English.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810IWIFI_English.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810IWIFI_English.pdf>) |
| Flash BIOS | 空白 | `X` | 手册所列 M-FLASH 需进入 BIOS 操作，未列独立刷写按钮。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810IWIFI_English.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810IWIFI_English.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://download-2.msi.com/archive/mnu_exe/mb/PROH810IWIFI_English.pdf>) |

## MS-CF20 · lga1851-000127

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 3.5 mm 音频接口数 | 空白 | `2x` | 后置标注分别列出 Line-out 和 Mic-in。[依据](<https://download-2.msi.com/archive/mnu_exe/ipc/MS-CF20_datasheet.pdf>) |
| 风扇接针 | 空白 | `4x` | 厂商框图中逐个列出 CPU 和系统风扇接头。[依据](<https://download-2.msi.com/archive/mnu_exe/ipc/MS-CF20_datasheet.pdf>) |
| USB 2.0 9-pin 接针 | 空白 | `1x` | 框图列出 USB2.0 双口 Header 2x5，另一个内置 Type-A 不计入接针。[依据](<https://download-2.msi.com/archive/mnu_exe/ipc/MS-CF20_datasheet.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/ipc/MS-CF20_datasheet.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/ipc/MS-CF20_datasheet.pdf>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/ipc/MS-CF20_datasheet.pdf>) |
| 后置 Type-A 5G | 空白 | `0` | 两个 USB 3.2 Gen 1 端口均为内部端口。[依据](<https://download-2.msi.com/archive/mnu_exe/ipc/MS-CF20_datasheet.pdf>) |
| 后置 Type-A 480M | 空白 | `0` | 厂商逐项给出的 USB 2.0 总数与内部端口数相同。[依据](<https://download-2.msi.com/archive/mnu_exe/ipc/MS-CF20_datasheet.pdf>) |

## MS-CF20 V2.0 · lga1851-000128

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 3.5 mm 音频接口数 | 空白 | `2x` | 后置标注分别列出 Line-out 和 Mic-in。[依据](<https://download-2.msi.com/archive/mnu_exe/ipc/MS-CF20_V2.0_datasheet.pdf>) |
| 风扇接针 | 空白 | `4x` | 厂商框图中逐个列出 CPU 和系统风扇接头。[依据](<https://download-2.msi.com/archive/mnu_exe/ipc/MS-CF20_V2.0_datasheet.pdf>) |
| USB 2.0 9-pin 接针 | 空白 | `1x` | 框图列出 USB2.0 双口 Header 2x5，另一个内置 Type-A 不计入接针。[依据](<https://download-2.msi.com/archive/mnu_exe/ipc/MS-CF20_V2.0_datasheet.pdf>) |
| 后置 Type-A 5G | 空白 | `0` | 两个 USB 3.2 Gen 1 端口均为内部端口。[依据](<https://download-2.msi.com/archive/mnu_exe/ipc/MS-CF20_V2.0_datasheet.pdf>) |
| 后置 Type-A 480M | 空白 | `0` | 厂商逐项给出的 USB 2.0 总数与内部端口数相同。[依据](<https://download-2.msi.com/archive/mnu_exe/ipc/MS-CF20_V2.0_datasheet.pdf>) |

## MS-CF23 · lga1851-000129

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 3.5 mm 音频接口数 | 空白 | `2x` | 后置标注分别列出 Line-out 和 Mic-in。[依据](<https://download-2.msi.com/archive/mnu_exe/ipc/MS-CF23_datasheet.pdf>) |
| 风扇接针 | 空白 | `2x` | 厂商框图中逐个列出 CPU 和系统风扇接头。[依据](<https://download-2.msi.com/archive/mnu_exe/ipc/MS-CF23_datasheet.pdf>) |
| 90° SATA 接口 | 空白 | `0x` | 框图将三个 SATA III 接口全部标作垂直连接器。[依据](<https://download-2.msi.com/archive/mnu_exe/ipc/MS-CF23_datasheet.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/ipc/MS-CF23_datasheet.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/ipc/MS-CF23_datasheet.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/ipc/MS-CF23_datasheet.pdf>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download-2.msi.com/archive/mnu_exe/ipc/MS-CF23_datasheet.pdf>) |
| USB 2.0 9-pin 接针 | 空白 | `2x` | 框图中内部 USB 2.0 的 5/6 和 7/8 分别接一个接头。[依据](<https://download-2.msi.com/archive/mnu_exe/ipc/MS-CF23_datasheet.pdf>) |
| 后置 Type-A 480M | 空白 | `0` | 厂商逐项给出的 USB 2.0 总数与内部端口数相同。[依据](<https://download-2.msi.com/archive/mnu_exe/ipc/MS-CF23_datasheet.pdf>) |

## B860 DS3H WIFI6E (Rev. 1.0) · lga1851-000131

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860-ds3h_1003_e.pdf?v=2c8698e390dfa83f5b63237a0b47886d>) |

## B860 DS3H WIFI6E (Rev. 1.3) · lga1851-000132

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860-ds3h-wifi6e_1303_e.pdf?v=2d5c7613ddb942b327178443221a8128>) |

## B860 DS3H (Rev. 1.0) · lga1851-000133

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860-ds3h_1003_e.pdf?v=2c8698e390dfa83f5b63237a0b47886d>) |

## B860 DS3H (Rev. 1.1) · lga1851-000134

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860-ds3h-wifi6e_1303_e.pdf?v=2d5c7613ddb942b327178443221a8128>) |

## B860 EAGLE WIFI6E · lga1851-000135

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860-eagle-wifi6e_1007_e.pdf?v=56ec06bbadfd9e3a4718177407061725>) |

## B860M C · lga1851-000141

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-c_1001_e.pdf?v=8fa6feacfca161281bc5a6ccc7da006b>) |

## B860M D · lga1851-000142

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 英文手册 | 空白 | `https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d-h_1002_e.pdf` | 厂商手册正文列出本型号。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d-h_1002_e.pdf>) |
| Flash BIOS | 空白 | `无 Q-Flash Plus 按钮` | 手册仅列 Q-Flash 工具，未列 Q-Flash Plus 按钮。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d-h_1002_e.pdf>) |
| 简体中文手册 | `简体中文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d-h_1002_sc.pdf?v=a0c63f5ff0a4a4fd701d8a28b0cee311>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## B860M D3HP (Rev. 1.0) · lga1851-000143

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d3hp_1001_e.pdf?v=cfbdfc8c886cef9f8117b3570b8f0bef>) |
| Flash BIOS | 空白 | `无 Q-Flash Plus 按钮` | 手册仅列 Q-Flash 工具，未列 Q-Flash Plus 按钮。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d3hp_1001_e.pdf?v=cfbdfc8c886cef9f8117b3570b8f0bef>) |

## B860M D3HP (Rev. 1.1) · lga1851-000144

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d3hp_1103_e.pdf?v=f4f71d24679f03034094e267fc2af9d2>) |
| Flash BIOS | 空白 | `无 Q-Flash Plus 按钮` | 手册仅列 Q-Flash 工具，未列 Q-Flash Plus 按钮。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d3hp_1103_e.pdf?v=f4f71d24679f03034094e267fc2af9d2>) |

## B860M D3W · lga1851-000145

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 英文手册 | 空白 | `https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d3w_1003_e.pdf` | 厂商手册正文列出本型号。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d3w_1003_e.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d3w_1003_e.pdf>) |
| Flash BIOS | 空白 | `无 Q-Flash Plus 按钮` | 手册仅列 Q-Flash 工具，未列 Q-Flash Plus 按钮。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d3w_1003_e.pdf>) |

## B860M DS3H WIFI6E (Rev. 1.x) · lga1851-000146

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 英文手册 | 空白 | `https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf` | 厂商手册正文列出本型号。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf>) |
| 简体中文手册 | `简体中文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_sc.pdf?v=ad54ce7d7e0016a26beb4f4c9396c78b>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## B860M DS3H WIFI6E (Rev. 2.0) · lga1851-000147

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf>) |
| 英文手册 | `英文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf?v=bb4a374ef252d3d069f4a793a65aba50>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## B860M DS3H WIFI6E (Rev. 2.2) · lga1851-000148

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf>) |
| 英文手册 | `英文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf?v=bb4a374ef252d3d069f4a793a65aba50>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## B860M DS3H (Rev. 1.0) · lga1851-000149

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf>) |
| 简体中文手册 | `简体中文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_sc.pdf?v=ad54ce7d7e0016a26beb4f4c9396c78b>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## B860M DS3H (Rev. 2.0) · lga1851-000150

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf>) |
| 英文手册 | `英文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf?v=bb4a374ef252d3d069f4a793a65aba50>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## B860M DS3H (Rev. 2.2) · lga1851-000151

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf>) |
| 英文手册 | `英文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf?v=bb4a374ef252d3d069f4a793a65aba50>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## B860M EAGLE PLUS WIFI6E (Rev. 1.x) · lga1851-000154

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 英文手册 | 空白 | `https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf` | 厂商手册正文列出本型号。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf>) |
| 简体中文手册 | `简体中文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_sc.pdf?v=ad54ce7d7e0016a26beb4f4c9396c78b>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## B860M EAGLE PLUS WIFI6E (Rev. 2.0) · lga1851-000155

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf>) |
| 英文手册 | `英文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-eagle-plus-ds3h-wf6e_2304_e.pdf?v=bb4a374ef252d3d069f4a793a65aba50>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## B860M EAGLE V2 · lga1851-000156

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_e.pdf>) |
| 英文手册 | `英文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_e.pdf?v=a5afefab18fa0e5b9d28c3be52e6128f>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |
| 简体中文手册 | `简体中文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_sc.pdf?v=a577eb7a8190bf033004e337fe037c5a>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## B860M EAGLE WIFI6 V2 · lga1851-000157

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_e.pdf>) |
| 英文手册 | `英文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_e.pdf?v=a5afefab18fa0e5b9d28c3be52e6128f>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |
| 简体中文手册 | `简体中文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_sc.pdf?v=a577eb7a8190bf033004e337fe037c5a>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## B860M EAGLE WIFI6 · lga1851-000158

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_e.pdf>) |
| 英文手册 | `英文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_e.pdf?v=a5afefab18fa0e5b9d28c3be52e6128f>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |
| 简体中文手册 | `简体中文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_sc.pdf?v=a577eb7a8190bf033004e337fe037c5a>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## B860M EAGLE · lga1851-000159

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_e.pdf>) |
| 英文手册 | `英文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_e.pdf?v=a5afefab18fa0e5b9d28c3be52e6128f>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |
| 简体中文手册 | `简体中文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_sc.pdf?v=a577eb7a8190bf033004e337fe037c5a>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## B860M GAMING WIFI6 · lga1851-000160

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_e.pdf>) |
| 英文手册 | `英文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_e.pdf?v=a5afefab18fa0e5b9d28c3be52e6128f>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |
| 简体中文手册 | `简体中文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-eagle_1005_sc.pdf?v=a577eb7a8190bf033004e337fe037c5a>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## B860M GAMING X WIFI6E (Rev. 2.0) · lga1851-000162

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 英文手册 | 空白 | `https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-x_1001_e.pdf?v=802a327c6d7e513d7ecb6b82a4daa4f1` | 厂商手册正文列出本型号。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-x_1001_e.pdf?v=802a327c6d7e513d7ecb6b82a4daa4f1>) |
| 简体中文手册 | 空白 | `https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-x_1001_sc.pdf?v=c707ef7964f6b023f1cce6207486aefe` | 厂商手册正文列出本型号。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-gaming-x_1001_sc.pdf?v=c707ef7964f6b023f1cce6207486aefe>) |

## B860M H · lga1851-000165

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 英文手册 | 空白 | `https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d-h_1002_e.pdf` | 厂商手册正文列出本型号。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d-h_1002_e.pdf>) |
| Flash BIOS | 空白 | `无 Q-Flash Plus 按钮` | 手册仅列 Q-Flash 工具，未列 Q-Flash Plus 按钮。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d-h_1002_e.pdf>) |
| 简体中文手册 | `简体中文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-d-h_1002_sc.pdf?v=a0c63f5ff0a4a4fd701d8a28b0cee311>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## H810M D2HX SI GEN5 · lga1851-000169

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Flash BIOS | 空白 | `无 Q-Flash Plus 按钮` | 手册仅列 Q-Flash 工具，未列 Q-Flash Plus 按钮。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-d2hx-si-gen5_1002_e.pdf>) |
| 英文手册 | `英文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-d2hx-si-gen5_1002_e.pdf?v=0b45c6769a208a8f35df6ddd29546d13>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |
| 简体中文手册 | `简体中文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-d2hx-si-gen5_1002_sc.pdf?v=b3464f190fd4b36b7a4a0703b711aa65>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## H810M GAMING WIFI6 GEN5 · lga1851-000170

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-gaming-wifi6-gen5_1003_e.pdf?v=f4eff092cfea204fed55accfcf400793>) |
| Flash BIOS | 空白 | `无 Q-Flash Plus 按钮` | 手册仅列 Q-Flash 工具，未列 Q-Flash Plus 按钮。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-gaming-wifi6-gen5_1003_e.pdf?v=f4eff092cfea204fed55accfcf400793>) |

## H810M GAMING WIFI6 · lga1851-000171

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-gaming-wf6_1003_e.pdf?v=766a43e42994a2e174a4324c64290ecb>) |
| Flash BIOS | 空白 | `无 Q-Flash Plus 按钮` | 手册仅列 Q-Flash 工具，未列 Q-Flash Plus 按钮。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-gaming-wf6_1003_e.pdf?v=766a43e42994a2e174a4324c64290ecb>) |
| 简体中文手册 | `简体中文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-gaming-wf6_1003_sc.pdf?v=4be667880e76c077eeb748d4acfb7668>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## H810M H GEN5 · lga1851-000172

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-s2h-h-gen5_1002_e.pdf?v=454204e9a13e0abde5497f67c59de09d>) |
| Flash BIOS | 空白 | `无 Q-Flash Plus 按钮` | 手册仅列 Q-Flash 工具，未列 Q-Flash Plus 按钮。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-s2h-h-gen5_1002_e.pdf?v=454204e9a13e0abde5497f67c59de09d>) |

## H810M H (Rev. 1.0) · lga1851-000173

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-s2h-h_1002_e.pdf?v=787f46d363135ff773cd96e499820050>) |
| Flash BIOS | 空白 | `无 Q-Flash Plus 按钮` | 手册仅列 Q-Flash 工具，未列 Q-Flash Plus 按钮。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-s2h-h_1002_e.pdf?v=787f46d363135ff773cd96e499820050>) |

## H810M H (Rev. 1.1) · lga1851-000174

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-s2h-h_1102_e.pdf?v=d670eebf59fdad782aa6859dbe31e78c>) |
| Flash BIOS | 空白 | `无 Q-Flash Plus 按钮` | 手册仅列 Q-Flash 工具，未列 Q-Flash Plus 按钮。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-s2h-h_1102_e.pdf?v=d670eebf59fdad782aa6859dbe31e78c>) |

## H810M K GEN5 · lga1851-000175

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Flash BIOS | 空白 | `无 Q-Flash Plus 按钮` | 手册仅列 Q-Flash 工具，未列 Q-Flash Plus 按钮。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-k-gen5_1002_e.pdf?v=8acc55e7c7977fbd8aa2ff048cebfc9e>) |

## H810M K · lga1851-000176

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Flash BIOS | 空白 | `无 Q-Flash Plus 按钮` | 手册仅列 Q-Flash 工具，未列 Q-Flash Plus 按钮。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-k_1004_e.pdf?v=6898a87ffb93b59915d00e439a71727d>) |

## H810M S2H GEN5 · lga1851-000177

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-s2h-h-gen5_1002_e.pdf?v=454204e9a13e0abde5497f67c59de09d>) |
| Flash BIOS | 空白 | `无 Q-Flash Plus 按钮` | 手册仅列 Q-Flash 工具，未列 Q-Flash Plus 按钮。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-s2h-h-gen5_1002_e.pdf?v=454204e9a13e0abde5497f67c59de09d>) |

## H810M S2H (Rev. 1.0) · lga1851-000178

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-s2h-h_1002_e.pdf?v=787f46d363135ff773cd96e499820050>) |
| Flash BIOS | 空白 | `无 Q-Flash Plus 按钮` | 手册仅列 Q-Flash 工具，未列 Q-Flash Plus 按钮。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-s2h-h_1002_e.pdf?v=787f46d363135ff773cd96e499820050>) |

## H810M S2H (Rev. 1.1) · lga1851-000179

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-s2h-h_1102_e.pdf?v=d670eebf59fdad782aa6859dbe31e78c>) |
| Flash BIOS | 空白 | `无 Q-Flash Plus 按钮` | 手册仅列 Q-Flash 工具，未列 Q-Flash Plus 按钮。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_h810m-s2h-h_1102_e.pdf?v=d670eebf59fdad782aa6859dbe31e78c>) |

## Z890 AORUS ELITE DUO X · lga1851-000183

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 诊断灯与数码显示 | 空白 | `CPU / DRAM / VGA / BOOT 状态灯` | 手册列出 CPU、内存、显卡及启动状态指示灯。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-elite-duo-x_1001_260310_e.pdf?v=edae4dc580305668b653c2d9163abfe1>) |

## Z890 AORUS ELITE WIFI7 PLUS · lga1851-000185

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 英文手册 | 空白 | `https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-elite-wifi7-plus_1002_e.pdf` | 厂商手册正文列出本型号。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-elite-wifi7-plus_1002_e.pdf>) |
| 简体中文手册 | 空白 | `https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-elite-wifi7-plus_1002_sc.pdf` | 厂商手册正文列出本型号。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-elite-wifi7-plus_1002_sc.pdf>) |
| 诊断灯与数码显示 | 空白 | `CPU / DRAM / VGA / BOOT 状态灯` | 手册列出 CPU、内存、显卡及启动状态指示灯。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-elite-wifi7-plus_1002_e.pdf>) |

## Z890 AORUS TACHYON DUO X ICE · lga1851-000191

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 简体中文手册 | 空白 | `https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-tachyon-ice_1003_sc.pdf` | 厂商手册正文列出本型号。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-tachyon-ice_1003_sc.pdf>) |
| 诊断灯与数码显示 | 空白 | `CPU / DRAM / VGA / BOOT 状态灯` | 手册列出 CPU、内存、显卡和系统启动的状态指示灯。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-tachyon-ice_1003_e.pdf>) |

## Z890 AORUS TACHYON ICE · lga1851-000192

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 简体中文手册 | 空白 | `https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-tachyon-ice_1003_sc.pdf` | 厂商手册正文列出本型号。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-tachyon-ice_1003_sc.pdf>) |
| 诊断灯与数码显示 | 空白 | `CPU / DRAM / VGA / BOOT 状态灯` | 手册列出 CPU、内存、显卡和系统启动的状态指示灯。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-tachyon-ice_1003_e.pdf>) |

## Z890 AORUS XTREME AI TOP · lga1851-000193

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 诊断灯与数码显示 | 空白 | `Debug LED` | 手册在 DB_PORT 处标注了 Debug LED 故障代码说明。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-xtreme-ai-top_104_e.pdf?v=436b93c516fb9ae3e764f1a1727d6666>) |
| I/O 与音频区装甲 | 空白 | `后置 I/O 装甲（带 LCD 面板）` | 手册提示避免按压后置 I/O 装甲上的 LCD 面板。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-xtreme-ai-top_104_e.pdf?v=436b93c516fb9ae3e764f1a1727d6666>) |

## Z890 D PLUS · lga1851-000194

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890-d-plus_1002_e.pdf>) |
| 诊断灯与数码显示 | 空白 | `CPU / DRAM / VGA / BOOT 状态灯` | 手册列出 CPU、内存、显卡及启动状态指示灯。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890-d-plus_1002_e.pdf>) |

## Z890 EAGLE PLUS · lga1851-000195

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 诊断灯与数码显示 | 空白 | `CPU / DRAM / VGA / BOOT 状态灯` | 手册列出 CPU、内存、显卡及启动状态指示灯。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890-eagle-p-series_1003_e.pdf?v=2fac5182adf420276644b3c06bd549d1>) |

## Z890 EAGLE WIFI7 PLUS · lga1851-000196

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 诊断灯与数码显示 | 空白 | `CPU / DRAM / VGA / BOOT 状态灯` | 手册列出 CPU、内存、显卡及启动状态指示灯。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890-eagle-p-series_1003_e.pdf?v=2fac5182adf420276644b3c06bd549d1>) |

## Z890M FORCE DUO X WIFI7 · lga1851-000208

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 诊断灯与数码显示 | 空白 | `CPU / DRAM / VGA / BOOT 状态灯` | 手册列出 CPU、内存、显卡及启动状态指示灯。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890m-f-d-x-w7_1001_e.pdf?v=6aeadd0a1d7057966f51cb176ca53e89>) |

## Z890M GAMING X · lga1851-000209

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890m-gaming-x_1003_e.pdf>) |
| 英文手册 | `英文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890m-gaming-x_1003_e.pdf?v=88993b7bdac005d7463f9be234c0fe7e>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |
| 简体中文手册 | `简体中文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890m-gaming-x_1003_sc.pdf?v=3e17d624822219df7e92aa0ffd2e0e69>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## Z890 Taichi AQUA · lga1851-000210

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 简体中文手册 | 空白 | `https://download.asrock.com/Manual/Z890%20Taichi%20AQUA_CN.pdf` | 厂商手册正文列出本型号。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20AQUA_CN.pdf>) |
| 90° SATA 接口 | 空白 | `4x` | 手册板载接口章节逐一列出四个直角 SATA3 接口及其编号。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20AQUA_CN.pdf>) |
| 19-pin 接针是否转向 90° | 空白 | `1 个侧向接针` | 手册将两个 19 针 USB 3.2 Gen1 接针分别标为直角与垂直。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20AQUA_CN.pdf>) |
| M.2 散热片覆盖 | 空白 | `M2_1 配散热器` | 手册列出 M2_1 的散热器安装步骤。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20AQUA_CN.pdf>) |
| 供电散热 | 空白 | `可拆卸 VRM 水冷头` | 厂商介绍了可拆卸的 VRM 和 M.2 水冷头。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Taichi%20AQUA/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20AQUA_CN.pdf>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20AQUA_CN.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20AQUA_CN.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20AQUA_CN.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20AQUA_CN.pdf>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20AQUA_CN.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20AQUA_CN.pdf>) |
| HDMI 输出 | 空白 | `0` | 后置接口清单未列独立 HDMI 端口。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20AQUA_CN.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。后置雷电端口另计。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20AQUA_CN.pdf>) |
| 前置 Type-C 接针 | 空白 | `2× 20 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20AQUA_CN.pdf>) |

## Z890 Taichi OCF · lga1851-000211

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 90° SATA 接口 | 空白 | `4x` | 手册板载接口章节逐一列出四个直角 SATA3 接口及其编号。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20OCF_CN.pdf>) |
| 19-pin 接针是否转向 90° | 空白 | `1 个侧向接针` | 手册将两个 19 针 USB 3.2 Gen1 接针分别标为直角与垂直。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20OCF_CN.pdf>) |
| M.2 散热片覆盖 | 空白 | `配 M.2 散热器` | SSD 安装说明列明散热器拆卸，未推算覆盖数。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20OCF_CN.pdf>) |
| BIOS 数量 | 空白 | `2x` | 厂商资料列明 BIOS 数量。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20OCF_CN.pdf>) |
| 非原生 SATA 接口 | 空白 | `4x ASMedia ASM1061` | 存储规格明确将四口列在第三方控制器下，手册方框图同样标为四口。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20OCF_CN.pdf>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20OCF_CN.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20OCF_CN.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20OCF_CN.pdf>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20OCF_CN.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20OCF_CN.pdf>) |
| HDMI 输出 | 空白 | `0` | 后置接口清单未列独立 HDMI 端口。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20OCF_CN.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20OCF_CN.pdf>) |

## Z890 Taichi · lga1851-000212

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 90° SATA 接口 | 空白 | `4x` | 手册板载接口章节逐一列出四个直角 SATA3 接口及其编号。[依据](<https://download.asrock.com/Manual/Z890%20Taichi_CN.pdf>) |
| 19-pin 接针是否转向 90° | 空白 | `1 个侧向接针` | 手册将两个 19 针 USB 3.2 Gen1 接针分别标为直角与垂直。[依据](<https://download.asrock.com/Manual/Z890%20Taichi_CN.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Taichi/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Taichi/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Taichi/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Taichi/index.asp>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Taichi/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Taichi/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。后置雷电端口另计。[依据](<https://download.asrock.com/Manual/Z890%20Taichi_CN.pdf>) |
| M.2 散热片覆盖 | 空白 | `XXL M.2 Heatsink` | 厂商明确列出 M.2 散热片，仅记录所列规格。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Taichi/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Taichi/index.asp>) |

## Z890 Taichi Lite · lga1851-000213

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 90° SATA 接口 | 空白 | `4x` | 手册板载接口章节逐一列出四个直角 SATA3 接口及其编号。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20Lite_CN.pdf>) |
| 19-pin 接针是否转向 90° | 空白 | `1 个侧向接针` | 手册将两个 19 针 USB 3.2 Gen1 接针分别标为直角与垂直。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20Lite_CN.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Taichi%20Lite/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Taichi%20Lite/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Taichi%20Lite/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Taichi%20Lite/index.asp>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Taichi%20Lite/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Taichi%20Lite/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。后置雷电端口另计。[依据](<https://download.asrock.com/Manual/Z890%20Taichi%20Lite_CN.pdf>) |
| M.2 散热片覆盖 | 空白 | `XXL M.2 Heatsink` | 厂商明确列出 M.2 散热片，仅记录所列规格。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Taichi%20Lite/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Taichi%20Lite/index.asp>) |

## Z890 Steel Legend WiFi · lga1851-000214

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 90° SATA 接口 | 空白 | `4x` | 手册板载接口章节逐一列出四个直角 SATA3 接口及其编号。[依据](<https://download.asrock.com/Manual/Z890%20Steel%20Legend%20WiFi_CN.pdf>) |
| 19-pin 接针是否转向 90° | 空白 | `1 个侧向接针` | 手册将两个 19 针 USB 3.2 Gen1 接针分别标为直角与垂直。[依据](<https://download.asrock.com/Manual/Z890%20Steel%20Legend%20WiFi_CN.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Steel%20Legend%20WiFi/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Steel%20Legend%20WiFi/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Steel%20Legend%20WiFi/index.asp>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Steel%20Legend%20WiFi/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Steel%20Legend%20WiFi/index.asp>) |
| 无线网络 | `Wi-Fi 6E` | `Wi-Fi 7` | 厂商中国站及简体中文手册第 1.2 节均注明支持 Wi-Fi 7。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Steel%20Legend%20WiFi/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。后置雷电端口另计。[依据](<https://download.asrock.com/Manual/Z890%20Steel%20Legend%20WiFi_CN.pdf>) |
| M.2 散热片覆盖 | 空白 | `XXL M.2 Heatsink` | 厂商明确列出 M.2 散热片，仅记录所列规格。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Steel%20Legend%20WiFi/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Steel%20Legend%20WiFi/index.asp>) |

## Z890 Pro RS WiFi White · lga1851-000215

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 90° SATA 接口 | 空白 | `4x` | 手册板载接口章节逐一列出四个直角 SATA3 接口及其编号。[依据](<https://download.asrock.com/Manual/Z890%20Pro%20RS%20WiFi%20White_CN.pdf>) |
| 19-pin 接针是否转向 90° | 空白 | `1 个侧向接针` | 手册将两个 19 针 USB 3.2 Gen1 接针分别标为直角与垂直。[依据](<https://download.asrock.com/Manual/Z890%20Pro%20RS%20WiFi%20White_CN.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro%20RS%20WiFi%20White/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro%20RS%20WiFi%20White/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro%20RS%20WiFi%20White/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/Z890%20Pro%20RS%20WiFi%20White_CN.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。后置雷电端口另计。[依据](<https://download.asrock.com/Manual/Z890%20Pro%20RS%20WiFi%20White_CN.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro%20RS%20WiFi%20White/index.asp>) |
| M.2 散热片覆盖 | 空白 | `XXL M.2 Heatsink` | 厂商明确列出 M.2 散热片，仅记录所列规格。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro%20RS%20WiFi%20White/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro%20RS%20WiFi%20White/index.asp>) |

## Z890 Pro RS WiFi · lga1851-000216

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 90° SATA 接口 | 空白 | `4x` | 手册板载接口章节逐一列出四个直角 SATA3 接口及其编号。[依据](<https://download.asrock.com/Manual/Z890%20Pro%20RS%20WiFi_CN.pdf>) |
| 19-pin 接针是否转向 90° | 空白 | `1 个侧向接针` | 手册将两个 19 针 USB 3.2 Gen1 接针分别标为直角与垂直。[依据](<https://download.asrock.com/Manual/Z890%20Pro%20RS%20WiFi_CN.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro%20RS%20WiFi/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro%20RS%20WiFi/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro%20RS%20WiFi/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/Z890%20Pro%20RS%20WiFi_CN.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。后置雷电端口另计。[依据](<https://download.asrock.com/Manual/Z890%20Pro%20RS%20WiFi_CN.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro%20RS%20WiFi/index.asp>) |
| M.2 散热片覆盖 | 空白 | `XXL M.2 Heatsink` | 厂商明确列出 M.2 散热片，仅记录所列规格。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro%20RS%20WiFi/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro%20RS%20WiFi/index.asp>) |

## Z890 Pro RS · lga1851-000217

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 90° SATA 接口 | 空白 | `4x` | 手册板载接口章节逐一列出四个直角 SATA3 接口及其编号。[依据](<https://download.asrock.com/Manual/Z890%20Pro%20RS_CN.pdf>) |
| 19-pin 接针是否转向 90° | 空白 | `1 个侧向接针` | 手册将两个 19 针 USB 3.2 Gen1 接针分别标为直角与垂直。[依据](<https://download.asrock.com/Manual/Z890%20Pro%20RS_CN.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro%20RS/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro%20RS/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro%20RS/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/Z890%20Pro%20RS_CN.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。后置雷电端口另计。[依据](<https://download.asrock.com/Manual/Z890%20Pro%20RS_CN.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro%20RS/index.asp>) |
| M.2 散热片覆盖 | 空白 | `XXL M.2 Heatsink` | 厂商明确列出 M.2 散热片，仅记录所列规格。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro%20RS/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro%20RS/index.asp>) |

## Z890 Pro-A WiFi · lga1851-000218

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 90° SATA 接口 | 空白 | `4x` | 手册板载接口章节逐一列出四个直角 SATA3 接口及其编号。[依据](<https://download.asrock.com/Manual/Z890%20Pro-A%20WiFi_CN.pdf>) |
| 19-pin 接针是否转向 90° | 空白 | `1 个侧向接针` | 手册将两个 19 针 USB 3.2 Gen1 接针分别标为直角与垂直。[依据](<https://download.asrock.com/Manual/Z890%20Pro-A%20WiFi_CN.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro-A%20WiFi/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro-A%20WiFi/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro-A%20WiFi/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/Z890%20Pro-A%20WiFi_CN.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。后置雷电端口另计。[依据](<https://download.asrock.com/Manual/Z890%20Pro-A%20WiFi_CN.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro-A%20WiFi/index.asp>) |
| M.2 散热片覆盖 | 空白 | `M.2 Bottom Heatsink` | 厂商明确列出 M.2 散热片，仅记录所列规格。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro-A%20WiFi/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro-A%20WiFi/index.asp>) |

## Z890 Pro-A · lga1851-000219

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro-A/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro-A/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro-A/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/Z890%20Pro-A_TC.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。后置雷电端口另计。[依据](<https://download.asrock.com/Manual/Z890%20Pro-A_TC.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro-A/index.asp>) |
| M.2 散热片覆盖 | 空白 | `M.2 Bottom Heatsink` | 厂商明确列出 M.2 散热片，仅记录所列规格。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro-A/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20Pro-A/index.asp>) |
| 90° SATA 接口 | 空白 | `4x` | 手册逐口列出 SATA3_0 至 SATA3_3，均为直角。[依据](<https://download.asrock.com/Manual/Z890%20Pro-A_TC.pdf>) |
| 19-pin 接针是否转向 90° | 空白 | `1 个侧向接针` | 手册注明 19-pin USB32_4_5 为直角，另一组为垂直。[依据](<https://download.asrock.com/Manual/Z890%20Pro-A_TC.pdf>) |

## Z890 LiveMixer WiFi · lga1851-000221

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20LiveMixer%20WiFi/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20LiveMixer%20WiFi/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20LiveMixer%20WiFi/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20LiveMixer%20WiFi/index.asp>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20LiveMixer%20WiFi/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20LiveMixer%20WiFi/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。后置雷电端口另计。[依据](<https://download.asrock.com/Manual/Z890%20LiveMixer%20WiFi_TC.pdf>) |
| M.2 散热片覆盖 | 空白 | `XXL M.2 Heatsink` | 厂商明确列出 M.2 散热片，仅记录所列规格。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20LiveMixer%20WiFi/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/Z890%20LiveMixer%20WiFi/index.asp>) |
| 90° SATA 接口 | 空白 | `4x` | 手册逐口列出 SATA3_0 至 SATA3_3，均为直角。[依据](<https://download.asrock.com/Manual/Z890%20LiveMixer%20WiFi_TC.pdf>) |

## B860 Steel Legend WiFi · lga1851-000228

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Steel%20Legend%20WiFi/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Steel%20Legend%20WiFi/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Steel%20Legend%20WiFi/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Steel%20Legend%20WiFi/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Steel%20Legend%20WiFi/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。后置雷电端口另计。[依据](<https://download.asrock.com/Manual/B860%20Steel%20Legend%20WiFi_TC.pdf>) |
| M.2 散热片覆盖 | 空白 | `XXL M.2 Heatsink` | 厂商明确列出 M.2 散热片，仅记录所列规格。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Steel%20Legend%20WiFi/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Steel%20Legend%20WiFi/index.asp>) |
| 90° SATA 接口 | 空白 | `4x` | 手册逐口列出 SATA3_0 至 SATA3_3，均为直角。[依据](<https://download.asrock.com/Manual/B860%20Steel%20Legend%20WiFi_TC.pdf>) |
| 19-pin 接针是否转向 90° | 空白 | `1 个侧向接针` | 手册注明 19-pin USB32_8_9 为直角，另一组为垂直。[依据](<https://download.asrock.com/Manual/B860%20Steel%20Legend%20WiFi_TC.pdf>) |

## B860 Pro RS WiFi · lga1851-000229

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro%20RS%20WiFi/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro%20RS%20WiFi/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro%20RS%20WiFi/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro%20RS%20WiFi/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro%20RS%20WiFi/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/B860%20Pro%20RS%20WiFi_TC.pdf>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro%20RS%20WiFi/index.asp>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro%20RS%20WiFi/index.asp>) |
| M.2 散热片覆盖 | 空白 | `M.2 Bottom Heatsink` | 厂商明确列出 M.2 散热片，仅记录所列规格。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro%20RS%20WiFi/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro%20RS%20WiFi/index.asp>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro%20RS%20WiFi/index.asp>) |
| 90° SATA 接口 | 空白 | `4x` | 手册逐口列出 SATA3_0 至 SATA3_3，均为直角。[依据](<https://download.asrock.com/Manual/B860%20Pro%20RS%20WiFi_TC.pdf>) |

## B860 Pro RS · lga1851-000230

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro%20RS/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro%20RS/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro%20RS/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro%20RS/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro%20RS/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/B860%20Pro%20RS_TC.pdf>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro%20RS/index.asp>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro%20RS/index.asp>) |
| M.2 散热片覆盖 | 空白 | `M.2 Bottom Heatsink` | 厂商明确列出 M.2 散热片，仅记录所列规格。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro%20RS/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro%20RS/index.asp>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro%20RS/index.asp>) |
| 90° SATA 接口 | 空白 | `4x` | 手册逐口列出 SATA3_0 至 SATA3_3，均为直角。[依据](<https://download.asrock.com/Manual/B860%20Pro%20RS_TC.pdf>) |

## B860 Pro-A WiFi · lga1851-000231

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro-A%20WiFi/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro-A%20WiFi/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro-A%20WiFi/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro-A%20WiFi/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro-A%20WiFi/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/B860%20Pro-A%20WiFi_TC.pdf>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro-A%20WiFi/index.asp>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro-A%20WiFi/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro-A%20WiFi/index.asp>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro-A%20WiFi/index.asp>) |
| 90° SATA 接口 | 空白 | `4x` | 手册逐口列出 SATA3_0 至 SATA3_3，均为直角。[依据](<https://download.asrock.com/Manual/B860%20Pro-A%20WiFi_TC.pdf>) |
| M.2 散热片覆盖 | 空白 | `M2_1 配散热器` | 手册列出 M2_1 的散热器安装步骤。[依据](<https://download.asrock.com/Manual/B860%20Pro-A%20WiFi_TC.pdf>) |

## B860 Pro-A · lga1851-000232

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro-A/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro-A/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro-A/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro-A/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro-A/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/B860%20Pro-A_TC.pdf>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro-A/index.asp>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro-A/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro-A/index.asp>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Pro-A/index.asp>) |
| 90° SATA 接口 | 空白 | `4x` | 手册逐口列出 SATA3_0 至 SATA3_3，均为直角。[依据](<https://download.asrock.com/Manual/B860%20Pro-A_TC.pdf>) |
| M.2 散热片覆盖 | 空白 | `M2_1 配散热器` | 手册列出 M2_1 的散热器安装步骤。[依据](<https://download.asrock.com/Manual/B860%20Pro-A_TC.pdf>) |

## B860 Challenger WiFi White · lga1851-000233

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Challenger%20WiFi%20White/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Challenger%20WiFi%20White/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Challenger%20WiFi%20White/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Challenger%20WiFi%20White/index.asp>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Challenger%20WiFi%20White/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Challenger%20WiFi%20White/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/B860%20Challenger%20WiFi%20White_TC.pdf>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Challenger%20WiFi%20White/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/B860%20Challenger%20WiFi%20White_TC.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Challenger%20WiFi%20White/index.asp>) |
| M.2 散热片覆盖 | 空白 | `M.2 Heatsink Toolless Design` | 厂商明确列出 M.2 散热片，仅记录所列规格。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Challenger%20WiFi%20White/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Challenger%20WiFi%20White/index.asp>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Challenger%20WiFi%20White/index.asp>) |
| 90° SATA 接口 | 空白 | `4x` | 手册逐口列出 SATA3_0 至 SATA3_3，均为直角。[依据](<https://download.asrock.com/Manual/B860%20Challenger%20WiFi%20White_TC.pdf>) |

## B860 Challenger WiFi · lga1851-000234

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Challenger%20WiFi/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Challenger%20WiFi/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Challenger%20WiFi/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Challenger%20WiFi/index.asp>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Challenger%20WiFi/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Challenger%20WiFi/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/B860%20Challenger%20WiFi_TC.pdf>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Challenger%20WiFi/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/B860%20Challenger%20WiFi_TC.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Challenger%20WiFi/index.asp>) |
| M.2 散热片覆盖 | 空白 | `M.2 Heatsink Toolless Design` | 厂商明确列出 M.2 散热片，仅记录所列规格。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Challenger%20WiFi/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Challenger%20WiFi/index.asp>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Challenger%20WiFi/index.asp>) |
| 90° SATA 接口 | 空白 | `4x` | 手册逐口列出 SATA3_0 至 SATA3_3，均为直角。[依据](<https://download.asrock.com/Manual/B860%20Challenger%20WiFi_TC.pdf>) |

## B860 LiveMixer WiFi · lga1851-000235

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 90° SATA 接口 | 空白 | `4x` | 手册板载接口章节逐一列出四个直角 SATA3 接口及其编号。[依据](<https://download.asrock.com/Manual/B860%20LiveMixer%20WiFi_CN.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20LiveMixer%20WiFi/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20LiveMixer%20WiFi/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20LiveMixer%20WiFi/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20LiveMixer%20WiFi/index.asp>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20LiveMixer%20WiFi/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20LiveMixer%20WiFi/index.asp>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20LiveMixer%20WiFi/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。后置雷电端口另计。[依据](<https://download.asrock.com/Manual/B860%20LiveMixer%20WiFi_CN.pdf>) |
| M.2 散热片覆盖 | 空白 | `XXL M.2 Heatsink` | 厂商明确列出 M.2 散热片，仅记录所列规格。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20LiveMixer%20WiFi/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20LiveMixer%20WiFi/index.asp>) |

## B860 Rock WiFi 7 · lga1851-000236

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Rock%20WiFi%207/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Rock%20WiFi%207/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Rock%20WiFi%207/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Rock%20WiFi%207/index.asp>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Rock%20WiFi%207/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Rock%20WiFi%207/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/B860%20Rock%20WiFi%207_TC.pdf>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Rock%20WiFi%207/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/B860%20Rock%20WiFi%207_TC.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Rock%20WiFi%207/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Rock%20WiFi%207/index.asp>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://download.asrock.com/Manual/B860%20Rock%20WiFi%207_TC.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860%20Rock%20WiFi%207/index.asp>) |
| 90° SATA 接口 | 空白 | `4x` | 手册逐口列出 SATA3_0 至 SATA3_3，均为直角。[依据](<https://download.asrock.com/Manual/B860%20Rock%20WiFi%207_TC.pdf>) |
| M.2 散热片覆盖 | 空白 | `M2_1 配散热器` | 手册列出 M2_1 的散热器安装步骤。[依据](<https://download.asrock.com/Manual/B860%20Rock%20WiFi%207_TC.pdf>) |

## B860M Steel Legend WiFi · lga1851-000238

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Steel%20Legend%20WiFi/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Steel%20Legend%20WiFi/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Steel%20Legend%20WiFi/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Steel%20Legend%20WiFi/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Steel%20Legend%20WiFi/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。后置雷电端口另计。[依据](<https://download.asrock.com/Manual/B860M%20Steel%20Legend%20WiFi_TC.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Steel%20Legend%20WiFi/index.asp>) |
| M.2 散热片覆盖 | 空白 | `XXL M.2 Heatsink` | 厂商明确列出 M.2 散热片，仅记录所列规格。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Steel%20Legend%20WiFi/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Steel%20Legend%20WiFi/index.asp>) |
| 90° SATA 接口 | 空白 | `4x` | 手册逐口列出 SATA3_0 至 SATA3_3，均为直角。[依据](<https://download.asrock.com/Manual/B860M%20Steel%20Legend%20WiFi_TC.pdf>) |

## B860M Pro RS WiFi · lga1851-000239

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro%20RS%20WiFi/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro%20RS%20WiFi/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro%20RS%20WiFi/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro%20RS%20WiFi/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/B860M%20Pro%20RS%20WiFi_TC.pdf>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro%20RS%20WiFi/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/B860M%20Pro%20RS%20WiFi_TC.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro%20RS%20WiFi/index.asp>) |
| M.2 散热片覆盖 | 空白 | `M.2 Bottom Heatsink` | 厂商明确列出 M.2 散热片，仅记录所列规格。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro%20RS%20WiFi/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro%20RS%20WiFi/index.asp>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro%20RS%20WiFi/index.asp>) |
| 90° SATA 接口 | 空白 | `4x` | 手册逐口列出 SATA3_0 至 SATA3_3，均为直角。[依据](<https://download.asrock.com/Manual/B860M%20Pro%20RS%20WiFi_TC.pdf>) |
| 19-pin 接针是否转向 90° | 空白 | `1 个侧向接针` | 手册注明 19-pin USB32_6_7 为直角，另一组为垂直。[依据](<https://download.asrock.com/Manual/B860M%20Pro%20RS%20WiFi_TC.pdf>) |

## B860M Pro RS · lga1851-000240

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro%20RS/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro%20RS/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro%20RS/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro%20RS/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/B860M%20Pro%20RS_TC.pdf>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro%20RS/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/B860M%20Pro%20RS_TC.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro%20RS/index.asp>) |
| M.2 散热片覆盖 | 空白 | `M.2 Bottom Heatsink` | 厂商明确列出 M.2 散热片，仅记录所列规格。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro%20RS/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro%20RS/index.asp>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro%20RS/index.asp>) |
| 90° SATA 接口 | 空白 | `4x` | 手册逐口列出 SATA3_0 至 SATA3_3，均为直角。[依据](<https://download.asrock.com/Manual/B860M%20Pro%20RS_TC.pdf>) |
| 19-pin 接针是否转向 90° | 空白 | `1 个侧向接针` | 手册注明 19-pin USB32_6_7 为直角，另一组为垂直。[依据](<https://download.asrock.com/Manual/B860M%20Pro%20RS_TC.pdf>) |

## B860M Pro-A WiFi · lga1851-000241

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro-A%20WiFi/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro-A%20WiFi/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro-A%20WiFi/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro-A%20WiFi/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/B860M%20Pro-A%20WiFi_TC.pdf>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro-A%20WiFi/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/B860M%20Pro-A%20WiFi_TC.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro-A%20WiFi/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro-A%20WiFi/index.asp>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro-A%20WiFi/index.asp>) |
| 90° SATA 接口 | 空白 | `4x` | 手册逐口列出 SATA3_0 至 SATA3_3，均为直角。[依据](<https://download.asrock.com/Manual/B860M%20Pro-A%20WiFi_TC.pdf>) |
| M.2 散热片覆盖 | 空白 | `M2_1 配散热器` | 手册列出 M2_1 的散热器安装步骤。[依据](<https://download.asrock.com/Manual/B860M%20Pro-A%20WiFi_TC.pdf>) |

## B860M Pro-A · lga1851-000242

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro-A/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro-A/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro-A/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro-A/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/B860M%20Pro-A_TC.pdf>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro-A/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/B860M%20Pro-A_TC.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro-A/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro-A/index.asp>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Pro-A/index.asp>) |
| 90° SATA 接口 | 空白 | `4x` | 手册逐口列出 SATA3_0 至 SATA3_3，均为直角。[依据](<https://download.asrock.com/Manual/B860M%20Pro-A_TC.pdf>) |
| M.2 散热片覆盖 | 空白 | `M2_1 配散热器` | 手册列出 M2_1 的散热器安装步骤。[依据](<https://download.asrock.com/Manual/B860M%20Pro-A_TC.pdf>) |

## B860M Challenger WiFi White · lga1851-000243

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Challenger%20WiFi%20White/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Challenger%20WiFi%20White/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Challenger%20WiFi%20White/index.asp>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Challenger%20WiFi%20White/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Challenger%20WiFi%20White/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/B860M%20Challenger%20WiFi%20White_TC.pdf>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Challenger%20WiFi%20White/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/B860M%20Challenger%20WiFi%20White_TC.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Challenger%20WiFi%20White/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Challenger%20WiFi%20White/index.asp>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://download.asrock.com/Manual/B860M%20Challenger%20WiFi%20White_TC.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Challenger%20WiFi%20White/index.asp>) |
| 90° SATA 接口 | 空白 | `4x` | 手册逐口列出 SATA3_0 至 SATA3_3，均为直角。[依据](<https://download.asrock.com/Manual/B860M%20Challenger%20WiFi%20White_TC.pdf>) |
| M.2 散热片覆盖 | 空白 | `M2_1 配散热器` | 手册列出 M2_1 的散热器安装步骤。[依据](<https://download.asrock.com/Manual/B860M%20Challenger%20WiFi%20White_TC.pdf>) |

## B860M Challenger WiFi · lga1851-000244

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Challenger%20WiFi/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Challenger%20WiFi/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Challenger%20WiFi/index.asp>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Challenger%20WiFi/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Challenger%20WiFi/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/B860M%20Challenger%20WiFi_TC.pdf>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Challenger%20WiFi/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/B860M%20Challenger%20WiFi_TC.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Challenger%20WiFi/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Challenger%20WiFi/index.asp>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://download.asrock.com/Manual/B860M%20Challenger%20WiFi_TC.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Challenger%20WiFi/index.asp>) |
| 90° SATA 接口 | 空白 | `4x` | 手册逐口列出 SATA3_0 至 SATA3_3，均为直角。[依据](<https://download.asrock.com/Manual/B860M%20Challenger%20WiFi_TC.pdf>) |
| M.2 散热片覆盖 | 空白 | `M2_1 配散热器` | 手册列出 M2_1 的散热器安装步骤。[依据](<https://download.asrock.com/Manual/B860M%20Challenger%20WiFi_TC.pdf>) |

## B860M LiveMixer WiFi · lga1851-000245

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20LiveMixer%20WiFi/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20LiveMixer%20WiFi/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20LiveMixer%20WiFi/index.asp>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20LiveMixer%20WiFi/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20LiveMixer%20WiFi/index.asp>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20LiveMixer%20WiFi/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。后置雷电端口另计。[依据](<https://download.asrock.com/Manual/B860M%20LiveMixer%20WiFi_TC.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20LiveMixer%20WiFi/index.asp>) |
| M.2 散热片覆盖 | 空白 | `M.2 Heatsink Toolless Design` | 厂商明确列出 M.2 散热片，仅记录所列规格。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20LiveMixer%20WiFi/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20LiveMixer%20WiFi/index.asp>) |
| 90° SATA 接口 | 空白 | `2x` | 手册将 SATA3_0、SATA3_1 标为垂直，将 SATA3_2、SATA3_3 标为直角。[依据](<https://download.asrock.com/Manual/B860M%20LiveMixer%20WiFi_TC.pdf>) |
| 19-pin 接针是否转向 90° | 空白 | `1 个侧向接针` | 手册注明 19-pin USB32_7_8 为直角，另一组为垂直。[依据](<https://download.asrock.com/Manual/B860M%20LiveMixer%20WiFi_TC.pdf>) |

## B860M-X Gen5 WiFi · lga1851-000247

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X%20Gen5%20WiFi/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X%20Gen5%20WiFi/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X%20Gen5%20WiFi/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/B860M-X%20Gen5%20WiFi_TC.pdf>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X%20Gen5%20WiFi/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/B860M-X%20Gen5%20WiFi_TC.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X%20Gen5%20WiFi/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X%20Gen5%20WiFi/index.asp>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X%20Gen5%20WiFi/index.asp>) |
| 90° SATA 接口 | 空白 | `4x` | 手册逐口列出 SATA3_0 至 SATA3_3，均为直角。[依据](<https://download.asrock.com/Manual/B860M-X%20Gen5%20WiFi_TC.pdf>) |
| M.2 散热片覆盖 | 空白 | `M2_1 配散热器` | 手册列出 M2_1 的散热器安装步骤。[依据](<https://download.asrock.com/Manual/B860M-X%20Gen5%20WiFi_TC.pdf>) |

## B860M-X WiFi · lga1851-000248

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X%20WiFi/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X%20WiFi/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X%20WiFi/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/B860M-X%20WiFi_TC.pdf>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X%20WiFi/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/B860M-X%20WiFi_TC.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X%20WiFi/index.asp>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X%20WiFi/index.asp>) |
| 90° SATA 接口 | 空白 | `4x` | 手册逐口列出 SATA3_0 至 SATA3_3，均为直角。[依据](<https://download.asrock.com/Manual/B860M-X%20WiFi_TC.pdf>) |
| M.2 散热片覆盖 | 空白 | `M2_1 配散热器` | 手册列出 M2_1 的散热器安装步骤。[依据](<https://download.asrock.com/Manual/B860M-X%20WiFi_TC.pdf>) |

## B860M-X Gen5 · lga1851-000249

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X%20Gen5/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X%20Gen5/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X%20Gen5/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/B860M-X%20Gen5_TC.pdf>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X%20Gen5/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/B860M-X%20Gen5_TC.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X%20Gen5/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X%20Gen5/index.asp>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X%20Gen5/index.asp>) |
| 90° SATA 接口 | 空白 | `4x` | 手册逐口列出 SATA3_0 至 SATA3_3，均为直角。[依据](<https://download.asrock.com/Manual/B860M-X%20Gen5_TC.pdf>) |
| M.2 散热片覆盖 | 空白 | `M2_1 配散热器` | 手册列出 M2_1 的散热器安装步骤。[依据](<https://download.asrock.com/Manual/B860M-X%20Gen5_TC.pdf>) |

## B860M-X · lga1851-000250

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 90° SATA 接口 | 空白 | `4x` | 手册板载接口章节逐一列出四个直角 SATA3 接口及其编号。[依据](<https://download.asrock.com/Manual/B860M-X_CN.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/B860M-X_CN.pdf>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/B860M-X_CN.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X/index.asp>) |
| M.2 散热片覆盖 | 空白 | `M2_1 配散热器` | 手册列出 M2_1 的散热器安装步骤。[依据](<https://download.asrock.com/Manual/B860M-X_CN.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-X/index.asp>) |

## B860M Rock WiFi · lga1851-000251

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Rock%20WiFi/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Rock%20WiFi/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Rock%20WiFi/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Rock%20WiFi/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/B860M%20Rock%20WiFi_TC.pdf>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Rock%20WiFi/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/B860M%20Rock%20WiFi_TC.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Rock%20WiFi/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Rock%20WiFi/index.asp>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://download.asrock.com/Manual/B860M%20Rock%20WiFi_TC.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M%20Rock%20WiFi/index.asp>) |
| 90° SATA 接口 | 空白 | `4x` | 手册逐口列出 SATA3_0 至 SATA3_3，均为直角。[依据](<https://download.asrock.com/Manual/B860M%20Rock%20WiFi_TC.pdf>) |
| M.2 散热片覆盖 | 空白 | `M2_1 配散热器` | 手册列出 M2_1 的散热器安装步骤。[依据](<https://download.asrock.com/Manual/B860M%20Rock%20WiFi_TC.pdf>) |

## B860M-H2 · lga1851-000253

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-H2/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-H2/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-H2/index.asp>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-H2/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-H2/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/B860M-H2_TC.pdf>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-H2/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/B860M-H2_TC.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-H2/index.asp>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-H2/index.asp>) |
| 90° SATA 接口 | 空白 | `2x` | 手册将 SATA3_0、SATA3_1 标为垂直，将 SATA3_2、SATA3_3 标为直角。[依据](<https://download.asrock.com/Manual/B860M-H2_TC.pdf>) |

## B860M-HDVP · lga1851-000254

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-HDVP/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-HDVP/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-HDVP/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/B860M-HDVP_TC.pdf>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。后置 Type-C 另计。[依据](<https://download.asrock.com/Manual/B860M-HDVP_TC.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/B860M-HDVP_TC.pdf>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://download.asrock.com/Manual/B860M-HDVP_TC.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://download.asrock.com/Manual/B860M-HDVP_TC.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-HDVP/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-HDVP/index.asp>) |
| 无线网络 | 空白 | `NONE` | 厂商接口清单未列无线模块、天线或 Key E 插槽。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-HDVP/index.asp>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://download.asrock.com/Manual/B860M-HDVP_TC.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-HDVP/index.asp>) |

## B860I WiFi · lga1851-000256

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860I%20WiFi/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860I%20WiFi/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860I%20WiFi/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860I%20WiFi/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860I%20WiFi/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/B860I%20WiFi_TC.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/B860I%20WiFi_TC.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 灯效接针清单只列可寻址接针，未列 12V RGB。[依据](<https://download.asrock.com/Manual/B860I%20WiFi_TC.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860I%20WiFi/index.asp>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://download.asrock.com/Manual/B860I%20WiFi_TC.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860I%20WiFi/index.asp>) |
| 90° SATA 接口 | 空白 | `0x` | 手册将 SATA3_0 至 SATA3_3 全部标为垂直，直角接口数为 0。[依据](<https://download.asrock.com/Manual/B860I%20WiFi_TC.pdf>) |
| M.2 散热片覆盖 | 空白 | `M2_1 配散热器` | 手册列出 M2_1 的散热器安装步骤。[依据](<https://download.asrock.com/Manual/B860I%20WiFi_TC.pdf>) |

## H810M-H · lga1851-000257

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-H/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-H/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-H/index.asp>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-H/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-H/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/H810M-H_TC.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-H/index.asp>) |
| 后置 Type-C | 空白 | `X` | 按后置 Type-C 数量及速率核对。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-H/index.asp>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://download.asrock.com/Manual/H810M-H_TC.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/H810M-H_TC.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-H/index.asp>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://download.asrock.com/Manual/H810M-H_TC.pdf>) |
| 90° SATA 接口 | 空白 | `2x` | 手册将 SATA3_0、SATA3_1 标为垂直，将 SATA3_2、SATA3_3 标为直角。[依据](<https://download.asrock.com/Manual/H810M-H_TC.pdf>) |

## H810M-X Gen5 WiFi · lga1851-000258

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20Gen5%20WiFi/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20Gen5%20WiFi/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20Gen5%20WiFi/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20Gen5%20WiFi/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/H810M-X%20Gen5%20WiFi_TC.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20Gen5%20WiFi/index.asp>) |
| 后置 Type-C | 空白 | `X` | 按后置 Type-C 数量及速率核对。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20Gen5%20WiFi/index.asp>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20Gen5%20WiFi/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/H810M-X%20Gen5%20WiFi_TC.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20Gen5%20WiFi/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20Gen5%20WiFi/index.asp>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://download.asrock.com/Manual/H810M-X%20Gen5%20WiFi_TC.pdf>) |
| 90° SATA 接口 | 空白 | `2x` | 手册将 SATA3_0、SATA3_1 标为垂直，将 SATA3_2、SATA3_3 标为直角。[依据](<https://download.asrock.com/Manual/H810M-X%20Gen5%20WiFi_TC.pdf>) |

## H810M-X Gen5 · lga1851-000259

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20Gen5/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20Gen5/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20Gen5/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20Gen5/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/H810M-X%20Gen5_TC.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20Gen5/index.asp>) |
| 后置 Type-C | 空白 | `X` | 按后置 Type-C 数量及速率核对。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20Gen5/index.asp>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20Gen5/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/H810M-X%20Gen5_TC.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20Gen5/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20Gen5/index.asp>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://download.asrock.com/Manual/H810M-X%20Gen5_TC.pdf>) |
| 90° SATA 接口 | 空白 | `2x` | 手册将 SATA3_0、SATA3_1 标为垂直，将 SATA3_2、SATA3_3 标为直角。[依据](<https://download.asrock.com/Manual/H810M-X%20Gen5_TC.pdf>) |

## H810M-X WiFi · lga1851-000260

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20WiFi/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20WiFi/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20WiFi/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/H810M-X%20WiFi_TC.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20WiFi/index.asp>) |
| 后置 Type-C | 空白 | `X` | 按后置 Type-C 数量及速率核对。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20WiFi/index.asp>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20WiFi/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/H810M-X%20WiFi_TC.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X%20WiFi/index.asp>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://download.asrock.com/Manual/H810M-X%20WiFi_TC.pdf>) |
| 90° SATA 接口 | 空白 | `2x` | 手册将 SATA3_0、SATA3_1 标为垂直，将 SATA3_2、SATA3_3 标为直角。[依据](<https://download.asrock.com/Manual/H810M-X%20WiFi_TC.pdf>) |
| M.2 散热片覆盖 | 空白 | `M2_1 配散热器` | 手册列出 M2_1 的散热器安装步骤。[依据](<https://download.asrock.com/Manual/H810M-X%20WiFi_TC.pdf>) |

## H810M-X · lga1851-000261

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/H810M-X_TC.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X/index.asp>) |
| 后置 Type-C | 空白 | `X` | 按后置 Type-C 数量及速率核对。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X/index.asp>) |
| 前置 Type-C 接针 | 空白 | `5 Gb/s` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/H810M-X_TC.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-X/index.asp>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://download.asrock.com/Manual/H810M-X_TC.pdf>) |
| 90° SATA 接口 | 空白 | `2x` | 手册将 SATA3_0、SATA3_1 标为垂直，将 SATA3_2、SATA3_3 标为直角。[依据](<https://download.asrock.com/Manual/H810M-X_TC.pdf>) |
| M.2 散热片覆盖 | 空白 | `M2_1 配散热器` | 手册列出 M2_1 的散热器安装步骤。[依据](<https://download.asrock.com/Manual/H810M-X_TC.pdf>) |

## H810M-HDVP · lga1851-000262

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-HDVP/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-HDVP/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-HDVP/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/H810M-HDVP_TC.pdf>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。后置 Type-C 另计。[依据](<https://download.asrock.com/Manual/H810M-HDVP_TC.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/H810M-HDVP_TC.pdf>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://download.asrock.com/Manual/H810M-HDVP_TC.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://download.asrock.com/Manual/H810M-HDVP_TC.pdf>) |
| 长槽加固情况 | 空白 | `PCIe 5.0 加固钢槽` | 厂商资料列明长槽加固情况。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-HDVP/index.asp>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-HDVP/index.asp>) |
| 无线网络 | 空白 | `NONE` | 厂商接口清单未列无线模块、天线或 Key E 插槽。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-HDVP/index.asp>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://download.asrock.com/Manual/H810M-HDVP_TC.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-HDVP/index.asp>) |

## H810M-P Gen5 · lga1851-000263

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-P%20Gen5/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-P%20Gen5/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-P%20Gen5/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-P%20Gen5/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrock.com/Manual/H810M-P%20Gen5_TC.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-P%20Gen5/index.asp>) |
| 后置 Type-C | 空白 | `X` | 按后置 Type-C 数量及速率核对。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-P%20Gen5/index.asp>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://download.asrock.com/Manual/H810M-P%20Gen5_TC.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrock.com/Manual/H810M-P%20Gen5_TC.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810M-P%20Gen5/index.asp>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://download.asrock.com/Manual/H810M-P%20Gen5_TC.pdf>) |
| 90° SATA 接口 | 空白 | `2x` | 手册将 SATA3_0、SATA3_1 标为垂直，将 SATA3_2、SATA3_3 标为直角。[依据](<https://download.asrock.com/Manual/H810M-P%20Gen5_TC.pdf>) |

## H810TM-ITX · lga1851-000264

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 长槽各代数量 | 空白 | `X` | 厂商扩展槽清单未列 x16 长槽。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810TM-ITX/index.asp>) |
| 长槽带宽与共享条件 | 空白 | `X` | 厂商扩展槽清单未列 x16 长槽。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810TM-ITX/index.asp>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810TM-ITX/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810TM-ITX/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810TM-ITX/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810TM-ITX/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810TM-ITX/index.asp>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810TM-ITX/index.asp>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810TM-ITX/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810TM-ITX/index.asp>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810TM-ITX/index.asp>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810TM-ITX/index.asp>) |
| Type-C 视频输出 | 空白 | `Thunderbolt 4（可选）` | 官网明确将 Thunderbolt 4 列为可选视频接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/H810TM-ITX/index.asp>) |

## B860M-STX · lga1851-000267

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 长槽各代数量 | 空白 | `X` | 厂商扩展槽清单未列 x16 长槽。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-STX/index.asp>) |
| 长槽带宽与共享条件 | 空白 | `X` | 厂商扩展槽清单未列 x16 长槽。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-STX/index.asp>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-STX/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-STX/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-STX/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-STX/index.asp>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-STX/index.asp>) |
| 3.5 mm 音频接口数 | 空白 | `2x` | 连接器表列耳机和麦克风各一，后置面板未列音频。[依据](<https://www.asrockchina.com.cn/mb/Intel/B860M-STX/index.asp>) |

## Q870TM-ITX/TPM/TB4/DP · lga1851-000268

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 长槽各代数量 | 空白 | `X` | 厂商扩展槽清单未列 x16 长槽。[依据](<https://www.asrockchina.com.cn/mb/Intel/Q870TM-ITXTPMTB4DP/index.asp>) |
| 长槽带宽与共享条件 | 空白 | `X` | 厂商扩展槽清单未列 x16 长槽。[依据](<https://www.asrockchina.com.cn/mb/Intel/Q870TM-ITXTPMTB4DP/index.asp>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Q870TM-ITXTPMTB4DP/index.asp>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Q870TM-ITXTPMTB4DP/index.asp>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Q870TM-ITXTPMTB4DP/index.asp>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.asrockchina.com.cn/mb/Intel/Q870TM-ITXTPMTB4DP/index.asp>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://www.asrockchina.com.cn/mb/Intel/Q870TM-ITXTPMTB4DP/index.asp>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.asrockchina.com.cn/mb/Intel/Q870TM-ITXTPMTB4DP/index.asp>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://www.asrockchina.com.cn/mb/Intel/Q870TM-ITXTPMTB4DP/index.asp>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://www.asrockchina.com.cn/mb/Intel/Q870TM-ITXTPMTB4DP/index.asp>) |

## H810M-T WIFI V20 · lga1851-000270

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=bc755f33-7adb-41bf-bc27-7ea0f30f4e52>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=bc755f33-7adb-41bf-bc27-7ea0f30f4e52>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=bc755f33-7adb-41bf-bc27-7ea0f30f4e52>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=bc755f33-7adb-41bf-bc27-7ea0f30f4e52>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=bc755f33-7adb-41bf-bc27-7ea0f30f4e52>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=bc755f33-7adb-41bf-bc27-7ea0f30f4e52>) |
| 后置 Type-C | 空白 | `X` | 按后置 Type-C 数量及速率核对。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=bc755f33-7adb-41bf-bc27-7ea0f30f4e52>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=bc755f33-7adb-41bf-bc27-7ea0f30f4e52>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=bc755f33-7adb-41bf-bc27-7ea0f30f4e52>) |
| 清除 CMOS | 空白 | `跳线` | 厂商资料列明清除 CMOS 的方法。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=bc755f33-7adb-41bf-bc27-7ea0f30f4e52>) |
| Flash BIOS | 空白 | `X` | 官网接口清单仅列 BIOS 烧录接针，未列更新按钮。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=bc755f33-7adb-41bf-bc27-7ea0f30f4e52>) |

## H810M-T V20 · lga1851-000271

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=3c6a9751-b08f-45b3-8aff-9086b27c3186>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=3c6a9751-b08f-45b3-8aff-9086b27c3186>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=3c6a9751-b08f-45b3-8aff-9086b27c3186>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=3c6a9751-b08f-45b3-8aff-9086b27c3186>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=3c6a9751-b08f-45b3-8aff-9086b27c3186>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=3c6a9751-b08f-45b3-8aff-9086b27c3186>) |
| 后置 Type-C | 空白 | `X` | 按后置 Type-C 数量及速率核对。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=3c6a9751-b08f-45b3-8aff-9086b27c3186>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=3c6a9751-b08f-45b3-8aff-9086b27c3186>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=3c6a9751-b08f-45b3-8aff-9086b27c3186>) |
| 清除 CMOS | 空白 | `跳线` | 厂商资料列明清除 CMOS 的方法。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=3c6a9751-b08f-45b3-8aff-9086b27c3186>) |
| Flash BIOS | 空白 | `X` | 官网接口清单仅列 BIOS 烧录接针，未列更新按钮。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=3c6a9751-b08f-45b3-8aff-9086b27c3186>) |

## BATTLE-AX H810M-A WIFI V20 · lga1851-000272

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=f9dd262a-722c-4f73-b90d-4f5f9e27e081>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=f9dd262a-722c-4f73-b90d-4f5f9e27e081>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=f9dd262a-722c-4f73-b90d-4f5f9e27e081>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=f9dd262a-722c-4f73-b90d-4f5f9e27e081>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=f9dd262a-722c-4f73-b90d-4f5f9e27e081>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=f9dd262a-722c-4f73-b90d-4f5f9e27e081>) |
| 后置 Type-C | 空白 | `X` | 按后置 Type-C 数量及速率核对。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=f9dd262a-722c-4f73-b90d-4f5f9e27e081>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=f9dd262a-722c-4f73-b90d-4f5f9e27e081>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=f9dd262a-722c-4f73-b90d-4f5f9e27e081>) |
| 清除 CMOS | 空白 | `跳线` | 厂商资料列明清除 CMOS 的方法。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=f9dd262a-722c-4f73-b90d-4f5f9e27e081>) |
| Flash BIOS | 空白 | `X` | 官网接口清单仅列 BIOS 烧录接针，未列更新按钮。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=f9dd262a-722c-4f73-b90d-4f5f9e27e081>) |

## iGame Z890 VULCAN W V20（白火神） · lga1851-000273

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ff5981c2-8a53-4f41-9de8-31d39fdb9c7e>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ff5981c2-8a53-4f41-9de8-31d39fdb9c7e>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ff5981c2-8a53-4f41-9de8-31d39fdb9c7e>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ff5981c2-8a53-4f41-9de8-31d39fdb9c7e>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ff5981c2-8a53-4f41-9de8-31d39fdb9c7e>) |

## iGame Z890 VULCAN X V20（火神） · lga1851-000274

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=c6a714f6-0ea9-4e05-bc23-10707575c569>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=c6a714f6-0ea9-4e05-bc23-10707575c569>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=c6a714f6-0ea9-4e05-bc23-10707575c569>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=c6a714f6-0ea9-4e05-bc23-10707575c569>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=c6a714f6-0ea9-4e05-bc23-10707575c569>) |

## iGame Z890M ULTRA W V20 · lga1851-000275

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=d8a557b2-7de4-4fac-af3e-1125457d19d4>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=d8a557b2-7de4-4fac-af3e-1125457d19d4>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=d8a557b2-7de4-4fac-af3e-1125457d19d4>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=d8a557b2-7de4-4fac-af3e-1125457d19d4>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=d8a557b2-7de4-4fac-af3e-1125457d19d4>) |
| 清除 CMOS | 空白 | `板载接针` | 厂商资料列明清除 CMOS 的方法。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=d8a557b2-7de4-4fac-af3e-1125457d19d4>) |

## iGame Z890M ULTRA-Z V20 · lga1851-000276

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=0ac10368-bf8b-47f9-97dd-a6fdc0f40a0b>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=0ac10368-bf8b-47f9-97dd-a6fdc0f40a0b>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=0ac10368-bf8b-47f9-97dd-a6fdc0f40a0b>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=0ac10368-bf8b-47f9-97dd-a6fdc0f40a0b>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=0ac10368-bf8b-47f9-97dd-a6fdc0f40a0b>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=0ac10368-bf8b-47f9-97dd-a6fdc0f40a0b>) |
| 清除 CMOS | 空白 | `板载接针` | 厂商资料列明清除 CMOS 的方法。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=0ac10368-bf8b-47f9-97dd-a6fdc0f40a0b>) |

## iGame Z890 ULTRA-S W V20 · lga1851-000277

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=944d3b1f-cfd5-4427-b860-97f77b95abab>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=944d3b1f-cfd5-4427-b860-97f77b95abab>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=944d3b1f-cfd5-4427-b860-97f77b95abab>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=944d3b1f-cfd5-4427-b860-97f77b95abab>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=944d3b1f-cfd5-4427-b860-97f77b95abab>) |

## iGame Z890 FLOW V20 · lga1851-000278

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=3958a9e0-134e-4b30-af92-d6e16b142c5d>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=3958a9e0-134e-4b30-af92-d6e16b142c5d>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=3958a9e0-134e-4b30-af92-d6e16b142c5d>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=3958a9e0-134e-4b30-af92-d6e16b142c5d>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=3958a9e0-134e-4b30-af92-d6e16b142c5d>) |

## iGame Z890 ULTRA V20 · lga1851-000279

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=166bf5e8-ac56-46b1-9a76-d5546739bfcf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=166bf5e8-ac56-46b1-9a76-d5546739bfcf>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=166bf5e8-ac56-46b1-9a76-d5546739bfcf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=166bf5e8-ac56-46b1-9a76-d5546739bfcf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=166bf5e8-ac56-46b1-9a76-d5546739bfcf>) |

## CVN Z890M GAMING FROZEN V20 · lga1851-000280

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=89e7216a-0c8e-4988-bea3-175f9a915ea0>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=89e7216a-0c8e-4988-bea3-175f9a915ea0>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=89e7216a-0c8e-4988-bea3-175f9a915ea0>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=89e7216a-0c8e-4988-bea3-175f9a915ea0>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=89e7216a-0c8e-4988-bea3-175f9a915ea0>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=89e7216a-0c8e-4988-bea3-175f9a915ea0>) |
| 清除 CMOS | 空白 | `板载接针` | 厂商资料列明清除 CMOS 的方法。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=89e7216a-0c8e-4988-bea3-175f9a915ea0>) |

## CVN Z890 ARK FROZEN V20 · lga1851-000281

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=47656d9a-5880-4b9b-9fee-d0968cd2bd6a>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=47656d9a-5880-4b9b-9fee-d0968cd2bd6a>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=47656d9a-5880-4b9b-9fee-d0968cd2bd6a>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=47656d9a-5880-4b9b-9fee-d0968cd2bd6a>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=47656d9a-5880-4b9b-9fee-d0968cd2bd6a>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=47656d9a-5880-4b9b-9fee-d0968cd2bd6a>) |
| 清除 CMOS | 空白 | `板载按钮` | 厂商资料列明清除 CMOS 的方法。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=47656d9a-5880-4b9b-9fee-d0968cd2bd6a>) |

## BATTLE-AX Z890M-PLUS V20 · lga1851-000282

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=4b872b3a-303d-4f48-a142-754355b294ca>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=4b872b3a-303d-4f48-a142-754355b294ca>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=4b872b3a-303d-4f48-a142-754355b294ca>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=4b872b3a-303d-4f48-a142-754355b294ca>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=4b872b3a-303d-4f48-a142-754355b294ca>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=4b872b3a-303d-4f48-a142-754355b294ca>) |
| 清除 CMOS | 空白 | `板载接针` | 厂商资料列明清除 CMOS 的方法。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=4b872b3a-303d-4f48-a142-754355b294ca>) |
| 无线网络 | 空白 | `OPT · 直立式 M.2 WiFi/BT 插槽` | 产品概览明确预留无线模块扩展位，板载网卡规格仅列有线芯片。[依据](<https://www.colorful.cn/home/product?id=4b872b3a-303d-4f48-a142-754355b294ca&mid=84>) |
| Flash BIOS | 空白 | `X` | 官网接口清单仅列 BIOS 烧录接针，未列更新按钮。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=4b872b3a-303d-4f48-a142-754355b294ca>) |

## 网驰 Z890M-PLUS DELUXE V20 · lga1851-000283

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6027ea5f-a0f7-401c-82a9-de5ccfc090b4>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6027ea5f-a0f7-401c-82a9-de5ccfc090b4>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6027ea5f-a0f7-401c-82a9-de5ccfc090b4>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6027ea5f-a0f7-401c-82a9-de5ccfc090b4>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6027ea5f-a0f7-401c-82a9-de5ccfc090b4>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6027ea5f-a0f7-401c-82a9-de5ccfc090b4>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6027ea5f-a0f7-401c-82a9-de5ccfc090b4>) |
| 清除 CMOS | 空白 | `板载接针` | 厂商资料列明清除 CMOS 的方法。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6027ea5f-a0f7-401c-82a9-de5ccfc090b4>) |
| Flash BIOS | 空白 | `X` | 官网接口清单仅列 BIOS 烧录接针，未列更新按钮。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6027ea5f-a0f7-401c-82a9-de5ccfc090b4>) |

## iGame B860M ULTRA V20 · lga1851-000284

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6464e173-c73a-4169-9b7e-46dbc183000c>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6464e173-c73a-4169-9b7e-46dbc183000c>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6464e173-c73a-4169-9b7e-46dbc183000c>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6464e173-c73a-4169-9b7e-46dbc183000c>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6464e173-c73a-4169-9b7e-46dbc183000c>) |

## CVN B860I GAMING FROZEN V20（登陆舰） · lga1851-000285

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=cf07a437-867c-4166-96ef-a1e6de0edc35>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=cf07a437-867c-4166-96ef-a1e6de0edc35>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=cf07a437-867c-4166-96ef-a1e6de0edc35>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=cf07a437-867c-4166-96ef-a1e6de0edc35>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=cf07a437-867c-4166-96ef-a1e6de0edc35>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=cf07a437-867c-4166-96ef-a1e6de0edc35>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=cf07a437-867c-4166-96ef-a1e6de0edc35>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=cf07a437-867c-4166-96ef-a1e6de0edc35>) |
| Flash BIOS | 空白 | `X` | 官网接口清单仅列 BIOS 烧录接针，未列更新按钮。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=cf07a437-867c-4166-96ef-a1e6de0edc35>) |

## CVN B860M GAMING FROZEN V20（战列舰） · lga1851-000286

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=05ac7336-e8b2-458c-9e7b-8abbabf9de3a>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=05ac7336-e8b2-458c-9e7b-8abbabf9de3a>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=05ac7336-e8b2-458c-9e7b-8abbabf9de3a>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=05ac7336-e8b2-458c-9e7b-8abbabf9de3a>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=05ac7336-e8b2-458c-9e7b-8abbabf9de3a>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=05ac7336-e8b2-458c-9e7b-8abbabf9de3a>) |
| 清除 CMOS | 空白 | `跳线` | 厂商资料列明清除 CMOS 的方法。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=05ac7336-e8b2-458c-9e7b-8abbabf9de3a>) |

## BATTLE-AX B860M-PLUS S WIFI7 V20（超级黑刃） · lga1851-000287

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ce941f8a-f7df-4db6-81b2-a0fdc4b48489>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ce941f8a-f7df-4db6-81b2-a0fdc4b48489>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ce941f8a-f7df-4db6-81b2-a0fdc4b48489>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ce941f8a-f7df-4db6-81b2-a0fdc4b48489>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ce941f8a-f7df-4db6-81b2-a0fdc4b48489>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ce941f8a-f7df-4db6-81b2-a0fdc4b48489>) |
| 清除 CMOS | 空白 | `跳线` | 厂商资料列明清除 CMOS 的方法。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ce941f8a-f7df-4db6-81b2-a0fdc4b48489>) |
| Flash BIOS | 空白 | `X` | 官网接口清单仅列 BIOS 烧录接针，未列更新按钮。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ce941f8a-f7df-4db6-81b2-a0fdc4b48489>) |

## BATTLE-AX B860M-P WIFI V20 · lga1851-000288

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=7d049209-de57-4e51-940c-7b50b51981aa>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=7d049209-de57-4e51-940c-7b50b51981aa>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=7d049209-de57-4e51-940c-7b50b51981aa>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=7d049209-de57-4e51-940c-7b50b51981aa>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=7d049209-de57-4e51-940c-7b50b51981aa>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=7d049209-de57-4e51-940c-7b50b51981aa>) |
| 后置 Type-C | 空白 | `X` | 按后置 Type-C 数量及速率核对。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=7d049209-de57-4e51-940c-7b50b51981aa>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=7d049209-de57-4e51-940c-7b50b51981aa>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=7d049209-de57-4e51-940c-7b50b51981aa>) |
| 清除 CMOS | 空白 | `跳线` | 厂商资料列明清除 CMOS 的方法。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=7d049209-de57-4e51-940c-7b50b51981aa>) |
| Flash BIOS | 空白 | `X` | 官网接口清单仅列 BIOS 烧录接针，未列更新按钮。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=7d049209-de57-4e51-940c-7b50b51981aa>) |

## BATTLE-AX B860M-PLUS V20 · lga1851-000289

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=485b42aa-9591-43f4-8104-951521e26a40>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=485b42aa-9591-43f4-8104-951521e26a40>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=485b42aa-9591-43f4-8104-951521e26a40>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=485b42aa-9591-43f4-8104-951521e26a40>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=485b42aa-9591-43f4-8104-951521e26a40>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=485b42aa-9591-43f4-8104-951521e26a40>) |
| 清除 CMOS | 空白 | `跳线` | 厂商资料列明清除 CMOS 的方法。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=485b42aa-9591-43f4-8104-951521e26a40>) |
| Flash BIOS | 空白 | `X` | 官网接口清单仅列 BIOS 烧录接针，未列更新按钮。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=485b42aa-9591-43f4-8104-951521e26a40>) |

## BATTLE-AX B860M-WHITE WIFI V20（冷钢） · lga1851-000290

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=b0cb60aa-9d98-4873-929a-3d7caf39b4d1>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=b0cb60aa-9d98-4873-929a-3d7caf39b4d1>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=b0cb60aa-9d98-4873-929a-3d7caf39b4d1>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=b0cb60aa-9d98-4873-929a-3d7caf39b4d1>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=b0cb60aa-9d98-4873-929a-3d7caf39b4d1>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=b0cb60aa-9d98-4873-929a-3d7caf39b4d1>) |
| 清除 CMOS | 空白 | `跳线` | 厂商资料列明清除 CMOS 的方法。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=b0cb60aa-9d98-4873-929a-3d7caf39b4d1>) |
| Flash BIOS | 空白 | `X` | 官网接口清单仅列 BIOS 烧录接针，未列更新按钮。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=b0cb60aa-9d98-4873-929a-3d7caf39b4d1>) |

## BATTLE-AX B860M-PLUS WIFI V20（黑刃） · lga1851-000291

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=07814ed6-01c3-43e3-9dc5-4efc37d19ffa>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=07814ed6-01c3-43e3-9dc5-4efc37d19ffa>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=07814ed6-01c3-43e3-9dc5-4efc37d19ffa>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=07814ed6-01c3-43e3-9dc5-4efc37d19ffa>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=07814ed6-01c3-43e3-9dc5-4efc37d19ffa>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=07814ed6-01c3-43e3-9dc5-4efc37d19ffa>) |
| 清除 CMOS | 空白 | `跳线` | 厂商资料列明清除 CMOS 的方法。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=07814ed6-01c3-43e3-9dc5-4efc37d19ffa>) |
| Flash BIOS | 空白 | `X` | 官网接口清单仅列 BIOS 烧录接针，未列更新按钮。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=07814ed6-01c3-43e3-9dc5-4efc37d19ffa>) |

## BATTLE-AX B860M-GHA WIFI V20 · lga1851-000292

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ff1b14ac-379d-4987-b201-aa15b827b704>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ff1b14ac-379d-4987-b201-aa15b827b704>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ff1b14ac-379d-4987-b201-aa15b827b704>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ff1b14ac-379d-4987-b201-aa15b827b704>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ff1b14ac-379d-4987-b201-aa15b827b704>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ff1b14ac-379d-4987-b201-aa15b827b704>) |
| 后置 Type-C | 空白 | `X` | 按后置 Type-C 数量及速率核对。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ff1b14ac-379d-4987-b201-aa15b827b704>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ff1b14ac-379d-4987-b201-aa15b827b704>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ff1b14ac-379d-4987-b201-aa15b827b704>) |
| Flash BIOS | 空白 | `X` | 官网接口清单仅列 BIOS 烧录接针，未列更新按钮。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=ff1b14ac-379d-4987-b201-aa15b827b704>) |

## BATTLE-AX B860M-E WIFI V20 · lga1851-000293

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=225af57c-a7d3-419e-8bf9-2aed26d89bab>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=225af57c-a7d3-419e-8bf9-2aed26d89bab>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=225af57c-a7d3-419e-8bf9-2aed26d89bab>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=225af57c-a7d3-419e-8bf9-2aed26d89bab>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=225af57c-a7d3-419e-8bf9-2aed26d89bab>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=225af57c-a7d3-419e-8bf9-2aed26d89bab>) |
| 后置 Type-C | 空白 | `X` | 按后置 Type-C 数量及速率核对。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=225af57c-a7d3-419e-8bf9-2aed26d89bab>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=225af57c-a7d3-419e-8bf9-2aed26d89bab>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=225af57c-a7d3-419e-8bf9-2aed26d89bab>) |
| Flash BIOS | 空白 | `X` | 官网接口清单仅列 BIOS 烧录接针，未列更新按钮。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=225af57c-a7d3-419e-8bf9-2aed26d89bab>) |

## 网驰 B860M-G DELUXE V20 · lga1851-000294

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6b89d2b4-3515-4873-a876-3e68c0d8473b>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6b89d2b4-3515-4873-a876-3e68c0d8473b>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6b89d2b4-3515-4873-a876-3e68c0d8473b>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6b89d2b4-3515-4873-a876-3e68c0d8473b>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6b89d2b4-3515-4873-a876-3e68c0d8473b>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6b89d2b4-3515-4873-a876-3e68c0d8473b>) |
| 后置 Type-C | 空白 | `X` | 按后置 Type-C 数量及速率核对。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6b89d2b4-3515-4873-a876-3e68c0d8473b>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6b89d2b4-3515-4873-a876-3e68c0d8473b>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6b89d2b4-3515-4873-a876-3e68c0d8473b>) |
| 清除 CMOS | 空白 | `跳线` | 厂商资料列明清除 CMOS 的方法。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6b89d2b4-3515-4873-a876-3e68c0d8473b>) |
| Flash BIOS | 空白 | `X` | 官网接口清单仅列 BIOS 烧录接针，未列更新按钮。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=6b89d2b4-3515-4873-a876-3e68c0d8473b>) |

## 网驰 B860M-G PRO V20 · lga1851-000295

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=469deea7-c814-4475-86fb-95f682a9a032>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=469deea7-c814-4475-86fb-95f682a9a032>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=469deea7-c814-4475-86fb-95f682a9a032>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=469deea7-c814-4475-86fb-95f682a9a032>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=469deea7-c814-4475-86fb-95f682a9a032>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=469deea7-c814-4475-86fb-95f682a9a032>) |
| 后置 Type-C | 空白 | `X` | 按后置 Type-C 数量及速率核对。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=469deea7-c814-4475-86fb-95f682a9a032>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=469deea7-c814-4475-86fb-95f682a9a032>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=469deea7-c814-4475-86fb-95f682a9a032>) |
| 清除 CMOS | 空白 | `跳线` | 厂商资料列明清除 CMOS 的方法。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=469deea7-c814-4475-86fb-95f682a9a032>) |
| Flash BIOS | 空白 | `X` | 官网接口清单仅列 BIOS 烧录接针，未列更新按钮。[依据](<https://www.colorful.cn/Home/GetAttrbuteValue?mid=84&id=469deea7-c814-4475-86fb-95f682a9a032>) |

## MS-iCraft Z890 VERTEX · lga1851-000296

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 清除 CMOS | 空白 | `板载接针` | 全球站列出清除 CMOS 接针。[依据](<https://www.maxsun.com/products/icraft-z890-vertex>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1128/6344.html>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1128/6344.html>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1128/6344.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1128/6344.html>) |
| 后置 USB 汇总 | 空白 | `9A2C` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2024/1128/6344.html>) |
| 后置 Type-C | 空白 | `2× 40G` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2024/1128/6344.html>) |
| 后置 Type-A 10G | 空白 | `9` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2024/1128/6344.html>) |
| 后置 Type-A 5G | 空白 | `0` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2024/1128/6344.html>) |
| 后置 Type-A 480M | 空白 | `0` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2024/1128/6344.html>) |

## MS-iCraft Z890 PACIFIC · lga1851-000297

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 诊断灯与数码显示 | 空白 | `4x 分布式 Debug 灯` | 手册第 10 页列分布式 Debug 灯，第 12 页逐项给出四盏诊断灯。[依据](<https://download.maxsun.com.cn:8443/mb/bios/MS-iCraftZ890Pacific/MS-iCraftZ890Pacific.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://download.maxsun.com.cn:8443/mb/bios/MS-iCraftZ890Pacific/MS-iCraftZ890Pacific.pdf>) |
| Flash BIOS | 空白 | `后置 BIOS_Flash 按钮` | 手册第 10 页将 BIOS_Flash 按钮列在后面板。[依据](<https://download.maxsun.com.cn:8443/mb/bios/MS-iCraftZ890Pacific/MS-iCraftZ890Pacific.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.maxsun.com.cn:8443/mb/bios/MS-iCraftZ890Pacific/MS-iCraftZ890Pacific.pdf>) |
| 清除 CMOS | 空白 | `后置按钮 + 板载接针` | 手册第 10 页分别列后置 CLR_CMOS 快捷按钮及板载重置接针。[依据](<https://download.maxsun.com.cn:8443/mb/bios/MS-iCraftZ890Pacific/MS-iCraftZ890Pacific.pdf>) |
| S/PDIF | 空白 | `后置光纤` | 手册第 11 页明确标注 SPDIF OUT，第 22 页说明光纤接口。[依据](<https://download.maxsun.com.cn:8443/mb/bios/MS-iCraftZ890Pacific/MS-iCraftZ890Pacific.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1010/6292.html>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1010/6292.html>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1010/6292.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1010/6292.html>) |

## MS-iCraft Z890 ARCTIC · lga1851-000298

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1010/6291.html>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1010/6291.html>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1010/6291.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1010/6291.html>) |

## MS-Terminator Z890-A WIFI · lga1851-000299

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1010/6294.html>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1010/6294.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1010/6294.html>) |

## MS-Terminator Z890-A · lga1851-000300

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1010/6293.html>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1010/6293.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1010/6293.html>) |

## MS-eSport Z890M WIFI · lga1851-000301

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1010/6282.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1010/6282.html>) |

## MS-eSport Z890M WIFI ICE · lga1851-000302

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1010/6287.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1010/6287.html>) |

## MS-Challenger Z890M WIFI · lga1851-000304

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1010/6284.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1010/6284.html>) |
| 后置 Type-C | 空白 | `X` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2024/1010/6284.html>) |

## MS-Challenger Z890M · lga1851-000305

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1010/6283.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2024/1010/6283.html>) |
| 后置 Type-C | 空白 | `X` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2024/1010/6283.html>) |

## MS-iCraft B860M CROSS PRO · lga1851-000306

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0212/6404.html>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0212/6404.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0212/6404.html>) |

## MS-iCraft B860M CROSS · lga1851-000307

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0213/6405.html>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0213/6405.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0213/6405.html>) |

## MS-Terminator B860M WIFI · lga1851-000308

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0106/6373.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0106/6373.html>) |

## MS-Terminator B860M · lga1851-000309

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0106/6374.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0106/6374.html>) |

## MS-Terminator B860M-E WIFI · lga1851-000310

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0702/6523.html>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0702/6523.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0702/6523.html>) |
| 后置 Type-C | 空白 | `X` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2025/0702/6523.html>) |
| 前置 Type-C 接针 | 空白 | `1× 20G` | 按厂商所列前置 Type-C 接针的数量和标称速率统计。[依据](<https://www.maxsun.com.cn/2025/0702/6523.html>) |
| USB 19-pin 接针 | 空白 | `1` | 厂商单列板载 USB 清单，按前置接头类型和数量记录。[依据](<https://www.maxsun.com.cn/2025/0702/6523.html>) |
| USB 2.0 9-pin 接针 | 空白 | `1` | 厂商单列板载 USB 清单，按前置接头类型和数量记录。[依据](<https://www.maxsun.com.cn/2025/0702/6523.html>) |

## MS-Terminator B860M-E · lga1851-000311

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0702/6524.html>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0702/6524.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0702/6524.html>) |
| 后置 Type-C | 空白 | `X` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2025/0702/6524.html>) |

## MS-Challenger B860M-F · lga1851-000312

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0818/6555.html>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0818/6555.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0818/6555.html>) |
| 后置 Type-C | 空白 | `X` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2025/0818/6555.html>) |
| USB 19-pin 接针 | 空白 | `1` | 厂商单列板载 USB 清单，按前置接头类型和数量记录。[依据](<https://www.maxsun.com.cn/2025/0818/6555.html>) |
| USB 2.0 9-pin 接针 | 空白 | `1` | 厂商单列板载 USB 清单，按前置接头类型和数量记录。[依据](<https://www.maxsun.com.cn/2025/0818/6555.html>) |

## MS-eSport B860M WIFI ACE · lga1851-000313

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0324/6444.html>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0324/6444.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0324/6444.html>) |
| USB 19-pin 接针 | 空白 | `1` | 厂商单列板载 USB 清单，按前置接头类型和数量记录。[依据](<https://www.maxsun.com.cn/2025/0324/6444.html>) |
| USB 2.0 9-pin 接针 | 空白 | `2` | 厂商单列板载 USB 清单，按前置接头类型和数量记录。[依据](<https://www.maxsun.com.cn/2025/0324/6444.html>) |

## MS-eSport B860M GANK WIFI · lga1851-000314

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0106/6376.html>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0106/6376.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0106/6376.html>) |
| 后置 Type-C | 空白 | `X` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2025/0106/6376.html>) |
| USB 19-pin 接针 | 空白 | `1` | 厂商单列板载 USB 清单，按前置接头类型和数量记录。[依据](<https://www.maxsun.com.cn/2025/0106/6376.html>) |
| USB 2.0 9-pin 接针 | 空白 | `1` | 厂商单列板载 USB 清单，按前置接头类型和数量记录。[依据](<https://www.maxsun.com.cn/2025/0106/6376.html>) |

## MS-eSport B860M SNIPER WIFI · lga1851-000315

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0106/6375.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0106/6375.html>) |
| 后置 USB 汇总 | 空白 | `1x USB4 40G + 4x USB 5G Type-A + 4x USB 2.0 Type-A` | 依厂商后置 USB 清单分项记录，未把未注明形态的 USB4 接口换算为 Type-C。[依据](<https://www.maxsun.com.cn/2025/0106/6375.html>) |
| 后置 Type-A 10G | 空白 | `0` | 依厂商后置 USB 清单分项记录，未把未注明形态的 USB4 接口换算为 Type-C。[依据](<https://www.maxsun.com.cn/2025/0106/6375.html>) |
| 后置 Type-A 5G | 空白 | `4` | 依厂商后置 USB 清单分项记录，未把未注明形态的 USB4 接口换算为 Type-C。[依据](<https://www.maxsun.com.cn/2025/0106/6375.html>) |
| 后置 Type-A 480M | 空白 | `4` | 依厂商后置 USB 清单分项记录，未把未注明形态的 USB4 接口换算为 Type-C。[依据](<https://www.maxsun.com.cn/2025/0106/6375.html>) |
| USB 19-pin 接针 | 空白 | `1` | 厂商单列板载 USB 清单，按前置接头类型和数量记录。[依据](<https://www.maxsun.com.cn/2025/0106/6375.html>) |
| USB 2.0 9-pin 接针 | 空白 | `1` | 厂商单列板载 USB 清单，按前置接头类型和数量记录。[依据](<https://www.maxsun.com.cn/2025/0106/6375.html>) |

## MS-B860M I-CAFE 5G · lga1851-000316

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| DP 输出 | 空白 | `1` | 大陆产品规格“视频接口”明确列出数量。[依据](<https://www.maxsun.com.cn/2025/0415/6463.html>) |
| 后置 Type-C | 空白 | `X` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2025/0415/6463.html>) |

## MS-Challenger B860M-K · lga1851-000317

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| DP 输出 | 空白 | `1` | 大陆产品规格“视频接口”明确列出数量。[依据](<https://www.maxsun.com.cn/2025/0106/6377.html>) |
| HDMI 输出 | 空白 | `1` | 大陆产品规格“视频接口”明确列出数量。[依据](<https://www.maxsun.com.cn/2025/0106/6377.html>) |
| CPU 供电接口 | 空白 | `1×8-pin` | 厂商资料列明 CPU 供电接口。[依据](<https://www.maxsun.com.cn/2025/0106/6377.html>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0106/6377.html>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0106/6377.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0106/6377.html>) |
| 后置 USB 汇总 | 空白 | `6A` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2025/0106/6377.html>) |
| 后置 Type-C | 空白 | `X` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2025/0106/6377.html>) |
| 后置 Type-A 10G | 空白 | `0` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2025/0106/6377.html>) |
| 后置 Type-A 5G | 空白 | `4` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2025/0106/6377.html>) |
| 后置 Type-A 480M | 空白 | `2` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2025/0106/6377.html>) |
| USB 19-pin 接针 | 空白 | `1` | 厂商单列板载 USB 清单，按前置接头类型和数量记录。[依据](<https://www.maxsun.com.cn/2025/0106/6377.html>) |
| USB 2.0 9-pin 接针 | 空白 | `1` | 厂商单列板载 USB 清单，按前置接头类型和数量记录。[依据](<https://www.maxsun.com.cn/2025/0106/6377.html>) |

## MS-eSport H810M WIFI ICE · lga1851-000318

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0708/6529.html>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0708/6529.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0708/6529.html>) |
| USB 19-pin 接针 | 空白 | `1` | 厂商单列板载 USB 清单，按前置接头类型和数量记录。[依据](<https://www.maxsun.com.cn/2025/0708/6529.html>) |
| USB 2.0 9-pin 接针 | 空白 | `1` | 厂商单列板载 USB 清单，按前置接头类型和数量记录。[依据](<https://www.maxsun.com.cn/2025/0708/6529.html>) |

## MS-Challenger H810ITX WIFI · lga1851-000319

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0211/6403.html>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0211/6403.html>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0211/6403.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0211/6403.html>) |
| 后置 Type-C | 空白 | `X` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2025/0211/6403.html>) |

## MS-Challenger H810M 2.5G · lga1851-000320

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0708/6530.html>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0708/6530.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0708/6530.html>) |
| 后置 Type-C | 空白 | `X` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2025/0708/6530.html>) |

## MS-Challenger H810M-K · lga1851-000321

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0808/6548.html>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0808/6548.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0808/6548.html>) |
| 后置 Type-C | 空白 | `X` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2025/0808/6548.html>) |
| USB 19-pin 接针 | 空白 | `1` | 厂商单列板载 USB 清单，按前置接头类型和数量记录。[依据](<https://www.maxsun.com.cn/2025/0808/6548.html>) |
| USB 2.0 9-pin 接针 | 空白 | `1` | 厂商单列板载 USB 清单，按前置接头类型和数量记录。[依据](<https://www.maxsun.com.cn/2025/0808/6548.html>) |

## MS-Challenger H810M-F · lga1851-000322

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0909/6569.html>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0909/6569.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0909/6569.html>) |
| 后置 Type-C | 空白 | `X` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2025/0909/6569.html>) |

## MS-Challenger H810M-K WIFI · lga1851-000323

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0826/6559.html>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0826/6559.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/0826/6559.html>) |
| 后置 Type-C | 空白 | `X` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2025/0826/6559.html>) |
| USB 19-pin 接针 | 空白 | `1` | 厂商单列板载 USB 清单，按前置接头类型和数量记录。[依据](<https://www.maxsun.com.cn/2025/0826/6559.html>) |
| USB 2.0 9-pin 接针 | 空白 | `1` | 厂商单列板载 USB 清单，按前置接头类型和数量记录。[依据](<https://www.maxsun.com.cn/2025/0826/6559.html>) |

## MS-Challenger H810M-R · lga1851-000324

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/1027/6651.html>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/1027/6651.html>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://www.maxsun.com.cn/2025/1027/6651.html>) |
| 后置 Type-C | 空白 | `X` | 后置 USB 分项计数，排除内部接头。[依据](<https://www.maxsun.com.cn/2025/1027/6651.html>) |
| USB 19-pin 接针 | 空白 | `1` | 厂商单列板载 USB 清单，按前置接头类型和数量记录。[依据](<https://www.maxsun.com.cn/2025/1027/6651.html>) |
| USB 2.0 9-pin 接针 | 空白 | `1` | 厂商单列板载 USB 清单，按前置接头类型和数量记录。[依据](<https://www.maxsun.com.cn/2025/1027/6651.html>) |

## Z890 Snow Dream MAX · lga1851-000332

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://jginyue.com.cn/index/Article/show/cat_id/64/id/246>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://jginyue.com.cn/index/Article/show/cat_id/64/id/246>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://jginyue.com.cn/index/Article/show/cat_id/64/id/246>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://jginyue.com.cn/index/Article/show/cat_id/64/id/246>) |

## Z890M Snow Dream · lga1851-000333

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://jginyue.com.cn/index/Article/show/cat_id/64/id/227>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://jginyue.com.cn/index/Article/show/cat_id/64/id/227>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://jginyue.com.cn/index/Article/show/cat_id/64/id/227>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://jginyue.com.cn/index/Article/show/cat_id/64/id/227>) |

## B860M AURORA WIFI-B · lga1851-000334

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://jginyue.com.cn/index/Article/show/cat_id/64/id/295>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://jginyue.com.cn/index/Article/show/cat_id/64/id/295>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://jginyue.com.cn/index/Article/show/cat_id/64/id/295>) |

## H810M-D · lga1851-000335

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://jginyue.com.cn/index/Article/show/cat_id/64/id/267>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://jginyue.com.cn/index/Article/show/cat_id/64/id/267>) |

## H810M-D/B · lga1851-000336

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://jginyue.com.cn/index/Article/show/cat_id/64/id/263>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://jginyue.com.cn/index/Article/show/cat_id/64/id/263>) |

## N9 Z890 · lga1851-000337

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://cdn-g.nzxt.com/dl/1743412363-motherboards_n9-z890_digital-manual_241120_v1.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://cdn-g.nzxt.com/dl/1743412363-motherboards_n9-z890_digital-manual_241120_v1.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://cdn-g.nzxt.com/dl/1743412363-motherboards_n9-z890_digital-manual_241120_v1.pdf>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://cdn-g.nzxt.com/dl/1743412363-motherboards_n9-z890_digital-manual_241120_v1.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 规格表将 NZXT RGB 四针及 ARGB 三针均标为 5V，未列 12V RGB。[依据](<https://cdn-g.nzxt.com/dl/1743412363-motherboards_n9-z890_digital-manual_241120_v1.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://cdn-g.nzxt.com/dl/1743412363-motherboards_n9-z890_digital-manual_241120_v1.pdf>) |

## N7 Z890 · lga1851-000338

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://cdn-g.nzxt.com/dl/1745589619-motherboards_n7-z890_digital-manual_241111_v1.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://cdn-g.nzxt.com/dl/1745589619-motherboards_n7-z890_digital-manual_241111_v1.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://cdn-g.nzxt.com/dl/1745589619-motherboards_n7-z890_digital-manual_241111_v1.pdf>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://cdn-g.nzxt.com/dl/1745589619-motherboards_n7-z890_digital-manual_241111_v1.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 规格表将 NZXT RGB 四针及 ARGB 三针均标为 5V，未列 12V RGB。[依据](<https://cdn-g.nzxt.com/dl/1745589619-motherboards_n7-z890_digital-manual_241111_v1.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://cdn-g.nzxt.com/dl/1745589619-motherboards_n7-z890_digital-manual_241111_v1.pdf>) |

## W880D4U · lga1851-000339

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/W880D4U.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/W880D4U.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/W880D4U.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/W880D4U.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://download.asrockrack.com/Manual/W880D4U.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://download.asrockrack.com/Manual/W880D4U.pdf>) |
| 3.5 mm 音频接口数 | 空白 | `0x` | 厂商后置接口清单未列 3.5 mm 音频插孔。[依据](<https://download.asrockrack.com/Manual/W880D4U.pdf>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://download.asrockrack.com/Manual/W880D4U.pdf>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。框图中的 RGB 指 VGA 信号。[依据](<https://download.asrockrack.com/Manual/W880D4U.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。框图中的 RGB 指 VGA 信号。[依据](<https://download.asrockrack.com/Manual/W880D4U.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrockrack.com/Manual/W880D4U.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrockrack.com/Manual/W880D4U.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://download.asrockrack.com/Manual/W880D4U.pdf>) |
| 无线网络 | 空白 | `NONE` | 厂商接口清单未列无线模块、天线或 Key E 插槽。[依据](<https://download.asrockrack.com/Manual/W880D4U.pdf>) |

## W880D4U-2L2T · lga1851-000340

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2T.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2T.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2T.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2T.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2T.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2T.pdf>) |
| 3.5 mm 音频接口数 | 空白 | `0x` | 厂商后置接口清单未列 3.5 mm 音频插孔。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2T.pdf>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2T.pdf>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2T.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2T.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2T.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2T.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2T.pdf>) |
| 无线网络 | 空白 | `NONE` | 厂商接口清单未列无线模块、天线或 Key E 插槽。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2T.pdf>) |

## W880D4U-2L2Q · lga1851-000341

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2Q.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2Q.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2Q.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2Q.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2Q.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2Q.pdf>) |
| 3.5 mm 音频接口数 | 空白 | `0x` | 厂商后置接口清单未列 3.5 mm 音频插孔。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2Q.pdf>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2Q.pdf>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。框图中的 RGB 指 VGA 信号。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2Q.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。框图中的 RGB 指 VGA 信号。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2Q.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2Q.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2Q.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2Q.pdf>) |
| 无线网络 | 空白 | `NONE` | 厂商接口清单未列无线模块、天线或 Key E 插槽。[依据](<https://download.asrockrack.com/Manual/W880D4U-2L2Q.pdf>) |

## W880D4ID-2Q · lga1851-000342

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/W880D4ID-2Q.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/W880D4ID-2Q.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/W880D4ID-2Q.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/W880D4ID-2Q.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://download.asrockrack.com/Manual/W880D4ID-2Q.pdf>) |
| DP 输出 | 空白 | `0` | 后置接口清单未列独立 DisplayPort 端口。[依据](<https://download.asrockrack.com/Manual/W880D4ID-2Q.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://download.asrockrack.com/Manual/W880D4ID-2Q.pdf>) |
| 3.5 mm 音频接口数 | 空白 | `0x` | 厂商后置接口清单未列 3.5 mm 音频插孔。[依据](<https://download.asrockrack.com/Manual/W880D4ID-2Q.pdf>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://download.asrockrack.com/Manual/W880D4ID-2Q.pdf>) |
| USB 2.0 9-pin 接针 | 空白 | `0x` | 手册内部接针清单逐项核对。[依据](<https://download.asrockrack.com/Manual/W880D4ID-2Q.pdf>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。框图中的 RGB 指 VGA 信号。[依据](<https://download.asrockrack.com/Manual/W880D4ID-2Q.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。框图中的 RGB 指 VGA 信号。[依据](<https://download.asrockrack.com/Manual/W880D4ID-2Q.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrockrack.com/Manual/W880D4ID-2Q.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrockrack.com/Manual/W880D4ID-2Q.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://download.asrockrack.com/Manual/W880D4ID-2Q.pdf>) |
| 无线网络 | 空白 | `NONE` | 厂商接口清单未列无线模块、天线或 Key E 插槽。[依据](<https://download.asrockrack.com/Manual/W880D4ID-2Q.pdf>) |

## W880M WS · lga1851-000343

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/W880M%20WS.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/W880M%20WS.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/W880M%20WS.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/W880M%20WS.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://download.asrockrack.com/Manual/W880M%20WS.pdf>) |
| VGA 等显示输出 | 空白 | `0` | 后置接口清单未列独立 VGA 等接口。[依据](<https://download.asrockrack.com/Manual/W880M%20WS.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://download.asrockrack.com/Manual/W880M%20WS.pdf>) |
| 3.5 mm 音频接口数 | 空白 | `0x` | 厂商后置接口清单未列 3.5 mm 音频插孔。[依据](<https://download.asrockrack.com/Manual/W880M%20WS.pdf>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://download.asrockrack.com/Manual/W880M%20WS.pdf>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。[依据](<https://download.asrockrack.com/Manual/W880M%20WS.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。[依据](<https://download.asrockrack.com/Manual/W880M%20WS.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrockrack.com/Manual/W880M%20WS.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrockrack.com/Manual/W880M%20WS.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://download.asrockrack.com/Manual/W880M%20WS.pdf>) |
| 无线网络 | 空白 | `NONE` | 厂商接口清单未列无线模块、天线或 Key E 插槽。[依据](<https://download.asrockrack.com/Manual/W880M%20WS.pdf>) |

## Z890D4U · lga1851-000344

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/Z890D4U.pdf>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/Z890D4U.pdf>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/Z890D4U.pdf>) |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 仅按扩展槽清单统计，不计 MCIO、M.2、OCuLink。[依据](<https://download.asrockrack.com/Manual/Z890D4U.pdf>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://download.asrockrack.com/Manual/Z890D4U.pdf>) |
| Type-C 视频输出 | 空白 | `0` | 后置接口清单未列 Type-C 端口。[依据](<https://download.asrockrack.com/Manual/Z890D4U.pdf>) |
| 3.5 mm 音频接口数 | 空白 | `0x` | 厂商后置接口清单未列 3.5 mm 音频插孔。[依据](<https://download.asrockrack.com/Manual/Z890D4U.pdf>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://download.asrockrack.com/Manual/Z890D4U.pdf>) |
| 5V 灯效接针 | 空白 | `0` | 板载接口清单未列 5V 可寻址灯带接针。框图中的 RGB 指 VGA 信号。[依据](<https://download.asrockrack.com/Manual/Z890D4U.pdf>) |
| 12V 灯效接针 | 空白 | `0` | 板载接口清单未列 12V RGB 灯带接针。框图中的 RGB 指 VGA 信号。[依据](<https://download.asrockrack.com/Manual/Z890D4U.pdf>) |
| 雷电扩展卡接针 | 空白 | `X` | 板载接口清单未列雷电扩展卡接针。[依据](<https://download.asrockrack.com/Manual/Z890D4U.pdf>) |
| S/PDIF | 空白 | `X` | 板载及后置接口清单均未列 S/PDIF 输出。[依据](<https://download.asrockrack.com/Manual/Z890D4U.pdf>) |
| Flash BIOS | 空白 | `X` | 板载及后置接口清单均未列 BIOS 更新按钮。[依据](<https://download.asrockrack.com/Manual/Z890D4U.pdf>) |
| 无线网络 | 空白 | `NONE` | 厂商接口清单未列无线模块、天线或 Key E 插槽。[依据](<https://download.asrockrack.com/Manual/Z890D4U.pdf>) |

## Q870M D3H · lga1851-000345

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| Type-C 视频输出 | 空白 | `0` | 后置接口及显示输出清单均未列 Type-C 视频输出。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_q870m-d3h_1003_e_260813.pdf?v=785c1236f7e6ca0e7dc371add36f73a3>) |
| Flash BIOS | 空白 | `无 Q-Flash Plus 按钮` | 手册仅列 Q-Flash 工具，未列 Q-Flash Plus 按钮。[依据](<https://download.gigabyte.com/FileList/Manual/mb_manual_q870m-d3h_1003_e_260813.pdf?v=785c1236f7e6ca0e7dc371add36f73a3>) |
| 简体中文手册 | `简体中文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_q870m-d3h_1003_sc_260730.pdf?v=5d1a200450823b0e85a0d1b02895ff6c>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## Z890H8-A2 · lga1851-000346

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.ecs.com.tw/en/product/Motherboard/Z890H8-A2/specification>) |
| S/PDIF | 空白 | `后置 S/PDIF 输出` | 后置音频口明列 SPDIF out，未指明光纤或同轴。[依据](<https://www.ecs.com.tw/en/product/Motherboard/Z890H8-A2/specification>) |
| 清除 CMOS | 空白 | `后置按钮` | 规格页后置表明列 Clear_CMOS Button。[依据](<https://www.ecs.com.tw/en/product/Motherboard/Z890H8-A2/specification>) |

## Q87V1-EM · lga1851-000347

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |

## B860H8-M8 · lga1851-000348

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。[依据](<https://www.ecs.com.tw/en/product/Motherboard/B860H8-M8/specification>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.ecs.com.tw/en/product/Motherboard/B860H8-M8/specification>) |
| 风扇接针 | 空白 | `2x` | 内接表列 CPU_FAN 和 SYS_FAN 各一个。[依据](<https://www.ecs.com.tw/en/product/Motherboard/B860H8-M8/specification>) |
| CPU 供电接口 | 空白 | `1x 8-pin` | 内接表明确列出一个 8-pin ATX 12V 供电接口。[依据](<https://www.ecs.com.tw/en/product/Motherboard/B860H8-M8/specification>) |
| 清除 CMOS | 空白 | `板载接针` | 内接表明确列出 CLR_CMOS 接针。[依据](<https://www.ecs.com.tw/en/product/Motherboard/B860H8-M8/specification>) |

## B860H8-M14 V1.0 · lga1851-000349

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |

## H810H8-M2 · lga1851-000350

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.ecs.com.tw/en/product/Motherboard/H810H8-M2/specification>) |
| 风扇接针 | 空白 | `2x` | 内接表列 CPU_FAN 和 SYS_FAN 各一个。[依据](<https://www.ecs.com.tw/en/product/Motherboard/H810H8-M2/specification>) |
| CPU 供电接口 | 空白 | `1x 8-pin` | 内接表明确列出一个 8-pin ATX 12V 供电接口。[依据](<https://www.ecs.com.tw/en/product/Motherboard/H810H8-M2/specification>) |
| 清除 CMOS | 空白 | `板载接针` | 内接表明确列出 CLR_CMOS 接针。[依据](<https://www.ecs.com.tw/en/product/Motherboard/H810H8-M2/specification>) |

## H810H8-M8 · lga1851-000351

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。后置 Type-C 另计。[依据](<https://www.ecs.com.tw/en/product/Motherboard/H810H8-M8/specification>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.ecs.com.tw/en/product/Motherboard/H810H8-M8/specification>) |
| 风扇接针 | 空白 | `2x` | 内接表列 CPU_FAN 和 SYS_FAN 各一个。[依据](<https://www.ecs.com.tw/en/product/Motherboard/H810H8-M8/specification>) |
| CPU 供电接口 | 空白 | `1x 8-pin` | 内接表明确列出一个 8-pin ATX 12V 供电接口。[依据](<https://www.ecs.com.tw/en/product/Motherboard/H810H8-M8/specification>) |
| 清除 CMOS | 空白 | `板载接针` | 内接表明确列出 CLR_CMOS 接针。[依据](<https://www.ecs.com.tw/en/product/Motherboard/H810H8-M8/specification>) |

## H810H8-TI · lga1851-000352

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。后置 Type-C 另计。[依据](<https://www.ecs.com.tw/en/product/Motherboard/H810H8-TI/specification>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.ecs.com.tw/en/product/Motherboard/H810H8-TI/specification>) |
| 风扇接针 | 空白 | `2x` | 内接表列 CPU_FAN 和 SYS_FAN 各一个。[依据](<https://www.ecs.com.tw/en/product/Motherboard/H810H8-TI/specification>) |
| 3.5 mm 音频接口数 | 空白 | `2x` | 后置表按实际插孔计，列两个音频插孔。[依据](<https://www.ecs.com.tw/en/product/Motherboard/H810H8-TI/specification>) |
| 清除 CMOS | 空白 | `PgUp 热键` | 产品页说明可用 PgUp 清除 CMOS。[依据](<https://www.ecs.com.tw/en/product/Motherboard/H810H8-TI/specification>) |

## H81V1-EI2 · lga1851-000353

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| PCIe 4.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |
| PCIe 3.0 x4 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |
| PCIe 4.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |
| PCIe 3.0 x1 插槽 | 空白 | `0x` | 扩展槽清单未列此规格的短槽，长槽按物理长度另计。[依据](<https://campaign.ecs.com.tw/document/productguide2026.pdf#page=6>) |
| 前置 Type-C 接针 | 空白 | `X` | 板载接口清单未列前置 Type-C 接针。后置 Type-C 另计。[依据](<https://www.ecs.com.tw/en/product/Motherboard/H81V1-EI2/specification>) |
| 非原生 SATA 接口 | 空白 | `0x` | 存储规格将全部 SATA 口列在芯片组下。[依据](<https://www.ecs.com.tw/en/product/Motherboard/H81V1-EI2/specification>) |
| 风扇接针 | 空白 | `2x` | 内接表列 CPU_FAN 和 SYS_FAN 各一个。[依据](<https://www.ecs.com.tw/en/product/Motherboard/H81V1-EI2/specification>) |
| 3.5 mm 音频接口数 | 空白 | `1x` | 后置表按实际插孔计，音频组合插孔为一个。[依据](<https://www.ecs.com.tw/en/product/Motherboard/H81V1-EI2/specification>) |
| 清除 CMOS | 空白 | `PgUp 热键` | 产品页说明可用 PgUp 清除 CMOS。[依据](<https://www.ecs.com.tw/en/product/Motherboard/H81V1-EI2/specification>) |

## B860M POWER · lga1851-000168

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 简体中文手册 | `简体中文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_b860m-power_1002_sc.pdf?v=70ad46e2bebddb90ff8f5bfa1e370886>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## W880 AI TOP · lga1851-000180

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 简体中文手册 | `简体中文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_w880-ai-top_1004_sc.pdf?v=f4442d26cf52489597959b4d78af769a>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## Z890 AERO G · lga1851-000181

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 英文手册 | `英文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aero-g_1006_e.pdf?v=37cd76f70ee7f5e00e796da57a128655>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |
| 简体中文手册 | `简体中文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aero-g_1006_sc.pdf?v=0cfa8f6eea99264283390c9551a2bd4c>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## Z890 AORUS MASTER AI TOP · lga1851-000188

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 英文手册 | `英文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-master-ai-top_104_e.pdf?v=157e5601ff50ad7bc9a9c6487db3445d>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |
| 简体中文手册 | `简体中文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890-aorus-master-ai-top_104_sc.pdf?v=a7cbf8eecbebd7324b0f475103cec3af>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## Z890 UD WIFI6E (Rev. 1.0) · lga1851-000200

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 英文手册 | `英文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890-ud-series_1303_e.pdf?v=f9025dfc5ec90464e6c6e068ebbad180>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |
| 简体中文手册 | `简体中文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890-ud-series_1303_sc.pdf?v=e77a5e1cb4e75f2692da8406a30cd6bc>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |

## Z890 UD (Rev. 1.0) · lga1851-000203

| 字段 | 原值 | 复核结果 | 说明 |
| --- | --- | --- | --- |
| 英文手册 | `英文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890-ud-series_1303_e.pdf?v=f9025dfc5ec90464e6c6e068ebbad180>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |
| 简体中文手册 | `简体中文手册` | [更新链接](<https://download.gigabyte.com/FileList/Manual/mb_manual_z890-ud-series_1303_sc.pdf?v=e77a5e1cb4e75f2692da8406a30cd6bc>) | 原地址已失效，改用技嘉支持页列出的同型号新版手册。 |
