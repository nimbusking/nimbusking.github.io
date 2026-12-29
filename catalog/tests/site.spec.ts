import { test, expect, type Locator, type Page } from '@playwright/test'
import type { Data, Picture, RemoteImage } from '../src/catalog.ts'
import { buildData } from '../tools/data.mjs'
import { bindings, checkPlatform } from '../tools/media-bindings.mjs'
import { isPostAssetURL } from '../tools/site-posts.mjs'
import { createHash } from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
const home = '/motherboard/lga1700/'
const live = JSON.parse(fs.readFileSync('release.json', 'utf8'))
const media = live.modes.lga1700 === 'approved'
const has1851 = live.modes.lga1851 === 'approved'
const remoteBase = 'https://img.nimbusk.cc/mb/full/'
const localBase = '/motherboard/static/images/'
const expectedLarge = (image: Picture['large']) =>
  'file' in image ? localBase + image.file : remoteBase + image.sha256 + '.webp'
const isPhoto = (url: string) => url.includes(localBase) || url.startsWith('https://img.nimbusk.cc/')
const hash = (bytes: Buffer | string) => createHash('sha256').update(bytes).digest('hex')
const approved = new Map<string, { w: number; h: number }>()
for (const slug of ['lga1700','lga1851']) {
  if (live.modes[slug] !== 'approved') continue
  const reg = checkPlatform(slug,live.delivery[slug],bindings(live)[slug])
  for (const image of reg.objects) approved.set(image.sha256, image)
}

function mockLarge(digest: string, { w, h }: { w: number; h: number }) {
  const file = 'platforms/lga1700/images/' + digest.slice(0, 24) + '.webp'
  if (fs.existsSync(file)) {
    const body = fs.readFileSync(file)
    expect(hash(body)).toBe(digest)
    return body
  }
  expect(live.delivery.lga1700).toBe('remote')
  // A solid black VP8L fixture has one symbol per channel. Its bitstream is
  // independent of the dimensions stored in the two 14-bit header fields.
  const body = Buffer.from('524946461a000000574542505650384c0e0000002f00000000071011fd0f4444ff03', 'hex')
  body.writeUInt32LE((w - 1) | ((h - 1) << 14), 21)
  return body
}

