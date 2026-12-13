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
export async function checkStage({phase, initial, id, head, plan}, get) {
  if (phase === 'plan' || phase === 'sample') return
  if (!initial && ['complete','recheck'].includes(phase)) return
  assert(Object.hasOwn(previous,phase))
  await requireRun({id, head, label:previous[phase]+'-'+plan, wait:phase === 'batch-100' ? day : 0},get)
}
