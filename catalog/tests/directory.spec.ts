import { test, expect, type Page } from '@playwright/test'
import fs from 'node:fs'
import path from 'node:path'

const home = '/motherboard/'
const hasGallery = JSON.parse(fs.readFileSync('release.json', 'utf8')).modes.lga1851 === 'approved'
const hrefs = ['lga1700/', 'lga1700/?v=1&chipset=B760', 'lga1700/?v=1&chipset=Z790',
  'am5/', 'am5/?v=1&cpu=raphael', 'am5/?v=1&cpu=phoenix1', 'am5/?v=1&cpu=phoenix2',
  'lga1851/', ...(hasGallery ? ['lga1851/?v=1&gallery=1'] : []),
  ...['Z890','B860','H810','Q870','W880'].map(chip => 'lga1851/?v=1&chipset=' + chip)]
async function directory(page: Page) {
  const requests: string[] = []
  await page.addInitScript(() => {
    for (const method of ['getItem','setItem','removeItem'] as const) {
      const run = Storage.prototype[method]
      Storage.prototype[method] = function (...args: string[]) {
        if (args[0]?.startsWith('nimbusk:mb:')) document.documentElement.dataset.mbStorage = method
        return Reflect.apply(run, this, args)
      }
    }
  })
  await page.route('**/*', route => {
    const url = new URL(route.request().url())
    if (/\/motherboard\/static\/|\/mb\/full\//.test(url.pathname)) requests.push(url.pathname)
    if (url.hostname === '127.0.0.1') return route.continue()
    if (url.hostname === 'cdnjs.cloudflare.com' && url.pathname.endsWith('.js')) {
      const file = '.work/cdn/' + path.basename(url.pathname)
      if (fs.existsSync(file)) return route.fulfill({
        path:file, headers:{'access-control-allow-origin':'*'}, contentType:'application/javascript'
      })
      return route.continue()
    }
    return route.abort()
  })
  await page.goto(home)
  const area = page.locator('.mb-directory')
  await expect(area).toBeVisible()
  await expect(page.locator('#mb-catalog')).toHaveCount(0)
  const links = area.locator('a')
  expect(await links.evaluateAll(ls => ls.map(a => a.getAttribute('href')))).toEqual(hrefs.map(h=>home+h))
  for (const phrase of ['479 款','125 款','111 款','149 条','Phoenix 1 · 95 条','Phoenix 2 · 95 条',
    '2024-10-09', '2024-09-16', '2024-03-08']) await expect(area).toContainText(phrase)
  expect(requests).toEqual([])
  expect(await page.locator('html').getAttribute('data-mb-storage')).toBeNull()
  return area
}

test('平台和快捷链接禁用脚本也能键盘访问', async ({browser}) => {
  const page = await browser.newPage({javaScriptEnabled:false})
  const area = await directory(page)
  const links = area.locator('a')
  await links.first().focus()
  for (let i=0;i<hrefs.length;i++) {
    await expect(links.nth(i)).toBeFocused()
    if(i < hrefs.length - 1) await page.keyboard.press('Tab')
  }
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(home + hrefs.at(-1))
  await expect(page.locator('#mb-catalog')).toContainText('需要启用 JavaScript')
  await expect(page.locator('#mb-catalog')).not.toContainText('停更')
  await page.locator('#mb-catalog a').click()
  await expect(page).toHaveURL(home)
  await page.close()
})

for (const width of [360,768,1440]) {
  test('目录排版和颜色 ' + width, async ({page}) => {
    await page.setViewportSize({width,height:1000})
    const area = await directory(page)
    const section = area.locator('section')
    await expect(page.locator('.post-block')).toHaveCSS('opacity','1')
    for (const colorScheme of ['dark','light'] as const) {
      await page.emulateMedia({colorScheme})
      await page.waitForTimeout(450)
      await expect(page.locator('.post-block')).toHaveCSS('opacity','1')
      expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      await page.locator('.post-block').screenshot({path:'.work/entry-'+colorScheme+width+'.png'})
      const rects = await section.evaluateAll(ls => ls.map(el=>el.getBoundingClientRect().top))
      if (width === 360) expect(rects[1]).toBeGreaterThan(rects[0])
      if (width === 1440) expect(rects[1]).toEqual(rects[0])
      await page.screenshot({path:'.work/directory-'+colorScheme+width+'.png',fullPage:true})
    }
    const link = area.locator('a').first()
    await link.focus()
    await page.keyboard.press('Tab')
    await expect(area.locator('a').nth(1)).toHaveCSS('outline-style','solid')
    if (width === 1440) {
      await area.evaluate(el => { el.style.maxWidth='32rem'; el.style.zoom='2' })
      expect(await area.evaluate(el=>el.scrollWidth <= el.clientWidth)).toBe(true)
      const rects = await section.evaluateAll(ls=>ls.map(el=>el.getBoundingClientRect().top))
      expect(rects[1]).toBeGreaterThan(rects[0])
    }
  })
}
test('三个平台的直达链接使用真实筛选条件',async ({page}) => {
  const area = await directory(page)
  const counts = [479,125,111,0,149,95,95,353,...(hasGallery ? [353] : []),123,156,59,6,9]
  for(const [i,n] of counts.entries()) {
    if (!hrefs[i].includes('?')) continue
    await area.locator('a').nth(i).click()
    await expect(page.locator('[data-count]')).toContainText('共 '+n+' ')
    if (hrefs[i].includes('gallery=1')) await expect(page.locator('.mb-gallery')).toBeVisible()
    await page.goto(home)
  }
})
