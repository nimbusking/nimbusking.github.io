import { test, expect, type Page } from '@playwright/test'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { buildData } from '../tools/data.mjs'
import type { Am5Catalog } from '../src/am5.ts'

const home = '/motherboard/am5/'
const prefix = 'nimbusk:mb:v1:am5:'
const folder = '/motherboard/static/'
const remote = 'https://img.nimbusk.cc/mb/full/'
const cpu = (page: Page, id: string) => page.locator('[data-cpu="' + id + '"]')
const row = (page: Page, index: number) => page.locator('[data-row="' + index + '"]')
const filter = (page: Page, key: string) => page.locator('[data-filter="' + key + '"]')
const count = (page: Page, n: number) => expect(page.locator('[data-count]')).toHaveText('共 ' + n + ' 条')
const hash = (body: string) => createHash('sha256').update(body).digest('hex')
const start = (page: Page, id: string, params = '') => page.goto(home + '?v=1&cpu=' + id + params)
const clipboard = (page: Page) => page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: null }))

// Change only the test responses. Each fixture still has to pass the browser
// digest check, and no requests may reach the real image service.
async function fixture(page: Page, edit: (d: Am5Catalog) => void) {
  const source = await (await page.request.get(home)).text()
  const path = source.match(/data-src="(\/motherboard\/static\/data\/am5\.[a-f0-9]{16}\.json)"/)![1]
  const data: Am5Catalog = await (await page.request.get(path)).json()
  edit(data)
  const body = JSON.stringify(data)
  const src = folder + 'data/am5.' + hash(body).slice(0,16) + '.json'
  await page.route(u => u.pathname === home, r => r.fulfill({
    contentType:'text/html;charset=utf-8', body:source.replace(path,src),
  }))
  await page.route(src, r => r.fulfill({ contentType:'application/json', body }))
}

test.beforeEach(async ({ page }) => {
  await page.route('**/*', r => {
    const u = new URL(r.request().url())
    if (u.hostname === '127.0.0.1') return r.continue()
    if (u.host === 'cdnjs.cloudflare.com' && u.pathname.endsWith('.js')) {
      const file = '.work/cdn/' + path.basename(u.pathname)
      if (fs.existsSync(file)) return r.fulfill({
        path:file, contentType:'application/javascript', headers:{'access-control-allow-origin':'*'},
      })
      return r.continue()
    }
    return r.abort()
  })
})

test('AM5 首访、切换与历史导航只加载一份数据，普通列表不取图', async ({ page }) => {
  const requests: string[] = []
  page.on('request', r => {
    if (r.url().includes(folder + 'data/') || r.url().includes(folder + 'images/') || r.url().startsWith(remote)) requests.push(r.url())
  })
  await page.goto(home)
  await expect(page.getByRole('heading', {name:'选择你的 CPU'})).toBeVisible()
  await expect(page.locator('[data-count]')).toHaveCount(0)
  await cpu(page, 'raphael').click()
  await count(page, 755)
  await filter(page,'chipset-X870E').click()
  await count(page, 68)
  await cpu(page,'phoenix1').click()
  await count(page, 55)
  await expect(filter(page,'chipset-X870E')).toHaveAttribute('aria-pressed','true')
  await expect(page.locator('[data-filter^="memory-"]')).toHaveCount(0)
  expect(requests).toHaveLength(1)
  expect(requests[0]).toContain('data/am5.')
  await page.goBack()
  await count(page, 68)
  await page.goBack()
  await expect(page.locator('.mb-cpu-start')).toBeVisible()
  await page.goForward()
  await count(page, 68)
  await row(page,12).locator('.mb-model').click()
  await expect(page.locator('[data-field]')).toHaveCount(70)
  await cpu(page,'phoenix2').click()
  await count(page,55)
  await page.goBack()
  await expect(page.locator('.mb-specs thead')).toContainText('Godlike')
  await page.goForward()
  await count(page,55)
  await page.goto(home)
  await expect(cpu(page,'phoenix2')).toHaveAttribute('aria-pressed','true')
  await cpu(page,'raphael').click()
  await page.goBack()
  await expect(cpu(page,'phoenix2')).toHaveAttribute('aria-pressed','true')
})

