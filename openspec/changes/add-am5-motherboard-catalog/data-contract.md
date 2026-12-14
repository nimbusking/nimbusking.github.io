# AM5 原表与字段契约

本文给出[来源规格](specs/am5-source-data/spec.md)的复核基线。数值来自对指定工作簿 OOXML 的只读盘点。它们约束这一份文件，不能当作下一版的去重或纠错依据。

## 1. 输入和记录口径

文件为 `AM5主板参数对比表 (1).xlsx`，大小 319,401,482 B，SHA-256 为 `d3172dce14b9e5fae525243b5b918fae90aef7b6c2da0bc558a95007b73527a5`。仅在导入和原图核对时由维护者在仓库外指定。三张表 A7 署名均为 Andyskiwis @bilibili，日期取各自 F6 的 Version。各列坐标按 Excel 的一基行列表示。

| 视图键 | 表名 | 选项提示，按原表 M2:O4 | F6 版本 | 数据范围 | 记录 / 隐藏 | 物理列 / 展示字段 |
| --- | --- | --- | --- | --- | ---: | ---: |
| `raphael` | Raphael | 7000 / 9000 系列 | 2024-09-16 | A12:CC160 | 149 / 0 | 81 / 70 |
| `phoenix1` | Phoenix 1 | 8700G、8600G、8700F、8400F | 2024-03-08 | A12:BX106 | 95 / 0 | 76 / 65 |
| `phoenix2` | Phoenix 2 | 8500G、8300G | 2024-03-08 | A12:BX106 | 95 / 88 | 76 / 65 |

- 名称沿用工作表。Raphael 自己的 M2 写有 7000/9000，较早的两张表只提 7000。采用本表自述，并保留差异。Phoenix 1 的 `87/8600G&87/8400F` 展开为上表提示，保留原短写。仅用于找表，不自动判定处理器、BIOS 或修订版支持。Phoenix 表的 A6 另注明“仅中国大陆有售款”，作为原表范围说明。
- 第 1 至 4 行有选板建议、价格、避坑、联系方式和操作说明。只摘取必要的视图提示与来源。推荐区的 2024.12 / 2024.08 和文件保存时间均不覆盖 F6。第 5 至 11 行是多层表头与说明，合并单元格按锚点读，不能用空白的第 11 行直接作字段名。三表分别有 155 / 146 / 146 个合并区，均在数据区外。
- Raphael 自动筛选止于 CC159，末行 D160 的 Asrock X600-ITX 仍有效。Phoenix 2 留有 B650 与 Asus 筛选，只可见 41–45、79–80 行，导入和初始视图都包含其余 88 行。三表公式数均为 0。工作簿另有一个外部链接部件，绝不解引用、执行或加入产品资料。
- 三表 A 至 D 规范化元组的并集有 154 个键，仅用于发现名称差异。Phoenix 两表第 52 行的版本写法不同，NZXT N7 B650E 在 Raphael 第 115 行与 Phoenix 第 78 行的 A 列也不同。型号可能包含多个修订或省略同系版本。目录按视图计“条”，不发布未经逐款复核的 AM5 去重款数。

### 逐表核对值

| 指标（仅第 12 行起） | Raphael | Phoenix 1 | Phoenix 2 |
| --- | ---: | ---: | ---: |
| 有值单元格，含分隔符和辅助列 | 10,566 | 6,266 | 6,266 |
| 展示字段中无值的位置 | 19 | 8 | 8 |
| 批注对象 / 非空正文 | 373 / 366 | 230 / 228 | 230 / 228 |
| 含删除线的数据单元格 | 0 | 23 | 24 |
| 超链接关系 / 另有正文 URL | 457 / 2 | 281 / 0 | 281 / 0 |
| 正面 / 后置图的候选位置 | 149 / 149 | 95 / 95 | 95 / 95 |
| 4 槽 / 2 槽 | 111 / 38 | 74 / 21 | 74 / 21 |

