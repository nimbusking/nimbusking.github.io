# Design

[评审摘要](proposal.md) · [基线](baseline.md) · [契约](data-contract.md) · [权限与费用](operations.md) · [验收](verification.md) · [操作手册](runbook.md)

## Context

交接代码以 `8d09e73` 为准。已接通的 `https://img.nimbusk.cc` 直接读 R2。保持 `https://nimbusk.cc/`、www 回跳、HTTPS、NexT 主菜单中“首页 → 主板参数查询 → 关于”、`/motherboard/` 目录及 `/motherboard/lga1700/` 查询路径。生产站仍是 GitHub Pages。

`openspec/config.yaml` 指定 `spec-driven`、中文正文和英文结构。隔离运行 `openspec list --specs` 返回空。`add-motherboard-catalog` 的五份增量规格仍在 changes 下，4.7、5.6 未勾选，虽已有较新的部署记录，本变更不代为归档。继承其 `motherboard-media` 的可选撤销、审核归属、无损与按需加载，`blog-catalog-integration` 的隔离和发文约束，以及数据、查询、对比和分享契约。旧设计的站内图路径拓展为外部大图，旧验收手册中“所有公开图片”的预算措辞需区分**站内快照**与**另计的外部对象**，不得改动现有数值或混报。新增能力只写对象身份、发布保证与跨域交付的增量约束。实施前、归档前各复查主规格目录。若旧变更先归档，逐条对齐，发生真正的行为冲突再提交完整 MODIFIED 增量供复审，禁止重复创建、隐式覆盖。

### Current pipeline

1. `catalog/tools/media.py` 和 `codec.py` 处理审核候选。`platforms/lga1700/media.json`、`media-policy.json`、`IMAGE_REVIEW.md`、`CORRECTIONS.md` 记录归属及排除。源图层错位，信任审核后的 `target`。工作簿与暂存缓存不参加日常构建。
2. `buildData` 按平台读取核准字段、ID、校订和媒体，把两种图的短文件名、尺寸、说明放入同一份平台 JSON。`release.mjs` 用 Vite 生成 Vue 包，在隔离目录核验并复制两种本地变体，生成页面和 `catalog/release.json`，切换到 `source/motherboard/`。这是 Git 中预先生成的快照。
3. `_config.yml` 对 `motherboard/static/**/*` 直拷，Hexo 渲染两份入口 Markdown。`.github/workflows/autodeploy.yml` 的 `push main` → checkout v6（现有 TOKEN、递归子模块）→ Node 24、根 node_modules 缓存和 `npm install` → Gitalk 占位替换、克隆 `customer_config` 并替换 `post-meta.njk` → 根 `npm run build`（`hexo generate`）→ `upload-pages-artifact@v3` 上传一次完整 `public/` → `deploy-pages@v5` 发布。`_config.yml` 内旧 `gh-pages` 部署配置不参与此链路。
4. 查询页用同源带 16 位内容摘要的 JSON 和散列 JS/CSS 启动。普通页面和目录没有查询应用。旧前端把两类图都拼到 `/motherboard/static/images/`。生产工作流不安装 catalog，不重建或检查这份快照。

## Goals / Non-Goals

- 先保持技术文章可读可发，再确保大图质量与可恢复性，最后按批准范围减容。普通文章提交无需媒体系统在线。
- 首次仅 857 个已核准大图，重量、替代方案见[容量对照](baseline.md)。缩略图在站内，公开查询不依赖 R2 元数据服务。主板图片质量门槛不降低。
- 本轮仅设计。不改 DNS、桶、访问权限、Secrets、Actions、生产文件或 AM5。不新增 Worker、Functions、图像转换服务、数据库、常驻代理或 Git 历史清理。未选择迁移文章附件或默认将 GitHub Raw 作为备用源。

## Decisions

### D1 · 发文独立

```mermaid
flowchart LR
    A["Markdown 与同名附件目录"] --> B["提交 Git，进入 main"]
    B --> C["原 Actions 根项目安装与主题定制"]
    S["已审 source/motherboard 快照"] --> D["Hexo 生成 public"]
    C --> D --> E["一次完整 Pages 部署"]
    E --> F["原永久链接、搜索与站内附件"]
    E --> G["主板页同源参数和缩略图"]
    G -->|仅用户放大| H["已验证的 R2 大图"]
```