for (const name of ['raphael', 'phoenix1', 'phoenix2']) {
  test('AM5 组合筛选、别名、计数与时延 ' + name, async ({ page }) => {
    const first = name === 'raphael'
    await start(page,name)
    await count(page,first ? 755 : 696)
    await expect(page.locator('#mb-catalog')).not.toContainText('停更')
    const p95 = await page.evaluate(async () => {
      const times: number[] = []
      const target = document.querySelector<HTMLButtonElement>('[data-filter=chipset-B650]')!
      for (let i = 0; i < 36; i++) {
        const start = performance.now()
        target.click()
        await new Promise(requestAnimationFrame)
        if (i >= 6) times.push(performance.now() - start)
      }
      return times.sort((a,b) => a-b)[28]
    })
    console.log(name,'P95 ms',p95)
    expect(p95).toBeLessThanOrEqual(150)
    const q = page.getByLabel('搜索主板')
    await q.dispatchEvent('compositionstart')
    await q.evaluate((input: HTMLInputElement) => {
      input.value = '华'
      input.dispatchEvent(new InputEvent('input', { isComposing: true }))
    })
    await page.waitForTimeout(200)
    await count(page, first ? 755 : 696)
    await q.dispatchEvent('compositionend')
    await q.fill('华硕 B650')
    await expect(page.locator('[data-row]').first()).toContainText('华硕')
    await q.fill('no-board-found-xyz')
    await count(page,0)
    await expect(page.getByText('导出 CSV')).toBeDisabled()
    await page.locator('.mb-empty button').click()
    for (const [key, n] of [
      ['chipset-B650', first ? 219 : 194], ['form-matx', first ? 155 : 137],
      ['slots-4', first ? 75 : 70], ['brand-asus', 13],
    ] as const) {
      await expect(filter(page,key).locator('small')).toHaveText(String(n))
      await filter(page,key).click()
      await count(page,n)
    }
    expect(await page.locator('[data-row]').evaluateAll(rows => rows.slice(0,3).map(r => Number(r.getAttribute('data-row')))))
      .toEqual(first ? [75,76,117] : [44,45,79])
    await page.getByText('重置筛选').click()
    await filter(page,'usb4-listed').click()
    await count(page,first ? 37 : 7)
    await page.getByText('重置筛选').click()
    await filter(page,'bclk-yes').click()
    await count(page, first ? 18 : 12)
    await q.evaluate((el: HTMLInputElement) => {
      el.value = 'never-apply'
      el.dispatchEvent(new InputEvent('input'))
      document.querySelector<HTMLButtonElement>('[data-cpu][aria-pressed=false]')!.click()
    })
    await page.waitForTimeout(220)
    await expect(q).toHaveValue('')
  })
}

