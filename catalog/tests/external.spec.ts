import { test, expect } from '@playwright/test'
import fs from 'node:fs'

// 第三方补来的供电参数须在详情里写明来源，列表里带星号。
const items = JSON.parse(fs.readFileSync('power/lga1200.json', 'utf8'))
const third = items.find((x: { key: string; basis: string }) => x.key === 'actual_phases' && x.basis === 'teardown')
const official = items.find((x: { key: string; basis: string }) => x.key === 'actual_phases' && x.basis === 'official')

for (const [name, item] of [['第三方', third], ['厂商', official]] as const) {
  test(name + '补充的总相数写明来源', async ({ page }) => {
    await page.route('**/*', r => new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort())
    await page.goto('/motherboard/lga1200/?v=1&view=detail&id=' + item.id)
    const cell = page.locator('tr[data-field="actual_phases"] td').first()
    await expect(cell.locator('.mb-value').first()).toHaveText(item.value)
    await expect(cell.getByRole('link', { name: '查看来源 ↗' })).toHaveAttribute('href', item.url)
    const warning = cell.getByText('官方未提供，数据来源于' + item.source)
    if (name === '第三方') await expect(warning).toBeVisible()
    else await expect(warning).toHaveCount(0)
  })
}
test('详情写明厂商标称相数，更正保留原值', async ({ page }) => {
  await page.route('**/*', r => new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort())
  await page.goto('/motherboard/lga1700/?v=1&view=compare&ids=lga1700-000307&ids=lga1700-000398')
  const row = page.locator('[data-nominal]')
  await expect(row).toContainText('10 相')
  await expect(row.getByRole('link', { name: /昂达官网/ })).toBeVisible()
  await expect(page.locator('tr[data-field="actual_phases"] td').nth(1)).toContainText('原资料写作 · 17x')
  await row.scrollIntoViewIfNeeded()
  await page.screenshot({ path: '.work/nominal.png' })
})
