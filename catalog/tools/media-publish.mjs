// Read-only commands. The archived Actions publisher cannot create new receipts.
import assert from 'node:assert/strict'
import { parseArgs } from 'node:util'
import { fileURLToPath } from 'node:url'
import fs from 'node:fs'
import { root, sha } from './data.mjs'
import { evidence, regular } from './media-plan.mjs'
import { bindings, candidateBinding, checkPlatform, freshObjects } from './media-bindings.mjs'
import { inspectWebp, verifyPublic } from './media-transfer.mjs'

export function mediaTargets(release,platform,receipt) {
  if (platform === undefined && receipt === undefined) return Object.keys(release.modes)
  assert(platform && /^[a-f0-9]{64}$/.test(receipt),'候选复验同时指定平台和收据')
  return [platform]
}

async function main() {
  const { positionals, values:{platform,receipt} } = parseArgs({
    allowPositionals:true, options:{platform:{type:'string'},receipt:{type:'string'}}
  })
  const [command] = positionals
  assert(positionals.length === 1 && ['check','plan','public'].includes(command))
  const network = command === 'public'
  assert(!network || !(process.env.CI || process.env.GITHUB_ACTIONS), '公开复验仅限本机')
  assert(network || (!platform && !receipt),'离线检查仅查询已激活版本')
  const bytes = regular('release.json')
  const release = JSON.parse(bytes)
  const active = bindings(release)
  const targets = mediaTargets(release,platform,receipt)
  let verified = 0
  for (const slug of targets) {
    if (!receipt && release.modes[slug] === 'off') {
      assert(!active[slug] && release.delivery[slug] === 'none')
      console.log(slug,'无图')
      continue
    }
    const binding = receipt ? candidateBinding(receipt,sha(bytes)) : active[slug]
    const reg = checkPlatform(slug,receipt ? 'remote' : release.delivery[slug],binding,Boolean(receipt))
    if (network) {
      if (!binding) continue
      const output = root + '.work/public-' + receipt + '.json'
      if (receipt && fs.existsSync(output)) fs.renameSync(output,output+'.prior')
      let done = 0
      // 候选凭证只复验本次核对过的图片。不带参数时仍全量复验已上线的平台。
      const objects = receipt ? freshObjects(evidence('receipts',receipt),reg.objects) : reg.objects
      await verifyPublic(objects,{onProgress:({stage})=>{
        if (stage === 'verified' && ++done % 50 === 0) console.log(slug,'公开端已复验',done)
      }})
      if (receipt) {
        assert.equal(sha(regular('release.json')),sha(bytes),'公开复验期间父清单变化')
        checkPlatform(slug,'remote',binding,true)
        fs.mkdirSync(root + '.work',{recursive:true})
        const proof = {slug,receipt,parent:sha(bytes),checked:new Date().toISOString()}
        const tmp = output + '.' + process.pid
        fs.writeFileSync(tmp,JSON.stringify(proof),{flag:'wx',flush:true})
        fs.renameSync(tmp,output)
      }
      verified += objects.length
      console.log(slug,'公开域名复验通过',objects.length,'共',reg.objects.length,binding.receiptSha256)
    } else {
      for (const obj of reg.localObjects) await inspectWebp(reg.readSource(obj),obj)
      console.log(slug,'核准大图',reg.objects.length,'引用',reg.refs.length,'字节',
        reg.objects.reduce((n,o)=>n+o.bytes,0),'本地解码',reg.localObjects.length,'计划',binding?.planSha256)
    }
  }
  assert(!network || verified > 0,'没有外部大图')
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main()