test('AM5 资料和差异比较，跨设备分享不会覆盖候选', async ({ page }) => {
  await clipboard(page)
  await start(page,'phoenix1')
  await row(page,19).locator('.mb-model').click()
  const bandwidth = page.locator('[data-field=pcie_x16_bandwidth]')
  await expect(bandwidth.locator('td > .mb-value')).toHaveText('x8/x4')
  await bandwidth.getByText(/AF19 原表已划除/).click()
  await expect(bandwidth.locator('del')).toContainText('M2_3')
  await page.getByText('← 返回').click()
  for (const n of [12,13,14,15,16]) await row(page,n).getByText('对比',{exact:true}).click()
  await expect(page.locator('.mb-picks button')).toHaveCount(4)
  await page.locator('#mb-compare').click()
  await page.getByLabel('仅显示差异').check()
  await expect(page.locator('[data-field=dimm_slots]')).toHaveCount(0)
  await page.getByRole('button',{name:'分享',exact:true}).click()
  const link = await page.getByLabel('分享链接').inputValue()
  expect(new URL(link).searchParams.getAll('ids')).toHaveLength(4)
  await page.evaluate(key => localStorage.setItem(key,'["am5-000155"]'), prefix+'phoenix1:selection')
  await page.goto(link)
  await expect(page.getByLabel('仅显示差异')).toBeChecked()
  await expect(page.locator('.mb-specs thead .mb-model')).toHaveCount(4)
  expect(await page.evaluate(key => localStorage.getItem(key), prefix+'phoenix1:selection')).toBe('["am5-000155"]')
  for (let i = 0; i < 3; i++) await page.locator('.mb-specs thead').getByText('移除').first().click()
  await expect(page.locator('#mb-compare')).toBeDisabled()
  await expect(page.locator('.mb-hint')).toContainText('已返回列表')
  await start(page,'raphael','&view=detail&id=am5-000053')
  await expect(page.locator('[data-field=audio_codec_dac]')).toContainText('微星官方规格')
  await expect(page.locator('[data-field=audio_codec_dac]')).not.toContainText('待核对')
  await page.getByText('BG64 批注').click()
  await expect(page.locator('[data-field=rear_usb_c]')).toContainText('BIOS')
  await start(page,'phoenix2','&view=detail&id=am5-000321')
  await expect(page.locator('[data-field=chipset]')).toContainText('B650')
  await expect(page.locator('.mb-specs')).not.toContainText('BJ88')
})

test('AM5 无法确定 CPU、非法 ID、过期与超页分享', async ({ page }) => {
  await page.addInitScript(key => localStorage.setItem(key,'"phoenix2"'),prefix+'lastProfile')
  for (const params of ['v=1&view=detail&id=am5-000001','cpu=none','cpu=raphael&cpu=phoenix1','v=3&cpu=raphael']) {
    await page.goto(home+'?'+params)
    await expect(page.locator('.mb-cpu-start')).toBeVisible()
    await expect(page.locator('.mb-hint')).toContainText('重新选择')
  }
  await start(page,'phoenix2','&rev=old&view=compare&ids=am5-000245&ids=am5-000245&ids=am5-000001&page=99999')
  await count(page,696)
  await expect(page.locator('.mb-hint')).toContainText('数据已更新')
  await expect(page.locator('.mb-hint')).toContainText('已忽略')
  await expect(page.getByLabel('页码')).toHaveValue('35')
  await expect(page.locator('[data-row]')).toHaveCount(16)
  await expect(page.locator('.mb-picks')).toHaveCount(0)
  await page.evaluate(key => localStorage.setItem(key,'["am5-000246","am5-000247"]'),prefix+'phoenix2:selection')
  await start(page,'phoenix2','&view=compare&ids=am5-000245&ids=am5-000001')
  await count(page,696)
  await expect(page.locator('.mb-picks button')).toHaveCount(2)
  await expect(row(page,12).getByText('对比',{exact:true})).toBeVisible()
  for (const n of [13,14]) await expect(row(page,n).getByText('已选',{exact:true})).toBeVisible()
  await start(page,'phoenix1','&view=detail&id=am5-000245')
  await expect(page.locator('.mb-hint')).toContainText('型号已失效')
})

test('AM5 基础数与扩展卡条件保留至详情', async ({ page }) => {
  await start(page,'raphael','&size=50&cols=m2_count,sata_count')
  await expect(page.getByLabel('原表 M.2 基础数')).toBeVisible()
  await expect(page.locator('#mb-catalog footer')).toContainText('by card 扩展上限不计')
  await expect(row(page,25)).toContainText('4*（基础数含配套 Gen-Z.2 卡）')
  await expect(row(page,52)).toContainText('0*（附卡可提供 2 口）')
  await row(page,25).locator('.mb-model').click()
  await expect(page.locator('[data-field=m2_count]')).toContainText('基础数含配套 Gen-Z.2 卡')
  await page.getByText('← 返回').click()
  await row(page,52).locator('.mb-model').click()
  const sata = page.locator('[data-field=sata_count]')
  await expect(sata.locator('td > .mb-value')).toHaveText('0x*')
  await expect(sata.locator('.mb-alert')).toHaveText('附卡可提供 2 口')
})

