# Data Contract

[设计 D2–D4](design.md) · [发布手册](runbook.md) · 下面是拟议格式。真实样本来自已核准本地输入，所有外部键、状态与版本流转均为示例。**这里没有生产成功凭据。**

## Identity

| 层次 | 身份与边界 |
| --- | --- |
| 来源 | `catalog/platforms/lga1700/media.json` 文件 SHA-256 为 `9ba4cc044efcde0786d0f5481fff8b3f7c987019d7c1d4a4180bfe00b9ff4b5d`。其内部 `sha256` 是工作簿指纹，与 `release.inputs.lga1700` 相同，单独不足以证明图片或审核版本。还要绑定审核清单、策略、校订、身份表、图片、工具和发布目标 |
| 关系 | `(slug, target, role)` 为现行唯一关联，历史增加版本。`target` 为稳定主板 ID，禁止拿 `id`（锚点位置的候选）、行号或型号代替。`role` 为 `board` 或 `rear_io`。来源定位至少为工作簿摘要、sheet、ref、file、原图摘要。每条保留理由、审核结论、图注和可公开范围 |
| 变体 | `(variant, sha256)`，variant 为 thumb 或 large。摘要针对编码后的文件，不混用原文件、RGBA 或 ETag。相同内容须有相同尺寸、字节、MIME、像素摘要。共图不复制对象，引用分别记录 |
| 本地名 | `^[0-9a-f]{24}\.webp$`，前 24 位对应完整 SHA-256。生成、导入、写盘和目标去重前，用同一个全局短名表校验所有平台、变体、当前、旧版和历史保留名。前缀相同而全摘要不同立即失败，隔离两者，另评审扩展命名，不就地覆盖。JSON 的 16 位路径摘要同理 |
| 对象 | 固定 `mb/full/<64位小写十六进制>.webp`。域名、命名空间与对象算法由已审策略固定，不能从表格或用户传入。跨平台不重复拼 slug 或型号。不同文件内容或处理结果用不同键。若同字节不得不更改不可变响应策略，另立经审核的新前缀版本，禁改原键 |

### Worked example

外观样本为 D60，源 `xl/media/image296.png` 锚点候选 `lga1700-000049`，审核后属于 `lga1700-000001`。以下各项按大图 SHA 唯一联接。

| 环节 | 路径或值 |
| --- | --- |
| 原核准文件 | `catalog/platforms/lga1700/images/2a2571a278603b5c3441c421.webp` |
| 双份期间旧快照 | `source/motherboard/static/images/2a2571a278603b5c3441c421.webp` |
| 成品和旧 URL | `public/motherboard/static/images/2a2571a278603b5c3441c421.webp` · `https://nimbusk.cc/motherboard/static/images/2a2571a278603b5c3441c421.webp` |
| 新键 | `mb/full/2a2571a278603b5c3441c421103ec0c13cea59c3cec6c7b9493ad865e4378497.webp` |
| 目标 URL | `https://img.nimbusk.cc/mb/full/2a2571a278603b5c3441c421103ec0c13cea59c3cec6c7b9493ad865e4378497.webp` |
| 缩略图不变 | `/motherboard/static/images/959d029d0697d180b7028e75.webp`，327 × 320、25,414 B |

**审核计划的单条投影。** 实际对象表按 SHA 唯一，引用表引用对象摘要。仅示范字段，不替换现有 media.json。

