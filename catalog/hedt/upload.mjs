// 本机命令：把新增的无损大图存入图床，再从公开地址下载核对。
// node hedt/upload.mjs         只列出待上传数量
// node hedt/upload.mjs --run   上传并核对，结果记入 uploaded.json
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { here, sha } from './data.mjs'
import { validate, readSite } from '../../tools/local-r2/config.cjs'
import { transferBoards } from '../../tools/local-r2/motherboard.cjs'

const repo = path.resolve(here, '../..'), images = here + '../.work/hedt/webp/', ledger = here + 'uploaded.json'
const done = fs.existsSync(ledger) ? JSON.parse(fs.readFileSync(ledger, 'utf8')) : {}
const all = new Map(JSON.parse(fs.readFileSync(here + 'media.json', 'utf8')).map((i) => [i.large.sha256, i.large]))
const pending = [...all.values()].filter((o) => !done[o.sha256]).map((o) => ({ ...o, key: 'mb/full/' + o.sha256 + '.webp',
  file: o.sha256.slice(0, 24) + '.webp', lossless: true, mime: 'image/webp', format: 'webp' }))
const load = (o) => {
  const bytes = fs.readFileSync(images + o.file)
  assert.equal(sha(bytes), o.sha256, '本机大图不符 ' + o.file)
  return bytes
}
for (const o of pending) load(o)
console.log('共', all.size, '张，待上传', pending.length, '张', Math.round(pending.reduce((n, o) => n + o.bytes, 0) / 2 ** 20), 'MB')
if (process.argv.includes('--run') && pending.length) {
  assert(!process.env.CI && !process.env.GITHUB_ACTIONS, '只能在本机运行')
  const config = validate(readSite(repo, true))
  const save = () => fs.writeFileSync(ledger, JSON.stringify(Object.fromEntries(Object.entries(done).sort()), null, 1) + '\n')
  let n = 0
  try {
    await transferBoards(repo, config, pending, load, false, (hash, created, time) => {
      done[hash] = time
      if (++n % 50 === 0) {
        save()
        console.log('已核对', n)
      }
    })
  } finally {
    save()
  }
  console.log('上传并公网核对通过', n)
}
