# 收录 HEDT 主板平台

## Why

主板数据库只有 7 个主流平台。线程撕裂者、X299、至强 W、X99 这类发烧和工作站主板没有收录，也放不进现有主表：一代只有一两种芯片组，读者关心的是内存通道、PCIe 通道、多卡和远程管理。

## What Changes

- `/motherboard/` 首页在主流平台下方新增独立的“发烧 / 工作站平台”区，表格和时间轴各一份。原有 7 个平台的内容不变。
- 新增 4 个查询页：AMD 线程撕裂者、Intel X299、Intel 至强 W、Intel X99。
- HEDT 使用自己的字段、筛选、数据目录、构建和检查，不进入主流平台的发布流程。
- 每款尽量配主板图和后置接口图。

## 不做

- 不收 X79、X58、C422、双路主板、纯服务器板和工控板。
- 厂商官网找不到规格的型号直接摒弃，不用第三方资料补。
- 不改 7 个主流平台的数据、字段和页面程序。

## Capabilities

### New Capabilities

- `motherboard-hedt-platforms`：HEDT 主板的收录边界、字段、取证、展示和发布。

## Impact

- 新增 `catalog/hedt/`、`source/hedt/`，`_config.yml` 增加一条跳过渲染的路径。
- `catalog/tools/directory.mjs` 和首页模板读取 HEDT 汇总。
- 大图存入现有图床的 `mb/full/`，缩略图随站点发布。