async function isolate(page: Page) {
  await page.route('**/*', async (route) => {
    const u = new URL(route.request().url())
    if (u.hostname === '127.0.0.1') return route.continue()
    // Serve only the exact approved R2 request, never a live bucket or a path from the page.
    const digest = /^https:\/\/img\.nimbusk\.cc\/mb\/full\/([0-9a-f]{64})\.webp$/.exec(u.href)?.[1]
    const dimensions = digest && approved.get(digest)
    if (digest && dimensions && route.request().method() === 'GET') {
      return route.fulfill({ body: mockLarge(digest, dimensions), contentType: 'image/webp' })
    }
    const file = '.work/cdn/' + path.basename(u.pathname)
    if (u.host === 'cdnjs.cloudflare.com' && u.pathname.endsWith('.js')) {
      if (fs.existsSync(file))
        return route.fulfill({
          path: file,
          headers: { 'access-control-allow-origin': '*' },
          contentType: 'application/javascript',
        })
      return route.continue()
    }
    return route.abort()
  })
}
test.beforeEach(async ({ page }) => {
  await isolate(page)
})
const count = (page: Page, n: number) => expect(page.locator('[data-count]')).toHaveText('共 ' + n + ' 款')
const go = async (page: Page) => {
  await page.goto(home)
  await count(page, 1226)
}
const click = (page: Page, key: string) => page.locator('[data-filter="' + key + '"]').click()
test('组合筛选、中文输入、导出、分页、显示列与性能', async ({ page, browser }) => {
  const requests: string[] = []
  page.on('request', (r) => requests.push(r.url()))
  await go(page)
  expect(await page.locator('#mb-catalog .table-container').count()).toBe(0)
  await page.waitForTimeout(1200)
  await page.screenshot({ path: '.work/wide.png' })
  const times = await page.evaluate(async () => {
    const out: number[] = []
    const btn = document.querySelector<HTMLButtonElement>('[data-filter=chipset-B760]')!
    for (let i = 0; i < 36; i++) {
      const start = performance.now()
      btn.click()
      await new Promise(requestAnimationFrame)
      if (i >= 6) out.push(performance.now() - start)
    }
    return out.sort((a, b) => a - b)
  })
  console.log('Chromium', browser.version(), 'P95 ms', times[28])
  expect(times[28]).toBeLessThanOrEqual(150)
  const input = page.getByLabel('搜索主板')
  await input.dispatchEvent('compositionstart')
  await input.evaluate((el: HTMLInputElement) => {
    el.value = '微'
    el.dispatchEvent(new InputEvent('input', { isComposing: true }))
  })
  await page.waitForTimeout(220)
  await count(page, 1226)
  await input.dispatchEvent('compositionend')
  await input.fill('AX211')
  await expect(page.locator('[data-row="12"]')).toBeVisible()
  await input.fill('无此产品0000000000100000')
  await count(page, 0)
  await expect(page.getByText('导出 CSV')).toBeDisabled()
  await input.fill('')
  await count(page, 1226)
  await page.getByLabel('页码').selectOption('62')
  await expect(page.locator('[data-row]')).toHaveCount(6)
  await click(page, 'chipset-B760')
  await count(page, 479)
  const downloaded = page.waitForEvent('download')
  await page.getByText('导出 CSV').click()
  const content = fs.readFileSync(await (await downloaded).path(), 'utf8')
  expect(content.charCodeAt(0)).toBe(65279)
  expect(content.split('\r\n').length).toBe(481)
  for (const [key, n] of [
    ['memory-DDR5', 241],
    ['form-matx', 193],
    ['slots-4', 96],
    ['brand-asus', 20],
  ] as const) {
    await click(page, key)
    await count(page, n)
  }
  expect(
    await page
      .locator('[data-row]')
      .evaluateAll((rows) => rows.map((r) => Number(r.getAttribute('data-row')))),
  ).toEqual([118, 145, 226, 227, 228, 229, 230, 324, 1055,1061,1068,1069,1071,1079,1091,1094,1095,1192,1193,1195])
  await page.getByText('显示列').click()
  await page.getByLabel('PCB 层数', { exact: true }).check()
  await page.getByText('完成', { exact: true }).click()
  await expect(page.getByRole('button', { name: 'PCB', exact: true })).toBeVisible()
  expect(requests.filter((x) => x.includes('/static/data/'))).toHaveLength(1)
  expect(requests.filter(isPhoto)).toHaveLength(0)
})
for (const width of [360, 768, 1440]) {
  test('主题与布局 ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await go(page)
    for (const colorScheme of ['dark', 'light'] as const) {
      await page.emulateMedia({ colorScheme })
      await page.waitForTimeout(800)
      await page.screenshot({ path: '.work/' + colorScheme + width + '.png' })
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
      expect(await page.locator('.post-block').evaluate((el) => getComputedStyle(el).opacity)).toBe('1')
    }
    await page.locator('[data-row="12"] .mb-model').click()
    await expect(page.locator('[data-field]')).toHaveCount(64)
    await page.getByText('← 返回').click()
    await expect(page.locator('#lga1700-000001')).toBeFocused()
  })
}
test('对比、后退、批注、分享与失效地址', async ({ page, browser }) => {
  await go(page)
  for (const n of [12, 13])
    await page
      .locator('[data-row="' + n + '"]')
      .getByText('对比', { exact: true })
      .click()
  await page.locator('#mb-compare').click()
  await page.getByLabel('仅显示差异').check()
  for (const key of ['sata_count', 'm2_count', 'ethernet'])
    await expect(page.locator('[data-field=' + key + ']')).toHaveCount(1)
  await expect(page.locator('[data-field=memory_type]')).toHaveCount(0)
  const other = await browser.newPage()
  await isolate(other)
  await other.goto(page.url())
  await expect(other.getByLabel('仅显示差异')).toBeChecked()
  await expect(other.locator('.mb-specs thead strong,.mb-specs thead .mb-model')).toHaveText([
    /Z790I Edge/i,
    /Z790I/i,
  ])
  expect(await other.evaluate(() => localStorage.getItem('nimbusk:mb:v1:lga1700:selection'))).toBeNull()
  await other.close()
  await page.goBack()
  await expect(page.locator('#mb-compare')).toBeFocused()
  await page.goForward()
  await expect(page.getByLabel('仅显示差异')).toBeChecked()
  await page.getByText('移除', { exact: true }).first().click()
  await expect(page.getByText('已选 1 / 4')).toBeVisible()
  for (const [row, note] of [
    [19, 'AM19'],
    [26, 'BC26'],
  ] as const) {
    await page.locator('[data-row="' + row + '"] .mb-model').click()
    const summary = page.locator('summary').filter({ hasText: note })
    await summary.focus()
    await page.keyboard.press('Enter')
    await expect(summary.locator('..')).toHaveAttribute('open', '')
    await page.goBack()
  }
  await page.goto(home + '?v=1&rev=old&view=compare&ids=gone&ids=lga1700-000001')
  await expect(page.getByText(/已忽略失效/)).toBeVisible()
  await page.goto(home + '?v=1&rev=old&view=detail&id=lga1700-000040')
  await expect(page.getByText(/数据已更新/)).toBeVisible()
  await page.getByText('A51 校订').click()
  await expect(page.getByText('原值 · Z690')).toBeVisible()
})
test('存储损坏、禁用、超额与分享降级', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('other', 'keep')
    localStorage.setItem('nimbusk:mb:v1:lga1700:favorites', '{')
    Object.defineProperty(navigator, 'clipboard', { value: null })
  })
  await go(page)
  await expect(page.getByText(/本机存储不可用/)).toBeVisible()
  await page.locator('[data-row="12"] [aria-label^="收藏"]').click()
  await page.getByText('★ 收藏 1').click()
  await count(page, 1)
  await page.getByText('分享', { exact: true }).click()
  await expect(page.getByLabel('分享链接')).toHaveValue(/v=1&rev=/)
  await page.getByText('数据与本机设置').click()
  await page.getByText('清除本平台收藏、选择与偏好').click()
  expect(await page.evaluate(() => [localStorage.getItem('other'), localStorage.length])).toEqual(['keep', 1])
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException('quota')
    }
  })
  await go(page)
  await click(page, 'chipset-B760')
  await count(page, 479)
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw Error()
      },
    })
  })
  await go(page)
})
test('数据失败、重试、脚本禁用', async ({ page, browser }) => {
  let n = 0
  await page.route('**/static/data/*.json', (route) =>
    ++n < 3 ? route.fulfill({ status: n === 1 ? 404 : 200, json: {} }) : route.fallback(),
  )
  await page.goto(home)
  for (let i = 0; i < 2; i++) {
    await expect(page.locator('[data-count]')).toHaveCount(0)
    await page.getByText('重试', { exact: true }).click()
  }
  await count(page, 1226)
  const other = await browser.newPage({ javaScriptEnabled: false })
  await isolate(other)
  await other.goto(page.url())
  await expect(other.locator('#mb-catalog p')).toBeVisible()
  await expect(other.locator('#mb-catalog p')).toContainText('需要启用 JavaScript')
  await other.close()
})
test('普通页面、文章及目录不请求主板资源', async ({ page }) => {
  const requests: string[] = []
  page.on('request', (r) => {
    if (isPostAssetURL(r.url()) && !new URL(page.url()).pathname.startsWith('/motherboard/')) return
    if (r.url().includes('/motherboard/static/') || isPhoto(r.url())) requests.push(r.url())
  })
  for (const p of [
    '/',
    '/about/',
    '/categories/',
    '/archives/',
    '/tags/',
    '/motherboard/',
    ...['a4b1030a', '4a0d265b', '128e050c', '9bb5c5d6'].map((x) => '/post/' + x + '.html'),
  ]) {
    expect((await page.goto(p))?.status(), p).toBe(200)
    await expect(page.locator('#mb-catalog')).toHaveCount(0)
    expect(
      await page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('nimbusk:mb:'))),
    ).toEqual([])
  }
  expect(requests).toEqual([])
})
test('首页后的主板菜单直达原目录，关于正文不再放入口', async ({ page }) => {
  const menu = page.locator('.main-menu > li > a')
  const link = page.locator('.main-menu a[href="/motherboard/"]')
  await page.goto('/')
  await expect(menu.first()).toHaveAttribute('href', '/')
  await expect(menu.nth(1)).toHaveText('主板参数查询')
  await expect(menu.nth(1)).toHaveAttribute('href', '/motherboard/')
  await link.click()
  await expect(page).toHaveURL('/motherboard/')
  await expect(link).toHaveClass(/menu-item-active/)
  await page.locator('.mb-table a[href="' + home + '"]').click()
  await count(page, 1226)
  await expect(link).toHaveClass(/menu-item-active/)

  await page.goto('/about/')
  await expect(page.locator('.post-body a[href^="/motherboard/"]')).toHaveCount(0)
  await page.setViewportSize({ width: 360, height: 790 })
  await page.goto('/post/a4b1030a.html')
  await expect(link).toBeHidden()
  await page.locator('.site-nav-toggle').click()
  await expect(link).toBeVisible()
  await link.click()
  await expect(page).toHaveURL('/motherboard/')
})
test('图片模式分享、浏览历史和仅请求缩略图，无图版保持列表', async ({ page }) => {
  const files: string[] = []
  page.on('request', (r) => {
    if (isPhoto(r.url())) files.push(path.basename(r.url()))
  })
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: null }))
  const dataRequest = page.waitForResponse('**/static/data/*.json')
  await go(page)
  const data: Data = await (await dataRequest).json()
  const mode = page.locator('#mb-gallery-mode')
  const list = page.locator('.mb-list')
  await expect(list).toBeVisible()
  expect(files).toHaveLength(0)
  if (!media) {
    await expect(mode).toHaveCount(0)
    await page.goto(home + '?v=1&gallery=1')
    await expect(list).toBeVisible()
    await expect(mode).toHaveCount(0)
    expect(files).toHaveLength(0)
    return
  }
  await page.getByLabel('页码').selectOption('2')
  await mode.click()
  await expect(mode).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.mb-card')).toHaveCount(20)
  const ports = page.locator('.mb-card[data-row="43"] .mb-ports')
  await ports.scrollIntoViewIfNeeded()
  const photos = data.boards.find((b) => b.row === 43)!.media!
  await expect.poll(() => files).toContain(photos.rear_io.thumb.file)
  const thumbnails = new Set(data.boards.flatMap((b) => Object.values(b.media || {}).map((m) => m.thumb.file)))
  expect(files.every((file) => thumbnails.has(file))).toBe(true)
  await expect(page.locator('.mb-card-images img:not([loading="lazy"])')).toHaveCount(0)
  await page.getByText('分享', { exact: true }).click()
  const shareLink = await page.getByLabel('分享链接').inputValue()
  expect(new URL(shareLink).searchParams.get('gallery')).toBe('1')
  await page.goBack()
  await expect(list).toBeVisible()
  await page.goForward()
  await expect(ports).toBeVisible()
  await page.goto(shareLink)
  await expect(page.getByLabel('页码')).toHaveValue('2')
  await ports.click()
  const dialog = page.locator('#mb-catalog dialog')
  const full = expectedLarge(photos.rear_io.large)
  await expect(dialog.locator('.mb-stage img')).toHaveAttribute('src', full)
  await expect.poll(() => files).toContain(path.basename(full))
  await page.keyboard.press('Escape')
  await expect(page.locator('.mb-photo.mb-ports')).toBeFocused()
  await page.getByText('← 返回').click()
  await expect(ports).toBeFocused()
  await page.getByLabel('每页').selectOption('50')
  await expect(page.locator('.mb-card')).toHaveCount(50)
  await go(page)
  await expect(list).toBeVisible()
  await expect(page.locator('.mb-gallery')).toHaveCount(0)
})
test('100 款图片页只取视口附近的缩略图，跳到末尾不下载中间行', async ({ page }) => {
  test.skip(!media, '无图版本')
  await page.setViewportSize({ width: 360, height: 790 })
  const files: string[] = []
  page.on('request', (r) => {
    if (isPhoto(r.url())) files.push(path.basename(r.url()))
  })
  const request = page.waitForResponse('**/static/data/*.json')
  await page.goto(home + '?v=1&gallery=1&size=100')
  const data: Data = await (await request).json()
  const cards = page.locator('.mb-card')
  await expect(cards).toHaveCount(100)
  const loaded = (index: number) =>
    cards.nth(index).locator('img').first().evaluate((img: HTMLImageElement) => img.naturalWidth > 0)
  await expect.poll(() => loaded(0)).toBe(true)
  expect(files.length).toBeLessThanOrEqual(6)
  const last = cards.last().locator('img').first()
  await expect(last).not.toHaveAttribute('src', /.+/)
  // NexT restores the saved scroll position on load, even when it is zero.
  // Wait for that animation before jumping directly to the last row.
  await page.waitForFunction(() => {
    type Motion = { animatables: { target: Element }[] }
    const anime = (window as Window & { anime?: { running: Motion[] } }).anime
    return !anime?.running.some(m => m.animatables.some(a => a.target === document.scrollingElement))
  })
  await last.scrollIntoViewIfNeeded()
  await expect.poll(() => loaded(99)).toBe(true)
  await expect(cards.nth(50).locator('img[src]')).toHaveCount(0)
  const thumbs = new Set(data.boards.flatMap((b) => Object.values(b.media || {}).map((m) => m.thumb.file)))
  expect(files.every((file) => thumbs.has(file))).toBe(true)
  expect(files.length).toBeLessThanOrEqual(14)
  await page.getByLabel('搜索主板').fill('Z790-I Gaming')
  await expect(cards).toHaveCount(1)
  await expect.poll(() => loaded(0)).toBe(true)
  await expect(cards.locator('img').first()).toHaveAttribute('src', '/motherboard/static/images/' + data.boards[2].media!.board.thumb.file)
})
test('弱网挂起大图时复用缩略图，解码后再换成无损大图', async ({ page }) => {
  test.skip(!media, '无图版本')
  const request = page.waitForResponse('**/static/data/*.json')
  await page.goto(home + '?v=1&gallery=1')
  const data: Data = await (await request).json()
  const { thumb, large } = data.boards[0].media!.board
  const first = page.locator('.mb-card-images button').first()
  await expect.poll(() => first.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(thumb.w)
  let resume!: () => void
  const gate = new Promise<void>((resolve) => { resume = resolve })
  await page.route(expectedLarge(large), async (route) => {
    await gate
    await route.fallback()
  })
  const stage = page.locator('.mb-stage')
  try {
    await first.click()
    await expect(stage.locator('.mb-has-preview')).toBeVisible()
    await expect(stage.locator('canvas')).toHaveAttribute('width', String(thumb.w))
    await expect(stage.locator('canvas')).toHaveAttribute('height', String(thumb.h))
    await expect(stage.locator('img')).toHaveAttribute('fetchpriority', 'high')
    await expect(stage.locator('img')).toHaveAttribute('decoding', 'async')
  } finally {
    resume()
  }
  await expect(stage.locator('canvas')).toHaveCount(0)
  await expect.poll(() => stage.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBe(large.w)
})
test('不支持视口观察时退回原生图片懒加载', async ({ page }) => {
  test.skip(!media, '无图版本')
  await page.addInitScript(() => { Reflect.deleteProperty(window, 'IntersectionObserver') })
  await page.goto(home + '?v=1&gallery=1')
  const first = page.locator('.mb-card-images img').first()
  await expect(first).toHaveAttribute('loading', 'lazy')
  await expect.poll(() => first.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
})
test('窄屏图片浏览可收藏、对比并恢复列表', async ({ page }) => {
  test.skip(!media, '无图版本')
  await page.setViewportSize({ width: 360, height: 790 })
  await page.goto(home + '?v=1&gallery=1&page=2')
  const card = page.locator('.mb-card[data-row="43"]')
  await expect(card.locator('img')).toHaveCount(2)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  await card.locator('[aria-label^="收藏"]').click()
  await expect(card.locator('[aria-label^="收藏"]')).toHaveAttribute('aria-pressed', 'true')
  await card.getByText('对比', { exact: true }).click()
  await page.locator('.mb-card[data-row="39"]').getByText('对比', { exact: true }).click()
  await page.locator('#mb-compare').click()
  await expect(page.locator('.mb-specs thead .mb-model')).toHaveCount(2)
  await page.getByText('← 返回').click()
  await expect(card.getByText('已选')).toBeVisible()
  await page.locator('#mb-list-mode').click()
  await expect(page.locator('.mb-list [data-row="43"]')).toBeVisible()
  expect(new URL(page.url()).searchParams.has('gallery')).toBe(false)
})
test('只有一张参考图时不借用其他版本，保留替代说明', async ({ page }) => {
  test.skip(!media, '无图版本')
  await page.goto(home + '?v=1&view=compare&ids=lga1700-000054&ids=lga1700-000941')
  await expect(page.locator('.mb-photo')).toHaveCount(2)
  await expect(page.locator('.mb-photo.mb-ports img')).toHaveAttribute('alt', /Z690 Edge Ti WiFi 后置接口/)
  await expect(page.locator('.mb-photo:not(.mb-ports) img')).toHaveAttribute('alt', /B660M-GAMING 主板外观/)
  // 两款都逐款检索过，表头写明各缺哪张。
  await expect(page.getByText('图片检索不到', { exact: true })).toHaveCount(2)
  await expect(page.locator('.mb-specs thead').getByText(/^图片检索不到：/)).toHaveText(['图片检索不到：主板外观', '图片检索不到：后置接口'])
  await expect(page.getByText(/E65 原表批注/)).toBeVisible()
  await page.locator('.mb-photo.mb-ports').click()
  const dialog = page.locator('#mb-catalog dialog')
  await expect(dialog.getByText(/DDR4 代用图/)).toBeVisible()
  await page.keyboard.press('ArrowLeft')
  await expect(dialog.locator('img')).toHaveAttribute('alt', /后置接口/)
})
test('主板图与接口图按需加载', async ({ page }) => {
  const urls: string[] = []
  page.on('request', (r) => {
    if (isPhoto(r.url())) urls.push(r.url())
  })
  await page.goto(home + '?v=1&view=detail&id=lga1700-000032')
  await expect(page.locator('[data-field]')).toHaveCount(64)
  if (!media) {
    expect(urls).toHaveLength(0)
    return
  }
  const photos = page.locator('.mb-photo')
  await expect(photos).toHaveCount(2)
  await expect.poll(() => urls.length).toBe(2)
  await photos.first().click()
  const dialog = page.locator('#mb-catalog dialog')
  const image = dialog.locator('.mb-stage img')
  await expect(image).toBeVisible()
  await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
  await expect.poll(() => urls.length).toBe(3)
  await dialog.getByText('原始像素').click()
  expect(await image.evaluate((img: HTMLImageElement) => img.clientWidth === img.naturalWidth)).toBe(true)
  await dialog.getByRole('button', { name: '放大', exact: true }).click()
  await expect(dialog.getByText('150%')).toBeVisible()
  await dialog.getByText('适合窗口').click()
  await expect(dialog.getByLabel('缩小')).toBeDisabled()
  await dialog.getByText('后置接口').click()
  await expect.poll(() => urls.length).toBe(4)
  await expect(image).toHaveAttribute('alt', /后置接口/)
  await page.keyboard.press('ArrowLeft')
  await expect(image).toHaveAttribute('alt', /主板外观/)
  await page.keyboard.press('Escape')
  await expect(photos.first()).toBeFocused()
  await page.route('**/static/images/*.webp', (route) => route.abort())
  await page.reload()
  await expect(page.getByText('图片暂时无法显示').first()).toBeVisible()
  await expect(page.locator('[data-field]')).toHaveCount(64)
})
test('窄屏对比中查看与拖动大图，读取失败可重试', async ({ page }) => {
  test.skip(!media, '无图版本')
  await page.setViewportSize({ width: 360, height: 790 })
  await page.emulateMedia({ colorScheme: 'dark' })
  const request = page.waitForResponse('**/static/data/*.json')
  await page.goto(home + '?v=1&view=compare&ids=lga1700-000032&ids=lga1700-000028')
  const data: Data = await (await request).json()
  const photo = data.boards.find((b) => b.id === 'lga1700-000032')!.media!.board
  const photos = page.locator('.mb-photo')
  await expect(photos.first()).toBeVisible()
  await expect.poll(() => photos.first().locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
  await page.route(expectedLarge(photo.large), route => route.abort(), { times: 1 })
  await photos.first().click()
  const dialog = page.locator('#mb-catalog dialog')
  await expect(dialog.getByText('大图暂时无法显示')).toBeVisible()
  await expect(dialog.locator('.mb-fallback img')).toBeVisible()
  await dialog.getByText('重试大图').click()
  const stage = dialog.locator('.mb-stage')
  await expect.poll(() => stage.locator('img').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(360)
  await expect.poll(() => stage.evaluate(el => el.scrollWidth === el.clientWidth)).toBe(true)
  await dialog.getByText('原始像素').click()
  await expect.poll(() => stage.evaluate(el => el.scrollLeft)).toBeGreaterThan(0)
  const before = await stage.evaluate(el => el.scrollLeft)
  const { x, y, width, height } = (await stage.boundingBox())!
  await page.mouse.move(x + width / 2, y + height / 2)
  await page.mouse.down()
  await page.mouse.move(x + width / 2 - 60, y + height / 2)
  await page.mouse.up()
  expect(await stage.evaluate(el => el.scrollLeft)).toBeGreaterThan(before)
  expect(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true)
  await dialog.getByLabel('关闭图片').click()
  await expect(photos.first()).toBeFocused()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})

// Exercise the real application against an in-memory v2 fixture, including
// when testing a restored local snapshot. Keep the JSON digest check active.
async function remoteFixture(page: Page, invalid = false) {
  const data: Data = JSON.parse(buildData('lga1700', true, new Map(), 'remote'))
  expect(data.schemaVersion).toBe(2)
  const { board, rear_io } = data.boards[0].media!
  if (invalid) (board.large as RemoteImage).sha256 += '?x'
  const body = JSON.stringify(data)
  const src = '/motherboard/static/data/lga1700.' + hash(body).slice(0, 16) + '.json'
  const html = fs.readFileSync('.work/site' + home + 'index.html', 'utf8')
    .replace(/data-src="\/motherboard\/static\/data\/lga1700\.[a-f0-9]{16}\.json"/, 'data-src="' + src + '"')
  expect(html).toContain(src)
  await page.route((u) => u.pathname === home, route => route.fulfill({ contentType: 'text/html;charset=utf-8', body: html }))
  await page.route(src, route => route.fulfill({ contentType: 'application/json', body }))
  const requests: string[] = []
  page.on('request', r => { if (isPhoto(r.url())) requests.push(r.url()) })
  return { board, rear_io, requests }
}

const detail = home + '?v=1&view=detail&id=lga1700-000001'
test('外置大图仅主动读取，403、404、错误内容与尺寸不符后可重试', async ({ page }) => {
  test.skip(!media, '无图版本')
  const { board, rear_io, requests } = await remoteFixture(page)
  await go(page)
  expect(requests).toEqual([])
  await page.goto(detail)
  const trigger = page.locator('.mb-photo').first()
  await expect.poll(() => trigger.locator('img').evaluate((i: HTMLImageElement) => i.naturalWidth)).toBe(board.thumb.w)
  await expect.poll(() => requests.length).toBe(2)
  expect(requests.map(u => new URL(u).pathname).sort()).toEqual([board, rear_io].map(p => localBase + p.thumb.file).sort())
  const full = expectedLarge(board.large)
  const dialog = page.locator('dialog.mb-viewer')
  let attempts = 0
  await page.route(full, async route => {
    expect(route.request().headers().referer).toBeUndefined()
    switch (++attempts) {
      case 1: return route.fulfill({ status: 403 })
      case 2: return route.fulfill({ status: 404 })
      case 3: return route.fulfill({ contentType: 'text/html', body: '<p>error</p>' })
      default: return route.fallback()
    }
  })
  await trigger.click()
  for (let i = 1; i <= 3; i++) {
    await expect(dialog.getByText('大图暂时无法显示')).toBeVisible()
    await expect(dialog.locator('.mb-fallback img')).toHaveAttribute('src', localBase + board.thumb.file)
    expect(attempts).toBe(i)
    await dialog.getByText('重试大图').click()
  }
  await expect(dialog.locator('.mb-stage img')).toHaveAttribute('src', full)
  await expect(dialog.locator('.mb-stage canvas')).toHaveCount(0)
  await expect(dialog.locator('.mb-stage img')).toHaveAttribute('referrerpolicy', 'no-referrer')
  expect(attempts).toBe(4)
  expect(requests.filter(u => u.startsWith(remoteBase))).toEqual(Array(4).fill(full))
  // A decodable but wrong-size response can remain in the browser image cache.
  // Reject it on every attempt, without appending a cache-busting query or changing origins.
  const ports = expectedLarge(rear_io.large)
  await page.route(ports, route => route.fulfill({
    contentType: 'image/webp', path: 'platforms/lga1700/images/' + rear_io.thumb.file,
  }))
  await dialog.getByText('后置接口').click()
  await expect(dialog.getByText('大图暂时无法显示')).toBeVisible()
  await dialog.getByText('重试大图').click()
  await expect(dialog.getByText('大图暂时无法显示')).toBeVisible()
  await expect(dialog.locator('.mb-fallback img')).toHaveAttribute('src', localBase + rear_io.thumb.file)
  expect(requests.filter(u => u.startsWith(remoteBase)).slice(4).every(url => url === ports)).toBe(true)
  await dialog.getByText('主板外观').click()
  await expect(dialog.locator('.mb-stage img')).toHaveAttribute('src', full)
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  await expect(page.locator('[data-field]')).toHaveCount(64)
})

test('外置大图超时或迟到解码不会覆盖切图、重试和关闭', async ({ page }) => {
  test.skip(!media, '无图版本')
  await page.setViewportSize({ width: 360, height: 790 })
  const { board, rear_io } = await remoteFixture(page)
  await page.clock.install()
  await page.addInitScript((url) => {
    const decode = HTMLImageElement.prototype.decode
    let attempts = 0
    HTMLImageElement.prototype.decode = function () {
      if (this.src !== url || ++attempts > 2) return decode.call(this)
      return new Promise<void>((_, reject) => {
        window.addEventListener('late-decode', () => reject(new DOMException('decode')), { once: true })
      })
    }
  }, expectedLarge(board.large))
  await page.goto(detail)
  const trigger = page.locator('.mb-photo').first()
  await trigger.click()
  const dialog = page.locator('dialog.mb-viewer')
  await expect(dialog.locator('.mb-stage canvas')).toHaveCount(1)
  await dialog.getByText('后置接口').click()
  await expect(dialog.locator('.mb-stage img')).toHaveAttribute('src', expectedLarge(rear_io.large))
  await expect(dialog.locator('.mb-stage canvas')).toHaveCount(0)
  await page.evaluate(() => window.dispatchEvent(new Event('late-decode')))
  await expect(dialog.locator('.mb-stage img')).toHaveAttribute('alt', rear_io.alt)
  await dialog.getByText('主板外观').click()
  await expect(dialog.locator('.mb-stage canvas')).toHaveCount(1)
  await page.clock.fastForward(15001)
  await expect(dialog.getByText('大图暂时无法显示')).toBeVisible()
  await dialog.getByText('重试大图').click()
  await expect(dialog.locator('.mb-stage img')).toHaveAttribute('src', expectedLarge(board.large))
  await expect(dialog.locator('.mb-stage canvas')).toHaveCount(0)
  await page.evaluate(() => window.dispatchEvent(new Event('late-decode')))
  await expect(dialog.locator('.mb-stage img')).toHaveAttribute('alt', board.alt)
  await page.keyboard.press('Escape')
  await page.clock.fastForward(15001)
  await expect(dialog).toBeHidden()
  await expect(trigger).toBeFocused()
})

test('外置大图地址异常只隔离对应图种，另一图的缩略图失效仍可放大', async ({ page }) => {
  test.skip(!media, '无图版本')
  const { rear_io, requests } = await remoteFixture(page, true)
  await page.route(localBase + rear_io.thumb.file, route => route.abort())
  await page.goto(detail)
  await expect(page.getByText(/部分图片信息异常/)).toBeVisible()
  await expect(page.locator('.mb-photo')).toHaveCount(1)
  await expect(page.getByText('图片暂时无法显示')).toBeVisible()
  expect(requests.map(u => new URL(u).pathname)).toEqual([localBase + rear_io.thumb.file])
  await page.locator('.mb-photo').click()
  await expect(page.locator('.mb-stage img')).toHaveAttribute('src', expectedLarge(rear_io.large))
  await expect(page.locator('.mb-stage canvas')).toHaveCount(0)
  expect(requests.filter(u => u.startsWith(remoteBase))).toEqual([expectedLarge(rear_io.large)])
  await page.keyboard.press('Escape')
  await expect(page.locator('[data-field]')).toHaveCount(64)
})

test('LGA1851 查询、来源、对比、分享和导出只依赖本平台数据', async ({ page }) => {
  const requests: string[] = []
  page.on('request', r => requests.push(r.url()))
  const url = '/motherboard/lga1851/'
  const app = page.locator('#mb-catalog')
  await page.goto(url)
  await expect(app.locator('[data-count]')).toHaveText('共 376 条')
  await expect(app).not.toContainText(/停更|原表/)
  expect(requests.filter(isPhoto)).toEqual([])
  await app.getByLabel('搜索主板').fill('微星 B860 迫击炮')
  await expect(app.locator('#lga1851-000101')).toBeVisible()
  const download = page.waitForEvent('download')
  await app.getByText('导出 CSV').click()
  expect(fs.readFileSync(await (await download).path(), 'utf8')).toContain('MAG B860M MORTAR WIFI')
  await app.locator('#lga1851-000101').click()
  await page.reload()
  await expect(app.locator('[data-field]')).toHaveCount(64)
  await expect(app.locator('.mb-group')).toHaveCount(13)
  await expect(app.locator('[data-field="product_page"] a').first()).toHaveAttribute('href', /^https:\/\/www\.msi\.com\//)
  await expect(app).not.toContainText('原表第')
  await page.goto(url + '?v=1&view=compare&ids=lga1851-000064&ids=lga1851-000075&diff=1')
  await expect(app.locator('[data-field="m2_count"]')).toContainText('4x or 6x by card')
  await expect(app.locator('[data-field="m2_count"]')).toContainText('6x or 8x by card')
  await page.setViewportSize({ width:360, height:820 })
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  expect(requests.filter(u => u.startsWith(remoteBase))).toEqual([])
  expect(requests.filter(u => u.includes('/motherboard/static/data/')).every(u => u.includes('/lga1851.'))).toBe(true)
})

test('LGA1851 画廊按需加载，放大、切换图种和缺图降级', async ({page}) => {
  const photos: string[] = []
  page.on('request', r => { if (isPhoto(r.url())) photos.push(r.url()) })
  const url = '/motherboard/lga1851/?v=1&gallery=1'
  await page.goto(url)
  const app = page.locator('#mb-catalog')
  if (!has1851) {
    await expect(app.locator('.mb-list')).toBeVisible()
    await expect(app.locator('#mb-gallery-mode')).toHaveCount(0)
    return
  }
  await expect(app.locator('.mb-card')).toHaveCount(20)
  await click(page, 'images-both')
  await expect(app.locator('[data-count]')).toHaveText('共 305 条')
  await page.reload()
  await expect(app.locator('[data-filter="images-both"]')).toHaveAttribute('aria-pressed', 'true')
  const front = app.locator('#mb-card-lga1851-000001-board')
  await front.scrollIntoViewIfNeeded()
  await expect(front.locator('img')).toHaveAttribute('src', /static\/images\/[a-f0-9]{24}\.webp$/)
  expect(photos.length).toBeGreaterThan(0)
  expect(photos.every(u => new URL(u).pathname.startsWith(localBase))).toBe(true)
  await front.click()
  const dialog = app.locator('dialog')
  await expect(dialog.locator('.mb-stage img')).toHaveAttribute('alt', /EX-B860M-V5 PLUS 主板外观/)
  await dialog.getByText('后置接口').click()
  await expect(dialog.locator('.mb-stage img')).toHaveAttribute('alt', /EX-B860M-V5 PLUS 后置接口/)
  await expect.poll(() => photos.filter(u => u.startsWith(remoteBase)).length).toBe(2)
  await page.keyboard.press('Escape')
  await app.getByText('← 返回').click()
  await expect(front).toBeFocused()
  await page.setViewportSize({width:360,height:820})
  await page.goto(url + '&brand=ecs')
  await expect(app.locator('[data-count]')).toHaveText('共 8 条')
  await expect(app.getByText(/暂未收录图片/)).toHaveCount(8)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})

test('手册校订合并标签与跳转，厂商资料补充无表格行号', async ({ page }) => {
  const manual = page.locator('[data-field=manual_zh_cn] td')
  await page.goto(home + '?v=1&view=detail&id=lga1700-000070')
  await expect(manual.locator(':scope > a')).toHaveText('第一版 2022年7月 C20536 ↗')
  await expect(manual.locator(':scope > a')).toHaveAttribute('href', /C20536_.*\.pdf$/)
  await manual.locator('summary').click()
  await expect(manual.getByText('原值 · 第一版 2022年7月 C20785')).toBeVisible()
  await expect(manual.getByText('核对依据 ↗')).toHaveAttribute('href', /C20536_.*\.pdf$/)
  await page.goto(home + '?v=1&view=detail&id=lga1700-000033')
  await expect(manual.locator(':scope > a')).toHaveText('第一版 2023年10月 C22500 ↗')
  await expect(manual.locator(':scope > a')).toHaveAttribute('href', /^https:\/\/dlcdnets\.asus\.com\.cn\/.*\/C22500_.*\.pdf$/)
  await manual.getByText('BW44 校订').click()
  await expect(manual.getByText('原值 · 第一版 2023年9月 C22500')).toBeVisible()
  await page.goto('/motherboard/lga1851/?v=1&view=detail&id=lga1851-000097')
  await expect(manual.locator(':scope > a')).toHaveText('简体中文手册 ↗')
  await expect(manual.locator(':scope > a')).toHaveAttribute('href', /PROZ890-SWIFI6EWHITE_SChinese\.pdf$/)
  await manual.getByText('补充', { exact: true }).click()
  await expect(manual.getByText('原值 · 空白')).toBeVisible()
  await expect(manual.getByText('核对依据 ↗')).toHaveAttribute('href', /PROZ890-SWIFI6EWHITE_SChinese\.pdf$/)
})

const legacy = '/motherboard/lga1151-300/'
const modes = JSON.parse(fs.readFileSync('release.json','utf8')).modes
// 有图的平台显示图片入口并回到列表继续后面的检查，无图的平台不出现入口。
async function entry(app: Locator, slug: string) {
  if (modes[slug] === 'approved') {
    await expect(app.locator('.mb-gallery')).toBeVisible()
    await app.locator('#mb-list-mode').click()
  }
  await expect(app.locator('.mb-gallery')).toHaveCount(0)
  await expect(app.locator('#mb-gallery-mode')).toHaveCount(modes[slug] === 'approved' ? 1 : 0)
}
for (const slug of ['lga1155','lga1150','lga1151','lga1151-300','lga1200','am4'].filter(k => modes[k] === 'approved'))
  test('老平台图集 ' + slug, async ({page}) => {
    const media = JSON.parse(fs.readFileSync('platforms/'+slug+'/media.json','utf8'))
    const roles: Record<string,Set<string>> = {}
    for (const p of media.items) (roles[p.target] ??= new Set()).add(p.role)
    const both = Object.values(roles).filter(r => r.size === 2).length
    const app = page.locator('#mb-catalog')
    await page.goto('/motherboard/'+slug+'/?v=1&gallery=1&images=both')
    await expect(app.locator('[data-count]')).toHaveText('共 '+both+' 款')
    const photo = app.locator('.mb-gallery img').first()
    await expect(photo).toBeVisible()
    await expect.poll(() => photo.evaluate((el:HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0)
    await page.goto('/motherboard/'+slug+'/?v=1&gallery=1&images=none')
    await expect(app.getByText('暂未收录图片，可点击型号查看参数').first()).toBeVisible()
    await expect(app.locator('.mb-gallery img')).toHaveCount(0)
  })
test('300 系处理器多选、未确认、分享、对比和导出', async ({page}) => {
  await page.goto(legacy+'?v=1&gallery=1')
  const app = page.locator('#mb-catalog')
  await expect(app).toContainText('用 6、7 代的也可以在这页找，以“处理器”一栏为准。')
  await entry(app,'lga1151-300')
  const processor = (n:number) => app.locator('[data-filter="processor-'+n+'"]')
  await processor(9).click()
  await expect(app.locator('[data-count]')).toHaveText('共 602 款')
  const include = app.getByLabel(/另有 20 款未确认/)
  await include.check()
  await expect(app.locator('[data-count]')).toHaveText('共 622 款')
  await processor(8).click()
  await page.reload()
  for (const n of [8,9]) await expect(processor(n)).toHaveAttribute('aria-pressed','true')
  await expect(app.getByLabel(/包含未确认/)).toBeChecked()
  await processor(8).click()
  const download = page.waitForEvent('download')
  await app.getByText('导出 CSV').click()
  const text = fs.readFileSync(await (await download).path(),'utf8')
  for (const s of ['9 代支持','9 代有条件','9 代未确认']) expect(text).toContain(s)
  expect(text).not.toContain('9 代不支持')
  await page.goto(legacy+'?v=1&view=compare'+['000001','000029','000064','000234'].map(n=>'&ids=lga1151-300-'+n).join(''))
  const row = app.locator('[data-field="cpu_support"]')
  for (const s of ['支持','有条件','未确认','不支持']) await expect(row).toContainText('9 代'+s)
  await expect(app).not.toContainText(/cpu_support|core\.cpu|\/mnt\/|eid:/)
})
for (const width of [360,768,1440]) test('300 系筛选排版 '+width, async ({page})=>{
  await page.setViewportSize({width,height:960})
  await page.goto(legacy+'?v=1&processor=9')
  await expect(page.locator('[data-count]')).toHaveText('共 602 款')
  const expand = page.locator('.mb-collapse')
  if (await expand.isVisible()) await expand.click()
  for (const colorScheme of ['light','dark'] as const) {
    await page.emulateMedia({colorScheme})
    await page.waitForTimeout(500)
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true)
    if (!process.env.CATALOG_SHOTS)
      await page.locator('#mb-catalog').screenshot({path:'.work/legacy/program/shots/list-'+colorScheme+width+'.png'})
  }
})

for (const width of [360,768,1440]) test('LGA1200 列表与详情 '+width, async ({page})=>{
  await page.setViewportSize({width,height:960})
  const app = page.locator('#mb-catalog')
  await page.goto('/motherboard/lga1200/?v=1&gallery=1')
  await expect(app).toContainText('收录 658 款')
  await expect(app).toContainText('11 代请以单板处理器一栏为准')
  await entry(app,'lga1200')
  const expand = app.locator('.mb-collapse')
  // 主题淡入期间按钮仍是隐藏状态，先等搜索框可见再判断。
  await expect(app.locator('.mb-search')).toBeVisible()
  if (await expand.isVisible()) await expand.click()
  const chip = app.locator('[data-filter="chipset-unknown"]')
  await expect(chip).toContainText('未确认')
  await chip.click()
  await expect(app.locator('[data-count]')).toHaveText('共 1 款')
  await expect(app.locator('.mb-model')).toHaveText('SY-狂龙 H510M-H')
  await chip.click()
  await app.locator('[data-filter="processor-11"]').click()
  await expect(app.locator('[data-count]')).toHaveText('共 407 款')
  await expect(app.getByLabel(/另有 8 款未确认/)).toBeVisible()
  for (const view of ['list','detail']) {
    if (view === 'detail') {
      await app.locator('.mb-model').first().click()
      await expect(app.locator('.mb-specs')).toBeVisible()
    }
    for (const colorScheme of ['light','dark'] as const) {
      await page.emulateMedia({colorScheme})
      await page.waitForTimeout(500)
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true)
    }
  }
})

for (const width of [360,768,1440]) test('AM4 列表与详情 '+width, async ({page})=>{
  await page.setViewportSize({width,height:960})
  const app = page.locator('#mb-catalog')
  await page.goto('/motherboard/am4/?v=1&gallery=1')
  await expect(app).toContainText('收录 800 款')
  await expect(app).toContainText('新处理器常需更新 BIOS')
  await entry(app,'am4')
  const expand = app.locator('.mb-collapse')
  // 主题淡入期间按钮仍是隐藏状态，先等搜索框可见再判断。
  await expect(app.locator('.mb-search')).toBeVisible()
  if (await expand.isVisible()) await expand.click()
  await expect(app.locator('[data-filter="processor-R5000"]')).toContainText('锐龙 5000')
  await app.locator('[data-filter="processor-R5000"]').click()
  await expect(app.locator('[data-count]')).toHaveText('共 746 款')
  await expect(app.getByLabel(/另有 46 款未确认/)).toBeVisible()
  for (const view of ['list','detail']) {
    if (view === 'detail') {
      await app.locator('.mb-model').first().click()
      await expect(app.locator('[data-field="cpu_support"] td > .mb-value')).toHaveText(/A 系列.*锐龙 1000.*锐龙 5000G/)
    }
    for (const colorScheme of ['light','dark'] as const) {
      await page.emulateMedia({colorScheme})
      await page.waitForTimeout(500)
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true)
    }
  }
})

test('用到网页存档的主板在详情和对比表头注明可能不准', async ({page})=>{
  const note = page.locator('.mb-specs thead').getByText(/网页存档里的官网旧页面，可能不准/)
  await page.goto('/motherboard/lga1150/?v=1&view=detail&id=lga1150-000001')
  await expect(note).toBeVisible()
  await page.goto('/motherboard/lga1151/?v=1&view=detail&id=lga1151-000001')
  await expect(page.locator('.mb-specs thead')).toBeVisible()
  await expect(note).toHaveCount(0)
})
test('两组 LGA1151 提示互链', async ({page})=>{
  await page.goto(legacy)
  const app = page.locator('#mb-catalog')
  await app.getByRole('link',{name:'100/200 系页面'}).click()
  await expect(page).toHaveURL('/motherboard/lga1151/')
  await app.getByRole('link',{name:'300 系那一页'}).click()
  await expect(page).toHaveURL(legacy)
})

for (const width of [360,768,1440]) test('100 / 200 系列表与详情 '+width, async ({page})=>{
  await page.setViewportSize({width,height:960})
  const app = page.locator('#mb-catalog')
  await page.goto('/motherboard/lga1151/?v=1&gallery=1')
  await expect(app).toContainText('收录 834 款')
  await expect(app).toContainText('本页也有少数主板，厂商标明支持 8、9 代，以“处理器”一栏为准。')
  await entry(app,'lga1151')
  const expand = app.locator('.mb-collapse')
  // 主题淡入期间按钮仍是隐藏状态，先等搜索框可见再判断。
  await expect(app.locator('.mb-search')).toBeVisible()
  if (await expand.isVisible()) await expand.click()
  await expect(app.locator('[data-filter="processor-7"]')).toContainText('7 代')
  await app.locator('[data-filter="processor-7"]').click()
  await expect(app.locator('[data-count]')).toHaveText('共 791 款')
  await expect(app.getByLabel(/另有 43 款未确认/)).toBeVisible()
  for (const view of ['list','detail']) {
    if (view === 'detail') {
      await app.locator('.mb-model').first().click()
      await expect(app.locator('[data-field="cpu_support"] td > .mb-value')).toHaveText(/6 代.*7 代.*8 代.*9 代/)
    }
    for (const colorScheme of ['light','dark'] as const) {
      await page.emulateMedia({colorScheme})
      await page.waitForTimeout(500)
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true)
      if (process.env.CATALOG_SHOTS)
        await app.screenshot({path:path.join(process.env.CATALOG_SHOTS,view+'-'+colorScheme+width+'.png')})
    }
  }
})

test('AM4 和 AM5 各自还原处理器筛选与本地收藏',async ({page})=>{
  const app = page.locator('#mb-catalog')
  const am4 = '/motherboard/am4/?v=1&processor=R5000&cpu=raphael'
  const am5 = '/motherboard/am5/?v=1&cpu=raphael&processor=R5000'
  const favorite = app.locator('[aria-label^="收藏 "]').first()
  await page.goto(am4)
  await expect(app.locator('[data-count]')).toHaveText('共 746 款')
  await favorite.click()
  await page.goto(am5)
  await expect(app.locator('[data-count]')).toContainText('共 765 ')
  await expect(app.getByText('★ 收藏 0')).toBeVisible()
  await favorite.click()
  await page.goto(am4)
  await expect(app.getByText('★ 收藏 1')).toBeVisible()
  await favorite.click()
  await page.goto(am5)
  await expect(app.getByText('★ 收藏 1')).toBeVisible()
})

test('列表单行显示并固定品牌、型号和表头，默认列对旧访客只升级一次', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  const list = page.locator('.mb-list')
  const heads = async () => {
    await expect(list.locator('thead')).toBeVisible() // 等主题的入场动画结束
    return (await list.locator('thead th').allInnerTexts()).map(text => text.trim())
  }
  await go(page)
  expect((await heads()).join()).toContain('总相数,长槽代数')
  const box = (row: number, col: number) => list.locator('tr').nth(row).locator('th,td').nth(col).boundingBox()
  const before = await Promise.all([box(1, 1), box(0, 1), box(0, 2)])
  expect(await list.locator('tbody td:not(:nth-child(-n + 2), :last-child)').evaluateAll(cells =>
    cells.every(cell => getComputedStyle(cell).whiteSpace === 'nowrap'))).toBe(true)
  await list.evaluate(el => { el.scrollLeft = 60; el.scrollTop = 200 })
  expect(await list.evaluate(el => el.scrollLeft)).toBeGreaterThan(0)
  const after = await Promise.all([box(1, 1), box(0, 1), box(0, 2)])
  expect(after[0]!.x).toBeCloseTo(before[0]!.x, 0)
  expect(after[1]).toEqual(before[1])
  expect(after[2]!.x).toBeLessThan(before[2]!.x)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)

  // 从详情返回停在原处，翻页回到第一行
  await list.locator('.mb-model').nth(6).click()
  await page.getByText('← 返回').click()
  await expect.poll(() => list.evaluate(el => el.scrollTop)).toBe(200)
  await page.getByRole('button', { name: '下一页' }).click()
  await expect.poll(() => list.evaluate(el => el.scrollTop)).toBe(0)

  // 连续翻页时，品牌和型号两列宽度不变
  for (let i = 0; i < 8; i++) {
    const widths = await list.locator('thead th').evaluateAll(cells =>
      cells.slice(0, 2).map(cell => Math.round(cell.getBoundingClientRect().width)))
    expect(widths).toEqual([64, 296])
    await page.getByRole('button', { name: '下一页' }).click()
  }

  const old = 'v=1&size=20&page=1&view=list&cols=brand,model,chipset,form_factor,memory_type,dimm_slots,m2_count,wifi'
  const visit = async (saved?: string) => {
    if (saved) await page.evaluate(value => {
      localStorage.clear()
      localStorage.setItem('nimbusk:mb:v1:lga1700:preferences', JSON.stringify(value))
    }, saved)
    await go(page)
    return (await heads()).join()
  }
  expect(await visit(old)).toContain('总相数,长槽代数')
  await page.getByRole('button', { name: '显示列' }).click()
  for (const name of ['实际总相数', '长槽各代数量'])
    await page.locator('.mb-select label', { hasText: name }).locator('input').uncheck()
  expect(await visit()).not.toContain('总相数')
  expect(await visit(old + ',sata_count')).not.toContain('总相数')
})
