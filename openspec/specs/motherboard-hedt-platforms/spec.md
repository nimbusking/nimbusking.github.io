# motherboard-hedt-platforms Specification

## Purpose
规定发烧 / 工作站平台（X99、X299、线程撕裂者、至强 W）主板的收录范围、官方资料要求、专用参数、图片来源，以及如何独立于主流平台构建和发布。

## Requirements

### Requirement: 独立分区

首页 SHALL 在主流平台之外单独展示发烧 / 工作站平台，且 MUST 不改变主流平台的内容和数量。

#### Scenario: 打开首页
- **WHEN** 访客打开 `/motherboard/`
- **THEN** 主流平台表之后出现发烧 / 工作站平台表，列出 4 个平台的芯片组、内存通道、处理器 PCIe 通道和收录数量

#### Scenario: 从芯片组进入
- **WHEN** 访客点击某个 HEDT 芯片组
- **THEN** 打开对应查询页，结果只含该芯片组，数量与首页一致

### Requirement: 只收官方可查的型号

每款主板 MUST 有本型号的厂商官方规格页或手册。查不到的型号 MUST 摒弃，不得用第三方资料或相近型号代替。

#### Scenario: 官网查无规格
- **WHEN** 查过规定数量的官方地址仍没有本型号规格
- **THEN** 该型号不发布，本机记录原因和查过的地址

#### Scenario: 非关键参数缺失
- **WHEN** 官方资料没有写某项非关键参数
- **THEN** 页面显示“未确认”，不推测、不写成“无”

### Requirement: HEDT 专用参数

查询页 SHALL 提供内存通道、内存条种类、ECC、全速长槽、多卡带宽、远程管理等字段，并 SHALL 支持按处理器、内存通道、内存条种类和远程管理筛选。

#### Scenario: 筛选需要 RDIMM 的主板
- **WHEN** 访客选择内存条种类 RDIMM
- **THEN** 结果只含厂商写明支持 RDIMM 的主板

#### Scenario: 线程撕裂者兼容提示
- **WHEN** 访客打开线程撕裂者页面
- **THEN** 页首说明不同插槽的主板和处理器不能混用，并可按处理器系列筛选

### Requirement: 官方图片

主板图和后置接口图 MUST 来自厂商官方，并经逐张核对型号。缺图 SHALL 明确标注，不影响参数展示。

#### Scenario: 缺少接口图
- **WHEN** 官方没有可用的接口图
- **THEN** 该款标为仅有主板图，不使用相近型号的图片

### Requirement: 独立发布

HEDT 的数据、程序和检查 SHALL 独立于主流平台。更新 HEDT MUST 不改变主流平台的数据文件和脚本。

#### Scenario: 更新 HEDT 数据
- **WHEN** 重新构建 HEDT
- **THEN** 只有 `source/hedt/` 和首页发生变化
