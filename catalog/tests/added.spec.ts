import { test, expect } from '@playwright/test'
import { buildData } from '../tools/data.mjs'
import { project, type Payload } from '../src/catalog.ts'
import { existsSync, readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

for (const slug of ['am5', 'lga1700', 'lga1851']) {
  test(slug + ' 补录型号的详情、官方依据、本地大图、收藏与对比', async ({ page }) => {
    const payload: Payload = JSON.parse(buildData(slug, true, new Map(), 'remote'))
    const cpu = slug === 'am5' ? 'phoenix2' : undefined
    const data = project(payload, cpu)
    const board = data.boards.find(
      (b) => b.added && b.media?.board && b.links.product_page && (!cpu || !b.raw.pcie_x16_bandwidth),
    )!
    const photo = board.media!.board.large
    if (!('source' in photo)) throw Error('图集模式不匹配')
    // CI has no lossless originals. The published object must have the same digest.
    const local = '.work/gap/images/' + photo.sha256.slice(0, 24) + '.webp'
    const bytes = existsSync(local)
      ? readFileSync(local)
      : Buffer.from(await (await fetch('https://img.nimbusk.cc/mb/full/' + photo.sha256 + '.webp')).arrayBuffer())
    expect(createHash('sha256').update(bytes).digest('hex')).toBe(photo.sha256)
    await page.route('**/*', (route) => {
      const url = new URL(route.request().url())
      if (url.hostname === '127.0.0.1') return route.continue()
      if (url.href === 'https://img.nimbusk.cc/mb/full/' + photo.sha256 + '.webp')
        return route.fulfill({ body: bytes, contentType: 'image/webp' })
      return route.abort()
    })
    const home = '/motherboard/' + slug + '/?v=1' + (cpu ? '&cpu=' + cpu : '')
    await page.goto(home + '&page=' + (1 + Math.floor(data.boards.indexOf(board) / 20)))
    const row = page.locator('[data-row="' + board.row + '"]')
    await expect(row.getByTitle('厂商资料补录')).toHaveText('补录')
    await row.locator('[aria-label^="收藏"]').click()
    await page.reload()
    await expect(row.locator('[aria-label^="收藏"]')).toHaveAttribute('aria-pressed', 'true')
    await row.locator('.mb-model').click()
    await expect(page.locator('.mb-specs thead')).toContainText('2026-12-26')
    await expect(page.locator('[data-field=product_page] a').first()).toHaveAttribute(
      'href',
      board.links.product_page.url,
    )
    if (cpu) await expect(page.locator('[data-field=pcie_x16_bandwidth]')).toContainText('厂商未分列 8000G 的带宽')
    await page.locator('#mb-photo-' + board.id + '-board').click()
    await expect
      .poll(() => page.locator('dialog .mb-stage img').evaluate((i: HTMLImageElement) => i.naturalWidth))
      .toBe(photo.w)
    await page.keyboard.press('Escape')
    await page.goto(home + '&view=compare&ids=' + board.id + '&ids=' + data.boards[0].id)
    await expect(page.locator('.mb-specs thead .mb-model')).toHaveCount(2)
    await expect(page.locator('.mb-specs thead')).toContainText('厂商资料补录')
  })
}

test('无 DecompressionStream 时三个平台均可加载补录行', async ({ page }) => {
  await page.addInitScript(() => { Reflect.deleteProperty(window, 'DecompressionStream') })
  await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1'
    ? route.continue() : route.abort())
  for (const slug of ['am5', 'lga1700', 'lga1851']) {
    await page.goto('/motherboard/' + slug + '/?v=1' + (slug === 'am5' ? '&cpu=raphael' : ''))
    expect(await page.evaluate(() => typeof window.DecompressionStream)).toBe('undefined')
    await expect(page.locator('[data-count]')).toBeVisible()
    await expect(page.locator('#mb-catalog')).toContainText('厂商资料补录')
  }
})

test('背插筛选只在有背插型号的平台出现，可叠加、可分享', async ({ page }) => {
  await page.route('**/*', (route) =>
    new URL(route.request().url()).hostname === '127.0.0.1' ? route.continue() : route.abort())
  for (const [path, total] of [['am5/?v=1&cpu=raphael', 17], ['lga1700/?v=1', 10], ['lga1851/?v=1', 2]] as const) {
    await page.goto('/motherboard/' + path)
    const button = page.locator('[data-filter="btf-yes"]')
    await expect(button).toHaveText('背插 ' + total)
    await button.click()
    await expect(page.locator('[data-count]')).toContainText('共 ' + total + ' ')
    await expect(page).toHaveURL(/btf=yes/)
    await page.reload()
    await expect(button).toHaveAttribute('aria-pressed', 'true')
    await expect(page.locator('[data-count]')).toContainText('共 ' + total + ' ')
  }
  await page.goto('/motherboard/am4/?v=1')
  await expect(page.locator('[data-count]')).toBeVisible()
  await expect(page.locator('[data-filter^="btf"]')).toHaveCount(0)
})

test('网口按最高速率筛选，可多选、可叠加、可分享', async ({ page }) => {
  await page.route('**/*', (route) =>
    new URL(route.request().url()).hostname === '127.0.0.1' ? route.continue() : route.abort())
  await page.goto('/motherboard/lga1851/?v=1')
  const button = (x: string) => page.locator(`[data-filter="lan-${x}"]`)
  const count = page.locator('[data-count]')
  await expect(page.locator('[data-filter^="lan-"]')).toHaveText(['25G 2', '10G 14', '5G 67', '2.5G 220', '千兆 73'])
  await button('10').click()
  await expect(count).toContainText('共 14 ')
  await button('5').click()
  await expect(count).toContainText('共 81 ')
  await page.reload()
  await expect(button('10')).toHaveAttribute('aria-pressed', 'true')
  await expect(button('5')).toHaveAttribute('aria-pressed', 'true')
  await expect(count).toContainText('共 81 ')
  await page.locator('[data-filter="btf-yes"]').click()
  await expect(count).toContainText(/共 [0-2] /)
  await page.goto('/motherboard/lga1151/?v=1')
  await expect(page.locator('[data-filter^="lan-"]')).toHaveText(['10G 1', '5G 2', '千兆 780', '百兆 50', '未确认 1'])
})

test('PCIe 5.0 按通道筛选，切到 8000G 视图时不残留', async ({ page }) => {
  await page.route('**/*', (route) =>
    new URL(route.request().url()).hostname === '127.0.0.1' ? route.continue() : route.abort())
  const buttons = page.locator('[data-filter^="pcie5-"]')
  const count = page.locator('[data-count]')
  await page.goto('/motherboard/am5/?v=1&cpu=raphael')
  await expect(buttons).toHaveText(['单槽 x16 369', '双槽 45', '通道待确认 16', '不支持 332', '未确认 3'])
  await page.locator('[data-filter="pcie5-dual"]').click()
  await expect(count).toContainText('共 45 ')
  await page.reload()
  await expect(page.locator('[data-filter="pcie5-dual"]')).toHaveAttribute('aria-pressed', 'true')
  await expect(count).toContainText('共 45 ')
  await page.locator('#mb-cpu-phoenix1').click()
  await expect(count).toContainText('共 706 ')
  await expect(page.locator('#mb-catalog')).toContainText('已清除本视图不适用的条件或列（PCIe 5.0 双槽）')
  await expect(buttons).toHaveCount(0)
  await page.goto('/motherboard/lga1200/?v=1')
  await expect(count).toBeVisible()
  await expect(buttons).toHaveCount(0)
})
