# Baseline and Exceptions

[评审摘要](proposal.md) · [设计](design.md) · [验收](verification.md) · 2026-12-13，所有 MB 均为 1,000,000 B。下列复核只读本地，不代表重建、远端最新状态或公网全量验收。

## Evidence

| 证据 | 结论和使用边界 |
| --- | --- |
| 本地 Git | `nimbusking/nimbusking.github.io`，HEAD、main、本地远程跟踪引用 origin/main 同为 `8d09e73c585aba1ee2ffc097349b6c011c146a1c`。未 fetch。按此提交读取被改动的代码。`catalog/.work/production-c09e17b.md` 和 `production-8d09e73.md` 分别记录 [PR 1 部署](https://github.com/nimbusking/nimbusking.github.io/actions/runs/49141104260)、[PR 2 检查](https://github.com/nimbusking/nimbusking.github.io/actions/runs/49142526046)和[部署](https://github.com/nimbusking/nimbusking.github.io/actions/runs/49142834790)的历史抽查 |
| 暂停现场 | `codex/am5-motherboard-catalog`。已改 `catalog/platforms/index.json`、`catalog/src/{App.vue,Specifications.vue,catalog.ts,style.css}`、`catalog/tools/data.mjs`。未跟踪 `catalog/platforms/{am5,am5-phoenix1,am5-phoenix2}/`，另有被忽略的 `catalog/.work/`。不移动、暂存、清理、切换或在这里运行会重写缓存的命令。HEAD 仅注册 LGA1700。工作区的共用适配器、CPU 规格、固定提交 Raw 及 `revision` 校验均未上线，未读 AM5 工作簿 |
| 评估目录 | `博客图片与附件迁移评估.md`和`媒体与附件清单.csv`为存量依据。CSV SHA-256 `b9b123a6a90748f5c1024745721ce13d0d68e527f9c6cd0e1a9f5668e2405f68`。按 UTF-8 BOM 解析，重读 2,374 行对应的源、缓存成品及主板快照字节与 SHA，全部一致。未把 CSV 当作未来的授权来源 |
| 历史成品 | `catalog/.work/site.json` 记录 HEAD `c09e17b`，是导航合并前已含新菜单的占位构建。模板 `3a6b13f7cd8a906b644d9bffab26f4f9a34b9f03`，`post-meta.njk` SHA-256 `efb15c58c00e1772b527ec70b58fa72025d7503f5cc3e73f4b4b6c3bcd9ebcc6`。Node 24.22.3、npm 11.20.0、Hexo 7.3.0、NexT 8.27.0。重算 `.work/site/` 为 2,866 个文件、817,947,699 B。`VERIFICATION.md` 的 817,885,692 B 与 tar 820,295,680 B 属另一次模拟。差额 62,007 B 不归作媒体收益 |
| 发布清单 | `catalog/release.json` SHA-256 `7913fccfd2b40a524784b7d31b29b87e511ec3a064ce0b7e198c3e3fe58fe56d` 与缓存报告相同。对照 `source/motherboard/`，current 为 1,720 项、545,940,502 B，previous 为 3 项、1,845,351 B。含两个 Markdown 页面输入，非同体积 HTML。所有静态文件与缓存成品一致 |
| 网络交接 | `Cloudflare-R2-接入与回退指南.md`中的 DNSPod、Functions 方案已被任务文件和`R2-测试图片验收.md`更新。沿用 Cloudflare 权威 DNS，根域与 www 为 DNS only 指向 Pages，www 回主站，`img.nimbusk.cc` 已直绑 R2、Active、Access Enabled、最低 TLS 1.2，r2.dev 关闭。这些均为交接信息，未查询后台 |
| 能证明的公网范围 | `/r2-test.webp` 仅为 19,362 B、296 × 320、SHA-256 `00572c11998615c0478fdc30bbd8feb3cf2d46064215adb2c0331c72929b3b36` 的缩略图。历史 EWR 三次 HTTPS 200、HIT、与本地相同，Chrome 从文章和查询页临时加载通过。不能推论写权限、桶名、所有地区、所有对象、CORS 或生产缓存规则已验收。根路径 404 不作为健康指标 |

## Capacity

| 口径 | 实际复核及解释 |
| --- | --- |
| 源树 | `git ls-tree -rl main` 按路径 4,295 个 blob、1,349,964,392 B，按唯一 blob 2,578 个、805,728,372 B。两处 images 各 1,714 份，内容相同。只移走快照大图后路径净值静态约 818,193,294 B，核准输入仍在，唯一内容未必减少 |
| 历史 | 完整本地仓，HEAD 526 次提交，3,387 个历史唯一 blob 逻辑 845,079,136 B，`git rev-list --disk-usage --objects HEAD` 为 782,476,177 B。所有本地引用 534 次提交、3,746 个唯一 blob 逻辑 855,664,333 B，`--all` 可达对象磁盘 783,982,289 B。与服务器计费、克隆传输不同。不改历史，不假定删除快照可缩小 Git |
| 成品 | 主板板图 476 个 427,741,086 B，后置接口 381 个 104,030,012 B。大图 857 个共 531,771,098 B。缩略图 857 个 12,464,922 B。主板 WebP 共 544,236,020 B，距 600 MB 余 55,763,980 B。全站另有 8 个文章 WebP 278,646 B，全站 WebP 为 544,514,666 B。现脚本只限主板快照中的 WebP，另报全站值以防误删 |
| 文章 | 116 个唯一 abbrlink，对应 116 项搜索，61 个附件目录。628 静图 158,120,949 B、14 GIF 77,299,888 B、8 PDF 2,717,929 B、其他 10 个下载 13,177,300 B。合计 660 份、251,316,066 B，660 个独立摘要，文件名含非 ASCII 的 240 份、含空格的 7 份 |
| 合计 | 2,374 份清单文件共 795,552,086 B。其余 492 个文件 22,395,613 B，含页面、数据、脚本、主题与头像。不得把头像、主题或任意 WebP 批量纳入 |
| R2 与流量 | 首批只增加约 0.532 GB 有效对象，另计现有、保留和孤立对象。每次构建上传完整 Pages 包，读者只下载所浏览资源。实际月访问未知，见[情景测算](operations.md) |

### Scenarios

按旧成品减去明确从发布包排除的字节，假设没有额外兼容副本。实际值加上清单、JS、JSON、历史依赖和新内容差量。双份阶段旧文件仍计入 Pages。GitHub 限制与项目预算分别验证，见[运行约束](operations.md)。

| 情景（非实施授权） | 累计移出 B | Pages 剩余 B | 900 MB 余量 B | 主要代价与恢复 |
| --- | ---: | ---: | ---: | --- |
| 仅未来大图外置、存量原样或双份观察 | 0 | 817,947,699 | 82,052,301 | 双份多占 R2，恢复同源引用即可 |
| 只移出 LGA1700 大图 | 531,771,098 | 286,176,601 | 613,823,399 | 旧链决策，恢复对应大图与本地引用或无图 |
| 连主板缩略图也移出 | 544,236,020 | 273,711,679 | 626,288,321 | 再省 12.46 MB 却影响列表外所有预览，保留或恢复站内缩略图 |
| 大图加 GIF，缩略图保留 | 609,070,986 | 208,876,713 | 691,123,287 | 动画依赖外站，恢复 GIF 文件及原链接 |
| 大图加全部文章图片，含 GIF | 767,191,935 | 50,755,764 | 849,244,236 | 正文、摘要、放大、分享均受影响，按文章清单恢复 |
| 大图加全部文章附件 | 783,087,164 | 34,860,535 | 865,139,465 | 增加 PDF 与下载兼容和分发范围风险，恢复本地路径 |
| 全部清单项 | 795,552,086 | 22,395,613 | 877,604,387 | 正文、预览、下载同时外部依赖。逐类逆转，不建议 |

AM5 旧估算约 160,000,000 B 大图，若仍全部进站，单大图增量即令整站达 977,947,699 B、主板 WebP 704,236,020 B，分别超项目预算 77,947,699 和 104,236,020 B。外置且不跨平台去重时两套约 691,771,098 B。旧评估的 310 份样本、152.92 MB 大图和 3.69 MB 缩略图仅供敏感性分析，若只加这批缩略图，回收后约 289.87 MB 再加数据和代码。实际以批准后的唯一哈希集合重算。

## Exception Register

按`媒体与附件清单.csv`保留“未匹配正文直接引用”口径。625 份 `img data-src`、10 份 `a href`、25 份引用方式为空。下表按含表头的 CSV 记录序号定位，25 份合计 7,353,318 B。全部保留并复核，不能推断无人访问。附件与问题引用可能重叠，不把各表相加作为文件数。

| 记录 | 发布路径 | 字节 |
| ---: | --- | ---: |
| 304 | `post/324f2c0b/time-clocks.pdf` | 854,562 |
| 386 | `post/667d5e1a/朋克手机不需要饭圈文化（by 半佛仙人）.xmind` | 752,196 |
| 435 | `post/b7d5f78e/PixPin_2025-09-12_15-49-02.png` | 678,918 |
| 450 | `post/109c2b6b/ReadView事务版本判断过程.jpg` | 661,627 |
| 519 | `post/109c2b6b/File Space Header结构属性及简单描述.jpg` | 576,688 |
| 523 | `post/324f2c0b/The Part-Time Parliament.pdf` | 568,998 |
| 542 | `post/6fac06a2/40.jpg` | 531,109 |
| 617 | `post/324f2c0b/Introduce BASE different with ACID.pdf` | 413,943 |
| 740 | `post/178a5861/netlify_start_post2.jpg` | 319,829 |
| 777 | `post/324f2c0b/Eventually Consistent - Revisited _ All Things Distributed.pdf` | 302,868 |
| 870 | `post/109c2b6b/A_critique_of_ANSI_SQL_isolation_levels.pdf` | 254,239 |
| 1064 | `post/109c2b6b/事务状态转换图.jpg` | 171,797 |
| 1079 | `post/9bb5c5d6/Github Repository Setttings.png` | 166,994 |
| 1126 | `post/109c2b6b/undo日志串成一个链表.jpg` | 151,669 |
| 1132 | `post/109c2b6b/update操作流程.jpg` | 149,361 |
| 1139 | `post/70b658a/AutoCapture_2020-07-26_100443.jpg` | 147,595 |
| 1215 | `post/324f2c0b/chubby-osdi06.pdf` | 117,687 |
| 1260 | `post/1458180/set_root_password.jpg` | 100,633 |
| 1285 | `post/324f2c0b/paxos-simple.pdf` | 95,019 |
| 1308 | `post/3a538a14/支付架构(旧).jpeg` | 85,195 |
| 1326 | `post/ff43c837/InnoDB内存数据对象.jpg` | 77,458 |
| 1396 | `post/178a5861/netlify_start_post1.jpg` | 53,990 |
| 1409 | `post/52d27346/AutoCapture_2020-07-12_195739.jpg` | 49,437 |
| 1445 | `post/178a5861/netlify_add_domain2.png` | 36,461 |
| 1449 | `post/9bb5c5d6/secrets and variables.png` | 35,045 |

### Known Issues

源均位于 `source/_posts/`。同一基线按文章、位置、原目标和问题类型跟踪，行号随正文漂移时重新定位。评审时每一项均为待人工核实，测试只接受同一已知问题，不豁免整篇或整个扩展名。

| 编号 | 位置 | 原问题 |
| --- | --- | --- |
| L1 | `geekbang-wangzheng-ds-algro.md` 401 | `6fac06a2/40.png` 缺失，有同名 JPG |
| L2 | `learning-blender.md` 44 | `PixPin_2025-09-12_15-49-02` 少扩展名，目录有 PNG |
| L3 | `linux-ubuntu.md` 385 | `145818e1/set_root_password.jpg` 与已有 `1458180/` 不符 |
| L4 | `linux-ubuntu.md` 464 | `145818e1/2021-05-08_165324.png` 未见同名源文件 |
| L5 | `learning-mysql-how-to-run.md` 2810 | 论文 PDF 路径含反斜杠 |
| L6 | `learning-java-jvm.md` 1086 | `logfile.log` 当图片，未找到文件 |
| T1 | `tools-tips.md` 322 | 图片语法指向 `winsdksetup.exe` |
| T2 | `learning-java-jvm.md` 940 | 图片语法指向 `hsdis-amd64.dll` |

另有需人工确认的线索，如 `learning-zookeeper.md` 165 的 PDF 路径与 `start-hexo-github-actions.md` 34、43 的空格图片名。原文出现文件名不保证浏览器成功取图。原评估的 7 处外部图片也不进入本地切换表。保留原文与附件，后续另建修复评审，不能为迁移顺手修改。
