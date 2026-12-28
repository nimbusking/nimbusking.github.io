import { test, expect, type Page } from '@playwright/test'
import { pageData } from '../hedt/data.mjs'
import { info } from '../hedt/src/platforms'

async function open(page: Page, url: string) {
  await page.route('**/*', (route) => {
    const u = new URL(route.request().url())
    return u.hostname === '127.0.0.1' ? route.continue() : route.abort()
  })
  const errors: string[] = []
  // 外网脚本被拦下时博客主题会报错，这里只看查询页自己的脚本。
  page.on('pageerror', (e) => { if (e.stack?.includes('/hedt/static/')) errors.push(e.message) })
  await page.goto(url)
  await expect(page.locator('#mb-catalog h2')).toBeVisible()
  return errors
}
const wide = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)

for (const slug of Object.keys(info)) test('查询页可用 ' + slug, async ({ page }) => {
  const data = pageData(slug)
  const errors = await open(page, '/hedt/' + slug + '/')
  await expect(page.locator('[data-count]')).toContainText('共 ' + data.boards.length + ' 款')
  await expect(page.locator('.mb-hint').first()).toContainText(info[slug].notice!.slice(0, 12))
  await expect(page.locator('.mb-list thead')).toContainText('全速 x16')
  await page.locator('.mb-list .mb-model').first().click()
  await expect(page.locator('.mb-specs')).toContainText('内存条种类')
  await expect(page.locator('.mb-specs')).toContainText('远程管理')
  await page.goBack()
  await expect(page.locator('.mb-list')).toBeVisible()
  await expect(page.locator('.mb-kicker a')).toHaveAttribute('href', '/motherboard/')
  expect(errors).toEqual([])
})
test('筛选、对比、返回', async ({ page }) => {
  await open(page, '/hedt/threadripper/')
  await page.locator('[data-filter="chipset-TRX50"]').click()
  const n = Number(await page.locator('[data-filter="chipset-TRX50"] small').textContent())
  await expect(page.locator('[data-count]')).toContainText('共 ' + n + ' 款')
  await page.locator('.mb-list').getByRole('button', { name: '对比' }).nth(0).click()
  await page.locator('.mb-list').getByRole('button', { name: '对比' }).nth(0).click()
  await page.locator('#mb-compare').click()
  await expect(page.locator('.mb-specs thead th')).toHaveCount(3)
  await page.getByLabel('仅显示差异').check()
  await page.goBack()
  await expect(page.locator('[data-count]')).toContainText('共 ' + n + ' 款')
})
test('按 DDR3、DDR4 筛选', async ({ page }) => {
  await open(page, '/hedt/x99/')
  for (const x of ['DDR3', 'DDR4']) {
    const chip = page.locator('[data-filter="memory-' + x + '"]')
    const n = Number(await chip.locator('small').textContent())
    expect(n).toBeGreaterThan(0)
    await chip.click()
    await expect(page.locator('[data-count]')).toContainText('共 ' + n + ' 款')
    await expect(page).toHaveURL(new RegExp('memory=' + x))
    await chip.click()
  }
})
test('图片浏览和放大', async ({ page }) => {
  await open(page, '/hedt/x299/?v=1&gallery=1&images=both')
  await expect.poll(() => page.locator('.mb-gallery img').first().evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(50)
  const large = page.waitForRequest(/^https:\/\/img\.nimbusk\.cc\/mb\/full\/[0-9a-f]{64}\.webp$/)
  await page.locator('.mb-card-images button').first().click()
  await expect(page.locator('dialog.mb-viewer')).toBeVisible()
  await large
})
for (const width of [360, 1440]) test('排版 ' + width, async ({ page }) => {
  await page.setViewportSize({ width, height: 900 })
  await open(page, '/hedt/xeon-w/')
  expect(await wide(page)).toBe(true)
  await page.screenshot({ path: '.work/hedt/shots/list-' + width + '.png' })
  await page.locator('.mb-model').first().click()
  await expect(page.locator('.mb-specs')).toBeVisible()
  expect(await wide(page)).toBe(true)
  await page.screenshot({ path: '.work/hedt/shots/detail-' + width + '.png', fullPage: true })
})
test('首页分区能进入 HEDT，数量一致', async ({ page }) => {
  await page.route('**/*', (route) => new URL(route.request().url()).hostname === '127.0.0.1' ? route.continue() : route.abort())
  await page.goto('/motherboard/')
  const links = await page.locator('.mb-table.mb-hedt td a').evaluateAll((ls) => ls.map((a) => [a.getAttribute('href')!, a.querySelector('i')!.textContent!]))
  expect(links.length).toBeGreaterThanOrEqual(8)
  for (const [href, n] of links) {
    await page.goto(href)
    await expect(page.locator('[data-count]')).toContainText('共 ' + n + ' 款')
  }
})
test('用到网页存档的主板在详情表头注明可能不准', async ({ page }) => {
  const note = page.locator('.mb-specs thead').getByText(/网页存档里的官网旧页面，可能不准/)
  await open(page, '/hedt/x99/?v=1&view=detail&id=x99-000139')
  await expect(note).toBeVisible()
  await open(page, '/hedt/x99/?v=1&view=detail&id=x99-000133')
  await expect(page.locator('.mb-specs thead')).toBeVisible()
  await expect(note).toHaveCount(0)
})