作者继续在 `source/_posts/<slug>.md` 和 `source/_posts/<slug>/` 工作。`post_asset_folder: true`，`post/:abbrlink.html` 使用 crc32 十六进制。保持已有 abbrlink，附件按实际生成的 `/post/<id>/<路径>` 访问。无需命令行上传、迁移标记或修改既有 Markdown。主板专属检查不因纯文章提交而运行，部署不查询 R2 健康或凭据有效期。

| 操作 | 首期处理及边界 |
| --- | --- |
| 新增文章或附件 | 原写法引用本地文件，提交源与附件。由 Hexo 原有机制生成，测试从实际结果反查 URL，不能按 slug 猜发布目录 |
| 同名替换 | 保留原路由，校验本次成品 SHA 对应新字节。浏览器可能在旧 TTL 内看见旧图，要求立即区分时可按作者原习惯换文件名并保留旧副本 |
| 重命名 | 原文已有路径不会被 Git 自动重定向。要保持原文不动就保留旧名文件，新增新名用于后续引用。主动重命名时同一次文章编辑同步其真实引用，保留旧名副本兼容书签，核实无误并另批后才移除。不得用软链接替代 |
| 媒体停机 | 文章仍取站内附件。未验证变更不入主板快照，已上线外图按 D4 降级。无条件继承全部旧文章，迁移检查不借机重写历史问题。现有直推流程不会替作者纠正原文拼错或漏交的文件 |

### D2 · 先验证对象，再合并快照

```mermaid
sequenceDiagram
    participant M as 维护者
    participant C as 可信 main 工具
    participant R as R2 与公开域名
    participant V as 无密钥验证与评审
    participant P as main 和 Pages
    M->>C: 手动指定核准输入提交、范围和发布基线
    C->>C: 只读校验映射、字节、撤回表，输出计划摘要
    M->>C: 审核摘要和公开范围，批准受保护环境
    C->>R: 对缺失键条件写入，核对存储端
    C->>R: 逐个匿名 HTTPS GET 最终 URL
    alt 任一失败
        C-->>M: 仅返回失败项和进度
        Note over P: 继续沿用上版，发文照常
    else 全部符合
        C->>V: 成功清单与工具生成的候选快照
        M->>V: 复核运行后提交独立媒体 PR
        V->>V: 离线重建、两组对照、浏览器及最新基线检查
        V->>P: 人工批准并合并完整变更
        P->>P: 既有 push 构建并部署一次
        P-->>M: 对应提交、线上验收与观察记录
    end
```

| 事件和执行位置 | 输入、责任、输出 | 失败边界 |
| --- | --- | --- |
| 维护者在独立干净副本准备 | 初次 C=T，以交接 SHA 核对输入未漂移。增量以 T 为基底，在同仓独立候选提交 C 中仅放已获准公开的图片、映射及必要校订。未获公开许可的内容连公开分支都不能进入。记录可信 main 工具提交 T 和当前媒体版本 L | 新旧输入不能分两次先后进入 main 使重建失配。若必须先改工具，单独完成仍用旧图的兼容版 |
| 新 `media-publish.yml` 仅 `workflow_dispatch` 于 main | 有写权限的维护者选完整 C、预期 L、阶段。固定 T 的无密钥计划任务只从 Git 对象读取白名单普通文件，禁止执行 C 的任何代码、依赖或工作流。验证 C 属同仓已审范围、差异无额外路径、目录无链接，报告计划摘要 H、增量、公开授权和费用 | 非 main、提交不符、范围漂移、撤回或检查失败即止。样本运行只能产出样本报告 |
| 主线受限环境的独立写入作业 | 维护者核对 T、C、L、H、对象数与目标。用可信工具重新算 H，按[权限边界](operations.md)上传，核验源存储。单独无密钥步骤从固定域名逐个下载，得到完整成功清单 E | 失败只保留脱敏进度，绝不写 main、触发 Pages 或生成可合并引用。重试复用已验证字节，重新做整批放行检查 |
| 无密钥候选作业及维护者 | 用 T、核准输入、L、E 构建确定性快照，输出去敏清单、文件差异表和可重建候选。维护者在最新 main 干净副本重建比对，将 C 的核准差异、E、`release.json` 和生成目录一次放入 PR。大批删除由程序重建清单，不依赖网页全显 diff | 只接受成功运行对应的工件摘要及重建结果。不得从 PR 任意提供的链接下载并执行补丁。无自动写库或自动合并 |
| PR 独立检查与审核合并 | `catalog-check.yml` 按路径无凭据回归。维护者核对基线 L 未变、E 与可信运行相同、文章和模板已复验、所有检查与最终提交一致。人工合并，现有 `push main` 只发布整站一次 | 检查缺席不能视为绿灯。禁止直接将媒体推 main。路径过滤不构成访问控制，不将带 paths 的检查设为所有纯文章提交的必需项 |
| 部署及线上检查 | Pages 消费 Git 快照，发布者记录合并 SHA、run、实际站点版本、容量与[验收项](verification.md) | 站点未验收不标成成功，不直接重跑旧提交覆盖新内容。按[手册](runbook.md)恢复 |

