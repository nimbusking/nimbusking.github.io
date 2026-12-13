# Operations and Cost

[评审摘要](proposal.md) · [数据契约](data-contract.md) · [手册](runbook.md) · 官方资料查阅日均为 **2026-12-13**。以下为拟议控制和估算，未查询用户账户、实际流量、权限或账单。

## Access

| 环节 | 可以做 | 明确禁止 |
| --- | --- | --- |
| PR 与手动回归 | `catalog-check.yml`，`contents: read`，checkout 不持久化凭据，固定公共主题快照，隔离模拟、读本地文件 | 不注入环境机密、不用 `pull_request_target` 执行贡献代码、无 R2 写入、无 Pages 权限 |
| 可信计划 | 受审 default branch 上的 `workflow_dispatch`，仓库写权限维护者启动。限制仓库、事件、`refs/heads/main`、完整提交及环境规则，敏感路径由维护者复审 | 不允许任意 URL、桶、命令参数、外仓、符号链接或从未审提交加载脚本、缓存与依赖 |
| 可信写入 | 独立临时运行器、GitHub Environment `r2-media-production`，仅 main、审核指定 H 后解锁。GitHub token 仅 `contents: read`。最小 S3 权限如下 | 无 Git 写、PR 写、Pages、域名管理、授权管理、清桶、无条件覆盖或同步删除；不复用博客部署 TOKEN |
| 匿名验真和构建 | 独立无写凭据作业读取固定公开域名，复算计划和对象摘要，生成去敏收据、候选与校验报告 | 不执行输入提交的工作流，不下载任意验证网址，不发布网站，不将私有资料放 Actions 工件 |
| Pages | 只消费审核合并后的站点快照。保留 Gitalk 定制及 `github-pages` 环境，deploy 为 `pages: write` 和 `id-token: write` | 不取得 R2 机密、访问写接口、上传媒体或等待媒体作业 |

[手动触发](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/manually-run-a-workflow)需工作流已在默认分支，界面仍能选其他分支，故须核验事件和可信 ref。按[环境保护规则](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments)核实套餐、仓库可见性、分支限制、审批人与管理员绕过。当前由唯一维护者在 main 手动选择阶段并核对计划摘要。按已批准的单人安排，环境限制 main，不设置额外审核人。若没有可用的保护机制，不向普通仓库级任务下放写密钥，保留本地模式，另审受控执行方式。不要将媒体任务设计成用 `GITHUB_TOKEN` 推送来触发生产，[此类 push 通常不会触发下游](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow)。采用人工合并和独立的[并发控制](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency)。默认仅一个等待位，`queue: max` 最多 100 个，顺序按开始等待时间，仍需检查真实 main 头。

### Configuration

| 存放位置 | 名称 | 用途 |
| --- | --- | --- |
| 受保护环境 Secrets | `R2_ACCESS_KEY_ID`、`R2_SECRET_ACCESS_KEY` | 分项保存限定单桶的 S3 父凭据。仅交由可信签发步骤，绝不进入构建、命令行、浏览器、仓库或报告 |
| 环境 Variables | `R2_ACCOUNT_ID` | 拼装经审批的 S3 endpoint、选择唯一桶。默认区域。工作流内固定 `R2_BUCKET=nimbusk-media`，不需第四项设置 |
| 非敏感策略和 Variables | `MEDIA_PUBLIC_BASE`、`MEDIA_PREFIX`、`MEDIA_CONCURRENCY` | 应分别等于 `https://img.nimbusk.cc/mb/full/`、`mb/full/` 和初值 4。与受审策略交叉校验，禁止自由注入目标。环境变量对无凭据作业不可见时直接使用仓内同一公开常量 |

