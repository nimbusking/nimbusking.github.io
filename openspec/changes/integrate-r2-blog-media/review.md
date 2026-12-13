# Design Review Record

[评审入口](proposal.md) · [验收矩阵](verification.md) · [实施任务](tasks.md)

2026-12-13 批准按阶段实施。同源兼容、手动上传工作流、部署顺序保护分别检查和合并。双份阶段保留站内旧链，不迁文章或 AM5。维护者在全量验真后批准启用 LGA1700 外部大图。回收旧链、代理主域名和删除对象均需另行决定。

## 2026-12-13 旧图清理决定

[双份部署 #375](https://github.com/nimbusking/nimbusking.github.io/actions/runs/49167443786) 验收后，维护者批准直接清理。选择 G7 方案 B，本次不等待建议的 30 天。以[双份版本清单](https://github.com/nimbusking/nimbusking.github.io/blob/4a5553b25d7b6750c1ba0b14f2351d567480caa7/catalog/release.json)的 `previous` 和 `legacy` 物理文件为清理边界。保留 863 个现行文件及其完整摘要。旧版大图直链将失效，外部嵌图应更新到新地址，仍在使用旧页面的读者请刷新查询页。

- [旧图全集](../../../catalog/media/legacy.json)的 `large` 列出 857 个完整摘要。旧地址为 `https://nimbusk.cc/motherboard/static/images/<前24位>.webp`，对应 `https://img.nimbusk.cc/mb/full/<64位>.webp`。只退役旧版站内副本。
- 同时退役 `static/data/lga1700.{3a70fd23575cbaeb,f5bc8e2f753b733b}.json` 和 `static/assets/{main-CFFxu_6S.js,main-8wuh2Zbh.js,main-CwCTTT2C.css}`。旧入口依赖本地全图，现行 v2 入口与双份版本相同。
- 核准源、缩略图、R2 对象及历史记录继续保留。不得按扩展名批删，不改主站 DNS，不做伪转发。紧急时从双份清单和当前输入重建，保留后续文章。维护者的工作会话授权由本次清理 PR 登记。

[G8 全量只读复验](https://github.com/nimbusking/nimbusking.github.io/actions/runs/49168585554)覆盖 857 个对象、954 条关联，未写入 R2。按双份清单逐项核对，清理候选仅移出 862 份过期文件，合计 535,307,582 B。863 个现行文件的路径、长度和 SHA-256 不变。

## 双份切换依据

- G1 [兼容版回归](https://github.com/nimbusking/nimbusking.github.io/actions/runs/49157118424)和[同源部署](https://github.com/nimbusking/nimbusking.github.io/actions/runs/49157760163)通过，后续 [Pages #374](https://github.com/nimbusking/nimbusking.github.io/actions/runs/49163353113) 发布本次前驱。核对了部署提交、文章、搜索、旧图和两代应用资源。
- G3 [四图复验](https://github.com/nimbusking/nimbusking.github.io/actions/runs/49162294272)通过后按本次授权立即扩批。G4 累计 [100](https://github.com/nimbusking/nimbusking.github.io/actions/runs/49163409384)、[400](https://github.com/nimbusking/nimbusking.github.io/actions/runs/49163814442/attempts/2)、[857](https://github.com/nimbusking/nimbusking.github.io/actions/runs/49164644962/attempts/3) 张。软件包索引和运行元数据曾返回 403。失败后原计划重试，第二批复用 300 个已验证源对象。合计 857 次成功写入，无覆盖。
- [完整验真](https://github.com/nimbusking/nimbusking.github.io/actions/runs/49165679420)只读核验源端和公开端各 857 份、531,771,098 B、954 处关联。按[双份发布清单](https://github.com/nimbusking/nimbusking.github.io/blob/4a5553b25d7b6750c1ba0b14f2351d567480caa7/catalog/release.json)中的计划和收据重建，与候选逐字节一致。切换仅改变放大图请求，保留本地文件和旧数据。需要恢复时按[维护手册](../../../catalog/README.md)在最新文章基线上切回同源。[双份上线](https://github.com/nimbusking/nimbusking.github.io/actions/runs/49167443786)后，857 份公开回读、旧客户端、桌面和手机视口复验通过。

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
