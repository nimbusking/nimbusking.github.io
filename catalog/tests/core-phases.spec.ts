import { test, expect } from '@playwright/test'

// 核心供电筛选：选了才显示说明，窄屏不溢出，链接可还原，资料少的平台没有。
test.beforeEach(({ page }) =>
  page.route('**/*', r => new URL(r.request().url()).hostname === '127.0.0.1' ? r.continue() : r.abort()))
for (const width of [360, 1440]) {
  test('核心供电筛选 ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/motherboard/lga1700/')
    const count = page.locator('[data-count]'), note = page.getByRole('note').filter({ hasText: '核心供电按标称相数计算' })
    await expect(count).toBeVisible()
    if (width < 700) await page.getByRole('button', { name: /筛选条件/ }).click()
    const select = page.getByRole('combobox', { name: '核心供电', exact: true })
    await expect(note).toHaveCount(0)
    await select.selectOption('16')
    await expect(note).toContainText(/另有 \d+ 款没有核心相数资料，未参与筛选/)
    const text = await count.textContent()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    await page.screenshot({ path: '.work/core' + width + '.png' })
    await expect(page).toHaveURL(/coreMin=16/)
    await page.reload()
    await expect(count).toHaveText(text!)
    await page.getByRole('button', { name: '核心供电 ≥ 16 相 ×' }).click()
    await expect(note).toHaveCount(0)
  })
}
test('资料少的平台没有核心供电筛选', async ({ page }) => {
  await page.goto('/motherboard/lga1151/')
  await expect(page.locator('[data-count]')).toBeVisible()
  await expect(page.locator('select[aria-label="核心供电"]')).toHaveCount(0)
})