for (const blocked of [false,true]) {
  test('AM5 收藏与候选按视图隔离，存储禁用 ' + blocked, async ({ page }) => {
    await clipboard(page)
    await page.addInitScript(block => {
      localStorage.setItem('nimbusk:mb:v1:lga1700:favorites','["lga1700-000001"]')
      if (block) {
        const fail = () => { throw new DOMException('storage') }
        Storage.prototype.getItem = Storage.prototype.setItem = Storage.prototype.removeItem = fail
      }
    }, blocked)
    await start(page,'raphael')
    const pick = row(page,12)
    await pick.locator('[aria-label^="收藏"]').click()
    await pick.getByText('对比',{exact:true}).click()
    await page.getByText('★ 收藏 1').click()
    await count(page,1)
    await page.getByRole('button',{name:'分享',exact:true}).click()
    const share = await page.getByLabel('分享链接').inputValue()
    expect(share).not.toMatch(/am5-000001|favorites|only|selection|ids=/)
    await cpu(page,'phoenix1').click()
    await expect(page.getByText('★ 收藏 0')).toBeVisible()
    await expect(page.locator('.mb-picks')).toHaveCount(0)
    await pick.locator('[aria-label^="收藏"]').click()
    await cpu(page,'raphael').click()
    await expect(page.getByText('★ 收藏 1')).toBeVisible()
    await expect(page.locator('.mb-picks button')).toHaveCount(1)
    await count(page,755)
    await page.getByText('数据与本机设置').click()
    await page.getByText('清除当前视图的收藏、选择与偏好').click()
    await expect(page.getByText('★ 收藏 0')).toBeVisible()
    await cpu(page,'phoenix1').click()
    await expect(page.getByText('★ 收藏 1')).toBeVisible()
    if (blocked) await expect(page.getByText(/本机存储不可用/)).toBeVisible()
    else expect(await page.evaluate(() => localStorage.getItem('nimbusk:mb:v1:lga1700:favorites'))).toBe('["lga1700-000001"]')
  })
}

test('AM5 Phoenix 2 导出与当前列、全量顺序和版本一致', async ({ page }) => {
  await start(page,'phoenix2','&chipset=B650&sort=model&dir=desc&page=2&cols=model,wifi,product_page')
  await count(page,194)
  await expect(page.getByLabel('页码')).toHaveValue('2')
  const model = await page.locator('[data-row] .mb-model').first().textContent()
  const download = page.waitForEvent('download')
  await page.getByText('导出 CSV').click()
  const file = await download
  expect(file.suggestedFilename()).toBe('am5-phoenix2-194.csv')
  const rows: string[][] = JSON.parse(execFileSync('python3', ['-c',
    'import csv,sys,json; print(json.dumps(list(csv.reader(open(sys.argv[1],encoding="utf-8-sig",newline="")))))',
    await file.path()],{encoding:'utf8'}))
  expect(rows).toHaveLength(195)
  expect(rows[0].slice(0,5)).toEqual(['CPU 视图','原表版本','原行号','品牌','主板型号'])
  expect(rows[21][4]).toContain(model!)
  expect(rows.slice(1).every(r => r[0]==='Phoenix 2' && (r[2]?r[1]==='2024-03-08':r[1]==='厂商资料补录 2026-12-26') && r.length===7)).toBe(true)
  expect(rows.find(r => r[2]==='52')![6]).not.toContain('http')
  expect(rows.find(r => r[2]==='64')![5]).toContain('=MediaTek')
})

