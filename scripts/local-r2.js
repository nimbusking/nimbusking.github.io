'use strict'

// Hexo ignores script load failures. Defer all business imports to the awaited filter.
hexo.extend.filter.register('after_init', async function () {
  if (process.env.CI || process.env.GITHUB_ACTIONS || hexo.config.local_r2?.enable !== true) return
  const { args, cmd, safe } = hexo.env
  if (safe || !cmd || args.h || args.help) return
  const commands = hexo.extend.console
  const action = commands.get(cmd)
  if (!action) return
  const generate = action === commands.get('generate')
  if (action === commands.get('deploy') || (generate && (args.deploy || args.d))) {
    throw new Error('local-r2 禁止直接部署含本机原件的 public/。请检查后推送 main，由 Pages 发布。')
  }
  if (!generate || args.watch || args.w || args.draft || args.drafts || hexo.config.render_drafts) return
  await require('../tools/local-r2/run.cjs').start(hexo)
})