按 [R2 鉴权](https://developers.cloudflare.com/r2/api/tokens/)选单桶 Object Read & Write，父权限仍强于仅新增。推荐在受信作业内按[短期凭据](https://developers.cloudflare.com/r2/api/s3/temporary-credentials/)本地签发 30 分钟会话，指定唯一桶、`paths.prefixPaths=["mb/full/"]` 和 `actions=["PutObject","HeadObject","GetObject"]`，不同时设置 scope。精细动作目前仅本地签发支持。上传子进程仅收到会话三项，含临时 session token，内存传递，用完销毁。临时 PutObject 权限本身不能阻止覆盖，必须配合受控程序和条件写。父凭据可被高权限作业滥用，限制修改和批准该工作流的人员，禁共享缓存和候选脚本。审批前检查既有保护，缺少隔离则停止。

新动作固定全长提交，锁定并审核 SDK 与运行环境，不在秘密步骤安装未审依赖。按 [GitHub 安全使用建议](https://docs.github.com/en/actions/reference/security/secure-use)关闭 shell 跟踪及 SDK 调试，派生值即时掩码。只记 run、版本、键摘要、状态码、耗时和计数，禁止打印环境、请求头、签名 URL 或响应转储。若泄漏立即暂停、撤销父密钥、等待短期会话失效并核查对象变化，受控清理泄露日志。例行轮换建议每 90 天及人员变动时，先验证新凭据作用域和样本再撤销旧凭据，记录日期与复验，不把密钥交给文章作者。

## Write and verify

1. 对照审核输入、前版 E 及撤回表计算新增、复用、替换和解除关系。以完整摘要、长度和编码识别，源变体必须是核准目录内无链接的普通文件。首期直接复制。核验 WebP/VP8L、尺寸、透明度及 RGBA8 摘要。新图遵循现有 ImageMagick 7.1.2-36、lossless、exact、method 6、quality 100 和去元数据，原图与成品用同解码器逐像素核验。预览另编，限 360 × 320，质量 78。
2. 在受信写任务中按键限一个在途操作，全局最多四个。先 S3 HEAD，存在则不 PUT。确认为缺失且不在禁止表才 `PutObject` 并设置 `If-None-Match: *`、`Content-Type: image/webp` 及统一缓存元数据。403、目标不明、策略冲突或缺权限不能当作不存在。此批最大约 1.56 MB，单对象 PUT，按对象断点恢复。禁止 `sync --delete` 或 List 全桶推导删除。
3. 按[条件写](https://developers.cloudflare.com/r2/api/s3/conditional-operations/)处理 412，重新读取后仅完全一致可复用。写入超时后立即 HEAD 404 也可能有在途提交，按[一致性说明](https://developers.cloudflare.com/r2/reference/consistency/)等待并用同样的条件重试。源 S3 GET 全量核对字节和元数据，避免 CDN HIT 掩盖源故障。409 锁策略、同键不符、验真不符一律停止。不能靠 ETag、HEAD 或自填元数据代替完整下载。
4. 网络断开、429、5xx 按 Retry-After 或带随机抖动的 2、4、8 秒退避，最多追加 3 次，单请求限 30 秒，整批设运行时间和请求上限，超限暂停。每个对象保存 H、完整 SHA、阶段和尝试次数到脱敏检查点。恢复先复算 H，已存在者重验，续传缺项。旧计划不得直接续跑，检查点不能冒充 E。完成后独立匿名 GET 整个目标集合和合并前复核，按[验收矩阵](verification.md)放行。

## Cost model

**仍有免费额度。** 按 [Cloudflare R2 官方定价](https://developers.cloudflare.com/r2/pricing/)（页面更新 2026-12-08），若按 Standard 且同账户没有其他显著用量，首批大图常驻一个月只占免费存储约 **5.32%**，首次写入和回读也远在免费操作额度内。预期增量账单 **0 美元**。无需另购图床或代理服务。按量超额可能收费，未核实账户套餐、其他项目用量或合同价。

| R2 Standard 月度项目 | 免费额度 | 超出后美元单价 |
| --- | ---: | --- |
| 存储，按 30 天每天峰值平均 | 10 GB·月 | 现行按量 0.015/GB·月。2027-01-01 起新订或重订为 0.0185，此前已订按量用户从 2027-03-15 起为 0.0185。合同客户按续约条款 |
| A 类，如 PUT、LIST | 1,000,000 次 | 4.50/百万次。条件 PUT 返回 412 也计 A |
| B 类，如 HEAD、GET | 10,000,000 次 | 0.36/百万次 |
| R2 直接出站 | 免费 | 不按 GB 收出站费。读操作、其他服务另算 |

免费额度仅适用于 Standard。计费单位向上取整。用账户当月合并后的 GB·月 S、操作次数 A、B 粗估，`ceil⁺(x)=max(0,ceil(x))`。费用约为 `p × ceil⁺(S−10) + 4.50 × ceil⁺((A−1000000)/1000000) + 0.36 × ceil⁺((B−10000000)/1000000)`。例如 10.1 GB·月且 A 为 1,000,001 次会多计 1 GB·月和一个百万次 A。跨调价账期、税费与其他服务以账单为准。

### Scenarios

以下均为假设，按月、十进制 GB 估算。按每个需复验对象 1 次 S3 HEAD、1 次 S3 GET、1 次公开 GET、合并前再 1 次公开 GET 计，假定全未命中且无重试。未命中才产生对应源站读取，HEAD 和失败请求保守计入估算。分批样本、复跑、巡检、其他业务另加，不能将每批的费用先各扣一次免费额度。

| 场景 | 存储或网络量 | 操作和估算 |
| --- | --- | --- |
| 首次完整导入 | 531,771,098 B，约 0.53177 GB·月。三遍正文读约 1.595 GB | 新建最多 857 次 A，完整四次检查估 3,428 次 B。样本为同键，复用不重复写。四图额外验证约 16 B 类操作。无其他显著用量时 $0 |
| 首月再增加 20 个文件 | 例每个 0.62 MB，净增 12.4 MB，旧键暂留 | 假设一次全量复验 877 个，20 A、3,508 B。若 20 次分别发布则需累加各批回读。仅文章提交为 0 次媒体写入和 0 次强制回读 |
| 将来 AM5 额外 160 MB | 两套约 0.692 GB·月，约 6.92% | 每新增唯一对象 1 A，按实际联合集合复核，尚无最终数量。当前不纳入实际用量 |
| 每月 10,000 次放大两图 | 按 477 次板图和接口引用各自加权平均约 898,738 B 和 269,723 B，读者收约 11.68 GB | 20,000 个网络请求。边缘命中 0% / 90% / 99% 时约 20,000 / 2,000 / 200 B 类操作，单独均 $0 |
| 盗链或反复刷新达 30,000,000 次 GET | 若平均 0.6 MB，读者侧约 18 TB，R2 直接出站费 $0 | 90% 命中约 300 万 B，单独 $0。零命中约 3,000 万 B，单独约 $7.20。再加 3,428 次其他 B 就跨入下一计费单位，约 $7.56 |

浏览器本地命中不发请求。估算 `B ≈ 运维读 + 到边缘的请求 × (1−命中率) + 回源重验与重试`，以实际桶指标和账单校正。容量减小不等于读者每次节省同样字节。新域名的额外连接延迟、读者地域、盗链及缓存键碎片需观察。

### Monitoring

按 [R2 Metrics](https://developers.cloudflare.com/r2/platform/metrics-analytics/)记录桶请求、存储与流量，另看域名缓存状态、源站错误和账单。切换周每天复核，稳定后每周及每次发布复核，指标窗口最长 31 天，归档脱敏月汇总。建议按**账户**免费量的 50% / 80% / 95% 或预计月底越线分级处理，依次查来源、暂停非必要批次并优化缓存、暂停扩量并由负责人决定限流或回落。不假定控制台支持全部百分比提醒，可人工核对。按量账户可另设[账单预警](https://developers.cloudflare.com/billing/manage/budget-alerts/)如 $1，账户累计金额越线发送邮件，**不会自动封顶或确保零账单**。即使关闭页面引用，公开旧地址仍可能被访问。异常时核对已有域名规则和请求来源，在权限及套餐允许并获批后对特定路径限速、封禁异常流量，必要时先降级再暂停该域名公开访问。上述额度、提醒和处置均未在账户配置。

## Delivery controls

- 仅通过[已绑定的自定义域名](https://developers.cloudflare.com/r2/buckets/public-buckets/)公开已核准对象。全程 HTTPS、校验证书链及主机，保留最低 TLS 1.2、r2.dev 关闭。公开桶的未引用对象也可能被直接读取。禁自动图像优化、格式协商转码或有损处理，验证常见 Accept 仍返回原始 image/webp，不加不必要的 Content-Encoding。
- 建议首次正式键设 `Cache-Control: public, max-age=14400, s-maxage=86400, no-transform`，兼顾浏览器 4 小时、共享缓存目标 1 天和撤回。先用独立样本测响应头，记录实际 Age、CF-Cache-Status 和本地缓存，确认规则未意外加长。内容更新永远换键。年度 immutable 仅在接受浏览器长期无法召回后对新策略版本另审。不能将单样本 HIT 当成通用命中率。
- [默认缓存](https://developers.cloudflare.com/cache/concepts/default-cache-behavior/)包含 WebP，符合条件且无覆盖时 404/410 可在边缘保留约 3 分钟。不要在上传前探测正式公开键。错误响应不设长缓存。遇到负缓存先查 S3 与规则，等待有效 TTL 或获批后[按精确 URL 清缓存](https://developers.cloudflare.com/cache/how-to/purge-cache/purge-by-single-file/)，复查所有自定义缓存键变体，不能加随机 query 冒充真实路径通过。
- 浏览器用普通跨域 `img` 显示，无需放开任意 [CORS](https://developers.cloudflare.com/r2/buckets/cors/)。Canvas 预览只画同源缩略图。跨域读取像素、脚本 fetch 或需要读取下载响应时，单独审核后只允许 `https://nimbusk.cc` 及必要 GET/HEAD、请求头、暴露头和预检，禁凭据，带 Origin 验证并清理旧缓存。跨域普通链接可打开，不能依赖 download 属性保证文件名或强制下载，另验 Content-Disposition 与 Range。
- 验真程序不跟随 3xx。普通 img 可自动跟随事后改变的重定向，需巡检最终主机，发现漂移暂停、降级并查配置。若要求浏览器强制限制目标，另评估仅查询页的 CSP 与主题兼容。CORS 不阻止盗链。不能按 Referer 缺失一刀切，否则无来源策略、隐私浏览和直接打开都会误伤。

## GitHub limits

按 [GitHub Pages 限制](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)，源仓建议 1 GB，成品上限 1 GB，部署超过 10 分钟会超时，月带宽软限 100 GB。每小时 10 次构建软限不适用于此类自定义 Actions 构建发布。以十进制 1 GB 保守估算，原包与回收后距该值约 182.05 和 713.82 MB。项目依然以 900 MB 提前拦截。源树展开大小、历史磁盘和托管侧统计口径不同，不能以工作区双份推定已超限，需查托管统计。

[自定义 Pages 工作流](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)上传单一 gzip 包内 tar，tar 小于 10 GB、不得有软硬链接。该打包上限不放宽发布限制。另据 [GitHub 仓库限制](https://docs.github.com/en/repositories/creating-and-managing-repositories/repository-limits)，关注单文件 100 MB 强制限制、目录宽度建议 3,000 项及 PR diff 文件展示上限 300。857 路径回收按完整机器清单复核。Actions 运行时长、工件保留费用取决于账户，未计入 R2 情景，预检配额。只保留必要脱敏记录，不长期存整站工件作备份。