```json
{
  "schema": 1,
  "sourceCommit": "8d09e73c585aba1ee2ffc097349b6c011c146a1c",
  "mediaFileSha256": "9ba4cc044efcde0786d0f5481fff8b3f7c987019d7c1d4a4180bfe00b9ff4b5d",
  "workbookSha256": "863123f899701e6958ecfabaf76c0ab89ab61118b7136176c8882ff9324b30df",
  "platform": "lga1700",
  "target": "lga1700-000001",
  "role": "board",
  "review": {
    "sheet": "Sheet1",
    "ref": "D60",
    "file": "xl/media/image296.png",
    "originalSha256": "9c4c1d8b8674cbd5be03d48f18660de4085d7835d44fc178e7156bdceec5ee9e",
    "reason": "白色 EDGE，Mini-ITX。",
    "siteApproved": true,
    "r2Approved": false
  },
  "large": {
    "file": "2a2571a278603b5c3441c421.webp",
    "sha256": "2a2571a278603b5c3441c421103ec0c13cea59c3cec6c7b9493ad865e4378497",
    "rgbaSha256": "1451e850f2d842e2c63271cc7fe5f1eba141d9dd7551ed0287a5eb75c960954e",
    "w": 1150, "h": 1125, "bytes": 1104724,
    "format": "webp", "mime": "image/webp", "lossless": true, "alpha": true,
    "key": "mb/full/2a2571a278603b5c3441c421103ec0c13cea59c3cec6c7b9493ad865e4378497.webp"
  },
  "thumb": {
    "file": "959d029d0697d180b7028e75.webp",
    "sha256": "959d029d0697d180b7028e751bcc8d448a194afa26d676f133996155078f18c4",
    "w": 327, "h": 320, "bytes": 25414, "mime": "image/webp"
  },
  "state": "planned"
}
```

**共图与版本演算。** 首两项为真实共图。后两项为假设输入，不表示 AM5 已有该型号或核准了相同图片。A、B 是示意别名，落盘必须解析为实际完整摘要，未解析或未核准即拒绝。

```json
{
  "A": {
    "sha256": "5fe032ca7539ef8e7723b7b938de2b292bc7350da1e83d0e5b98417aaa9cb3f7",
    "w": 1994, "h": 594, "bytes": 987096, "mime": "image/webp",
    "thumb": "73d5ddbb63300957a2d8beb6.webp"
  },
  "changes": [
    {"version": 1, "target": "lga1700-000024", "ref": "BD345", "role": "rear_io", "use": "A"},
    {"version": 1, "target": "lga1700-000025", "ref": "BD346", "role": "rear_io", "use": "A"},
    {"version": 2, "target": "am5-phoenix1-000001", "role": "rear_io", "use": "A", "exampleOnly": true},
    {"version": 3, "target": "lga1700-000024", "role": "rear_io", "replace": "A", "use": "B", "exampleOnly": true},
    {"version": 4, "target": "lga1700-000025", "role": "rear_io", "withdraw": "A", "exampleOnly": true}
  ]
}
```

例中 A 的现行引用数依次为 2、3、2、1。若只是例行替换，旧版仍能引用 A。若撤回的是授权关系，必须让含该关系的旧数据退役。若 A 的内容被全局禁止，全部平台及衍生图同时处理，不能因仍有另一型号引用而保留展示。

## Verification receipt

### Deterministic inputs

- `T` 为受信 main 工具提交。首批用 `C=T` 并与 `8d09e73` 的已核准图片树和 media.json 对照。增量用以 T 为基底的独立候选 C，固定完整 Git SHA，检查 T 到 C 的完整差异仅含约定审核输入。`L` 为合并前 `catalog/release.json` 原始字节 SHA-256。新提交的 SHA 在生成候选时未知，禁止把它写进自身。
- 生成计划。对每个受控路径以仓库相对路径、字节长度、完整 SHA-256 构建清单。含平台注册、媒体和文字审核输入、校订、变体、策略、撤回表、工具及锁文件。对象按完整 SHA，关联按平台、target、role 排序，拒绝重复键和非普通文件。固定 UTF-8、字段字典序、整数、无多余空格或换行，不引入绝对路径和当前时钟。计划内容包含 T、C、L、交付模式、目标环境标识、域名、前缀、策略版本和上述集合。`H = SHA256(计划规范字节)`。
- 审批与 H 绑定。计划中允许上传的布尔结论须来自独立公开审核记录，维护者手动指定 H 且环境分支检查通过后才有写权。顺序为 `planned → approved → stored → verified → published`，失败记 `failed` 和失败阶段，撤销记 `withdrawn` 并隔离所有重试。只在生产验收后于独立台账标 published，不回写 E 触发二次部署。验真过的对象与“整个批次可发布”分开。

### Receipt and release

`E` 是无机密的、只读的验真记录。下例展示**被拒绝的部分运行**，真实通过时所有必填值都须存在。不得将缺项、假摘要、空数组或示例当作成功。成功版的对象数组按 SHA 排序，每个唯一对象一项。