test('AM5 加载失败可重试，错误 MIME、摘要与核心字段均被拒绝', async ({ page }) => {
  let tries = 0
  await fixture(page, d => { d.layouts.phoenix[2].key = 'unknown' })
  await page.route('**/static/data/am5.*.json', r => {
    if (++tries===1) return r.fulfill({ contentType:'text/html',body:'{}' })
    if (tries===2) return r.fulfill({json:{}})
    return r.fallback()
  })
  await start(page,'raphael')
  for (let i=0; i<3; i++) {
    await expect(page.locator('#mb-catalog')).toContainText('加载失败')
    await expect(page.locator('[data-count]')).toHaveCount(0)
    if (i<2) await page.locator('#mb-catalog button').click()
  }
  expect(tries).toBe(3)
  await expect(page.locator('#mb-catalog a')).toHaveAttribute('href','/motherboard/')
})

test('AM5 无图模式忽略画廊要求，禁用脚本可返回目录', async ({ page,browser }) => {
  const requests: string[] = []
  page.on('request', r => { if (r.url().includes(folder + 'images/') || r.url().startsWith(remote)) requests.push(r.url()) })
  await fixture(page, d => { for (const b of d.boards) delete b.media; d.schemaVersion = 1 })
  await start(page,'phoenix1','&gallery=1')
  await count(page,696)
  await expect(page.locator('#mb-gallery-mode')).toHaveCount(0)
  expect(requests).toEqual([])
  const other = await browser.newPage({ javaScriptEnabled:false })
  await other.route('**/*',r => new URL(r.request().url()).hostname==='127.0.0.1' ? r.continue() : r.abort())
  await other.goto(page.url())
  await expect(other.locator('#mb-catalog p')).toContainText('启用 JavaScript')
  await expect(other.locator('#mb-catalog a')).toHaveAttribute('href','/motherboard/')
  await other.close()
})

test('AM5 超时可以重试，不破坏本机记录', async ({ page }) => {
  await page.clock.install()
  let calls = 0
  let release!: () => void
  const gate = new Promise<void>(resolve => { release = resolve })
  await page.route('**/static/data/am5.*.json',async r => {
    if (++calls === 1) await gate
    return r.fallback()
  })
  await page.addInitScript(key => localStorage.setItem(key,'["am5-000001"]'),prefix+'raphael:favorites')
  try {
    await start(page,'raphael')
    await expect.poll(() => calls).toBe(1)
    await page.clock.fastForward(20001)
    await expect(page.locator('#mb-catalog')).toContainText('加载失败')
    await page.locator('#mb-catalog button').click()
    await count(page,755)
    await expect(page.getByText('★ 收藏 1')).toBeVisible()
  } finally {
    release()
  }
})

for (const width of [360,768,1440]) {
  test('AM5 明暗主题和窄屏 ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto(home)
    const fit = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)
    await expect(page.locator('.mb-cpu-start button')).toHaveCount(3)
    expect(await fit()).toBe(true)
    await cpu(page,'phoenix1').click()
    await count(page,696)
    for (const colorScheme of ['dark','light'] as const) {
      await page.emulateMedia({ colorScheme })
      await page.waitForTimeout(600)
      await page.screenshot({path:'.work/am5-' + colorScheme + '-' + width + '.png'})
      expect(await fit()).toBe(true)
    }
    if (await page.locator('.mb-collapse').isVisible()) await page.locator('.mb-collapse').click()
    // 存疑项只在详情页说明，列表不标注，也不提供按核对状态筛选
    await expect(page.locator('[data-row]').filter({ hasText:'待确认' })).toHaveCount(0)
    await expect(page.locator('[data-filter^=review-]')).toHaveCount(0)
    await filter(page,'chipset-B650').click()
    await count(page,194)
    await page.getByLabel('每页').selectOption('50')
    await expect(page.locator('[data-row]')).toHaveCount(50)
    await row(page,52).locator('.mb-model').click()
    await expect(page.locator('[data-field=wifi] td > .mb-value')).toHaveText('2 versions')
    expect(await fit()).toBe(true)
    await page.getByText('← 返回').click()
    await expect(row(page,52).locator('.mb-model')).toBeFocused()
  })
}