| 芯片组原值 | X870E | X870 | X670E | X670 | B650E | B650 | B650E/X870 | A620 | X600 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Raphael | 13 | 17 | 23 | 5 | 15 | 61 | 1 | 13 | 1 |
| Phoenix 1 | 0 | 0 | 23 | 4 | 12 | 44 | 0 | 11 | 1 |
| Phoenix 2 | 0 | 0 | 23 | 4 | 12 | 44 | 0 | 11 | 1 |

## 2. 列映射

下表同一行的键与左右列号顺序一一对应。“无”代表没有这一列。每张表均分 13 组。两张 Phoenix 表复用布局，各自核对表头、单元格和批注。前端按已批准的语义键读取，禁止在运行时按列号整体平移。

| 分组 | Raphael | 两张 Phoenix | 字段键（按列顺序） |
| --- | --- | --- | --- |
| 基本信息 | A–D | A–D | `chipset`、`form_factor`、`brand`、`model` |
| 基本信息 | F、G | F、G | `pair_7950x`、`tier` |
| 物理特征 | H–J | H–J | `board_size`、`pcb_layers`、`io_audio_armor` |
| 供电 | L–P、R | L–P、R | `cpu_power_connectors`、`pwm_controller`、`actual_phases`、`virtual_phases`、`vcore_phases`、`soc_phases` |
| 供电 | S–U | S–U | `vcore_mosfet`、`soc_mosfet`、`vrm_cooling` |
| 诊断与恢复 | W–Z | W–Z | `debug_indicators`、`bios_count`、`flash_bios`、`clear_cmos` |
| 内存 | AA | AA | `dimm_slots` |
| 内存 | AB | 无 | `memory_frequency`，保留 Granite / Raphael 标题及换行 |
| PCIe | AD–AG | AC–AF | `pcie_x16_count`、`pcie_x16_reinforced`、`pcie_x16_generations`、`pcie_x16_bandwidth` |
| PCIe | AH–AL | AG–AK | `pcie4_x4`、`pcie3_x4`、`pcie4_x1`、`pcie3_x1`、`pcie_layout` |
| 存储 | AN–AP | AM–AO | `sata_count`、`sata_right_angle`、`sata_non_native` |
| 存储 | AQ–AS | AP–AR | `m2_count`、`m2_heatsinks`、`m2_layout` |
| 网络 | AU、AV | AT、AU | `wifi`、`ethernet` |
| 音频 | AW–AY | AV–AX | `audio_jacks`、`spdif`、`audio_codec_dac` |
| 显示输出 | BA–BD | AZ–BC | `displayport`、`hdmi`、`usb_c_video`、`vga` |
| 后置 I/O | BF–BJ | BE–BI | `rear_usb_total`、`rear_usb_c`、`rear_usb_a_10g`、`rear_usb_a_5g`、`rear_usb_a_480m` |
| 内部接针与功能 | BL–BO | BK–BN | `front_usb_c`、`usb_19pin`、`usb_19pin_right_angle`、`usb2_9pin` |
| 内部接针与功能 | BP–BU | BO–BT | `fan_headers`、`rgb_5v`、`rgb_12v`、`bclk_generator`、`dynamic_oc_switcher`、`thunderbolt_header` |
| 参考资料 | BW–BY | BV–BX | `product_page`、`manual_en`、`manual_zh_cn` |
| 参考资料 | BZ、CA–CC | 无 | `review_listed` 为值，`review_1`、`review_2`、`review_3` 为评测链接 |

**另外 11 列逐列登记。** E 为正面图区域，BE / BD 为后置图区域。Q 是固定的 `+`。其余为 K、V 和 Raphael 的 AC、AM、AT、AZ、BK、BV 或 Phoenix 的 AB、AL、AS、AY、BJ、BU。图层从 D 起锚不改变 D 的型号字段。首个锚点集至少覆盖 A9、B10、D9、F9、G9、AA6、两套长槽数量与带宽表头、M.2、无线、后置图片、BCLK、产品页、手册语言、评测区及首尾型号。C 由表头说明和品牌值域共同核对。详情保留 F9/G9 的个人判断属性、O8 相数口径、显示输出限制等表头注释，严格按表适用，不能把 AY5 的注释复制给没有此批注的 Phoenix 2。

