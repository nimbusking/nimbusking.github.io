# 发烧 / 工作站平台（HEDT）

X99、X299、线程撕裂者、至强 W 四个查询页，数据和程序独立于主流平台。页面在 `/hedt/<平台>/`，入口在主板数据库首页的“发烧 / 工作站平台”。

## 数据规则

- 参数和图片只用厂商官网与手册。官网查不到本型号规格的不收录，不用第三方资料代替。
- 官方没写的项目留空，页面显示“未确认”。处理器只写“支持 LGA2011-3”之类时，具体系列也记为未确认。
- 国产 X99 主板的芯片组按厂商原文显示，筛选时归入 X99、C612、8 系列、5 系列和未写明五组。
- SATA 数量只计 SATA 3.0，SATA Express 占用的接口计入。只有 SATA 2.0 的主板单独注明。
- 随附的扩展卡不计入板载网口、M.2 和 USB 数量，写在批注里。

2026-12-27 整理：清单 291 款，收录 253 款。有主板图和接口图的 167 款，只有其中一种的 37 款，没有图片的 49 款。没有图片的多为技嘉，官网相册拒绝程序访问。

核心参数由另一轮独立读取厂商原文后比对，不一致的回到原文裁定。最后补回的 5 款技嘉主板没有做这轮比对，由验收时单独核对。

## 没有收录的型号

- 官网和手册站都没找到本型号规格（17 款）：永擎 TRX40D8-2N2T、技嘉 X299 AORUS Gaming 3 Pro、技嘉 X299 AORUS Gaming 7 Pro、华擎 Fatal1ty X99 Killer、华擎 Fatal1ty X99 Killer/3.1、华硕 RAMPAGE V EXTREME/U3.1、华硕 X99-A/USB 3.1、华硕 X99-DELUXE/U3.1、华硕 X99-E WS/USB 3.1、华硕 X99-M WS/SE、华硕 X99-PRO/USB 3.1、华硕 X99-WS/IPMI、技嘉 GA-X99-Gaming 7 WIFI、技嘉 GA-X99-UD3P、技嘉 GA-X99-Ultra Gaming、技嘉 MW54-HP0、技嘉 MW94-RP0
- 官网没有该颜色版的规格（2 款）：七彩虹 iGame X299 Vulcan X Black、七彩虹 iGame X299 Vulcan X White
- 官网页面跳回首页，取不到资料（9 款）：EVGA X299 DARK、EVGA X299 FTW K、EVGA X299 Micro、EVGA X299 Micro ATX 2、EVGA X99 Classified、EVGA X99 FTW、EVGA X99 FTW K、EVGA X99 Micro、EVGA X99 Micro 2
- 双路主板，不在范围内（2 款）：精粤 X99-9D3、精粤 X99-9D4
- 官网没写芯片组或基本规格（8 款）：精粤 X99 GAMING9、精粤 X99M-H D3、精粤 X99M-H D4、精粤 X99M-PLUS D3、精粤 X99M-PLUS D4、精粤 X99M-PLUS-V2、精粤 X99M PRO D3、精粤 X99M PRO D4

## 更新步骤

在 `catalog/` 下运行。采集目录 `.work/hedt/` 不入库。

```bash
python3 -I hedt/import.py      # 采集结果和裁定写入 data/，编号不变
python3 -I hedt/media.py       # 生成无损大图和缩略图
node hedt/build.mjs            # 生成 source/hedt/
node hedt/upload.mjs           # 查看待上传数量，加 --run 上传并从公开地址核对
node hedt/build.mjs --check    # 核对生成结果
```

收录数量变化后，首页也要重新生成：

```bash
node tools/release.mjs --platform lga1151 --media off
```

不要在 `package.json` 里加命令，旧平台的图片核准记录绑定了该文件的内容。

`fields.json` 由 `fields.py` 生成。`data/identities.json` 保存编号，分享链接和收藏都靠它，不能删除。