// Inject the reviewed gallery into both text-only and illustrated snapshots.
// The first-party thumbnails are real. Large image responses are local VP8L
// fixtures whose dimensions match the checked metadata.
async function gallery(page: Page, invalid = false) {
  const data: Am5Catalog = JSON.parse(buildData('am5', true, new Map(), 'remote'))
  const thumbs = new Set<string>()
  for (const b of data.boards)
    for (const image of Object.values(b.media || {})) thumbs.add(image.thumb.file)
  const {board,rear_io} = data.boards[0].media!
  const full = remote + board.large.sha256 + '.webp'
  const ports = remote + rear_io.large.sha256 + '.webp'
  if (invalid) board.large.sha256 += '?invalid'
  await fixture(page, d => Object.assign(d,data))
  await page.route('**/motherboard/static/images/*.webp', r => {
    const file = path.basename(r.request().url())
    expect(thumbs.has(file)).toBe(true)
    return r.fulfill({contentType:'image/webp',path:'platforms/am5/images/' + file})
  })
  for (const image of [board,rear_io]) {
    const {w,h,sha256} = image.large
    await page.route(remote + sha256 + '.webp', r => {
      const body = Buffer.from('524946461a000000574542505650384c0e0000002f00000000071011fd0f4444ff03','hex')
      body.writeUInt32LE((w - 1) | ((h - 1) << 14),21)
      return r.fulfill({contentType:'image/webp',body})
    })
  }
  const requests: string[] = []
  page.on('request',r => {
    if (r.url().includes(folder + 'images/') || r.url().startsWith(remote)) requests.push(r.url())
  })
  return { requests, board, rear_io, full, ports }
}

test('AM5 画廊懒加载、主动放大、异常回退与键盘导航', async ({ page }) => {
  await clipboard(page)
  const { requests, board, rear_io, full, ports } = await gallery(page)
  await start(page,'raphael','&size=100')
  await count(page,755)
  expect(requests).toEqual([])
  await page.locator('#mb-gallery-mode').click()
  await expect(page.locator('.mb-card')).toHaveCount(100)
  await page.getByRole('button',{name:'分享',exact:true}).click()
  expect(await page.getByLabel('分享链接').inputValue()).toContain('cpu=raphael&gallery=1')
  const first = row(page,12).locator('.mb-card-images button').first()
  await first.scrollIntoViewIfNeeded()
  await expect.poll(() => first.locator('img').evaluate((el: HTMLImageElement) => el.naturalWidth)).toBe(board.thumb.w)
  await expect(row(page,111).locator('img[src]')).toHaveCount(0)
  expect(requests.every(url => url.includes(folder + 'images/'))).toBe(true)
  console.log('AM5 100 条画廊首屏附近缩略图请求',requests.length)
  let attempts = 0
  await page.route(full,r => {
    if (++attempts === 1) return r.fulfill({ status:404 })
    if (attempts === 2) return r.fulfill({ contentType:'image/webp', body:'bad-webp' })
    return r.fallback()
  })
  await first.click()
  const dialog = page.locator('.mb-viewer')
  for (let i=0; i<2; i++) {
    await expect(dialog.locator('.mb-fallback img')).toHaveAttribute('src',folder + 'images/' + board.thumb.file)
    await dialog.getByText('重试大图').click()
  }
  await expect(dialog.locator('.mb-stage img')).toHaveAttribute('src',full)
  await expect(dialog.locator('canvas')).toHaveCount(0)
  expect(requests.filter(url => url.startsWith(remote))).toEqual([full,full,full])
  await page.route(ports,r => r.fulfill({contentType:'image/webp', path:'platforms/am5/images/' + rear_io.thumb.file}))
  await page.keyboard.press('ArrowRight')
  await expect(dialog.locator('.mb-fallback img')).toHaveAttribute('src',folder + 'images/' + rear_io.thumb.file)
  await page.keyboard.press('Escape')
  await expect(page.locator('.mb-photo').first()).toBeFocused()
  await page.getByText('← 返回').click()
  await expect(first).toBeFocused()
})

