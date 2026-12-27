import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildOriginal as buildData } from '../tools/data.mjs'
import { valid, project, initial, engine, csv, encode, val, show, equal, supplements } from '../src/catalog.ts'
import { cpus } from '../src/am5.ts'

const am5 = valid(JSON.parse(buildData('am5')), 'am5', true)
const [raphael, phoenix1, phoenix2] = cpus.map(cpu => project(am5, cpu))
const at = (data, row) => data.boards.find(b => b.row === row)

test('AM5 三个独立视图按字段、坐标、用途和数量校验，并保留整包供发布使用', () => {
  assert.equal(am5.boards.length, 339)
  assert.throws(() => project(am5))
  assert.throws(() => project(am5, 'toString'))
  for (const mutate of [
    d => d.contract = 'am5-v0',
    d => d.schemaVersion = 3,
    d => d.profiles.phoenix1.layout = 'raphael',
    d => d.profiles.raphael.headers = {},
    d => d.profiles.phoenix1.headers.displayport[0].cell = 'AZ6',
    d => d.profiles.phoenix2.headers.displayport = d.profiles.phoenix1.headers.displayport,
    d => d.profiles.raphael.asOf = '2024-10-09',
    d => d.layouts.raphael[10].key = 'memory_type',
    d => d.layouts.phoenix.reverse(),
    d => d.boards[0].id = d.boards[250].id,
    d => d.boards[0].row++,
    d => d.boards[0].profile = 'phoenix1',
    d => delete d.boards[0].raw.memory_frequency,
    d => d.boards[0].normalized.pcb_layers.value = -1,
    d => d.boards[0].normalized.sata_count.onCard = '2',
    d => d.boards[0].normalized.bclk = 'Maybe',
    d => d.boards[0].normalized.usb4 = 'yes',
    d => d.boards.find(b => b.notes.rear_usb_c).notes.rear_usb_c[0].cell = 'AF1',
    d => d.boards.find(b => b.runs?.pcie_x16_bandwidth).runs.pcie_x16_bandwidth[1].strike = false,
    d => d.boards.find(b => b.supplements).supplements[0].sheet = 'Sheet1',
    d => d.boards[0].links.product_page = { url: 'https://www.bilibili.com/', source: 'relation' },
    d => d.boards[0].links.product_page = { url: 'https://user@www.asus.com/', source: 'relation' },
    d => d.boards[0].links.product_page = { url: 'http://www.asus.com/', source: 'relation' },
    d => { d.hosts.product.push('other.example'); d.boards[0].links.product_page = {url:'https://other.example/',source:'relation'} },
  ]) {
    const d = structuredClone(am5)
    mutate(d)
    assert.throws(() => valid(d, 'am5'), undefined, String(mutate))
  }
  const broken = structuredClone(am5)
  broken.boards[100].media = { board: { thumb: { file: '../outside' } } }
  assert.throws(() => valid(broken, 'am5', true), /图片/)
  let notices = 0
  const sanitized = valid(broken, 'am5', false, () => notices++)
  assert.equal(notices, 1)
  assert.equal(sanitized.boards[100].media, undefined)
  assert(broken.boards[100].media.board)
})