```json
{
  "schema": 1,
  "status": "incomplete",
  "run": null, "attempt": null, "verifiedAtUtc": null,
  "toolCommit": null, "inputCommit": null,
  "parentReleaseSha256": "7913fccfd2b40a524784b7d31b29b87e511ec3a064ce0b7e198c3e3fe58fe56d",
  "planSha256": null, "relationsSha256": null,
  "policyVersion": 1, "destination": "public-mb-v1",
  "base": "https://img.nimbusk.cc/mb/full/",
  "expectedObjects": 857, "expectedReferences": 954,
  "verifiedObjects": 0, "objects": []
}
```

| 数据 | 生效条件和保存位置 |
| --- | --- |
| 成功记录头 | `status=verified`，run ID、attempt 正整数、UTC 验真时间、T、C、L、H、全关系摘要、策略、目标别名及 base 准确一致。另存非敏感计划索引供离线复建。不可用“最近一次成功”模糊绑定 |
| 每个 `objects[]` | `key, sha256, bytes, mime, w, h, rgbaSha256, alpha, format, lossless` 全量来自对实际下载的核验，与计划值相等，另记录 `https=true, status=200, redirects=0, storeVerified=true, publicVerified=true` 和实收缓存头。首批集合精确相等，计数 857/857、954/954、合计 531,771,098 B。后续按候选集动态计算，零悬空、零多余、零重复 |
| 持久绑定 | E 规范字节的 SHA 为 K。拟在 `catalog/media/receipts/<K>.json` 与 `catalog/media/plans/<H>.json` 存去敏记录，二者均视作公开 Git 内容。`catalog/release.json` 兼容 `modes/inputs/current/previous`，新增 `delivery[slug]`、`parentReleaseSha256`、`planSha256`、`receiptSha256`、`previousDependencies`、`legacy`、`withdrawalsSha256`，不把 E 放入 source。旧版本无 delivery 时按同源解释。绑定顺序为计划 → E → release → 合并 SHA 与部署证据，哈希不循环 |
| 合并门禁 | 评审人在可信仓库核对运行 ID、attempt、workflow 路径、触发者、T、环境与计划确认和成功结论，下载同一运行的公开安全工件比对 K、H、L 及候选文件树摘要。复建时使用受信工具，不能仅相信 PR 自报的 status 或一起伪造的 SHA。记录证据到受控台账。建议新激活前有效期 24 小时，过期、目标变动或运行证据不可核验时重跑。合并前重验完整公开集合，失败撤销放行 |
| 离线重建 | `--check` 从已存的版本绑定、前驱索引、清单及审核文件复算 H、K、关联、所有静态字节和引用集合。历史输入摘要留在不可变前驱索引，不能以当前 main SHA、当前时间或公网替代。相同媒体随文章重发无时效门。工具变动不改已验记录，激活新交付版本时按新 T 另发 E |
| 私有台账 | 原工作簿、未核准原图、授权材料、审核人信息、实际账号与桶对应关系、完整运维诊断、备份定位和清理批准留在受控存储。密钥仅存指定机密管理处。仓库内已有的核准说明、来源坐标和摘要已公开，不应误当私有。禁止将原始日志、凭据、签名 URL 或本地路径写入工件 |

### Browser payload

```json
{
  "schemaVersion": 2,
  "platform": "lga1700",
  "boards": [{
    "id": "lga1700-000001",
    "media": {
      "board": {
        "alt": "Msi Mpg Z790I Edge WiFi 主板外观",
        "thumb": {"file":"959d029d0697d180b7028e75.webp","w":327,"h":320},
        "large": {
          "source":"r2-v1",
          "sha256":"2a2571a278603b5c3441c421103ec0c13cea59c3cec6c7b9493ad865e4378497",
          "w":1150,"h":1125
        }
      }
    }
  }]
}
```