test('AM5 局部图种无效不影响文字和另一张图', async ({ page }) => {
  const { requests, ports } = await gallery(page,true)
  await start(page,'raphael','&view=detail&id=am5-000001')
  await expect(page.getByText(/部分图片信息异常/)).toBeVisible()
  await expect(page.locator('[data-field]')).toHaveCount(70)
  await expect(page.locator('.mb-photo')).toHaveCount(1)
  await page.locator('.mb-photo').click()
  await expect(page.locator('.mb-stage img')).toHaveAttribute('src',ports)
  expect(requests.filter(url => url.startsWith(remote))).toEqual([ports])
})

test.describe('AM5 触屏', () => {
  test.use({ hasTouch:true, viewport:{width:360,height:790} })
  test('切图、超时、迟到解码、缩放与关闭', async ({ page }) => {
    const { full, ports } = await gallery(page)
    await page.clock.install()
    await page.addInitScript(url => {
      const decode = HTMLImageElement.prototype.decode
      let calls = 0
      HTMLImageElement.prototype.decode = function() {
        if (this.src !== url || ++calls > 2) return decode.call(this)
        return new Promise<void>((_,reject) => {
          window.addEventListener('late', () => reject(new DOMException('late')), {once:true})
        })
      }
    },full)
    await start(page,'raphael','&view=detail&id=am5-000001')
    const dialog = page.locator('.mb-viewer')
    await page.locator('.mb-photo').first().tap()
    await expect(dialog.locator('canvas')).toHaveCount(1)
    await dialog.getByText('后置接口',{exact:true}).tap()
    await expect(dialog.locator('.mb-stage img')).toHaveAttribute('src',ports)
    await expect(dialog.locator('canvas')).toHaveCount(0)
    await page.evaluate(() => window.dispatchEvent(new Event('late')))
    await expect(dialog.locator('.mb-stage img')).toHaveAttribute('src',ports)
    await dialog.getByText('主板外观',{exact:true}).tap()
    await expect(dialog.locator('canvas')).toHaveCount(1)
    await page.clock.fastForward(15001)
    await expect(dialog.getByText('大图暂时无法显示')).toBeVisible()
    await dialog.getByText('重试大图').tap()
    await expect(dialog.locator('canvas')).toHaveCount(0)
    await dialog.getByLabel('放大',{exact:true}).tap()
    await expect(dialog.locator('.mb-zoomed')).toBeVisible()
    await dialog.getByText('适合窗口').tap()
    await expect(dialog.locator('.mb-zoomed')).toHaveCount(0)
    await dialog.getByLabel('关闭图片').tap()
    await page.evaluate(() => window.dispatchEvent(new Event('late')))
    await expect(dialog).toBeHidden()
  })
})

test('AM5 仅看差异隐藏 DP 后仍显示对应表的视频输出限制', async ({ page }) => {
  for (const [name, a, b, note] of [
    ['raphael','000001','000007',/AZ5.*7500F/],
    ['phoenix1','000150','000156',/AY5.*8700F.*8400F/],
    ['phoenix2','000245','000251',null],
  ] as const) {
    await start(page,name,'&view=compare&diff=1&ids=am5-' + a + '&ids=am5-' + b)
    await expect(page.locator('[data-field=hdmi]')).toBeVisible()
    await expect(page.locator('[data-field=displayport]')).toHaveCount(0)
    const warning = page.locator('.mb-group .mb-alert')
    await expect(warning).toHaveCount(note ? 1 : 0)
    if (note) await expect(warning).toContainText(note)
    await page.getByLabel('仅显示差异').uncheck()
    await expect(page.locator('[data-field=displayport]')).toBeVisible()
    await expect(page.locator('.mb-specs').getByText(/(?:AY5|AZ5) 原表说明/)).toHaveCount(note ? 1 : 0)
  }
})