for (const data of [raphael, phoenix1, phoenix2]) {
  const { profile } = data
  const first = data === raphael
  const { query, decode, fields, options } = engine(data)
  const base = initial(profile)
  const rows = (filters = {}, q = '') => query({ ...base, filters, q }).result.map(b => b.row)

  test(data.source.sheet + ' 组合、多选、计数、别名、排序和原表数量', () => {
    assert.equal(fields.size, first ? 70 : 65)
    assert.equal(new Set(data.fields.map(f => f.group)).size, 13)
    assert(!options.memory && !fields.has('memory_type'))
    assert(base.cols.every(key => fields.has(key)))
    assert.deepEqual(base.cols.slice(5, 8), ['actual_phases', 'pcie_x16_generations', 'pcie_x16_bandwidth'])
    const selected = {}
    const counts = [rows().length]
    for (const [k, v] of [['chipset', 'B650'], ['form', 'matx'], ['slots', '4'], ['brand', 'asus']]) {
      const count = query({ ...base, filters: selected }).counts[k][v]
      selected[k] = [v]
      counts.push(rows(selected).length)
      assert.equal(counts.at(-1), count)
    }
    assert.deepEqual(counts, first ? [149, 67, 45, 26, 3] : [95, 46, 29, 21, 3])
    assert.deepEqual(rows(selected), first ? [75, 76, 117] : [44, 45, 79])
    assert.deepEqual(rows({}, '华硕 B650'), rows({}, 'ＡＳＵＳ b650'))
    assert(rows({}, '华硕 B650').length > 0)
    assert.equal(rows({ chipset: ['B650', 'X670E'] }).length, first ? 90 : 69)
    assert.equal(rows({ usb4: ['listed'] }).length, first ? 37 : 7)
    assert.deepEqual(['yes', 'no', 'unknown'].map(v => rows({ bclk: [v] }).length), first ? [18, 128, 3] : [12, 83, 0])
    for (const desc of [true, false]) {
      const sorted = query({ ...base, sort:'pcb_layers', desc }).result
      const valid = sorted.filter(b => b.normalized.pcb_layers.value !== null)
      assert.deepEqual(sorted.slice(0, valid.length), valid)
      assert.equal(valid.length, rows({ pcbMin: ['0'] }).length)
    }
  })
  test(data.source.sheet + ' 公开条件优先、隐藏本机候选、异表 ID 隔离', () => {
    const warnings = []
    const load = search => decode(new URLSearchParams(search), 'current', s => warnings.push(s))
    const state = { ...base, q: '华硕', sort: 'brand', desc: true, ids: data.boards.slice(0,2).map(b => b.id) }
    assert.deepEqual(load(encode(state, 'current')), { ...state, ids: [] })
    state.view = 'compare'
    state.diff = true
    assert.deepEqual(load(encode(state, 'current')), state)
    const other = (first ? phoenix1 : raphael).boards[0].id
    const params = 'v=1&cpu=' + profile + '&gallery=1&rev=old&view=compare&ids=' + other + '&ids=' + state.ids.join('&ids=')
    assert.deepEqual(load(params).ids, state.ids)
    assert.equal(warnings.length, 2)
    const invalid = load('v=1&view=compare&ids=' + other + '&ids=' + state.ids[0])
    assert.equal(invalid.view, 'list')
    assert.deepEqual(invalid.ids, [])
    const detail = load('v=1&cpu=' + profile + '&view=detail&id=' + other + '&gallery=1')
    assert.equal(detail.view, 'list')
    assert.equal(detail.gallery, false)
  })
}

test('AM5 原表基础数保留 Gen-Z.2 提示，扩展卡 SATA 不当作板载数量', () => {
  for (const d of [raphael, phoenix1, phoenix2]) {
    const { fields, query, label } = engine(d)
    const exportField = (b, k) => csv([b], [fields.get(k)], d.source)
    const filtered = filters => query({ ...initial(d.profile), filters }).result
    assert.equal(label('m2Min', '3'), '原表 M.2 基础数 ≥ 3')
    const gen = d.boards.filter(b => show(b, 'm2_count').includes('Gen-Z.2'))
    assert.deepEqual(gen.map(b => b.row), d === raphael ? [25, 51] : [12, 37])
    for (const b of gen) {
      assert.match(exportField(b, 'm2_count'), /基础数含配套 Gen-Z.2 卡/)
      const { value } = b.normalized.m2_count
      assert(filtered({m2Min:[String(value)]}).includes(b))
      assert(!filtered({m2Min:[String(value + 1)]}).includes(b))
      const plain = structuredClone(b)
      plain.raw.m2_layout = '无扩展卡'
      if (plain.runs) delete plain.runs.m2_layout
      assert(!equal([b, plain], 'm2_count'))
    }
    const sata = d.boards.filter(b => show(b, 'sata_count') === '0*（附卡可提供 2 口）')
    assert.deepEqual(sata.map(b => b.row), d === raphael ? [52, 53] : [38])
    for (const b of sata) {
      assert.match(exportField(b, 'sata_count'), /0x\*.*附卡可提供 2 口/)
      assert(filtered({sataMin:['0']}).includes(b))
      assert(!filtered({sataMin:['1']}).includes(b))
    }
  }
})

