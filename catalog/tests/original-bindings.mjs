import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { gunzipSync } from 'node:zlib'
import { root } from '../tools/data.mjs'

// 补录前三个平台的图集凭证。原始记录须与它们逐字节一致。
// 大图后来换成压缩版，当时的图片清单存于 archive/。这里在临时目录放一份仓库副本，
// 只把图片清单换回存档，再用同一套工具核对历史凭证。工具文件受现行凭证锁定，不为此改动。
export const archived = slug => gunzipSync(fs.readFileSync(new URL('archive/' + slug + '-media.json.gz',import.meta.url)))
const copy = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'catalog-archive-')))
process.on('exit',() => fs.rmSync(copy,{recursive:true,force:true}))
for (const name of ['platforms','media','tools','src','package.json','package-lock.json','release.json'])
  fs.cpSync(path.join(root,name),path.join(copy,name),{recursive:true})
for (const slug of ['lga1700','am5','lga1851'])
  fs.writeFileSync(path.join(copy,'platforms',slug,'media.json'),archived(slug))
const { registry } = await import(pathToFileURL(path.join(copy,'tools/media-plan.mjs')).href)
export const originalRegistry = (slug,key) => registry([slug],key)

export const originalBindings = {
  "lga1700": {
    "issuer": "actions-v1",
    "delivery": "remote",
    "receiptSha256": "a918ebc2ea4d5ccb301b37a1371b85975fed6d98f62f7472477c0617197cc18b",
    "planSha256": "a58d8283d44c815e79d847921a234a6bf4b46ab503b62777709793f19727d3b2",
    "parentReleaseSha256": "3ea8b451b7ccf86beec4ae1948e77651718c073d9626c700a271c2e821eec003"
  },
  "am5": {
    "issuer": "local-r2",
    "delivery": "remote",
    "receiptSha256": "35dbe5b5262dbe9711583af4e9caae3734979855f0eb195669dfaaddecc41051",
    "planSha256": "c38cb722f66cc7eb773ea890f0be414cdc6dfaf228215f375850cc02b768355d",
    "parentReleaseSha256": "e3f71e182cf2aa5fc3f1b820a06e5ea4bbaa90d88acec6fe65a8dc330003fbf8"
  },
  "lga1851": {
    "issuer": "local-r2",
    "delivery": "remote",
    "receiptSha256": "087d2238fc2a9fee6274e36788289a319b2850962696962b36f0c387dfeda218",
    "planSha256": "ed62cf5cecdef853d5f3eda4f801424497451306074c8ae0479af2f14f327cab",
    "parentReleaseSha256": "ec2ce144a79323021eee03ea7d1069a89fdff0686a825a8a3e78ff16b0b5811d"
  }
}
