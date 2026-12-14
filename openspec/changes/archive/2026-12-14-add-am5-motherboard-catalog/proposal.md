# Proposal

## Why

AM5 原表按 CPU 分三张表，同一型号的长槽带宽、M.2 接线和限制可能不同。读者需要在博客里按自己的 CPU 查到正确的一行，现有只列一条 Intel 链接的入口也需要提供清晰的选路依据。

## What Changes

- 在现有主板工具中增加 `/motherboard/am5/`。按 Raphael、Phoenix 1、Phoenix 2 分别提供 149、95、95 条记录，保留原表批注、版本、外链和修订差异。339 是分视图记录合计，不作为型号数。
- 与 [Intel LGA1700](https://nimbusk.cc/motherboard/lga1700/) 共用查询、分组详情、2 至 4 款对比、仅看差异、收藏、分享、CSV 和图片查看器。按 CPU 视图隔离状态，提供后置 USB4 和外置时钟发生器筛选。
- 先完成查询和图片核对，再完善 `/motherboard/`。沿用 NexT 正文区域，用两块平台信息、少量直达链接与一条核对提示帮助选板。无需前端应用或封面图。
- 将新主板大图接入本地 R2 插件的独立命令，继续按清单审核、双端验真、按需放大。保留 Intel 历史凭证及站内缩略图，文章自动扫描范围不变。变更前的插件只处理文章及普通页面。

## Capabilities

### New Capabilities

- [am5-source-data](specs/am5-source-data/spec.md) 规定三表的列映射、记录身份、原值、证据和异常处理。
- [motherboard-cpu-views](specs/motherboard-cpu-views/spec.md) 规定 CPU 选择、查询结果、比较、分享、偏好及 Intel 兼容性。
- [motherboard-local-media](specs/motherboard-local-media/spec.md) 规定核图、本地插件发布、历史凭证兼容、失败隔离与撤图。
- [motherboard-platform-directory](specs/motherboard-platform-directory/spec.md) 规定入口信息、快捷链接、无脚本可用性和站点隔离。

### Modified Capabilities

无。仓库 `openspec/specs/` 尚无已归档主规格。原[主板查询](../../add-motherboard-catalog/proposal.md)、[图片迁移](../../integrate-r2-blog-media/proposal.md)和[本机附件](../../add-local-r2-attachments/proposal.md)均为独立变更。本提案只定义本次增量和兼容边界，不修改它们的进度。

## Impact

| 范围 | 影响 |
| --- | --- |
| 设计阶段 | 只新增本目录中的 OpenSpec 文件。后续依次获准实施、上传核准图片并验真、发布到博客。 |
| 实施范围 | 调整 `catalog/` 的数据、前端、模板、媒体与回归工具，扩展 `tools/local-r2/` 的受限传输能力，由发布工具生成 `source/motherboard/` 和清单。 |
| 维持原状 | Intel 路径、数据、历史链接及本机状态，文章、菜单、主题、根依赖、日常 Hexo 生成和 Pages 部署。无新增后端，无工作簿下载。 |
| 对外影响 | 获准发布的规格、资料链接与图片可公开访问。工作簿、候选图、未确认链接、私有备份与凭据不进公开快照。 |

本提案已通过审核。[详细设计](design.md)与[实施验收](../../../../catalog/AM5_VERIFICATION.md)分别记录评审基线和交付结果。另附[原表与字段契约](data-contract.md)、[本地图床与快照](media-contract.md)、[验收矩阵](verification.md)和[实施清单](tasks.md)。
