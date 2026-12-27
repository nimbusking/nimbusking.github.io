import { createApp, defineComponent, h, onBeforeUnmount, onMounted, ref } from 'vue'
import App from '../../src/App.vue'
import { preferences } from '../../src/preferences.ts'
import { valid, type Data } from './catalog.ts'
import '../../src/style.css'

const page = (data: Data, rev: string, mediaIssue: boolean) => defineComponent(() => {
  const app = ref<InstanceType<typeof App>>()
  const store = preferences('hedt-' + data.platform)
  const pop = () => app.value?.pop()
  onMounted(() => window.addEventListener('popstate', pop))
  onBeforeUnmount(() => window.removeEventListener('popstate', pop))
  return () => h(App, { ref: app, data, rev, mediaIssue, store, notice: '' } as any)
})

const node = document.querySelector<HTMLElement>('#mb-catalog')
if (node) {
  const { platform = '', src = '' } = node.dataset
  const match = /^\/hedt\/static\/data\/([a-z0-9-]+)\.([a-f0-9]{16})\.json$/.exec(src)
  async function load() {
    node!.textContent = '正在读取主板参数…'
    const control = new AbortController()
    const timeout = setTimeout(() => control.abort(), 20000)
    try {
      if (!match || platform !== match[1]) throw Error()
      const response = await fetch(src, { signal: control.signal, mode: 'same-origin', redirect: 'error' })
      if (!response.ok) throw Error()
      const bytes = await response.arrayBuffer()
      if (crypto.subtle) {
        const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))
        if (![...hash].map((b) => b.toString(16).padStart(2, '0')).join('').startsWith(match[2])) throw Error()
      }
      let mediaIssue = false
      const data = valid(JSON.parse(new TextDecoder().decode(bytes)), platform, () => { mediaIssue = true })
      createApp(page(data, match[2], mediaIssue)).mount(node!)
    } catch {
      node!.textContent = '主板数据加载失败，请检查网络或刷新以获取最新版本。 '
      const retry = document.createElement('button'), back = document.createElement('a')
      retry.textContent = '重试'
      retry.onclick = load
      back.textContent = ' 返回平台目录'
      back.href = '/motherboard/'
      node!.append(retry, back)
    } finally {
      clearTimeout(timeout)
    }
  }
  void load()
}
