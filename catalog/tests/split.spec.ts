import { test, expect } from '@playwright/test'

// 通道拆分筛选：选了才显示说明，窄屏不溢出，链接可还原，详情写明拆法和来源。
test.beforeEach(({ page }) =>
  page.route('**/*', r => new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort()))
for (const width of [360, 1440]) {
  test('通道拆分筛选 ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/motherboard/lga1851/')
    const count = page.locator('[data-count]'), note = page.getByRole('note').filter({ hasText: '通道拆分只列官方写明支持的型号' })
    await expect(count).toBeVisible()
    if (width < 700) await page.getByRole('button', { name: /筛选条件/ }).click()
    await expect(note).toHaveCount(0)
    await page.getByRole('button', { name: /^单槽 x8\+x4\+x4/ }).first().click()
    await expect(note).toContainText(/另有 \d+ 款官方未注明/)
    const text = await count.textContent()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await page.screenshot({ path: '.work/split' + width + '.png' })
    await expect(page).toHaveURL(/split=x8x4x4/)
    await page.reload()
    await expect(count).toHaveText(text!)
  })
}
test('详情写明通道拆分，没有资料的写官方未注明', async ({ page }) => {
  await page.goto('/motherboard/lga1700/?v=1&view=compare&ids=lga1700-000266&ids=lga1700-000001')
  const row = page.locator('[data-split]')
  await expect(row).toContainText('PCIe 通道拆分')
  await expect(row).toContainText('单槽 PCIE1 · x8+x8。需使用 PCIe 转接卡')
  await expect(row.getByRole('link', { name: /华擎用户手册/ })).toBeVisible()
  await row.scrollIntoViewIfNeeded()
  await page.screenshot({ path: '.work/split-detail.png' })
})
test('没有拆分资料的平台不显示筛选', async ({ page }) => {
  await page.goto('/motherboard/lga1200/')
  await expect(page.locator('[data-count]')).toBeVisible()
  await expect(page.getByRole('button', { name: /^单槽 x8/ })).toHaveCount(0)
})