仅摘出相关字段，真实数据仍含来源、品牌、字段、完整参数、链接、图片说明及可选 caption。v1 维持旧本地 file/w/h，兼容更早含 sha256 的形态。v2 仅供新 JS，thumb 仍是本地短名，large 只接受固定 `source=r2-v1` 与 64 位小写摘要，无 `url`、`revision`、`file` 或可变 host。整型尺寸必须为正并与登记相符。客户端仅用常量 base 加摘要和 `.webp`，无用户名、端口、反斜杠、query、fragment、编码路径或协议相对地址。校验失败不发请求。数据内容变动自然生成新 JSON 路径，查询链接的 v 和稳定 ID 不跟随 schema 变动。

## Dependency closure

`modes[slug]` 继续为 `approved|off`。`delivery[slug]` 为 `local|dual|remote|none`。仅允许 approved 配前三种，off 配 none。物理清单中 current、previous、legacy 按路径互斥，按此顺序归属，共用项只写一次且摘要必须一致。另存每个版本的逻辑依赖索引，包括重叠项及其版本来源。外部对象只登记在 E 或兼容记录，不伪装成本地文件。

| 版本 | current 需要 | 旧依赖和处理 |
| --- | --- | --- |
| V0 本地 | v1，缩略图与大图 | 当前 `3a70fd23575cbaeb` JSON 1,586,455 B，上一 `f5bc8e2f753b733b` JSON 1,731,463 B，各引用相同 1,714 个短名。原 previous 另有旧 JS/CSS。首次工具升级即冻结这两套静态依赖的明细，不能因一次工具发布提前失去旧版 |
| V1 双份 | v2，缩略图、E，外部大图 | 前一版仍需本地两种图，用 previous 补缺。另将上述旧直链与旧应用依赖登记到 legacy 保护集合，即使版本自然轮换也不丢。所有文件计入预算。后续新图无已承诺旧地址时无需为其补新大图直链 |
| V2 回收 | v2，缩略图和 E | V1 只依赖远程大图与本地预览。按**新发布策略版本**推进，即使两个 v2 JSON 相同也能区分两次发布。批准 B 才能显式退役旧本地依赖及清单中的旧链。批准 C 则保留所需旧 JS/CSS/JSON 并把对应大图依赖记录为已实测的精确转发。任何依赖无法解析时阻断 |
| 关闭图片 | v1 纯文字，无媒体引用，禁用画廊 | 全量 off 演练中 current/previous 无图或含图数据，不继承外部依赖。已有直链保护未解除时另保留获准的 legacy 静态集合并计费计容，不能声称物理零图。需彻底撤图时走独立撤权审批，清除受影响 legacy |

1. 原 `release.mjs` 同版取 old.previous，否则取 old.current，跳过历史 WebP，旧 JSON 任一图片不在 current 就跳过。新实现先验证旧物理清单，再从候选数据、保留版本和旧链承诺分别枚举依赖。v1 图片核对本地文件，v2 外图核对该版收据和禁用表，旧 JS 按其配套 JSON 解析。previous 保留最近一次不同有效发布的必要静态文件，不无限传递其 previous。正常换图保留旧缩略图、旧对象及旧版收据。仅复制枚举出的普通文件。
2. 以交付策略、平台集合、输入和输出摘要、收据及旧链决定识别同版。同版检查复用已存前驱，不重设 L、不换代、不引入新时间戳。逐一校验 `current ∪ previous ∪ legacy` 和外部闭包。显式退休表要有版本、路径、缘由、批准和恢复位置，拒绝未列明的删除、路径穿越、软硬链接和散列名冲突。C 模式下撤回转发需先恢复同源文件。
3. 独立临时目录构建，校验后沿用 rename 与失败还原。目录和 release 文件并非单次原子写入，在切换前记录旧清单摘要和备份位置，独占写锁，进程中断后先校验成对状态并恢复，未完成不可入 PR。Git 单次合并提供一致快照。不得手改成品、先在 main 添加引用再补图或在 public 末尾通删。
4. 例行替换保留旧键。撤回关联则从 items 转到 omitted，保留审核证据，禁用对应关系。旧 JSON 不可原址改写，须连同依赖失效范围整份退役并记录强制刷新影响。禁止内容时按原图和变体逆查所有关系与缓存，禁用优先于旧链承诺及回滚，必须有明确撤权授权。既有 Git 历史及读者副本无法靠重新部署抹除。普通垃圾回收另见[手册](runbook.md)。
