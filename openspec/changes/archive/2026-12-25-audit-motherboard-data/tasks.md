# Tasks

范围包括核对已有数据和补充空缺。先读 [design.md](design.md) 和 [spec.md](specs/motherboard-data-audit/spec.md)。三个平台由三个 Codex 线程并行，各写各的目录。线程不改本文件，由 Claude 验收后勾选。

## 1. 准备（Codex）

- [x] 1.1 读仓库根目录 `AGENTS.md` 和设计中列出的数据说明。确认工作区里 `_config.yml` 的 `local_r2.enable: true` 是用户的本机设置，不改动、不提交。
- [x] 1.2 核对 `catalog/.work/audit/baseline/` 三个文件的摘要。不符时停止并报告。
- [x] 1.3 三个平台各试做 5 条，运行验收脚本加 `--partial`，格式通过后再全量展开。

## 2. 审核 LGA1700，479 条（Codex）

- [x] 2.1 对全部记录做内部一致性检查，保存线索。
- [x] 2.2 逐条核对字段，登记资料和覆盖结果。
- [x] 2.3 补充空缺，重点是无线状态和 PCB 层数。核实全部线索，写入问题清单或在小结中说明排除理由。
- [x] 2.4 写小结，运行 `python3 catalog/tools/audit_check.py --platform lga1700` 并通过。

## 3. 审核 AM5，339 条（Codex）

- [x] 3.1 对全部记录做内部一致性检查，并对照同一型号的三张表。
- [x] 3.2 逐条核对字段。同一型号可共用资料，但三张表各自给出结论。
- [x] 3.3 补充空缺。核实 B650 / B650E / X870 归类线索，说明是有意归类还是填错。
- [x] 3.4 写小结，运行 `python3 catalog/tools/audit_check.py --platform am5` 并通过。

## 4. 审核 LGA1851，353 条（Codex）

- [x] 4.1 对全部记录做内部一致性检查，并对照品牌 JSON 与页面数据的转换。
- [x] 4.2 逐条核对字段，问题的 `reason` 中写明品牌文件和字段。
- [x] 4.3 逐个查找空缺字段，补充厂商已公布的内容。检查同系列姐妹板之间有没有串行。
- [x] 4.4 写小结，运行 `python3 catalog/tools/audit_check.py --platform lga1851` 并通过。

**到此停止，通知用户交给 Claude 验收。**

## 5. 审核验收（Claude）

- [x] 5.1 确认规范和脚本未被改动，重跑三个平台的脚本。
- [x] 5.2 复核确认级别的问题和抽样的一致结论，记录在 `verification.md`。
- [x] 5.3 输出已验收清单 `accepted.json`，把拿不准的问题交给用户决定。

## 6. 修正（Codex，5.3 完成后）

- [x] 6.1 按设计增加 AM5 和 LGA1851 的文字校订比对规则，补上“改动原有内容必须失败”的测试。
- [x] 6.2 录入已验收清单，重建快照和校订记录，逐条确认数据差异仅限清单。
- [x] 6.3 更新测试黄金值，在干净副本中运行 `test:r2` 和主板的 `test`、`check:media`、`check:release`、`test:release`、`check:site`、`check:site -- --with-post`、`check:site:media`、`test:e2e`，全部通过。
- [x] 6.4 主板改动单独提交到本地 `main`，不推送。

## 7. 最终验收与发布（Claude，用户批准）

- [x] 7.1 复核差异、收据比对规则和测试结果。
- [x] 7.2 用户批准后推送，核对部署和线上数据，归档本变更。
