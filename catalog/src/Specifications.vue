<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { vThumbnail } from './thumbnail.ts'
import noImage from './no-image.json'
import { cpuFactText, hasSplit, splitText, nominalText, thirdParty, sourceNote, doubt, equal, val, fieldNotes, groupNotes, imageUrl, largeImageUrl, pictureRoles as roles, quantityNote, supplements, type Board, type Data, type Field } from './catalog.ts'
type Split = Parameters<typeof splitText>[0] & { source: string; url: string }
const props = defineProps<{ boards: Board[]; fields: Field[]; diff: boolean; source: Data['source'] }>()
const domain = (url: string) => new URL(url).hostname.replace(/^www\./, '')
const site = (url: string) => domain(url) === 'web.archive.org' ? '官网旧页面存档' : domain(url)
// 供电补充资料用到官网旧页面存档的，也要在表头提示。
const archived = (b: Board) => b.archived || Object.values(b.external ?? {}).some(e => domain(e.url) === 'web.archive.org')
defineEmits<{ remove: [id: string]; detail: [id: string] }>()
function reviewLabel(b: Board, f: Field) {
  const edit = b.edits![f.key]
  const label = !edit.changed ? '已核对' : b.raw[f.key] === null || edit.fill ? '补充' : '校订'
  return props.source.kind === 'vendor' ? label : f.col + b.row + ' ' + label
}
const splits = (b: Board) => ('split' in b ? b.split as Split[] : [])
const showSplit = computed(() => props.boards.some(hasSplit) && (!props.diff ||
  new Set(props.boards.map(b => splits(b).map(splitText).join('\n'))).size > 1))
const splitGroup = computed(() => showSplit.value ? props.fields.find(f => f.key === 'pcie_layout')?.group : undefined)
const showNominal = computed(() => props.boards.some(b => b.nominal) && (!props.diff ||
  new Set(props.boards.map(nominalText)).size > 1))
const nominalGroup = computed(() => showNominal.value ? props.fields.find(f => f.key === 'actual_phases')?.group : undefined)
const groups = computed(() => {
  const groups = new Map<string, Field[]>()
  for (const f of props.fields) {
    // “只看差异”时，参数都相同但拆分或标称不同，也保留这一组。
    if ([splitGroup.value, nominalGroup.value].includes(f.group) && !groups.has(f.group)) groups.set(f.group, [])
    if (props.diff && equal(props.boards, f.key)) continue
    if (!groups.has(f.group)) groups.set(f.group, [])
    groups.get(f.group)!.push(f)
  }
  return groups
})
const extra = computed(() => props.boards.map(b => supplements(b, null)))
const hasExtra = computed(() => extra.value.some(group => group.length) && (!props.diff ||
  new Set(extra.value.map(group => JSON.stringify(group.map(s => [s.text.trim(), s.status])))).size > 1))
const gallery = computed(() => roles.map(({ key, label, note }) => ({
  key, label,
  entries: props.boards.map(board => ({
    board,
    image: board.media?.[key],
    notes: board.notes[note] || [],
  })),
})).filter(group => group.entries.some(entry => entry.image || entry.notes.length)))
// 逐款检索过仍没有图的型号，在表头写明缺哪张。
const searched = new Set(Object.entries(noImage.ids).flatMap(([slug, list]) => list.map(n => slug + '-' + String(n).padStart(6, '0'))))
const missing = (b: Board) => searched.has(b.id) ? roles.filter(r => !b.media?.[r.key]).map(r => r.label).join('、') : ''
const failed = ref(new Set<string>())
const dialog = ref<HTMLDialogElement>()
const stage = ref<HTMLDivElement>()
const selectedBoard = ref<Board>()
const role = ref('')
const selected = computed(() => selectedBoard.value?.media?.[role.value])
const available = computed(() => roles.filter(r => selectedBoard.value?.media?.[r.key]))
const attempt = ref(0)
const unavailable = ref(false)
const loaded = ref(false)
const largeImage = ref<HTMLImageElement>()
const preview = ref<HTMLCanvasElement>()
const hasPreview = ref(false)
let thumbnail: HTMLImageElement | undefined
const fit = ref(1)
const customZoom = ref<number>()
const scale = computed(() => customZoom.value ?? fit.value)
const pointers = new Map<number, { x: number; y: number }>()

