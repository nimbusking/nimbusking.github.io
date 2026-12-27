<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watchEffect } from 'vue'
import App from './App.vue'
import { cpus, isCpu, type CpuProfile } from './am5.ts'
import { encode, engine, initial, labels, mins, project, publicQuery, type Payload, type State } from './catalog.ts'
import { preferences } from './preferences.ts'

const { data, rev, mediaIssue } = defineProps<{ data: Payload; rev: string; mediaIssue: boolean }>()
const store = preferences(data.platform)
const profiles = 'contract' in data ? data.profiles : null
const notice = ref('')
const heading = ref<HTMLElement>()
const app = ref<InstanceType<typeof App>>()
const cpu = ref(resolve())
const view = computed(() => profiles && !cpu.value ? null : project(data, cpu.value))
const title = document.title
watchEffect(() => {
  document.title = view.value?.profile ? view.value.source.sheet + ' · ' + title : title
})

function resolve(): CpuProfile | undefined {
  if (!profiles) return
  const params = new URLSearchParams(location.search)
  if (publicQuery(params)) {
    const choices = params.getAll('cpu')
    const versions = params.getAll('v')
    if (choices.length === 1 && isCpu(choices[0]) &&
        (!versions.length || (versions.length === 1 && versions[0] === '1'))) return choices[0]
    notice.value = '无法确定链接的 CPU 视图，请重新选择。'
  } else if (!history.state?.selector) {
    const recent = store.read('lastProfile')
    if (isCpu(recent)) return recent
  }
  if (!history.state?.selector) history.replaceState({ ...history.state, selector: true }, '')
}

function choose(target: CpuProfile, previous?: State) {
  if (target === cpu.value) return
  let next = initial(target)
  notice.value = ''
  if (previous && view.value) {
    const carry = { ...previous, cpu: target, page: 1, view: 'list', gallery: false }
    next = engine(project(data, target)).decode(new URLSearchParams(encode(carry, rev)), rev, () => {})
    const { label } = engine(view.value)
    const removed = Object.entries(previous.filters).flatMap(([key, values]) =>
      values.filter(v => !next.filters[key]?.includes(v)).map(v => labels[key] + ' ' + (Object.hasOwn(mins, key) ? v : label(key, v, true))))
    for (const f of view.value.fields) {
      if (previous.cols.includes(f.key) && !next.cols.includes(f.key)) removed.push(f.label)
      if (previous.sort === f.key && !next.sort) removed.push(f.label + '排序')
    }
    if (removed.length) notice.value = '已清除本视图不适用的条件或列（' + removed.join('、') + '）。'
  }
  const focus = (document.activeElement as HTMLElement)?.id
  history.replaceState({ ...history.state, focus, y: scrollY }, '')
  history.pushState({}, '', '?' + encode(next, rev))
  store.write('lastProfile', target)
  cpu.value = target
  nextTick(() => app.value?.focusHeading())
}

function pop() {
  notice.value = ''
  const target = resolve()
  if (cpu.value === target) app.value?.pop()
  else {
    cpu.value = target
    nextTick(() => {
      if (target) app.value?.restoreFocus()
      else heading.value?.focus()
    })
  }
}

onMounted(() => window.addEventListener('popstate', pop))
onBeforeUnmount(() => window.removeEventListener('popstate', pop))
</script>
<template>
  <template v-if="profiles && !view">
    <header class="mb-head" ref="heading" tabindex="-1">
      <div>
        <div class="mb-kicker"><a href="/motherboard/">主板数据库</a> / {{ data.name }}</div>
        <h2>选择你的 CPU</h2>
        <div class="mb-muted">同一款主板的 PCIe 带宽和 M.2 接线可能随处理器改变。请按处理器选择视图。</div>
      </div>
    </header>
    <div v-if="notice" role="status" class="mb-hint">{{ notice }}</div>
    <nav class="mb-cpu-start" aria-label="选择 CPU 视图">
      <button v-for="key in cpus" :key="key" :data-cpu="key" @click="choose(key)">
        <strong>{{ profiles[key].hint }}</strong>
        <span>{{ profiles[key].sheet }} · {{ profiles[key].count }} 条</span>
        <small>原表版本 {{ profiles[key].asOf }}</small>
      </button>
    </nav>
    <footer>
      {{ data.source.attribution }} 整理。两张 Phoenix 原表仅收录当时在中国大陆有售的型号。补录型号来自各厂商官网，核对于 2026-12-26。
      收录范围无法保证兼容性，选购前请核对主板修订版和厂商的 CPU 支持列表。
    </footer>
  </template>
  <App v-else-if="view" ref="app" :key="cpu" :data="view" :rev="rev" :media-issue="mediaIssue"
       :store="store" :notice="notice">
    <template v-if="profiles && cpu" #profiles="{ state }">
      <div class="mb-cpu">
        <nav class="mb-row" aria-label="切换 CPU 视图">
          <strong>当前 CPU 视图</strong>
          <button v-for="key in cpus" :key="key" :id="'mb-cpu-' + key" :data-cpu="key"
                  :aria-pressed="cpu === key" @click="choose(key, state)">
            {{ profiles[key].sheet }}
            <small>{{ profiles[key].hint }}</small>
          </button>
        </nav>
        <div class="mb-muted">
          <template v-if="cpu !== 'raphael'">此表仅收录当时在中国大陆有售的型号。</template>
          收录范围无法保证兼容性，请核对修订版和厂商的 CPU 支持列表。
        </div>
      </div>
    </template>
  </App>
</template>
