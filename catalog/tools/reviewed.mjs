import assert from 'node:assert/strict'

// Keep the source value and the link label separate from the destination.
// Evidence can point to a different copy of a manual than the public link.
export function applyReviewed(b, field, e, checkLink, supersedes = false, http = []) {
  const { key, before, after, reason, evidence } = e
  assert(field && field.key === key && b.id === e.id)
  assert(/^\d{4}-\d{2}-\d{2}$/.test(e.reviewed) && e.confidence === 'confirmed')
  assert(reason.trim() && (evidence.startsWith('https://') || http.includes(new URL(evidence).hostname)))
  const replacesLink = Object.hasOwn(e, 'link')
  if (replacesLink) {
    assert(field.role === 'reference' && b.links[key] && e.type === 'error', '只能替换已有资料链接')
    assert.equal(e.link, evidence, '替代链接应以新地址本身为依据')
    assert.notEqual(e.link, b.links[key].url, '跳转未变化')
    assert(typeof after === 'string' && !/^https?:/i.test(after.trim()), '替换链接时 after 须为文字标签')
  } else assert.notEqual(before, after, '校订值未变化')
  assert(Number.isFinite(after) || (typeof after === 'string' && after.trim()))
  const previous = b.edits?.[key]
  assert(!previous || supersedes, '重复校订 ' + b.id + ' ' + key)
  assert.equal(before, previous ? previous.value : b.raw[key], '校订原值已变化 ' + b.id + ' ' + key)
  if (field.role === 'reference') {
    const manual = ['manual_en','manual_zh_cn'].includes(key)
    assert(manual || key === 'product_page')
    const address = typeof after === 'string' && after.startsWith('https://')
    if (replacesLink || address || before === null) {
      const url = replacesLink ? e.link : before === null ? evidence : after
      if (manual && (replacesLink || before === null)) assert(/\.pdf$/i.test(new URL(url).pathname), '须指向手册原件')
      checkLink(url)
      b.links[key] = { url, source: 'review' }
    } else assert(b.links[key], '更正标签时缺少原链接')
  }
  const edit = { value: after, reason, evidence, changed: true }
  if (previous) edit.reason = '上次校订值为「' + before + '」。' + reason
  if (e.type === 'fill' && before !== null) edit.fill = true
  if (e.note) edit.note = e.note
  b.edits ??= {}
  b.edits[key] = edit
  delete b.issues[key]
}
