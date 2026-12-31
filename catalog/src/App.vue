<script setup lang="ts">
import { info } from "./platforms.ts"
import { ref, computed, nextTick, onMounted, onBeforeUnmount, watch } from 'vue'
import {
  engine,
  encode,
  csv,
  mins,
  oldCols,
  short,
  show,
  imageUrl,
  pictureRoles,
  publicQuery,
  type Board,
  type Data,
  type State,
} from './catalog.ts'
import Specifications from './Specifications.vue'
import { vThumbnail } from './thumbnail.ts'
import type { Preferences } from './preferences.ts'

const { data, rev, mediaIssue, store, notice } = defineProps<{
  data: Data; rev: string; mediaIssue: boolean; store: Preferences; notice: string
}>()
const { fields, displayFields, omitted, byId, options, label, filterLabels: labels, query, decode, hasMedia, dimensions } = engine(data)
const config = info[data.platform]
const addedCount = data.boards.filter(b=>b.added).length
const vendor = data.source.kind === 'vendor'
const unit = config.processors ? config.unit : data.profile || vendor ? '条' : '款'
const prefix = data.profile ? data.profile + ':' : ''
const message = ref(notice),
  fallback = ref(''),
  storageIssue = store.issue
const warn = (s: string) => {
  message.value = s
}
const read = (key: string) => store.read(prefix + key)
function write(key: string, value: unknown) {
  store.write(prefix + key, value)
  if (data.profile && value !== null) store.write('lastProfile', data.profile)
}
function readIds(key: string) {
  const a = read(key)
  if (a === null) return []
  if (!Array.isArray(a)) {
    storageIssue.value = true
    return []
  }
  const safe = [...new Set<string>(a.filter((id) => byId.has(id)))]
  if (safe.length !== a.length) warn('已跳过失效或重复的本机记录')
  return safe
}
const favorites = ref(new Set(readIds('favorites')))
const only = ref(!!history.state?.only)
function restore() {
  const p = new URLSearchParams(location.search)
  const shared = publicQuery(p)
  const prefs = shared ? null : read('preferences')
  let params = shared ? p : new URLSearchParams(typeof prefs === 'string' ? prefs : '')
  if (!shared && data.profile && params.get('cpu') !== data.profile) params = new URLSearchParams()
  const warnings: string[] = []
  const s = decode(params, rev, text => warnings.push(text))
  if (!shared) Object.assign(s, { gallery: false, view: 'list', id: '', ids: [], page: 1 })
  // 保存的仍是旧默认列时换成新默认，只做一次，之后访客取消勾选不会被改回。
  if (prefs && read('columns') !== 2 && s.cols.join() === oldCols(defaults().cols).join()) s.cols = defaults().cols
  if (s.view !== 'compare' && !s.ids.length) s.ids = readIds('selection').slice(0, 4)
  if (warnings.length) warn(warnings.join('。'))
  return s
}
const state = ref<State>(restore())
const advanced = ref(false),
  columns = ref(false),
  draft = ref(state.value.q)
const expanded = ref(false)
const filtered = computed(() => query(state.value, only.value ? favorites.value : undefined))
const pages = computed(() => Math.max(1, Math.ceil(filtered.value.result.length / state.value.size)))
const visible = computed(() => state.value.cols.map((k) => fields.get(k)!))
const pageRows = computed(() =>
  filtered.value.result.slice((state.value.page - 1) * state.value.size, state.value.page * state.value.size),
)
const cards = computed(() => pageRows.value.map((board) => ({
  board,
  sharedCaption: vendor && board.media?.board?.caption === board.media?.rear_io?.caption
    ? board.media?.board?.caption : undefined,
  images: pictureRoles.flatMap(({ key, label }) => {
    const image = board.media?.[key]
    return image ? [{ key, label, image }] : []
  }),
})))
const failedThumbs = ref(new Set<string>())
const specs = ref<InstanceType<typeof Specifications>>()
function singleImage(b: Board) {
  if (b.media?.board) return b.media.rear_io ? '' : '仅主板图'
  return b.media?.rear_io ? '仅后置接口图' : ''
}
const chosen = computed(() => state.value.ids.map((id) => byId.get(id)!))
const detail = computed(() => byId.get(state.value.id)!)
const active = computed(() =>
  Object.entries(state.value.filters).flatMap(([k, list]) => list.map((x) => ({ k, x }))),
)
const heading = ref<HTMLElement>(),
  results = ref<HTMLElement>(),
  table = ref<HTMLElement>()
