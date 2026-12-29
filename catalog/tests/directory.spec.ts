import { test, expect, type Page, type Route } from '@playwright/test'
import fs from 'node:fs'
import { info } from '../src/platforms'
import path from 'node:path'
import { entries } from '../hedt/data.mjs'

const home = '/motherboard/'
const modes = JSON.parse(fs.readFileSync('release.json', 'utf8')).modes
const gallery = (slug: string, q: string) => modes[slug] === 'approved' ? [slug + '/?v=1' + q + '&gallery=1'] : []
const pictured = (slug: string) => {
  if (modes[slug] !== 'approved') return []
  const roles: Record<string,string[]> = {}
  for (const p of JSON.parse(fs.readFileSync('platforms/' + slug + '/media.json', 'utf8')).items) (roles[p.target] ??= []).push(p.role)
  const kinds = new Set(Object.values(roles).map(r => r.length === 2 ? 'both' : r[0]))
  return gallery(slug,'').map(h => h + [...kinds].sort().map(k => '&images=' + k).join(''))
}
const cpus = ['raphael','phoenix1','phoenix2'].map(cpu => 'am5/?v=1&cpu=' + cpu)
const chips = (slug: string, q: string, list: string[]) => list.map(c => slug + '/?v=1' + q + '&chipset=' + encodeURIComponent(c))
const intel1700 = chips('lga1700','',['Z790','Z690','B760','B660','H770','H670','H610','Q670','W680'])
const am5 = chips('am5','&cpu=raphael',['X870E','X870','X670E','X670','B850','B650E','B650','B840','A620A','A620','X600','PRO600','PRO665'])
const intel1851 = chips('lga1851','',['Z890','B860','H810','Q870','W880'])
const pics = { lga1700:gallery('lga1700',''), am5:gallery('am5','&cpu=raphael'), lga1851:gallery('lga1851','') }
const legacy = Object.keys(info).filter(k => info[k].processors).sort((a,b) =>
  info[a].released.localeCompare(info[b].released)).flatMap(k => [k+'/', ...pictured(k), ...chips(k,'',info[k].tiers.flat())])
