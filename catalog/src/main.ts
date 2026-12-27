import { createApp } from 'vue'
import Catalog from './Catalog.vue'
import { valid } from './catalog.ts'
import './style.css'

const mounts = document.querySelectorAll<HTMLElement>('#mb-catalog')
if (mounts.length === 1) {
  const node = mounts[0],
    { platform = '', src = '' } = node.dataset
  const match = /^\/motherboard\/static\/data\/([a-z0-9-]+)\.([a-f0-9]{16})\.json$/.exec(src)
  let controller: AbortController | undefined
  async function load() {
    controller?.abort()
    const ctrl = (controller = new AbortController())
    node.textContent = '正在读取主板参数…'
    const timeout = setTimeout(() => ctrl.abort(), 20000)
    try {
      if (!match || platform !== match[1]) throw Error()
      const response = await fetch(src, { signal: ctrl.signal, mode: 'same-origin', redirect: 'error' })
      if (!response.ok || response.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') throw Error()
      const bytes = await response.arrayBuffer()
      if (crypto.subtle) {
        const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))
        if (
          ![...hash]
            .map((b) => b.toString(16).padStart(2, '0'))
            .join('')
            .startsWith(match[2])
        )
          throw Error()
      }
      let mediaIssue = false
      const payload = JSON.parse(new TextDecoder().decode(bytes))
      const data = valid(payload, platform, false, () => { mediaIssue = true })
      if (controller === ctrl) createApp(Catalog, { data, rev: match[2], mediaIssue }).mount(node)
    } catch {
      if (controller !== ctrl) return
      node.textContent = '主板数据加载失败，请检查网络或刷新以获取最新版本。 '
      const retry = document.createElement('button'),
        back = document.createElement('a')
      retry.textContent = '重试'
      retry.onclick = load
      back.textContent = ' 返回平台目录'
      back.href = '/motherboard/'
      node.append(retry, back)
    } finally {
      clearTimeout(timeout)
    }
  }
  void load()
}