## 3. 读取、审核和永久身份

1. 由 `catalog/tools/import_xlsx.py` 按注册的适配器分派。验文件摘要，经 workbook → sheet → 对应关系表取得单元格、批注、超链接与绘图部件。只读取包内规范化路径，拒绝越界、关系缺失、重复映射及非预期外部目标。文字阶段不解码原图，不访问工作簿链接。
2. `catalog/platforms/am5/baseline.json` 存文件摘要、表名、视图键、范围、日期、边界和上述校验值。`fields.json` 逐布局存列号、序号、键、展示名、分组、角色、表头坐标与可排序性。`aliases.json` 存品牌、板型与经审核的型号别名。原文和匹配词分别保存，保留 `M-ATX`、`Extended-ATX` 等原写法。
3. `catalog/.work/am5/` 输出逐表审计、异常与候选。每个问题用 `视图键!单元格+问题类型` 定位，同一坐标可有多个问题。记录缺单元格、空值、空批注、未认语法、外链、辅助列非空及版本冲突。未知问题必须处理为有证校订、保留待确认或隔离，未决不得批准。基准变化先出差异，不能自动重置基准。
4. 身份键为 `[profile, chipset, form_factor, brand, model]`，取 A–D 原值经 NFKC、统一大小写、去首尾及合并空白，不删除版本号、括注、Wi-Fi 标识或标点。Python 与 Node 用相同测试向量。`identities.json` 维护全平台唯一 `am5-000001` 形式的六位顺序号、历史键与 active。初次按明确视图顺序及表内顺序分配，后续仅追加。行号只作溯源。三表先收齐再一次分配与核对停用集合，禁止单表导入时把另两表当作删除。改名、碰撞、拆分、合并、停用按每表单独复核，停用 ID 不复用，跨表同名不跳转。
5. `review.json` 固定 candidate 与 source 的 SHA-256，按视图登记 identity、retired 和异常决定。批准后 `source.json` 保存逐表来源、原始记录及附加内容，`overrides.json` 绑定工作簿摘要、视图、ID、键、坐标、before、after、理由、证据和置信度。校订在构建阶段叠加，原键不跟随展示修正漂移。推定值不自动升格为确定筛选项。维护 AM5 独立校订报告，Intel 报告和输入不改。
6. 拒绝把工作簿元属性、联系人、绝对路径、完整外部关系表、未审地址或整份工作簿送入 Git 或 Pages。可审计的隔离索引只存定位、原因和目标摘要，原地址留在本机候选或从指定工作簿复核。AM5 的 `held-links.json` 按视图及坐标存 SHA-256。此类校订以 `beforeSha256` 代替明文 before，导入时核对原始目标 UTF-8 摘要，构建时核对隔离索引，另审新地址。公开引用必须来自审核后的字段。

## 4. 有效值与异常语义