// 翻页、筛选、排序后从第一行看起
watch(pageRows, () => table.value?.scrollTo({ top: 0 }), { flush: 'post' })
let timer: number | undefined
function url() {
  return location.origin + location.pathname + '?' + encode(state.value, rev)
}
function replace(persist = true) {
  state.value.page = Math.min(pages.value, state.value.page)
  fallback.value = ''
  history.replaceState({ ...history.state, only: only.value }, '', url())
  // A visit without a shared URL always starts with the image-free list.
  if (persist) {
    write('preferences', encode({ ...state.value, view: 'list', page: 1, gallery: false }, rev))
    write('columns', 2)
  }
}
function update() {
  state.value.page = 1
  replace()
}
function stopSearch() {
  clearTimeout(timer)
}
function search() {
  clearTimeout(timer)
  timer = window.setTimeout(() => {
    state.value.q = [...draft.value].slice(0, 100).join('')
    update()
  }, 160)
}
function clearSearch() {
  clearTimeout(timer)
  draft.value = state.value.q = ''
  update()
}
function filter(k: string, x: string) {
  const a = state.value.filters[k] || []
  state.value.filters[k] = Object.hasOwn(mins, k)
    ? x && !a.includes(x)
      ? [x]
      : []
    : a.includes(x)
      ? a.filter((v) => v !== x)
      : [...a, x]
  if (!state.value.filters.processor?.length) delete state.value.unknown
  update()
}
function reset() {
  only.value = false
  Object.assign(state.value, { filters: {}, unknown:false, sort: '', desc: false })
  clearSearch()
}
function order(key: string) {
  state.value.desc = key === state.value.sort && !state.value.desc
  state.value.sort = key
  update()
}
function push(patch: Partial<State>) {
  const focus = (document.activeElement as HTMLElement)?.id
  history.replaceState({ ...history.state, focus, y: scrollY, top: table.value?.scrollTop, only: only.value }, '')
  Object.assign(state.value, patch)
  history.pushState({ parent: true, only: only.value }, '', url())
  fallback.value = ''
  message.value = ''
}
function navigate(view: string, id = '', page = state.value.page) {
  clearTimeout(timer)
  draft.value = state.value.q
  push({ view, id, page, diff: false })
  nextTick(() => {
    const target = view === 'list' ? results.value : heading.value
    target?.focus({ preventScroll: true })
    target?.scrollIntoView({ block: 'start' })
  })
}
async function preview(board: Board, key: string, event: MouseEvent) {
  const thumb = (event.currentTarget as HTMLButtonElement).querySelector('img') ?? undefined
  navigate('detail', board.id)
  await nextTick()
  specs.value?.view(board, key, thumb)
}
function back() {
  if (history.state?.parent) history.back()
  else {
    state.value.view = 'list'
    state.value.id = ''
    replace(false)
    nextTick(() => heading.value?.focus())
  }
}
function pop() {
  clearTimeout(timer)
  specs.value?.dismiss()
  message.value = ''
  const s = restore()
  only.value = !!history.state?.only
  if (!data.profile && s.view !== 'compare') s.ids = [...state.value.ids]
  state.value = s
  state.value.page = Math.min(pages.value, state.value.page)
  draft.value = s.q
  fallback.value = ''
  nextTick(restoreFocus)
}
function restoreFocus() {
  const { focus, y, top } = history.state || {}
  const target = (focus && document.getElementById(focus)) || heading.value
  target?.focus({ preventScroll: true })
  if (table.value && Number.isFinite(top)) table.value.scrollTop = top
  if (Number.isFinite(y)) window.scrollTo(0, y)
}
function focusHeading() {
  heading.value?.focus({ preventScroll: true })
  heading.value?.scrollIntoView({ block: 'start' })
}
defineExpose({ pop, focusHeading, restoreFocus })
onMounted(() => {
  state.value.page = Math.min(pages.value, state.value.page)
  if (data.profile && !publicQuery(new URLSearchParams(location.search))) replace(false)
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  specs.value?.dismiss()
})
function favorite(id: string) {
  if (favorites.value.has(id)) favorites.value.delete(id)
  else favorites.value.add(id)
  write('favorites', [...favorites.value])
  if (only.value) replace(false)
}
function select(id?: string) {
  const s = state.value
  if (!id) s.ids = []
  else if (s.ids.includes(id)) s.ids = s.ids.filter((i) => i !== id)
  else if (s.ids.length < 4) s.ids.push(id)
  else {
    warn('最多比较 4 款，请先移除一款')
    return
  }
  write('selection', s.ids)
  if (s.view === 'compare' && s.ids.length < 2) {
    s.view = 'list'
    if (data.profile) warn('已返回列表，比较需要 2 至 4 条记录。')
  }
  replace(false)
}
function defaults() {
  return decode(new URLSearchParams(), rev, warn)
}
function forget() {
  for (const k of ['favorites', 'preferences', 'selection', 'columns']) write(k, null)
  if (data.profile && store.read('lastProfile') === data.profile) store.write('lastProfile', null)
  favorites.value.clear()
  clearTimeout(timer)
  draft.value = ''
  only.value = false
  state.value = defaults()
  replace(false)
  warn('本次视图已重置')
}
async function share() {
  const address = url()
  const hint = only.value ? '分享时已去掉私人收藏条件。' : ''
  try {
    await navigator.clipboard.writeText(address)
    warn(hint + '已复制分享链接')
  } catch {
    fallback.value = address
    warn(hint + '请手动复制下方链接')
  }
}
function download() {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(
    new Blob([csv(filtered.value.result, visible.value, data.profile || vendor ? data.source : undefined)], { type: 'text/csv;charset=utf-8' }),
  )
  a.download = [data.platform, data.profile, filtered.value.result.length].filter(Boolean).join('-') + '.csv'
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
</script>
<template>
  <header class="mb-head" ref="heading" tabindex="-1">
    <div>
      <div class="mb-kicker"><a href="/motherboard/">主板数据库</a> / {{ data.name }}</div>
      <h2>
        {{ state.view === 'list' ? '主板参数查询' : state.view === 'compare' ? '规格对比' : '主板详情' }}
      </h2>
      <div v-if="data.profile" class="mb-muted">
        {{ data.source.sheet }} · 收录 {{ data.boards.length }} 条 · {{ data.source.attribution }} 整理 · 原表版本 {{ data.source.asOf }}
      </div>
      <div v-else-if="vendor" class="mb-muted">
        收录 {{ data.boards.length }} {{ unit }}（含修订版） · {{ data.source.attribution }} · {{ data.source.asOf }} 整理
        <div>点击型号查看规格和厂商链接。“{{ config.processors ? '未确认' : '未提供' }}”表示资料不足，不能据此判断主板缺少该功能。</div>
        <div v-if="hasMedia">{{ config.reprints ? '图片来自厂商官网、手册或第三方网站，来源见图注。' : '图片来自厂商官网，' }}点击图片可放大查看。不同批次的外观与接口可能有差异。</div>
      </div>
      <div v-else class="mb-muted">
        收录 {{ data.boards.length }} 款 · {{ data.source.attribution }}
        <span style="white-space: nowrap">{{ data.source.asOf }} 停更</span>
      </div>
      <div v-if="addedCount" class="mb-muted">其中 {{ addedCount }} {{ unit }}为厂商资料补录，依据各厂商官网和手册，核对于 2026-12-26。</div>
    </div>
    <button @click="share">
      <svg viewBox="0 0 24 24">
        <path d="M9 15l6-6M10 6l2-2a6 6 0 018 8l-2 2M14 18l-2 2a6 6 0 01-8-8l2-2" /></svg
      >分享
    </button>
  </header>
  <p v-if="config.notice && state.view === 'list'" class="mb-hint">
    {{ config.notice }}<template v-if="config.related"><a :href="`/motherboard/${config.related.slug}/`">{{ config.related.label }}</a>{{ config.related.suffix }}</template>
  </p>
  <slot name="profiles" :state="state" />
  <div v-if="mediaIssue" role="status" class="mb-alert">
    部分图片信息异常，已隐藏相关图片。主板参数仍可使用。
  </div>
  <div v-if="storageIssue" class="mb-alert">
    本机存储不可用或记录损坏。可以继续使用，部分设置可能无法保存。
  </div>
  <div v-if="message" role="status" class="mb-hint">
    {{ message }}
    <button
      @click="message = ''; fallback = ''"
    >
      关闭
    </button>
  </div>
  <input
    v-if="fallback"
    aria-label="分享链接"
    readonly
    :value="fallback"
    @focus="($event.target as HTMLInputElement).select()"
  />
  <template v-if="state.view === 'list'">
    <div class="mb-box">
      <div class="mb-search">
        <svg viewBox="0 0 24 24">
          <circle cx="10" cy="10" r="7" />
          <path d="M15 15L21 21" />
        </svg>
        <input
          type="search"
          aria-label="搜索主板"
          :value="draft"
          :placeholder="data.profile ? '搜索型号、品牌或参数，如 华硕 B650' : config.processors ? '搜索型号、品牌或参数' : vendor ? '搜索型号、品牌或参数，如 微星 B860' : '搜索型号、品牌或参数，如 AX211'"
          @compositionstart="stopSearch()"
          @compositionend="draft = ($event.target as HTMLInputElement).value; search()"
          @input="draft = ($event.target as HTMLInputElement).value; if (!($event as InputEvent).isComposing) search()"
        />
        <button v-if="draft" @click="clearSearch" aria-label="清空搜索">✕</button>
      </div>
      <button class="mb-collapse" :aria-expanded="expanded" @click="expanded = !expanded">
        {{ expanded ? '收起条件 −' : '筛选条件 ＋' }}
      </button>
      <div
        class="mb-panel"
        :class="{ 'mb-expanded': expanded }"
        @keydown.esc="advanced = false; expanded = false"
      >
        <div
          v-for="k in dimensions"
          :key="k"
          v-show="options[k].length"
          class="mb-filter"
        >
          <div>{{ labels[k] }}</div>
          <div class="mb-row">
            <button
              v-for="x in options[k]"
              :key="x"
              :data-filter="k + '-' + x"
              :aria-pressed="!!state.filters[k]?.includes(x)"
              @click="filter(k, x)"
            >
              {{ label(k, x, true) }} <small>{{ filtered.counts[k][x] || 0 }}</small>
            </button>
            <label v-if="k === 'processor' && state.filters.processor?.length">
              <input type="checkbox" v-model="state.unknown" @change="update()" />
              包含未确认（另有 {{ filtered.unknown }} 款未确认）
            </label>
          </div>
        </div>
        <div class="mb-row mb-min">
          <template v-for="(_, k) in mins" :key="k">
            <label v-if="options[k] && (advanced || k === 'm2Min' || k === 'coreMin')"
              >{{ labels[k] }}
              <select
                :aria-label="labels[k]"
                :value="state.filters[k]?.[0] ?? ''"
                @change="filter(k, ($event.target as HTMLSelectElement).value)"
              >
                <option value="">不限</option>
                <option v-for="x in options[k]" :key="x" :value="x">
                  ≥ {{ x }} ({{ filtered.counts[k][x] || 0 }})
                </option>
              </select>
            </label>
          </template>
          <button :aria-expanded="advanced" @click="advanced = !advanced">
            {{ advanced ? '收起' : '更多条件' }} {{ advanced ? '−' : '＋' }}
          </button>
          <button class="mb-end" @click="reset">重置筛选</button>
        </div>
        <p v-if="state.filters.split?.length" class="mb-core" role="note">
          通道拆分只列官方写明支持的型号，还要看处理器和 BIOS 设置，条件见型号详情。<template v-if="filtered.noSplit">另有 {{ filtered.noSplit }} 款官方未注明，不代表不支持。</template>
        </p>
        <p v-if="state.filters.coreMin?.length" class="mb-core" role="note">
          核心供电按标称相数计算。<template v-if="['lga1700', 'am5'].includes(data.platform)">分项取首项，只有总数时查核心供电栏。</template><template v-else>倍相、并联后的组数也计入。</template>相数多不等于供电强，还要看 MOSFET 规格。<template v-if="filtered.noCore">另有 {{ filtered.noCore }} 款没有核心相数资料，未参与筛选。</template>
        </p>
      </div>
    </div>
    <div v-if="active.length" class="mb-row mb-active">
      <button v-for="{ k, x } in active" :key="k + x" @click="filter(k, x)">{{ label(k, x) }} ×</button>
    </div>
    <div class="mb-row mb-bar" ref="results" tabindex="-1">
      <strong role="status" data-count>共 {{ filtered.result.length }} {{ unit }}</strong>
      <button
        :aria-pressed="only"
        @click="only = !only; update()"
      >
        ★ 收藏 {{ favorites.size }}
      </button>
      <button class="mb-end" :aria-expanded="columns" @click="columns = !columns">
        {{ state.gallery ? '导出列' : '显示列' }}
      </button>
      <button :disabled="!filtered.result.length" @click="download">导出 CSV</button>
    </div>
    <div v-if="columns" class="mb-box" @keydown.esc="columns = false">
      <div class="mb-row">
        <button
          @click="state.cols = defaults().cols; replace()"
        >
          恢复默认列
        </button>
        <button @click="columns = false">完成</button>
      </div>
      <div class="mb-select">
        <label v-for="f in displayFields" :key="f.key"
          ><input
            type="checkbox"
            :value="f.key"
            v-model="state.cols"
            :disabled="['model', 'brand'].includes(f.key)"
            @change="replace()"
          />
          {{ f.label }}</label
        >
      </div>
    </div>
    <div class="mb-row mb-sort">
      <div v-if="hasMedia" class="mb-layout" role="group" aria-label="浏览方式">
        <button id="mb-list-mode" :aria-pressed="!state.gallery" @click="state.gallery && push({ gallery: false })">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M3 5h2m5 0h11M3 12h2m5 0h11M3 19h2m5 0h11" />
          </svg>
          列表
        </button>
        <button id="mb-gallery-mode" :aria-pressed="state.gallery" @click="!state.gallery && push({ gallery: true })">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M3 17l5-5 4 4 4-5 5 6" />
            <circle cx="9" cy="8" r="1" />
          </svg>
          图片浏览
        </button>
      </div>
      <select
        aria-label="排序"
        v-model="state.sort"
        @change="state.desc = false; update()"
      >
        <option value="">{{ vendor ? '默认顺序' : '原表顺序' }}</option>
        <option v-for="f in displayFields.filter((f) => f.sortable)" :key="f.key" :value="f.key">
          {{ f.label }}
        </option>
      </select>
      <button v-if="state.sort" @click="order(state.sort)">{{ state.desc ? '降序 ↓' : '升序 ↑' }}</button>
      <label class="mb-end"
        >每页
        <select aria-label="每页" v-model.number="state.size" @change="update()">
          <option v-for="x in [20, 50, 100]" :key="x">{{ x }}</option>
        </select>
        {{ unit }}</label
      >
    </div>
    <div v-if="pageRows.length && state.gallery" class="mb-gallery" :class="{ 'mb-vendor-gallery': vendor }" role="list" aria-label="查询结果">
      <div v-for="{ board: b, images, sharedCaption } in cards" :key="b.id" :data-row="b.row" class="mb-card" role="listitem">
        <div class="mb-muted">
          {{ label('brand', String(b.normalized.brand)) }} · {{ show(b, 'form_factor') }} ·
          <template v-if="data.profile">{{ data.source.sheet }} · {{ show(b, 'dimm_slots') }} 槽</template>
          <template v-else>{{ show(b, 'memory_type') }}</template>
        </div>
        <button :id="b.id" class="mb-model" @click="navigate('detail', b.id)">{{ show(b, 'model') }}</button>
        <small v-if="b.added" class="mb-muted">厂商资料补录</small>
        <div v-if="images.length" class="mb-card-images">
          <button
            v-for="{ key, label, image } in images"
            :id="'mb-card-' + b.id + '-' + key"
            :key="key"
            :class="{ 'mb-ports': key === 'rear_io' }"
            :aria-label="'放大 ' + image.alt"
            aria-haspopup="dialog"
            @click="preview(b, key, $event)"
          >
            <span v-if="failedThumbs.has(image.thumb.file)" class="mb-alert">{{ label }}缩略图暂不可用，查看大图</span>
            <img
              v-else
              loading="lazy"
              decoding="async"
              v-thumbnail="imageUrl(image.thumb.file)"
              :alt="image.alt"
              :width="image.thumb.w"
              :height="image.thumb.h"
              @error="failedThumbs.add(image.thumb.file)"
            />
            <svg v-if="!vendor || key === 'board'" aria-hidden="true" viewBox="0 0 24 24">
              <path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5" />
            </svg>
          </button>
        </div>
        <small v-else>暂未收录图片，可点击型号查看参数</small>
        <small v-if="sharedCaption">{{ sharedCaption }}</small>
        <template v-else>
          <template v-for="{ key, label, image } in images" :key="key">
            <small v-if="image.caption">{{ label }} · {{ image.caption }}</small>
          </template>
        </template>
        <div class="mb-row">
          <small v-if="images.length === 1">{{ singleImage(b) }}</small>
          <button
            class="mb-end"
            :aria-label="'收藏 ' + show(b, 'model')"
            :aria-pressed="favorites.has(b.id)"
            @click="favorite(b.id)"
          >
            {{ favorites.has(b.id) ? '★' : '☆' }} 收藏
          </button>
          <button :aria-pressed="state.ids.includes(b.id)" @click="select(b.id)">
            {{ state.ids.includes(b.id) ? '已选' : '对比' }}
          </button>
        </div>
      </div>
    </div>
    <div v-else-if="pageRows.length" ref="table" class="mb-scroll mb-list" tabindex="0" aria-label="查询结果">
      <table>
        <thead>
          <tr>
            <th
              v-for="f in visible"
              :key="f.key"
              scope="col"
              :aria-sort="state.sort === f.key ? (state.desc ? 'descending' : 'ascending') : undefined"
            >
              <button v-if="f.sortable" @click="order(f.key)">
                {{ short[f.key] || f.label }}{{ state.sort === f.key ? (state.desc ? ' ↓' : ' ↑') : '' }}
              </button>
              <span v-else>{{ short[f.key] || f.label }}</span>
            </th>
            <th scope="col">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="b in pageRows" :key="b.id" :data-row="b.row">
            <td v-for="f in visible" :key="f.key" :data-title="short[f.key] || f.label"
              :title="['model', 'brand'].includes(f.key) ? undefined : String(show(b, f.key))">
              <template v-if="f.key === 'model'">
                <div class="mb-name">
                  <button :id="b.id" class="mb-model" @click="navigate('detail', b.id)">
                    {{ show(b, f.key) }}
                  </button>
                  <small v-if="b.added" class="mb-muted" title="厂商资料补录">补录</small>
                  <small v-if="singleImage(b)" class="mb-muted">{{ singleImage(b) }}</small>
                </div>
              </template>
              <template v-else-if="f.key === 'brand'">{{
                label('brand', String(b.normalized.brand))
              }}</template>
              <template v-else>{{ show(b, f.key) }}</template>
            </td>
            <td>
              <div class="mb-row">
                <button
                  :aria-label="'收藏 ' + show(b, 'model')"
                  :aria-pressed="favorites.has(b.id)"
                  @click="favorite(b.id)"
                >
                  {{ favorites.has(b.id) ? '★' : '☆' }}
                </button>
                <button :aria-pressed="state.ids.includes(b.id)" @click="select(b.id)">
                  {{ state.ids.includes(b.id) ? '已选' : '对比' }}
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-else class="mb-box mb-empty">{{ data.profile ? '当前 CPU 视图没有匹配的主板。' : '没有匹配的主板。' }} <button @click="reset">重置筛选</button></div>
    <div class="mb-row mb-pages">
      <button :disabled="state.page === 1" id="mb-prev" @click="navigate('list', '', state.page - 1)">
        上一页
      </button>
      <select
        aria-label="页码"
        :value="state.page"
        @change="navigate('list', '', Number(($event.target as HTMLSelectElement).value))"
      >
        <option v-for="n in pages" :key="n" :value="n">{{ n }} / {{ pages }}</option>
      </select>
      <button :disabled="state.page === pages" id="mb-next" @click="navigate('list', '', state.page + 1)">
        下一页
      </button>
    </div>
  </template>
  <template v-else>
    <div class="mb-row mb-bar">
      <button @click="back">← 返回</button>
      <template v-if="state.view === 'detail'">
        <button @click="favorite(detail.id)">{{ favorites.has(detail.id) ? '取消收藏' : '收藏' }}</button>
        <button @click="select(detail.id)">
          {{ state.ids.includes(detail.id) ? '移出对比' : '加入对比' }}
        </button>
      </template>
      <template v-else>
        <label><input type="checkbox" v-model="state.diff" @change="replace(false)" /> 仅显示差异</label>
        <button @click="select()">清空对比</button>
      </template>
    </div>
    <Specifications
      ref="specs"
      :boards="state.view === 'detail' ? [detail] : chosen"
      :fields="displayFields"
      :source="data.source"
      :diff="state.view === 'compare' && state.diff"
      @remove="select"
      @detail="navigate('detail', $event)"
    />
    <p v-if="state.view === 'detail' && omitted.length" class="mb-muted">
      厂商资料未提供的参数未列出，包括{{ omitted.map(f => f.label).join('、') }}。
    </p>
  </template>
  <div class="mb-tray" v-if="chosen.length && state.view !== 'compare'">
    <div class="mb-row">
      <strong>已选 {{ chosen.length }} / 4</strong>
      <small v-if="data.profile">{{ data.source.sheet }}</small>
      <button @click="select()">清空</button>
      <button
        id="mb-compare"
        class="mb-primary mb-end"
        :disabled="chosen.length < 2"
        @click="navigate('compare')"
      >
        {{ chosen.length < 2 ? '再选 1 款' : '开始对比' }}
      </button>
    </div>
    <div class="mb-picks">
      <button v-for="b in chosen" :key="b.id" :title="String(show(b, 'model'))" @click="select(b.id)">
        × {{ show(b, 'model') }}
      </button>
    </div>
    <small v-if="chosen.length === 4">最多比较 4 款，请先移除再添加。</small>
  </div>
  <footer class="mb-muted">
    星号表示附带条件或批注，点击型号查看原文。
    <template v-if="data.profile">M.2 按基础数筛选，部分含配套 Gen-Z.2 卡，另列的 by card 扩展上限不计。</template>
    <template v-else>M.2 按板载插槽统计。</template>
    选购前请核对厂商规格与修订版。
    <details>
      <summary>数据与本机设置</summary>
      <p>
        <template v-if="config.processors">处理器按单板厂商资料标注，多选时匹配任一系列。请核对具体型号和 BIOS 版本。</template>
        <template v-else-if="vendor">以厂商资料为主，部分元件参考拆解样板。产品定位按系列标注，供电组合不能直接换算成实际相数。部分地区型号及修订版尚未收录。</template>
        <template v-else>原表的产品定位为作者个人意见。仅显示已核对的图片。</template>分享链接不含收藏，CSV
        包含所有匹配行和已选列。数据版本 {{ rev }}。
      </p>
      <button @click="forget">{{ data.profile ? '清除当前视图的收藏、选择与偏好' : '清除本平台收藏、选择与偏好' }}</button>
    </details>
  </footer>
</template>