**并发边界。** 写入用每目标桶唯一并发组，所有平台共用，`cancel-in-progress: false`。等待项可能被替换，取消不表示成功。审批前、开写前、候选生成前和合并前核对 L 及撤回表，重复执行同 H 不重复上传或发布。同一 L 竞争时先合并者推进版本，另一份重新规划。只有文章前进时保留 E 的固定输入来源，基于最新 main 重建并重跑差异验证。模板变动重新验证，媒体输入、工具、策略或 L 变化重新签发。发文不排队等上传。

**生产工作流决策。** 分离存储和生成快照本身无需改 `autodeploy.yml`。现状没有跨 run 串行或过期提交拦截，上传锁也管不到 Pages。推荐在第一次对外切换前另审一个小 PR，仅在 deploy 作业加入固定 `pages-production` 并发组、`queue: max`、不取消运行中部署，取得锁后紧邻部署读取可信 origin 的 main 完整 SHA（公开仓只读引用，失败则停止并报告），仅当等于 `github.sha` 时调用原部署动作。过期任务标为未部署且无部署 URL，核对最新任务确已部署，最新失败时修正并重发最新版本。运行中的老任务可能先完成，新任务必在其后，不能靠队列顺序判断新旧。保留触发方式、权限、原 build、Gitalk、主题和一次整包上传，不增加 R2 依赖。

若不批准该小改，保持生产文件原样。只在可协调的独占合并窗口做媒体切换，先排空历史部署，期间有文章提交则文章优先、推迟媒体合并，结束逐次核对最新部署；发现重叠暂停下一阶段并恢复最新内容。此方案仍有直推和重跑竞态，不能宣称自动防倒写。不能保证窗口时保持旧引用。对上传前后 R2 被外部删除的风险同样无法做到跨系统原子提交，用禁删、复验和前端降级控制。

### D3 · 兼容与旧直链

公开大图按全 SHA 寻址，短名保留在本地。双份阶段的新客户端只读外部大图，失败保留站内预览。这样切除旧文件时不会留下隐式本地重试依赖。旧 JS、旧 JSON 和缓存 HTML 使用原本的同源文件，不在原哈希 URL 下改写数据。[契约](data-contract.md)给出跨版本文件集合和撤回例外。

| 处置 | 旧链接、缓存、搜索和外站 | 收益和约束 |
| --- | --- | --- |
| A 保留旧文件，未决定时采用 | 旧图片收藏、外站嵌入和搜索索引仍可取原字节。保留本次切换前已登记的历史依赖 | 存量减容为零，双份占空间。以后新大图可只发 R2，不许不加区分地继续复制新图 |
| B 双份观察后只移出核准大图 | **需明确接受失效**。旧 `https://nimbusk.cc/motherboard/static/images/<24hex>.webp` 大图可能 404。缓存命中暂时可见，过期或新客户端会失败，旧缓存应用可能需刷新。旧 JSON 过期后也可能 404。搜索重新抓取时间不确定，外站与书签无法代改 | 约省 531.77 MB，维持 DNS only。站内短链仍保留所有缩略图。发出旧新映射和迁移日期，优先更新自有引用，维护者另行决定对外通知 |
| C 主域名精确转发 | 另审主域名流量经过能处理 HTTP 的边缘服务，按已批旧大图 URL 到完整新键逐条映射。先试临时 302，验证 GET、HEAD、最终图片 200、摘要、无循环，稳定后才考虑永久跳转。旧 JSON 和缓存脚本仍需单独保留策略 | 可减容且尽量保旧链，但不保证拒绝跨域跳转的客户端可用。先评估规则配额、费用、Pages DNS 检测和证书续期、www、主站可用性和回撤。需原域同源像素读写时转向独立代理评审，普通 3xx 不等价 |