| 位置 | 解释及处理 |
| --- | --- |
| Phoenix 1 的 AF、AK、AR | 分别有 2、12、9 格含删除线。Phoenix 2 分别为 2、13、9 格。按共享字符串或内联富文本的 run 顺序保存原文字段及是否划除，检查字体样式，不能只拼接所有 `t`。AF19 的有效值为 x8/x4 或 x4/x4，随后划除的说明不参与有效值。 |
| 富文本展示 | 由未划除片段生成有效文本，保留行界和词界。详情可展开“原表已划除”并用文本节点与删除线标记，读屏同样能区分。比较检查片段状态，搜索、排序和导出只取有效值。全划除返回未知。颜色、粗体不推断能力。 |
| 辅助列 | AM20 与 AS20 原文相同，BV160 与 BW160、两张 Phoenix 的 BU106 与 BV106 分别重复，可按坐标审定去重。AZ64 与 AY64 的音频描述有差异，保留额外文字并标待核对。BK132–134 和两表 BJ88–90 的数值 2 无明确标题，作为原表附注，不加到 USB 总数。共 6 / 4 / 4 个位置，不能全局跳过空隔列。 |
| 批注和占位 | 逐格保留换行、星号和带表名的坐标，空批注只审计。区分空缺、`X`、`-`、`NONE`、`TBD`、`Maybe`、`待定`、`？` 和真实零。无字段专属规则时不解释为零或支持。 |
| 身份疑点 | Raphael A79 的 `B650E/X870` 是单独可选原值，不拆成两次计数。第 110–114 行型号批注、NZXT 的 A115 与 Phoenix A78 差异、D52 修订冲突分别进入复核。禁止仅据型号关键字、网址或批注覆盖芯片组。 |
| 内存和板型 | AA 的 2 / 4 为槽数。AB12 在 Raphael 是两行 8400、7800，另有带 I / II 的复合值。原表无独立 DDR 代际列，不复用 Intel 的 `memory_type`、代际筛选和频率阈值。 |
| 数量 | 数值只接受整串已识别语法。长槽计物理数量。AQ12 的 `5x or 7x by card` 记板载 5、含卡 7。AQ14 的 slim SAS 不折算为 M.2。SATA `4x back` 保留背面提示，`2x On Rog Fps-II Card` 标扩展卡，未证实的板载数为未知。带星号显示条件标记。I137 的 `TBD 4`、I143 的 `May be 4` 不抽取数字。 |
| 无线与接口 | 多版本优先于芯片关键字，`OPT` 表预留，`NONE` 表明确无。总 USB 分 A/C 计数。后置 USB4 只认 BG / BF 分行中的明确 `数量xUSB4`，允许尾部星号。按“列有 / 未列 / 未确认”区分，型号、前置 C 和扩展接针均不能替代。BG64 保留 M2_2 占用和 BIOS 模式下的限制。BCLK 只按 BS / BR 首行 YES、NO、其他映射为有、无、未确认。 |
| 资料 | Raphael 主页、英中手册、三列评测分别有 145、135、135、32、8、2 个关系。Phoenix 每表为 95、93、93。BW20、BW58 正文夹入其他型号地址，隔离且不激活。每表一条明文 HTTP 主页，保留文字待核对。全表数据区 30 个主机是审计范围，不能直接当白名单。 |

资料链接只接受逐用途核准的 HTTPS 地址。拒绝用户信息、异常端口、控制字符及不明协议，既有 `download.maxsun.com.cn:8443` 仅经核准的手册可用。核对实际关系、内联地址、型号及修订，缺失、冲突或未经确认时不生成跳转。资料文本、批注与校订按纯文本渲染，外链标明用途并隔离新窗口，不嵌入评测播放器。外链校验与图片上传相互独立。

## 5. 发布数据约定

- Intel 继续用原结构。AM5 的一份 JSON 以 `platform=am5`、`contract=am5-v1` 区分结构，保留 `schemaVersion` 表示图片交付方式。公共部分含 name、source（attribution、sha256）、按产品页、手册、评测、校订证据分别核准主机与端口的 hosts、aliases、按键索引的 layouts、三个 profiles 和扁平 boards。每个 profile 指向布局、范围、sheet、asOf、选择提示、表头说明及核准条数。每条记录携带 profile、id、row、raw、notes、issues、links、normalized 和可选 runs、edits、media、supplements。辅助列补充项包含表名、坐标、安全文本、挂靠字段（可空）和状态，详情与比较显示，不计入 70 / 65 个字段。表头共享一次，不能合并两个视图的行。
- `raw` 逐键保留安全展示原文或 null，引用列仅保留安全标签。富文本由 runs 重建，校订、有效文本、原文分开。数值字段至少包含 value 与 status，允许 known、none、conditional、unknown。条件数量附限定信息，未知不命中阈值，升降序均置后。排序相等时按稳定 ID 定序。
- 生成和加载分别检查可信平台、布局全集、精确的字段键和顺序、13 组、profile 对应关系、表内行号唯一性、平台内 ID 唯一性、每个字段与批注坐标、核准地址、版本和统计。浏览器按当前 profile 投影为一份 fields、boards 和 source 供现有引擎使用。审计与媒体工具始终遍历完整 boards。不得把 339 直接作为默认列表或目录款数。
