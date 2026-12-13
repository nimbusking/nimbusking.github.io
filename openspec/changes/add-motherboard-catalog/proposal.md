# Proposal

## Why

读者想按规格选板、查插槽冲突并比较具体型号，目前却需要下载约 1.07 GB 的工作簿，且打开时只能看见 110 条 Z790 记录。将完整的 479 条记录做成站内查询工具，可以让读者从手机和桌面直接访问，同时保持技术文章的地址、展示、站内搜索和发布流程稳定。

## What Changes

- 新增 `/motherboard/` 平台目录和 `/motherboard/lga1700/` 查询页。保留 NexT 外观，用 Vue 3 实现页内搜索、组合筛选、排序、分页、自选列和导出。
- 用分组详情展示参数、批注和资料链接。支持 2 至 4 款对比、只看差异、分享当前视图及本机收藏。
- 本地从指定 Excel 只读导入，保留来源、异常值和稳定标识。按版本发布精简数据。先交付无图功能，最后独立处理主板图与挡板图。
- 限制新增资源的加载范围。计划仅在“博客简介”增加一条普通入口链接，保留原有全站菜单和文章模板。文章页面不发起任何主板资源请求。
- 沿用现有 GitHub Actions 的 `main` 发布链路。把主板工具的前端编译、数据校验、内容回归放在发布准备阶段，日常写文章无需新装 Vue 工具链或提供 Excel。

## Capabilities

### New Capabilities

- [`motherboard-data`](specs/motherboard-data/spec.md) 定义可追溯的数据快照、稳定身份、规格语义和异常处理。
- [`motherboard-explorer`](specs/motherboard-explorer/spec.md) 定义搜索、筛选、结果浏览和导出行为。
- [`motherboard-comparison`](specs/motherboard-comparison/spec.md) 定义详情、横向比较、分享和本机状态。
- [`motherboard-media`](specs/motherboard-media/spec.md) 定义可选图片的匹配、处理、发布和降级。
- [`blog-catalog-integration`](specs/blog-catalog-integration/spec.md) 定义站内入口、页面隔离、文章回归和自动部署兼容性。

### Modified Capabilities

无。仓库之前没有 OpenSpec 主规格。本次对已有博客的约束写入集成规格。

## Impact

| 范围 | 计划 |
| --- | --- |
| 设计评审阶段 | 新增 `openspec/` 规划文件。以 [详细设计](design.md)、[数据契约](data-contract.md)、[验收与发布手册](verification.md) 和 [实施清单](tasks.md) 供评审。 |
| 本地实施 | 新增 `catalog/` 独立工程、`source/motherboard/` 页面和静态资源、独立的只读验证工作流。仅对 `_config.yml` 的静态资源直拷范围及 `source/about/index.md` 的入口做局部调整。 |
| 保持原样 | `source/_posts/**`、文章永久链接、根依赖及锁文件、主题配置和模板、站内搜索、CNAME、`autodeploy.yml` 和 Pages 部署权限。 |
| 数据与服务 | 不增加后端、数据库、第三方查询服务或运行时 CDN 依赖。公开站点可下载发布的 JSON，发布前核对资料来源与公开范围。 |
| 验收边界 | 以原表真实筛选结果、全部既有文章的内容及路由、浏览器网络记录和完整 Pages 产物为准。规划校验和上线验收分别记录。 |
