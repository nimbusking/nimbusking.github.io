import assert from 'node:assert/strict'

export const repo = 'nimbusking/nimbusking.github.io'
const workflow = '.github/workflows/media-publish.yml'
const day = 86400000
const previous = { 'batch-100':'sample', 'batch-400':'batch-100', 'batch-857':'batch-400',
  complete:'batch-857', recheck:'batch-857' }

// Public metadata only. Neither a hand-written receipt nor a prior failed
// attempt (even one that uploaded a partial artifact) authorizes activation.
async function metadata(path) {
  const response = await fetch('https://api.github.com/repos/'+repo+'/actions/runs/'+path, {
    redirect:'error', signal:AbortSignal.timeout(15000), headers:{'user-agent':'nimbusk-media-audit'},
  })
  assert.equal(response.status,200,'无法核实 GitHub 运行记录')
  return response.json()
}
export async function requireRun({ id, head, label, attempt, wait = 0 }, get = metadata) {
  assert(/^[1-9]\d{0,15}$/.test(String(id)) && Number.isSafeInteger(Number(id)),'请填写前序成功运行 ID')
  const run = await get(String(id))
  assert(run.id === Number(id) && run.repository?.full_name === repo && run.head_repository?.full_name === repo &&
    run.path === workflow && run.event === 'workflow_dispatch' && run.head_branch === 'main' &&
    run.head_sha === head && run.status === 'completed' && run.conclusion === 'success' &&
    Number.isSafeInteger(run.run_attempt) && run.run_attempt > 0 &&
    (!attempt || run.run_attempt === attempt), '不是可信版本上的成功运行')
  const { artifacts } = await get(id+'/artifacts?per_page=100')
  const expected = 'verified-'+label+'-'+run.run_attempt
  assert(artifacts.some(a => !a.expired && a.name === expected && a.workflow_run?.id === run.id),
    '前序验真工件已过期、缺失或不匹配')
  assert(Date.now()-Date.parse(run.updated_at) >= wait,'四图验真成功后须观察至少 24 小时')
}
// The owner approved immediate expansion for this rechecked pilot only.
// The first-parent constraint expires on the next main commit. The previous
// plan digest binds every input, object, relation, destination and release.
const pilot = {
  id:'49162294272', head:'ddd7a52a1c1184d9d0d9a71d00dc99ccf6d7156b',
  plan:'fb3408fbbbbf20f561302cc97f1752ea058228de2c679ac70f365630ef7e20bf',
}
export async function checkStage({phase, initial, id, head, plan, parent, parentPlan}, get) {
  if (phase === 'plan' || phase === 'sample') return
  if (!initial && ['complete','recheck'].includes(phase)) return
  assert(Object.hasOwn(previous,phase))
  if (initial && phase === 'batch-100' && id === pilot.id &&
      parent === pilot.head && parentPlan === pilot.plan) {
    await requireRun({id,head:pilot.head,label:'sample-'+pilot.plan,attempt:1},get)
    return
  }
  await requireRun({id, head, label:previous[phase]+'-'+plan, wait:phase === 'batch-100' ? day : 0},get)
}
