import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: 'tests',
  testMatch: '**/*.spec.ts',
  workers: 1,
  timeout: 35000,
  use: {
    baseURL: 'http://127.0.0.1:4187',
    viewport: { width: 1440, height: 960 },
    launchOptions: { executablePath: process.env.CHROME_BIN },
  },
  webServer: {
    command: 'python3 -m http.server 4187 --bind 127.0.0.1 --directory .work/site',
    url: 'http://127.0.0.1:4187/',
    stderr: 'ignore',
  },
  reporter: 'list',
})
