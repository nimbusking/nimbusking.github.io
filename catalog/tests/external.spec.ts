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
test('供电只显示一栏，分项校订附带核对依据', async ({ page }) => {
  await page.route('**/*', r => new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort())
  await page.goto('/motherboard/lga1700/?v=1&view=compare&ids=lga1700-000004&ids=lga1700-000086&ids=lga1700-000398')
  const row = page.locator('tr[data-field="actual_phases"]')
  await expect(row).toHaveCount(1)
  await expect(page.getByText('厂商标称相数')).toHaveCount(0)
  for (const [index, value] of ['10+1+1', '19+0+2', '16+1+2'].entries()) {
    const cell = row.locator('td').nth(index)
    await expect(cell.locator('.mb-value').first()).toHaveText(value)
    await expect(cell.getByRole('link').first()).toBeVisible()
    if (index > 0) await expect(cell).toContainText('校订')
  }
  await expect(row).not.toContainText(/\d+x/)
})