const hrefs = [...legacy, 'lga1700/', ...pics.lga1700, ...intel1700, 'am5/', ...pics.am5, ...cpus, ...am5, 'lga1851/', ...pics.lga1851, ...intel1851, 'lga1954/']
const timeHrefs = [...legacy, 'lga1700/', ...pics.lga1700, ...intel1700, 'am5/', ...pics.am5, ...am5, ...cpus, 'lga1851/', ...pics.lga1851, ...intel1851, 'lga1954/']
const hedt = [...entries()].sort((a,b) => a.released.localeCompare(b.released))
const link = (html: string) => /href="([^"]+)"/.exec(html)![1].replace(/&#38;/g,'&')
// 平台名、看图片在前，芯片组在后，与首页的键盘顺序一致。
const hedtHrefs = hedt.flatMap(p => ['/hedt/'+p.slug+'/', ...(p.gallery ? [link(p.gallery)] : []), ...p.chipLinks.map(link)])
// 只放行本站和主题用的脚本。主题脚本没加载时正文一直透明。
function local(route: Route) {
  const url = new URL(route.request().url())
  if (url.hostname === '127.0.0.1') return route.continue()
  if (url.hostname === 'cdnjs.cloudflare.com' && url.pathname.endsWith('.js')) {
    const file = '.work/cdn/' + path.basename(url.pathname)
    if (fs.existsSync(file)) return route.fulfill({
      path:file, headers:{'access-control-allow-origin':'*'}, contentType:'application/javascript'
    })
    return route.continue()
  }
  return route.abort()
}
async function directory(page: Page, script = true) {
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
    return local(route)
  })
  await page.goto(home)
  const area = page.locator('.mb-directory')
  await expect(area).toBeVisible()
  await expect(page.locator('#mb-catalog')).toHaveCount(0)
  await expect(area.locator('.mb-table').first()).toBeVisible()
  await expect(area.locator('.mb-time').first()).toBeHidden()
  // 合计须等于各平台行内数量之和，AM5 不按处理器视图重复计数。
  const counts = await area.locator('.mb-table:not(.mb-hedt) th b').allTextContents()
  expect(counts).toHaveLength(9)
  await expect(area.locator('[data-total]')).toHaveText(String(counts.reduce((n, x) => n + Number(x), 0)))
  await expect(area.locator('p').first()).toContainText('共收录 9 个主流平台、6240 款主板，另有 发烧 / 工作站平台 4 个')
  const extra = await area.locator('.mb-table.mb-hedt th b').allTextContents()
  expect(extra.map(Number)).toEqual(hedt.map(p => p.count))
  await expect(area.locator('[data-hedt-total]')).toHaveText(String(hedt.reduce((n, p) => n + p.count, 0)))
  for (const [view, list] of [['.mb-table',hrefs],['.mb-time',timeHrefs]] as const) {
    expect(await area.locator(view + ' a').evaluateAll(ls => ls.map(a => a.getAttribute('href')))).toEqual([...list.map(h=>home+h), ...hedtHrefs])
    await expect(area.locator(view + ' a').first()).toHaveAttribute('href',home+'lga1155/')
    for (const phrase of ['LGA1155','304 款','LGA1150','648 款','LGA1151（100 / 200 系）','834 款','酷睿 6 / 7 代','800 款','锐龙 1000 至 5000 / A 系列','629 款','酷睿 8 / 9 代','658 款','酷睿 10 / 11 代','1226 款','B760 479','765 款','376 条','8500G','LGA1954','28 款预告型号','暂列']) await expect(area.locator(view).first()).toContainText(phrase)
  }
  for (const phrase of ['Andyskiwis', '2024-10-09', '2024-09-16', '2024-03-08', '2026-12-14']) await expect(area.locator('.mb-sources')).toContainText(phrase)
  // 浏览器在禁用脚本时不执行延迟加载，此时只允许多取赞赏码这一张图。
  const code = await area.locator('.mb-sponsor img').getAttribute('src')
  expect(requests.filter(p => script || p !== code)).toEqual([])
  expect(await page.locator('html').getAttribute('data-mb-storage')).toBeNull()
  return area
}