test('长槽按 CPU 展示，已划除内容不入索引、有效值或 CSV', () => {
  assert.match(val(at(raphael, 25), 'pcie_x16_bandwidth'), /x16.*x8\/x8[\s\S]*M2_2/)
  assert.deepEqual([phoenix1, phoenix2].map(d => at(d, 12).raw.pcie_x16_bandwidth), ['x8', 'x4'])
  assert.deepEqual([phoenix1, phoenix2].map(d => at(d, 52).raw.wifi), ['2 versions', '3 versions'])
  for (const d of [phoenix1, phoenix2]) {
    const b = at(d, 19), key = 'pcie_x16_bandwidth'
    assert.equal(val(b, key), d === phoenix1 ? 'x8/x4' : 'x4/x4')
    assert.match(val(at(d, 47), 'pcie_layout'), /Slot 4:\s*\nSlot 5:/)
    const { query, fields } = engine(d)
    assert(!query({ ...initial(d.profile), q: '当使用M2_3时' }).result.includes(b))
    assert(!csv([b], [fields.get(key)], d.source).includes('当使用M2_3时'))
    assert.equal(at(d, 88).supplements[0].cell, 'BJ88')
    assert.deepEqual(supplements(at(d, 88), null), [])
  }
  const { query } = engine(raphael)
  const rows = filters => query({ ...initial('raphael'), filters }).result.map(b => b.row)
  assert(rows({chipset:['B650']}).includes(79))
  assert(rows({m2Min:['5']}).includes(12))
  assert(!rows({m2Min:['6']}).includes(12))
  assert(!rows({pcbMin:['0']}).includes(137))
  const b = at(raphael, 64)
  assert.match(b.notes.rear_usb_c[0].text, /M2_2.*BIOS/)
  assert.equal(b.supplements[0].cell, 'AZ64')
  assert.deepEqual(supplements(b, 'audio_codec_dac'), [])
  const c = structuredClone(b)
  c.notes.rear_usb_c[0].cell = 'BG132'
  assert(equal([b,c], 'rear_usb_c'))
  c.notes.rear_usb_c[0].text += '不同限制'
  assert(!equal([b,c], 'rear_usb_c'))
  c.edits = {model:{ value:b.raw.model, evidence:'https://www.msi.com/', reason:'已核对', changed:false }}
  assert(!equal([b,c], 'model'))
})

test('Phoenix 2 跨页导出带来源、可见字段、批注与公式保护', () => {
  const { query, fields } = engine(phoenix2)
  const result = query({ ...initial('phoenix2'), filters:{chipset:['B650']}, sort:'model', desc:true }).result
  const cols = ['model','wifi','pcie_x16_bandwidth','product_page'].map(k => fields.get(k))
  const text = csv(result, cols, phoenix2.source)
  assert(text.startsWith('\ufeff"CPU 视图","原表版本","原行号","主板型号"'))
  assert.deepEqual([...text.matchAll(/"Phoenix 2","2024-03-08","(\d+)"/g)].map(m => +m[1]), result.map(b => b.row))
  assert(text.includes('=MediaTek'))
  assert(!csv([at(phoenix2, 52)], [cols[3]], phoenix2.source).includes('http'))
  const b = structuredClone(result[0])
  b.raw.model = '＝"\n中文,1'
  assert(csv([b], [cols[0]], phoenix2.source).includes("'＝\"\"\n中文,1"))
})

test('只导出一项视频输出也保留合并表头限制，其他字段注释按需附在列名', () => {
  for (const d of [raphael, phoenix1, phoenix2]) {
    const { fields } = engine(d)
    const output = k => csv([at(d, 12)], [fields.get(k)], d.source)
    for (const key of ['displayport', 'hdmi', 'usb_c_video', 'vga']) {
      const header = output(key).split('\r\n')[0]
      if (d === phoenix2) assert.doesNotMatch(header, /失效|AY5|AZ5/)
      else assert.match(header, d === raphael ? /AZ5.*7500F.*失效/ : /AY5.*8700F.*8400F.*失效/)
    }
    assert.match(output('tier'), /G9.*个人意见/)
    assert.match(output('virtual_phases'), /O8.*虚拟总相数/)
    assert.doesNotMatch(output('chipset'), /失效|个人意见|虚拟总相数/)
  }
})