Cloudflare [DNS only](https://developers.cloudflare.com/dns/proxy-status/) 不处理主站 HTTP。另设图片域无法接管旧路径。根域若改代理会影响整个主机流量，即使[转发规则](https://developers.cloudflare.com/rules/url-forwarding/bulk-redirects/)只匹配清单。两种图同目录同短名格式，禁止通配映射、HTML 或自定义 404 冒充图片。无限期旧链、纯静态 DNS only、移除旧文件三项不能同时保证。未获新批准不动域名、旧链或已上线引用。

### D4 · 前端行为

- `main.ts` 仍只向同源取平台 JSON，校验平台、16 位摘要、MIME，并保留其 20 秒超时和重试。`catalog.ts` 用明确标记区分旧本地图与 R2，不能由用户 URL、外部表格或厂商域名白名单指定图床。发布前拒绝不合法媒体。客户端对可隔离的图片字段异常只隐藏对应图种并提示，结构或参数不可信时走数据失败页。
- `App.vue` 普通列表零图片，画廊、详情、对比沿用 `thumbnail.ts` 的视口上下 200 px、原生懒加载兼容和卸载清理。不得预连接、预取、预加载外图。文章和平台目录不注入脚本、样式、域名请求或存储键。
- `Specifications.vue` 保留同源缩略图 Canvas 预览。仅主动放大、切图、重试创建目标 `img`，建议 `referrerpolicy="no-referrer"`。图片单独设 15 秒可重试超时，校验 naturalWidth/Height 与解码完成，修复当前吞掉 decode 异常仍标记成功的路径。以目标、图种和请求序号隔离迟到结果，切图、关闭、销毁时清定时器与监听。缩略图坏仍可开大图，大图坏显示预览或文字，保留图注、重试、切换、Esc 和焦点恢复。无自动轮询、自动跨源备用或损失分辨率的转换。
- 保留原始像素、适应窗口、加减缩放、双击、拖动、双指、方向键、说明和单图缺位。普通图片不做前端逐字节计算，显示成功不能证明内容完整，依赖发布回读和巡检。保留查询、排序、分享 `v=1` 和旧 rev 提示、收藏命名空间、差异比较和 CSV。无图状态关掉画廊，不删参数。

### D5 · 后续接口，不在首期启用

**其他平台。** 注册表提供 `slug → adapter → 已审核图片池`。Raphael、Phoenix 1、Phoenix 2 各用独立 slug、ID、字段、来源指纹与发布状态，允许多个 profile 读取同一核准池。前端只认当前平台和受控交付模式。跨平台按变体哈希复用，不合并型号、授权或说明。当前首期保留 Git 内审核输入，后续如需限制源仓增长，另审私有源档、可恢复清单及离线验证方式后才允许省略新大图输入。现有 Raw 试验如日后恢复，先独立合并适配器及测试，转换为统一契约，移除必须存在的 `remote.revision` 和硬编码 Raw 规则，逐对象通过 R2 验收再启用。旧试验代码留存，不自动探测 Raw。

**文章增量。** 仅在独立评审后启用发布副本转换。优先评估大 GIF，保留帧序、透明、延时、循环和完整字节。迁移不减少读者流量。静态图关注文字、方向、透明及原图精度。PDF 保持同源阅读优先，另测 inline、Range/206、页锚点和 MIME。压缩包、XMind、mmap、CSV、EXE、DLL 等先审来源和分发许可，测下载名、附件响应头、校验值及安全性。未批准的一律同源。

1. 只读扫描成品和源目录，将 abbrlink、原始相对路径、规范站内 URL、内容 SHA、字节、类型及授权范围关联。独立媒体任务按同一先写后验规则产生成功映射。新文章可先同源上线，待后续媒体 PR 才增量切换。
2. 在生产 `npm run build` 后、上传前的独立临时成品中，按批准的 URL **和**本次文件哈希逐一匹配。普通本机 `hexo server`、原 Markdown 与源附件不变。必须另审生产步骤并同步对照构建。旧映射过期、替换、新增、重命名、不可达或校验失败均保留本地原路径，日志报告未切换项。
3. 用 HTML 属性解析器和 srcset 语法解析 `src`、`data-src`、`srcset`、`data-srcset`、`href`、`data-target`、摘要、Fancybox、Open Graph、Twitter 分享图及实际生成的搜索内容。以所在页面 URL 解相对路径，按段解码一次并重新编码，保留 query、fragment 和密度描述。排除外域、代码示例、data URL、模糊大小写、编码分隔符、非法转义和目录越界。CSS、脚本计算地址或其他无法证明覆盖的用法继续同源。
4. 单附件所有相关输出作为一个单元切换，再扫描旧引用、验证预览和下载。旧直链另批，默认保留站内文件。失败丢弃转换副本，直接用本次原成品。将来若移除本地副本后依赖回退，须持续验证包含回落文件的整站仍在预算内，否则不得扩大文章范围。禁止全局字符串替换或构建后通删 WebP。

## Risks / Trade-offs

| 代码位置 | 现状与计划改动 | 主要验收 |
| --- | --- | --- |
| `catalog/tools/{media,codec}.py`、`platforms/lga1700/{media,media-policy}.json`、`IMAGE_REVIEW.md`、`CORRECTIONS.md` | 复用错位、共图、像素记录和核准文件。新增核验读取器，首期不转码、不改 39 项校订。未来新图增加短名写入前的冲突检查 | O1、O2、O3 |
| `catalog/tools/data.mjs`、拟增 `tools/media-plan.mjs` | 现有 `publicImage` 只投影 file/w/h，`imageHashes` 逐平台重建。加入全局登记、来源选择、撤回和完整清单比对，保留文字模式 | O1–O4 |
| `catalog/tools/release.mjs`、`catalog/release.json`、`source/motherboard/**` | 原来总读取复制两种图片、略过缺图的旧 JSON。改为先验输入，再按版本求本地与外部依赖集合，暂存、检查、替换和恢复。快照全由工具生成 | P3、P4、B5 |
| `catalog/tools/drill.mjs` | 原来只复制指定子目录、包文件、tsconfig 和 release。补拷新增的 `catalog/media/`、锁文件和测试依赖，覆盖四种策略、旧版、共图、回退及故障注入。所有写入在副本 | O4、P4、P5 |
| `catalog/tools/site.mjs`、拟增 `tools/site-media.mjs` | 保留原对照，再比较有主板的迁移前后。临时博客只拷根 package/lock、三个配置、themes、scaffolds、source 和依赖，不含根 scripts、catalog 及外置清单。首期无根插件，未来成品步骤需显式带入两组并跑同一入口 | B1–B3、P5 |
| `catalog/src/{catalog.ts,main.ts,App.vue,Specifications.vue,thumbnail.ts,style.css}`、`vite.config.ts` | 区分来源、解码失败和预览，保留本地 Vite `MEDIA=approved` 调试和无图模式，不在全局主题加样式 | B2、B4 |
| `catalog/tests/{catalog.test.mjs,test_import.py,site.spec.ts}`、`playwright.config.ts`、新增对象及发布测试 | 保留原断言及无图、仅 file/w/h 的本地用例。补 v2、两域请求、缓存、异常、增量和双份演练。固定 Node 24，仅子项目或独立锁定的工具依赖变动 | 全矩阵 |
| `catalog/package*.json`、`catalog/README.md`、`VERIFICATION.md` | 新验证入口、锁定依赖、维护手册和分环境记录。保持根包、根锁、配置、主题、CNAME 和原文章原样 | B1、P1 |
| `.github/workflows/catalog-check.yml` | 延续 PR 路径与手动、只读、无生产机密；加入新检查、模拟发文与显式基线。实测现有 20 分钟预算，不足则拆并行只读作业 | P1、P4 |
| 拟增 `.github/workflows/media-publish.yml`、`catalog/tools/` 下上传与验真工具 | 仅手动可信写入，生成清单和候选，不直接部署。与 `autodeploy.yml` 的可选串行保护分 PR | P1–P5 |

## Migration Plan

按[任务](tasks.md)逐个合并独立 PR。`site.mjs` 以 `git diff CATALOG_BASE` 判混改，识别 `catalog/`、`source/motherboard/`、`catalog-check.yml` 和旧 change，准许 `openspec/`，对配置与 about 另作严格检查。它不计未跟踪文件，手动默认基线为自身也会漏差异。先独立交付仍走同源的工具、测试及配套快照，再单独交付媒体工作流，再独立评审生产并发保护，最后才交付双份、回收两次媒体 PR。**同一 PR 拆几个 commit 仍算混改**。不将新工作流和 catalog 改动、文章或根依赖混在一起，不扩大豁免。对大 PR 核对实际检查有运行、显式提供基线 SHA，检查完整 Git 变更集，不依赖网页截断列表。每次先试负例再接受候选。

## Open Questions

仅保留[摘要](proposal.md)的实施授权、公开和费用范围、生产串行保护以及旧链处置。实际桶名与套餐、权限、站点响应、真实访问量等通过[预检](runbook.md)核实，不要求在评审中提交密钥。
