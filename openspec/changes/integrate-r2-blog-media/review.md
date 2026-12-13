# Design Review Record

[评审入口](proposal.md) · [验收矩阵](verification.md) · [实施任务](tasks.md)

2026-12-13 批准按阶段实施。同源兼容、手动上传工作流、部署顺序保护分别检查和合并。保留站内旧链，不迁文章或 AM5。启用外部引用、回收旧链、代理主域名和删除对象均需另行决定。

## Implementation

- 首期仅限现有审核输入。主分支与已部署版本一致，独立副本工作，冻结旧链与两代应用文件。隔离恢复核对 3,482 个 Git 文件，原件和归档校验通过。同机备份未替代离线异地灾备。
- 维护者确认默认区域、Standard、公开四图和用量条件。环境仅放行 main，按单人维护决定，手动选择阶段并确认 H，不设额外审核人。配置名称核对通过，不据此声称生产写入成功。
- [本地同源候选与验收](../../../catalog/VERIFICATION.md)及[发布说明](../../../catalog/README.md)。未完成线上验收的任务不勾选。以下为设计阶段的历史记录。

## Checks performed

| 项目 | 本轮结果 |
| --- | --- |
| 已发布基线 | `git rev-parse HEAD main origin/main` 均为 `8d09e73c585aba1ee2ffc097349b6c011c146a1c`。读取本地跟踪引用和历史上线记录，未向 GitHub 拉取最新状态 |
| 资料交叉核验 | 评估与测试记录、CSV、旧 OpenSpec、工作流、主题、两套包、发布工具、前端与测试已核查。读取 HEAD 版本与暂停中的工作区差异，未混用 |
| 文件及成品 | 重算 CSV 2,374 项和缓存成品，审核输入及旧快照核对通过。`catalog/release.json` 中 1,723 个文件的长度和 SHA-256 与快照一致，缓存静态资源一致。核对两个历史 JSON 的本地图依赖各 1,714 项，无缺项。详细口径见[基线](baseline.md) |
| 图像只读抽查 | 857 个本地大图 WebP/VP8L 头及宽高与映射相符。用 ImageMagick 7.1.2-36 对 D60、BD60、BD345、E233 解码 RGBA8，四个摘要均等于本地审核值且均有非完全不透明像素。未从工作簿重新转码或重验全部像素 |
| 文档一致性 | 3 个 capability、14 项新增要求、30 个场景、14 行追溯矩阵、25 个待实施任务。检查场景和任务号覆盖、Markdown 相对链接、表格列数与 4 组 JSON 语法。核对示例源、变体和发布清单摘要 |
| 工作区保护 | 复查工作分支、6 项跟踪修改、3 个未跟踪 AM5 目录及空暂存区。两次比对已跟踪 diff 指纹、未跟踪 AM5 文件内容清单指纹、`catalog/.work/` 文件路径/大小/修改时间清单指纹，无变化 |

## OpenSpec validation

在仓库根目录运行 OpenSpec 2.0 严格校验。

```bash
export OPENSPEC_TELEMETRY=0 DO_NOT_TRACK=1 CI=true
openspec list --specs
openspec validate integrate-r2-blog-media --type change --strict --no-interactive
openspec validate integrate-r2-blog-media --type change --strict --no-interactive --json
openspec status --change integrate-r2-blog-media --json
openspec list
```

```text
No specs found.
Change 'integrate-r2-blog-media' is valid
```

严格校验退出码 0。JSON 结果为 `valid=true`、`issues=[]`、`passed=1`、`failed=0`。规划状态 `isPlanningComplete=true`，proposal、specs、design、tasks 四类文档均为 done。`openspec list` 在设计交付时为本变更 **0/25**，旧变更 **33/35**。通过的是设计格式校验，不能替代程序、线上验证和用户审批。
