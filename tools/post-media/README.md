# 技术文章的原图发布

## 平时写作

继续写 `source/_posts/*.md`，附件放同名目录，Markdown 的相对引用照常使用。常规提交不运行上传、联网验真或主板工程。纯本地预览及 `npm run build` 仍使用站内原图。

上传到 Pages 前，工作流在独立目录按[已验真清单](approved.json)改写图片属性。只接受原路径与 SHA-256 同时匹配、在原文章有明确图片引用且获准退役的版本。缩略图、PDF、压缩包、其他下载和当前 17 张未引用图片继续使用站内文件。改名时更新文章链接，仍需兼容旧地址的请保留原件。同名替换、改名、新图及无法确定归属的引用先按原路径随文章发布。

## 复查和迁移

1. 先将文章和图片按常规方式同源发布。本次清单冻结为 642 张，`referenced` 表示准许切换并停止提供旧直链。以下步骤用于本批复查和首次上线，不能直接改线上清单追加新图。未来扩批需先通过独立变更支持候选清单，保持线上清单和收据配对。逐图核对格式、尺寸、帧数、引用和哈希，新字节使用新键，另行更新核准范围和严格测试。
2. 在可信主线执行 `node tools/post-media/publish.mjs plan`，核对输出的清单摘要、文件数和总量。[手动工作流](../../.github/workflows/post-media-publish.yml)只接受当前 main 的提交 SHA 和该清单 SHA-256。`publish` 按需新增，`recheck` 仅回读。先验证四种格式最大样本，再处理其余文件。失败后核实输入和费用，重跑同一计划只补缺失对象。禁止覆盖、自动删除和存储凭据落盘。
3. 仅使用同一成功运行、同一次尝试的 GitHub 收据。核对源端、公开端记录后，将下载的 `receipt.json` 和其完整 SHA-256 写入对应的收据文件和 `release.json` 的 `receipt` 字段。不能以部分运行、模拟数据、失败或过期尝试代替。首次切换的收据须在 24 小时内且对应 PR 基线。独立提交后通过检查、全量公开复验及旧链审批才可合并。
4. 使用 Node 24，在已安装博客依赖的干净副本执行下列命令。最后一条联网读取所有已核准图片，输出目录为 `post-report`，不要提交运行日志。

```bash
node --test --test-isolation=none tools/post-media/*.test.mjs
npm run build
node tools/post-media/deploy.mjs public "$RUNNER_TEMP/post-preview" --strict
node tools/post-media/publish.mjs public
```

本地运行请将 `$RUNNER_TEMP/post-preview` 换成未创建的临时目录。验收时核实 GitHub 实际发布包、公开响应和最新文章，检查相对路径、分页、分享、懒加载、放大、动图和非图片下载。出现已批准清理范围以外的差异应停止切换。

## 恢复

转换失败自动选择当次构建原始 `public`。旧地址退役后，R2 暂时不可访问会影响线上文章图片。需主动恢复时，将仓库变量 `POST_IMAGES_LOCAL` 设为 `true` 并发布最新主线，或用独立 PR 临时停用成品转换步骤，上传目录改回 `./public`。先核对回退容量，保留所有新文章与当前主板快照。复验同源图片可读后，再按上文重新验真、审批恢复切换。不要部署旧整站工件。

详细边界见[文章图片迁移规范](../../openspec/changes/migrate-technical-post-images/design.md)。