// Measure only the viewport, never the zoomed image or scrollbar width.
watch(stage, (el, _, cleanup) => {
  if (!el) return
  const size = () => {
    if (!selected.value) return
    const { w, h } = selected.value.large
    fit.value = Math.min(1, el.offsetWidth / w, el.offsetHeight / h)
    if (customZoom.value && customZoom.value <= fit.value) customZoom.value = undefined
  }
  const observer = new ResizeObserver(size)
  observer.observe(el, { box: 'border-box' })
  cleanup(() => observer.disconnect())
})

// Copy the existing thumbnail pixels, including when the gallery card has just been removed.
// No second image URL or speculative large-image request is needed.
watch(preview, (canvas, _, cleanup) => {
  hasPreview.value = false
  const source = thumbnail
  if (!canvas || !source) return
  const paint = () => {
    if (loaded.value || canvas !== preview.value || !source.naturalWidth) return
    try {
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      canvas.width = source.naturalWidth
      canvas.height = source.naturalHeight
      ctx.drawImage(source, 0, 0)
      hasPreview.value = true
    } catch {
      // The original can still load if the thumbnail was discarded or could not be decoded.
    }
  }
  if (source.complete && source.naturalWidth) paint()
  else {
    source.addEventListener('load', paint, { once: true })
    cleanup(() => source.removeEventListener('load', paint))
  }
})

// Each open, switch or retry owns a new image element. A late decode cannot
// replace a newer selection, even when both refer to the same shared image.
watch(largeImage, (image, _, cleanup) => {
  const expected = selected.value?.large
  if (!image || !expected) return
  const sequence = attempt.value
  const { w, h } = expected
  let active = true
  const timer = window.setTimeout(() => finish(false), 15000)
  function stop() {
    active = false
    window.clearTimeout(timer)
  }
  function finish(decoded: boolean) {
    if (!active || sequence !== attempt.value || !image || image !== largeImage.value) return
    stop()
    loaded.value = decoded && image.naturalWidth === w && image.naturalHeight === h
    unavailable.value = !loaded.value
  }
  cleanup(stop)
  image.decode().then(() => finish(true), () => finish(false))
}, { flush: 'post' })

function resetImage() {
  // The retry control and zoom stage disappear on a switch. Move focus to
  // a persistent control so keyboard navigation stays inside the dialog.
  if (dialog.value?.open && (document.activeElement === stage.value ||
      document.activeElement === dialog.value.querySelector('.mb-fallback button')))
    dialog.value.querySelector<HTMLButtonElement>('.mb-viewer-head button')?.focus({ preventScroll: true })
  attempt.value++
  pointers.clear()
  loaded.value = false
  unavailable.value = false
  customZoom.value = undefined
}
function closeImage() {
  resetImage()
  selectedBoard.value = undefined
  thumbnail = undefined
}

async function view(board: Board, key: string, thumb?: HTMLImageElement) {
  if (!board.media?.[key] || (selectedBoard.value?.id === board.id && role.value === key)) return
  const trigger = document.getElementById('mb-photo-' + board.id + '-' + key)
  thumbnail = thumb?.complete && thumb.naturalWidth ? thumb : trigger?.querySelector('img') ?? undefined
  resetImage()
  selectedBoard.value = board
  role.value = key
  await nextTick()
  if (!dialog.value?.open) {
    // Opening from the gallery replaces the card. Give the dialog a live focus target on close.
    trigger?.focus({ preventScroll: true })
    dialog.value?.showModal()
  }
}
function dismiss() {
  if (dialog.value?.open) dialog.value.close()
  closeImage()
}
defineExpose({ view, dismiss })

// Keep the pixel under the gesture centre in place as the image changes size.
async function zoom(target?: number, from?: { x: number; y: number }, to = from) {
  const el = stage.value
  const img = el?.querySelector('img')
  if (!el || !img || unavailable.value) return
  const before = img.getBoundingClientRect()
  const box = el.getBoundingClientRect()
  const origin = from ?? { x: box.left + el.clientWidth / 2, y: box.top + el.clientHeight / 2 }
  const dest = to ?? origin
  const x = (origin.x - before.left) / before.width
  const y = (origin.y - before.top) / before.height
  customZoom.value = target && target > fit.value ? Math.min(target, 4) : undefined
  await nextTick()
  const after = img.getBoundingClientRect()
  el.scrollBy(after.left + after.width * x - dest.x, after.top + after.height * y - dest.y)
}