test('平台和快捷链接禁用脚本也能键盘访问', async ({browser}) => {
  const page = await browser.newPage({javaScriptEnabled:false})
  const area = await directory(page, false)
  const links = area.locator('.mb-table a')
  await area.getByLabel('按芯片组').focus()
  await page.keyboard.press('ArrowRight')
  await expect(area.locator('.mb-time')).toHaveCount(2)
  for (const el of await area.locator('.mb-time').all()) await expect(el).toBeVisible()
  for (const el of await area.locator('.mb-table').all()) await expect(el).toBeHidden()
  await page.keyboard.press('ArrowLeft')
  await expect(area.locator('.mb-table').first()).toBeVisible()
  await page.keyboard.press('Tab')
  const all = [...hrefs.map(h => home + h), ...hedtHrefs]
  for (let i=0;i<all.length;i++) {
    await expect(links.nth(i)).toBeFocused()
    if(i < all.length - 1) await page.keyboard.press('Tab')
  }
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(all.at(-1)!)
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
    await expect(page.locator('.post-block')).toHaveCSS('opacity','1')
    for (const colorScheme of ['dark','light'] as const) {
      await page.emulateMedia({colorScheme})
      for (const [label, view] of [['按芯片组','table'],['按时间轴','time']]) {
        await area.getByText(label, {exact:true}).click()
        await expect(area.locator('.mb-' + view).first()).toBeVisible()
        await page.waitForTimeout(450)
        expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth)).toBe(true)
        expect(await area.locator('.mb-' + view + ' :is(a,div,td,th)').evaluateAll(ls =>
          ls.filter(el => el.scrollWidth > el.clientWidth + 1 && el.clientWidth).length)).toBe(0)
        await page.locator('.post-block').screenshot({path:(process.env.CATALOG_SHOTS || '.work/legacy/program/shots')+'/entry-'+view+'-'+colorScheme+width+'.png'})
      }
    }
    // 时间轴：宽屏 Intel 在左、AMD 在右，窄屏合为一列，始终从早到晚。
    const boxes = await area.locator('.mb-stop').evaluateAll(ls => ls.map(el => el.getBoundingClientRect().toJSON()))
    for (let i=1;i<boxes.length;i++) expect(boxes[i].top).toBeGreaterThan(boxes[i-1].top)
    const amd = (await area.locator('.mb-amd .mb-stop').first().boundingBox())!
    if (width === 360) expect(boxes[0].left).toBe(amd.x)
    else expect(amd.x).toBeGreaterThan(boxes[0].right)
    await area.getByText('按芯片组', {exact:true}).click()
    await area.locator('.mb-table a').first().focus()
    await page.keyboard.press('Tab')
    await expect(area.locator('.mb-table a').nth(1)).toHaveCSS('outline-style','solid')
    if (width === 1440) {
      await area.evaluate(el => { el.style.maxWidth='32rem'; el.style.zoom='2' })
      expect(await area.evaluate(el=>el.scrollWidth <= el.clientWidth)).toBe(true)
    }
  })
}
test('赞赏码默认收起，展开后才加载，不撑宽页面', async ({page}) => {
  await page.setViewportSize({width:360,height:800})
  // directory 已核对打开页面时不请求任何主板静态资源。
  const box = (await directory(page)).locator('.mb-sponsor')
  const code = box.locator('img')
  await expect(code).toBeHidden()
  await box.locator('summary').focus()
  await page.keyboard.press('Enter')
  await expect(code).toBeVisible()
  await code.scrollIntoViewIfNeeded()
  await expect.poll(() => code.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBe(1152)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  await box.locator('summary').click()
  await expect(code).toBeHidden()
})

test('各平台的直达链接使用真实筛选条件，返回后保留所选视图',async ({page}) => {
  test.setTimeout(90000)
  const area = await directory(page)
  const links = await area.locator('.mb-table:not(.mb-hedt) a').evaluateAll(ls => ls.map(a =>
    [a.getAttribute('href')!, a.querySelector('i')?.textContent]))
  for (const [href, count] of links) {
    if (!href!.includes('?')) continue
    await page.goto(href!)
    if (count) await expect(page.locator('[data-count]')).toContainText('共 '+count+' ')
    if (href!.includes('gallery=1')) await expect(page.locator('.mb-gallery')).toBeVisible()
    if (href!.includes('images=')) await expect(page.locator('.mb-gallery .mb-card').first().locator('img').first()).toBeVisible()
  }
  await page.goto(home)
  await area.getByText('按时间轴', {exact:true}).click()
  await area.locator('.mb-time a').first().click()
  await expect(page.locator('[data-count]')).toContainText('共 304 ')
  await page.goBack()
  await expect(area.locator('.mb-time').first()).toBeVisible()
})

for (const width of [360,1440]) test('LGA1954 预告名单 ' + width, async ({page}) => {
  await page.route('**/*', local)
  await page.setViewportSize({width,height:1000})
  await page.goto(home + 'lga1954/')
  const area = page.locator('.mb-upcoming')
  await expect(area.locator('tbody tr')).toHaveCount(28)
  await expect(area).toContainText('要等官方公布后再收录')
  await expect(area.locator('tbody a').first()).toHaveAttribute('rel','noopener noreferrer')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  await expect(page.locator('.post-block')).toHaveCSS('opacity','1')
  for (const colorScheme of ['dark','light'] as const) {
    await page.emulateMedia({colorScheme})
    await page.waitForTimeout(450)
    await page.locator('.post-block').screenshot({path:(process.env.CATALOG_SHOTS || '.work/legacy/program/shots')+'/upcoming-'+colorScheme+width+'.png'})
  }
  await area.getByText('返回主板数据库').click()
  await expect(page).toHaveURL(home)
})
