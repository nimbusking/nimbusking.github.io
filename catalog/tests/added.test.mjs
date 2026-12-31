import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { buildData, buildOriginal, read, root, platformJsonLimit } from '../tools/data.mjs'
import { project, valid, engine, initial, csv } from '../src/catalog.ts'
import { info } from '../src/platforms.ts'

for (const [slug, total] of Object.entries({ am5: 616, lga1700: 747, lga1851: 23 })) {
  const get = (name) => read('platforms/' + slug + '/added/' + name)
  const data = valid(JSON.parse(buildData(slug, true, new Map(), 'remote')), slug, true)
  const old = JSON.parse(buildOriginal(slug, true, new Map(), 'remote'))
  const extra = data.boards.slice(old.boards.length)
  const byId = new Map(extra.map((b) => [Number(b.id.slice(-6)), b]))
  const records = get('records')
  test(slug + ' 原始数据逐条一致，补录永久编号唯一，普通 JSON 容量合规', () => {
    // 后补图片的原表主板只有图片不同，参数仍须一致。
    const later = new Set(get('media').map((p) => p.target).filter((t) => !Object.hasOwn(records, t)))
    const expected = {
      lga1700: ['000075', '000212'],
      lga1851: ['000046', '000050', '000063', '000096', '000307', '000319', '000322'],
    }
    assert.deepEqual([...later], (expected[slug] ?? []).map((n) => slug + '-' + n))
    // 另行补充的参数单独存放，由 external、split、facts 三个测试核对，标称相数在 external 里，这里只比原始数据。
    const touched = new Set((existsSync(root + 'facts/' + slug + '.json') ? read('facts/' + slug) : []).map((f) => f.id))
    const plain = ({ external, split, nominal, cpuFacts, unconfirmed, ...b }) => ({
      ...b, ...(later.has(b.id) && { media: undefined }), ...(touched.has(b.id) && { normalized: undefined }),
    })
    assert.deepEqual(data.boards.slice(0, old.boards.length).map(plain), old.boards.map(plain))
    assert.equal(Object.keys(records).length, total)
    assert.equal(byId.size, extra.length)
    assert.equal(Math.min(...byId.keys()), old.boards.length + 1)
    assert(!Object.hasOwn(data, "addedGzip"))
    assert(Buffer.byteLength(JSON.stringify(data)) <= platformJsonLimit(slug))
  })
  test(slug + ' 核对关键字段、厂商记录、批注、筛选及视图带宽', () => {
    for (const [key, r] of Object.entries(records)) {
      const brand = key.split('/')[0]
      const values = r.values ?? get(brand)[r.vendorIndex]
      assert(Object.values(r.core).filter((v) => v === null).length < 3)
      if (slug === 'am5') {
        assert.equal(r.core.memory, info[slug].memory)
        for (const [profile, cpu] of [
          ['phoenix1', 'R8000G1'],
          ['phoenix2', 'R8000G2'],
        ])
          assert.equal(!!r.ids[profile], ['yes', 'partial'].includes(r.core.cpu[cpu]))
        assert.equal(
          !!r.ids.raphael,
          ['R7000', 'R9000'].some((c) => ['yes', 'partial'].includes(r.core.cpu[c])),
        )
      }
      for (const [profile, id] of Object.entries(r.ids)) {
        const b = byId.get(id)
        for (const [field, text] of Object.entries(r.displayNotes[profile]))
          assert(b.notes[field].some((n) => n.text === text), key + '/' + profile + '/' + field)
        assert.equal(b.profile ?? '', profile)
        assert(b.added && info[slug].tiers.flat().includes(b.normalized.chipset))
        assert.equal(b.normalized.brand, brand)
        if (!b.external?.wifi) assert.equal(b.normalized.wifi, r.core.wifi ?? 'unknown')
        for (const [k, c] of Object.entries({ m2_count: 'm2', pcie_x16_count: 'x16', sata_count: 'sata' }))
          if (!b.external?.[k]) assert.equal(b.normalized[k].value, r.core[c])
        for (const [k, v] of Object.entries(values)) {
          if (['notes', 'sources', 'cpu_support'].includes(k)) continue
          if (
            profile.startsWith('phoenix') &&
            /^(pcie_layout|pcie_x16_bandwidth|pcie_x16_generations|m2_layout|pcie[34]_x[14])$/.test(k)
          )
            continue
          if (profile.startsWith('phoenix') && k === 'memory_frequency') continue
          assert.equal(b.links[k]?.url ?? b.raw[k], v, key + '/' + k)
        }
        for (const [k, v] of Object.entries(values.notes))
          assert(b.notes[k === 'cpu_support' ? 'model' : k].some((n) => n.text === v))
        if (profile.startsWith('phoenix')) {
          for (const k of [
            'pcie_layout',
            'pcie_x16_bandwidth',
            'pcie_x16_generations',
            'm2_layout',
            'pcie3_x1',
            'pcie3_x4',
            'pcie4_x1',
            'pcie4_x4',
          ]) {
            assert.equal(b.raw[k], r[profile][k] ?? null)
            if (b.raw[k] === null) assert(b.notes[k].some((n) => n.text === '厂商未分列 8000G 的带宽'))
          }
        }
      }
    }
    for (const cpu of slug === 'am5' ? ['raphael', 'phoenix1', 'phoenix2'] : [undefined]) {
      const view = project(data, cpu),
        api = engine(view)
      for (const k of ['chipset', 'brand', 'form', 'slots', 'wifi']) {
        for (const x of api.options[k]) {
          assert(api.label(k, x))
          assert.deepEqual(
            api.query({ ...initial(cpu), filters: { [k]: [x] } }).result.map((b) => b.id),
            view.boards.filter((b) => b.normalized[k] === x).map((b) => b.id),
          )
        }
      }
      const sample = view.boards.find((b) => b.added && b.links.product_page)
      assert(csv([sample], view.fields, view.source).includes(sample.links.product_page.url))
    }
  })
  if (slug === 'am5') {
    test('蓝宝石的中文名称和国行型号可搜索，其他批注不进入搜索', () => {
      const api = engine(project(data, 'raphael'))
      const find = (q) => api.query({ ...initial('raphael'), q }).result.map((b) => b.raw.model)
      assert(find('B850MP').includes('PULSE B850M WIFI'))
      for (const q of ['脉动 B850MP', 'PULSE B850MP WIFI']) assert.deepEqual(find(q), ['PULSE B850M WIFI'])
      assert.deepEqual(find('氮动 B650I'), ['NITRO+ B650I WIFI'])
      assert.equal(find('脉动').length, 6)
      assert.deepEqual(find('支持的处理器'), [])
    })
    test('中英文连写可搜索，不含字母的词保持整体', () => {
      const api = engine(project(data, 'raphael'))
      const find = (q) => api.query({ ...initial('raphael'), q }).result.map((b) => b.raw.model)
      const snow = find('B850 吹雪')
      assert.equal(snow.length, 3)
      for (const q of ['b850吹雪', 'B850 rog吹雪', 'ROG吹雪 B850', '吹雪B850', '华硕B850吹雪']) assert.deepEqual(find(q), snow, q)
      assert.deepEqual(find('天选B650EM'), find('天选 B650EM'))
      assert.deepEqual(find('锐龙90001吹雪'), [])
    })
    test('华硕天选新款可按中文名和英文名搜索', () => {
      const api = engine(project(data, 'raphael'))
      const find = (q) => api.query({ ...initial('raphael'), q }).result.map((b) => b.raw.model)
      for (const q of ['天选 B650EM', 'B650E 天选'])
        assert.deepEqual(find(q), ['TX GAMING B650EM WIFI W'], q)
      assert(find('TX GAMING B650EM').includes('TX GAMING B650EM WIFI W'))
      assert.deepEqual(find('天选 初音'), ['TX GAMING B850M WIFI S 初音未来版'])
      assert(find('TX GAMING B850M WIFI S').includes('TX GAMING B850M WIFI S 初音未来版'))
    })
  }
  if (slug === 'lga1700') {
    test('铭瑄同页显示接口冲突留空，保留两条批注', () => {
      const b = byId.get(618)
      assert.equal(records['maxsun/ms里程碑b660m'].ids[''], 618)
      for (const field of ['hdmi', 'displayport']) {
        assert.equal(b.raw[field], null)
        assert.match(b.notes[field][0].text, /1x DP .*2x HDMI.*2x DP .*1x HDMI/)
      }
    })
    test('原表主板后补的接口图按编号绑定，并去掉失效的旧图注', () => {
      const find = (d) => d.boards.find((b) => b.id === 'lga1700-000075')
      const { board, rear_io } = find(JSON.parse(buildData(slug, true, new Map(), 'remote'))).media
      assert(rear_io.large.sha256 && !rear_io.caption)
      assert.equal(board.caption, undefined)
      assert.match(find(JSON.parse(buildOriginal(slug, true))).media.board.caption, /暂不展示接口图/)
    })
    test('七彩虹中文规格和技嘉图册按原编号绑定', () => {
      const b = byId.get(564)
      assert.equal(b.raw.model, 'BATTLE-AX B760M-E WIFI V21')
      assert.equal(b.normalized.memory, 'DDR4')
      assert.equal(new URL(b.links.product_page.url).origin, 'https://www.colorful.cn')
      for (const id of [564, 739, 818]) {
        const { board, rear_io } = byId.get(id).media
        assert(board.large && rear_io.large)
      }
    })
  }
  if (slug === 'am5') {
    test('X600TM-ITX 三个视图保留 VGA 选配条件', () => {
      for (const id of Object.values(records['asrock/x600tmitx'].ids)) {
        const b = byId.get(id)
        assert.equal(b.raw.vga, '1x VGA')
        assert.match(b.notes.vga[0].text, /选配/)
      }
    })
  }
  test(slug + ' 补录主机不得授权原记录或其他品牌，禁止非白名单 HTTP', () => {
    const copy = structuredClone(data)
    const row = copy.boards.find((b) => b.added && b.links.product_page?.url.startsWith('https://'))
    row.links.product_page.url = row.links.product_page.url.replace('https:', 'http:')
    assert.throws(() => valid(copy, slug))
    row.links.product_page.url = 'https://www.onda.cn/'
    assert.throws(() => valid(copy, slug))
    const original = structuredClone(data)
    original.boards[0].links.product_page = {
      source: 'vendor',
      url: slug === 'lga1851' ? 'https://www.onda.cn/' : 'https://campaign.ecs.com.tw/',
    }
    assert.throws(() => valid(original, slug))
    original.boards[0].added = true
    assert.throws(() => valid(original, slug))
  })
}
