// 处理器支持的补查结果和未确认说明，普通平台与 HEDT 共用。
import assert from 'node:assert/strict'
import { filterFields } from './filter-fields.mjs'

// 旧批注里“某代未确认”已被新结论取代，整句去掉。还没结论的代际由状态和未确认登记显示。
const stale=/^(部分|旧版|另一|其余|均|及|和|、|至|第|酷睿|锐龙|处理器|代际|代|系列|具体|兼容性|支持|范围|[A\dG\s])+未确认$/
export const dropStale=text=>{
  const parts=text.split(/(?<=[，；。\n])/),left=parts.filter(x=>!stale.test(x.replace(/[，；。\n]+$/,'').trim()))
  if(left.length===parts.length)return text
  return left.join('').trim().replace(/[，；]$/,'。')
}

export function addCpuFacts(boards,items){
  const facts=new Map
  for(const {id,key,value,basis,source,url,note} of items){
    if(!key.startsWith('cpu.'))continue
    const b=boards.get(id),series=key.slice(4)
    assert(b?.cpu?.[series]==='unknown' && ['yes','partial','no'].includes(value) && note,'处理器补充不符 '+id+' '+key)
    b.cpu[series]=value
    if(b.notes?.cpu_support)b.notes.cpu_support=b.notes.cpu_support.map(n=>({...n,text:dropStale(n.text)})).filter(n=>n.text)
    const same=[id,basis,source,url,note].join('\n')
    if(facts.has(same))facts.get(same).series.push(series)
    else{const f={series:[series],basis,source,url,note};facts.set(same,f);(b.cpuFacts??=[]).push(f)}
  }
}

export function addUnconfirmed(boards,slug,open){
  for(const [key,groups] of Object.entries(open)){
    const field=filterFields[key.split('.')[0]]
    assert(field,'未确认登记的条件不符 '+key)
    for(const {reason,ids} of groups)for(const n of ids){
      const b=boards.get(slug+'-'+String(n).padStart(6,'0'))
      assert(b,'未确认登记的编号不存在 '+slug+' '+n)
      const all=((b.unconfirmed??={})[field]??=[])
      if(!all.includes(reason))all.push(reason)
    }
  }
}
