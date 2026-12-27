"""HEDT 字段表的唯一来源。python3 -I catalog/hedt/fields.py 生成 fields.json。"""
import json
from pathlib import Path
# 键|名称|来源。core 由关键字段生成，text 为展示文字，ref 为链接。
TABLE = '''
基本信息
chipset|芯片组|core
form_factor|板型|core
brand|品牌|core
model|主板型号|core
socket|处理器插槽|core
cpu_support|支持的处理器|core
物理特征
board_size|尺寸|text
pcb_layers|PCB 层数|text
供电
cpu_power_connectors|CPU 供电接口|text
aux_power|显卡槽辅助供电接口|text
actual_phases|供电相数（厂商标称）|text
vcore_mosfet|供电芯片|text
内存
memory_channels|内存通道数|core
dimm_slots|内存插槽数量|core
memory_type|内存类型|core
memory_module|内存条种类|core
ecc|ECC 纠错|core
memory_max|最大内存容量|core
memory_speed|标称最高内存频率|text
PCIe 扩展
pcie_x16_count|PCIe x16 长槽数量|core
pcie_x16_full|接满 x16 的长槽|core
pcie_x16_generations|长槽各代数量|text
pcie_multi|多卡同时使用时的带宽|text
multi_gpu|多卡互联认证|text
pcie_layout|PCIe 槽位明细|text
存储
m2_count|M.2 Key-M 插槽数量|core
m2_layout|M.2 槽位明细|text
sata_count|SATA III 接口数量|core
u2_ports|U.2 接口|text
pcie_cable|SlimSAS / MCIO / OCuLink|text
raid|NVMe RAID|text
网络
ethernet|有线网络|text
wifi|无线网络|core
远程管理
bmc|远程管理（IPMI / BMC）|core
mgmt_lan|专用管理网口|text
video_out|板载显示输出|text
后置 I/O
rear_usb_total|后置 USB 汇总|core
rear_usb_c|后置 Type-C|text
rear_usb_a_10g|后置 Type-A 10G|text
rear_usb_a_5g|后置 Type-A 5G|text
rear_usb_a_480m|后置 Type-A 480M|text
usb4|后置雷电 / USB4|text
audio_jacks|3.5 mm 音频接口数|text
spdif|S/PDIF|text
rear_buttons|背板按钮|text
rear_other|其他后置接口|text
内部接针
front_usb_c|前置 Type-C 接针|text
usb_19pin|USB 19-pin 接针|text
usb2_9pin|USB 2.0 9-pin 接针|text
fan_headers|风扇接针|text
thunderbolt_header|雷电扩展卡接针|text
诊断与 BIOS
debug_indicators|诊断灯与数码显示|text
bios_count|BIOS 数量|text
flash_bios|免 CPU 刷 BIOS|text
参考链接
product_page|产品主页|ref
manual_en|英文手册|ref
manual_zh_cn|简体中文手册|ref
'''
SORT = 'chipset form_factor brand model memory_channels dimm_slots memory_max pcie_x16_count pcie_x16_full m2_count sata_count'.split()
def load():
    out, group = [], ''
    for line in TABLE.strip().splitlines():
        if '|' not in line: group = line; continue
        key, label, kind = line.split('|')
        out.append({'key': key, 'label': label, 'group': group, 'role': 'reference' if kind == 'ref' else 'value',
                    'from': kind, **({'sortable': True} if key in SORT else {})})
    return out
if __name__ == '__main__':
    p = Path(__file__).with_name('fields.json')
    p.write_text(json.dumps(load(), ensure_ascii=False, indent=1) + '\n'); print(len(load()), '个字段')