function startDrag(e: PointerEvent) {
  if (e.button !== 0 || unavailable.value || pointers.size >= 2) return
  stage.value?.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
}
function gesture() {
  const [a, b = a] = pointers.values()
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, distance: Math.hypot(a.x - b.x, a.y - b.y) }
}
function drag(e: PointerEvent) {
  if (!pointers.has(e.pointerId)) return
  const from = gesture()
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
  const to = gesture()
  if (from.distance) zoom(scale.value * to.distance / from.distance, from, to)
  else stage.value?.scrollBy(from.x - to.x, from.y - to.y)
}
function shortcuts(e: KeyboardEvent) {
  if (e.ctrlKey || e.metaKey || e.altKey) return
  if (e.key === '+' || e.key === '=') zoom(scale.value * 1.5)
  else if (e.key === '-') zoom(scale.value / 1.5)
  else if (e.key === '1') zoom(1)
  else if (e.key === '0') zoom()
  else if (['ArrowLeft', 'ArrowRight'].includes(e.key) && selectedBoard.value && available.value.length > 1) {
    if (e.target === stage.value && customZoom.value) return
    view(selectedBoard.value, available.value.find(r => r.key !== role.value)!.key)
  } else return
  e.preventDefault()
}
</script>
<template>
  <div class="mb-scroll mb-specs" tabindex="0" aria-label="主板参数表">
    <table :style="{ minWidth: boards.length === 1 ? '100%' : 120 + boards.length * 230 + 'px' }">
      <thead>
        <tr>
          <th scope="col">主板型号</th>
          <th v-for="b in boards" :key="b.id" scope="col">
            <button v-if="boards.length > 1" class="mb-model" @click="$emit('detail', b.id)">
              {{ val(b, 'model') }}
            </button>
            <strong v-else>{{ val(b, 'model') }}</strong>
            <div class="mb-muted">
              {{ b.raw.brand }} · <template v-if="b.profile">{{ source.sheet }} · </template><template v-if="b.added">厂商资料补录 · 2026-12-26 核对 · </template><template v-else-if="!source.kind">原表第 {{ b.row }} 行 · </template>{{ b.id }}
            </div>
            <div v-if="archived(b)" class="mb-alert">部分资料取自网页存档里的官网旧页面，可能不准，请以实物为准。</div>
            <div v-if="b.limited" class="mb-alert">仅查到官网旧产品页，未找到可确认的实物图片，市面上可能很少见。</div>
            <div v-if="missing(b)" class="mb-alert">图片检索不到：{{ missing(b) }}</div>
            <button v-if="boards.length > 1" @click="$emit('remove', b.id)">移除</button>
          </th>
        </tr>
      </thead>
      <tbody v-if="gallery.length">
        <tr v-for="group in gallery" :key="group.key">
          <th scope="row">{{ group.label }}</th>
          <td v-for="{ board, image, notes } in group.entries" :key="board.id" class="mb-picture-cell">
            <template v-if="image">
              <button
                :id="'mb-photo-' + board.id + '-' + group.key"
                class="mb-photo"
                :class="{ 'mb-ports': group.key === 'rear_io' }"
                :aria-label="'放大 ' + image.alt"
                aria-haspopup="dialog"
                @click="view(board, group.key)"
              >
                <span v-if="failed.has(image.thumb.file)" class="mb-alert">图片暂时无法显示</span>
                <span v-else class="mb-preview">
                  <img
                    loading="lazy"
                    decoding="async"
                    v-thumbnail="imageUrl(image.thumb.file)"
                    :alt="image.alt"
                    :width="image.thumb.w"
                    :height="image.thumb.h"
                    @error="failed.add(image.thumb.file)"
                  />
                </span>
                <span class="mb-enlarge">
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5" />
                  </svg>
                  查看大图 <small>{{ image.large.w }} × {{ image.large.h }}</small>
                </span>
              </button>
              <div v-if="image.caption" class="mb-muted">{{ image.caption }}</div>
            </template>
            <span v-else class="mb-muted">{{ missing(board) ? '图片检索不到' : '暂未收录图片' }}</span>
            <div v-for="n in notes" :key="n.cell">{{ n.cell }} 原表批注 · {{ n.text }}</div>
          </td>
        </tr>
      </tbody>
      <tbody v-for="[name, group] in groups" :key="name">
        <tr>
          <th class="mb-group" :colspan="boards.length + 1" scope="rowgroup">
            {{ name }}
            <div v-for="note in groupNotes(source, name)" :key="note.cell" class="mb-value mb-alert">
              {{ note.cell }} 原表说明 · {{ note.text }}
            </div>
          </th>
        </tr>
        <tr v-if="name === nominalGroup" data-nominal>
          <th scope="row">
            厂商标称相数
            <div class="mb-muted">常计入辅助供电和并联的路数，可能多于总相数</div>
          </th>
          <td v-for="b in boards" :key="b.id">
            <div v-if="b.nominal" class="mb-value">
              {{ nominalText(b) }} · <a :href="b.nominal.url" target="_blank" rel="noopener noreferrer">{{ b.nominal.source }} ↗</a>
            </div>
            <span v-else class="mb-muted">未收录</span>
          </td>
        </tr>
        <tr v-for="f in group" :key="f.key" :data-field="f.key">
          <th scope="row">
            {{ f.label }}
            <details v-for="n in fieldNotes(source, f.key)" :key="n.cell">
              <summary>原表说明</summary>
              <span class="mb-value">{{ n.cell }} · {{ n.text }}</span>
            </details>
          </th>
          <td v-for="b in boards" :key="b.id">
            <template v-if="f.role === 'reference'">
              <a v-if="b.links[f.key]" :href="b.links[f.key].url" target="_blank" rel="noopener noreferrer"
                >{{ val(b, f.key) || '查看资料' }} ↗</a
              >
              <span v-else>{{ val(b, f.key) ? val(b, f.key) + ' · ' : '' }}{{ b.cpu ? '未确认' : '未提供可用链接' }}</span>
              <details v-if="b.cpu && f.key === 'product_page' && b.sources?.length">
                <summary>补充资料（{{ b.sources.length }}）</summary>
                <div v-for="(url,i) in b.sources" :key="url">
                  <a :href="url" target="_blank" rel="noopener noreferrer">{{ i+1 }} · {{ site(url) }} ↗</a>
                </div>
              </details>
              <template v-else-if="f.key === 'product_page'">
                <div v-for="url in b.sources" :key="url">
                  <a :href="url" target="_blank" rel="noopener noreferrer">补充资料 · {{ domain(url) }} ↗</a>
                </div>
              </template>
            </template>
            <span v-else class="mb-value">{{ val(b, f.key) ?? (b.cpu ? '未确认' : '未提供') }}</span>
            <div v-if="quantityNote(b, f.key)" class="mb-alert">{{ quantityNote(b, f.key) }}</div>
            <div v-for="reason in b.unconfirmed?.[f.key]" :key="reason" class="mb-alert">已逐款查过，仍未确认：{{ reason }}</div>
            <template v-if="f.key === 'cpu_support'">
              <div v-for="(x, i) in b.cpuFacts" :key="i" class="mb-value">
                {{ cpuFactText(b, x) }}<a :href="x.url" target="_blank" rel="noopener noreferrer">{{ x.source }} ↗</a>
              </div>
            </template>
            <details v-if="b.runs?.[f.key]">
              <summary>{{ f.col }}{{ b.row }} 原表已划除</summary>
              <div class="mb-value">
                <template v-for="(run, i) in b.runs[f.key]" :key="i">
                  <del v-if="run.strike"><span class="mb-sr">划除开始</span>{{ run.text }}<span class="mb-sr">划除结束</span></del>
                  <template v-else>{{ run.text }}</template>
                </template>
              </div>
            </details>
            <div v-for="s in supplements(b, f.key)" :key="s.cell" class="mb-alert mb-value">
              {{ s.cell }} 原表附注，待核对 · {{ s.text }}
            </div>
            <div v-if="b.issues[f.key]" class="mb-alert">{{ doubt(b, f.key) }}</div>
            <details v-for="n in b.notes[f.key]" :key="n.cell" :open="b.added || source.kind === 'vendor'">
              <summary>{{ n.cell }} 批注</summary>
              <span class="mb-value">{{ n.text || '原批注为空' }}</span>
            </details>
            <template v-if="b.external?.[f.key]">
              <div v-if="thirdParty(b, f.key)" class="mb-alert">{{ sourceNote(b.external[f.key]) }}</div>
              <div v-if="b.external[f.key].before" class="mb-value">原资料写作 · {{ b.external[f.key].before }}</div>
              <div v-if="b.external[f.key].note" class="mb-value">{{ b.external[f.key].note }}</div>
              <div><a :href="b.external[f.key].url" target="_blank" rel="noopener noreferrer">查看来源 ↗</a></div>
            </template>
            <details v-if="b.edits?.[f.key]">
              <summary>{{ reviewLabel(b, f) }}</summary>
              <div class="mb-value">原值 · {{ b.raw[f.key] ?? '空白' }}</div>
              {{ b.edits[f.key].reason }}
              <a :href="b.edits[f.key].evidence" target="_blank" rel="noopener noreferrer">核对依据 ↗</a>
            </details>
          </td>
        </tr>
        <tr v-if="name === splitGroup" data-split>
          <th scope="row">PCIe 通道拆分</th>
          <td v-for="b in boards" :key="b.id">
            <span v-if="!splits(b).length" class="mb-muted">官方未注明</span>
            <div v-for="(s, i) in splits(b)" :key="i" class="mb-value">
              {{ splitText(s) }}<a :href="s.url" target="_blank" rel="noopener noreferrer">{{ s.source }} ↗</a>
            </div>
          </td>
        </tr>
      </tbody>
      <tbody v-if="hasExtra">
        <tr>
          <th scope="row">原表附注</th>
          <td v-for="(group, i) in extra" :key="boards[i].id">
            <span v-if="!group.length">无附注</span>
            <div v-for="s in group" :key="s.cell" class="mb-alert mb-value">
              {{ s.cell }} 未标列名，待核对 · {{ s.text }}
            </div>
          </td>
        </tr>
      </tbody>
    </table>
    <p v-if="!groups.size && !hasExtra">当前规格与批注完全相同。</p>
  </div>
  <dialog
    ref="dialog"
    class="mb-viewer"
    aria-labelledby="mb-photo-title"
    @keydown="shortcuts"
    @close="closeImage"
  >
    <template v-if="selected && selectedBoard">
      <div class="mb-row mb-viewer-head">
        <strong id="mb-photo-title">{{ val(selectedBoard, 'model') }}</strong>
        <button aria-label="关闭图片" autofocus @click="dialog?.close()">关闭 ✕</button>
      </div>
      <div class="mb-row mb-image-switch">
        <button
          v-for="item in available"
          :key="item.key"
          :aria-pressed="item.key === role"
          @click="view(selectedBoard, item.key)"
        >{{ item.label }}</button>
        <small class="mb-end">{{ selected.large.w }} × {{ selected.large.h }}</small>
      </div>
      <div v-if="selected.caption" class="mb-muted">{{ selected.caption }}</div>
      <div v-if="unavailable" class="mb-fallback">
        <img
          v-if="!failed.has(selected.thumb.file)"
          :src="imageUrl(selected.thumb.file)"
          :alt="selected.alt + '缩略图'"
          @error="failed.add(selected.thumb.file)"
        />
        <span role="status">大图暂时无法显示</span>
        <button @click="resetImage">重试大图</button>
      </div>
      <template v-else>
        <div
          ref="stage"
          :key="attempt"
          class="mb-stage"
          :class="{ 'mb-zoomed': customZoom }"
          role="region"
          aria-label="图片，可放大后拖动或滚动查看"
          tabindex="0"
          @pointerdown="startDrag"
          @pointermove="drag"
          @lostpointercapture="pointers.delete($event.pointerId)"
          @dblclick="zoom(customZoom ? undefined : 2, { x: $event.clientX, y: $event.clientY })"
        >
          <div class="mb-image-frame">
            <img
              ref="largeImage"
              fetchpriority="high"
              decoding="async"
              referrerpolicy="no-referrer"
              :src="largeImageUrl(selected.large)"
              :alt="selected.alt"
              draggable="false"
              :style="{ width: Math.round(selected.large.w * scale) + 'px', height: Math.round(selected.large.h * scale) + 'px' }"
            />
            <canvas v-if="!loaded" ref="preview" aria-hidden="true"></canvas>
          </div>
          <span v-if="!loaded" role="status" :class="{ 'mb-has-preview': hasPreview }">
            {{ hasPreview ? '缩略图预览 · 正在读取大图…' : '正在读取大图…' }}
          </span>
        </div>
        <div class="mb-row mb-tools">
          <button aria-label="缩小" :disabled="!customZoom" @click="zoom(scale / 1.5)">−</button>
          <span aria-live="polite">{{ Math.round(scale * 100) }}%</span>
          <button aria-label="放大" :disabled="scale >= 4" @click="zoom(scale * 1.5)">＋</button>
          <button :aria-pressed="scale === 1" @click="zoom(1)">原始像素</button>
          <button :aria-pressed="!customZoom" @click="zoom()">适合窗口</button>
          <small>双击或双指缩放，拖动查看细节</small>
        </div>
      </template>
    </template>
  </dialog>
</template>
