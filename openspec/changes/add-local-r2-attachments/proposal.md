# Proposal

## Why

存量文章已直接引用 R2，Pages 按原流程发布 Hexo 成品。下一篇文章仍需手动上传、核对、换链和排除本地原件，一次误提交就可能把大文件重新带入 Git 历史。让作者在本机显式开启处理，能保留现有短链写法，同时让其他设备和 GitHub 直接使用提交后的文章。

**建议采用，首版不做反推。** 原稿中仍有短链，就有可重新发现的任务。链接换成 R2 后，日常生成只读取 Markdown，不检查旧原件，也不重连图床。想换图时，只把需要更新的位置改回短链并放入新文件。其他文章即便共用旧 URL 也不会被改动。

## What Changes

- 插件代码、示例、测试和锁文件随博客仓库分发。根配置 `_config.yml` 的 `local_r2.enable` 默认为 `false`，仅本机合并配置中的布尔 `true` 开启。CI 强制跳过。
- 本地单次生成时，在 Hexo 读取源文件前扫描已发布文章与普通页面。只处理真实引用的新增、变更和上次未完成的附件。
- 使用内容摘要定位对象。仅在缺失时按条件新建，存储端和公开端均回读通过后才改 Markdown。保留本机原件、备份和可恢复的记录。
- 在用户正常暂存前隔离候选原件，保护已有暂存内容。保持现有文章、短链、主板图、主题素材和部署流程可用。
- 本变更当前仅交付设计。实施范围不含存量二次迁移、自动提交推送、历史改写、远端删除、监听上传或在 Actions 中接入图床。

## Capabilities

### New Capabilities

- [local-attachment-processing](specs/local-attachment-processing/spec.md) 定义本机开关、触发时机、引用解析和文件边界。
- [verified-attachment-storage](specs/verified-attachment-storage/spec.md) 定义原件身份、条件上传、验真、失败重试和凭据隔离。
- [source-attachment-rewrite](specs/source-attachment-rewrite/spec.md) 定义增量判定、原稿写回、Git 隔离、多设备和中断恢复。

### Modified Capabilities

无。`openspec/specs/` 尚无已归档的相关能力。现有迁移记录只作为历史基线。

## Impact

作者首次启用时需要配置本地凭据和备份空间。公开附件会产生 R2 存储和读写请求，原文件中的元数据也会公开。普通读者使用写入 Markdown 的固定链接。仓库的页面校验需要识别新下载地址，生产工作流和主板数据保持不变。

详见[详细设计](design.md)、[配置和数据约定](contracts.md)、[验收与恢复](verification.md)及[实施任务](tasks.md)。
