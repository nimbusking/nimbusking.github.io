import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { buildData, sha, root, read } from './tools/data.mjs'
import fs from 'node:fs'
export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'local-catalog',
      configureServer(server) {
        const slug = process.env.PLATFORM || 'lga1700'
        const media = process.env.MEDIA === 'approved'
        const delivery = media && read('release').delivery?.[slug] === 'remote' ? 'remote' : undefined
        const content = buildData(slug, media, new Map(), delivery)
        const src = '/motherboard/static/data/' + slug + '.' + sha(content).slice(0, 16) + '.json'
        server.middlewares.use((req, res, next) => {
          if (req.url === src) {
            res.setHeader('Content-Type', 'application/json')
            res.end(content)
            return
          }
          const file = req.url?.match(/^\/motherboard\/static\/images\/([a-f0-9]{24}\.webp)$/)?.[1]
          if (file && fs.existsSync(root + 'platforms/' + slug + '/images/' + file)) {
            res.setHeader('Content-Type', 'image/webp')
            res.end(fs.readFileSync(root + 'platforms/' + slug + '/images/' + file))
            return
          }
          const route = req.url?.split('?')[0]
          if (route === '/' || route === '/motherboard/' + slug + '/') {
            res.setHeader('Content-Type', 'text/html;charset=utf-8')
            res.end(
              '<!doctype html><meta name="color-scheme" content="light dark"><meta name="viewport" content="width=device-width"><main style="max-width:960px;margin:32px auto" id="mb-catalog" data-platform="' +
                slug +
                '" data-src="' +
                src +
                '"><p>搜索、筛选与对比需要启用 JavaScript。<a href="/motherboard/">返回平台目录</a></p></main><script type="module" src="/src/main.ts"></script>',
            )
            return
          }
          next()
        })
      },
    },
  ],
})
