# 文章图片与下载附件

## 写作和发布

存量文章在 [Markdown 原稿](../../source/_posts/) 中直接引用 `https://img.nimbusk.cc/`。推送到 main 后，[Pages 工作流](../../.github/workflows/autodeploy.yml) 执行 `npm run build`，直接发布 `public/`。构建时不上传到 R2、不改写文章链接，也不读取 `POST_IMAGES_LOCAL`。原来的文章图片和主板图片工作流只在[归档目录](../../.github/archived-workflows/)保留。

本地短链仍按 Hexo 的 `post_asset_folder` 规则使用。例如，文章 `source/_posts/example.md` 的 `abbrlink` 为 `deadf00d`，把新图放到 `source/_posts/example/figure.png`，在正文使用 `![示意图](deadf00d/figure.png)`。同名目录里的附件会随 Hexo 构建输出。仅在本机留存的新附件也要在提交前换成已验证的远端链接，并检查 Git 暂存区。可按[本机附件上传手册](../local-r2/README.md)在个人配置中启用本机处理，先运行 `npm run r2:plan`，再用 `npm run build:local` 上传、验真、精确排除原件并将短链换成公开地址。默认关闭，CI 强制跳过。新下载使用 `files/v2/`，以下存量清单仍保持只读。

## 存量归档

- 原件单独备份在本地磁盘，按 `media/posts/<文章目录>/<文件名>` 存放。Git 只保留原稿、核验清单和历史收据。旧站点的 `/post/<abbrlink>/<文件名>` 地址没有重定向。
- [图片清单](approved.json)与[历史收据](receipt.json)对应 642 张图片。清单中的 `referenced` 仅记录上次构建后替换的 625 张。原稿迁移另外修复了 7 张图片的引用，最终引用 632 张，剩余 10 张只保留副本。公开路径为 `posts/v1/<SHA-256>.<实际格式>`。
- [下载清单](downloads.json)记录从本机上传并回读核对的 18 份附件。用 `base` 加 `key` 获取公开地址，`file` 对应归档相对路径，`path` 是原站路径。13 份有原文链接，另 5 份 ZooKeeper PDF 仅归档。下载地址为 `files/v1/<SHA-256>.<扩展名>`。
- 两处旧引用缺少原件。Ubuntu 文章中的 `2021-05-08_165324.png` 已去掉失效插图，JVM 文章里的 `logfile.log` 保留为文件名。

## 本地复核与恢复

在仓库根目录使用 Node.js 24 执行以下离线检查。默认核对清单、文章归属、下载对象键和历史图片收据。设置 `POST_MEDIA_ARCHIVE` 指向备份中的 `media/posts` 目录后，还会逐一核对 660 份原件的长度和 SHA-256。

```bash
node --test --test-isolation=none tools/post-media/*.test.mjs
npm run build
```

旧版 `deploy.mjs` 和发布收据只用于追溯历史迁移，日常构建不执行它们。R2 文件异常时，按清单从本地备份取回原件，先核对 SHA-256 和公开访问结果。需要恢复站内托管时，在最新版本中将对应原件复制到文章同名目录，把相关 Markdown 链接改回短链，重新构建并核对容量与链接后再发布。
