import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir:'tests/browser',
  // CMS tests and read-only catalog checks share one isolated database.
  workers:1,
  use:{baseURL:'http://127.0.0.1:4173',headless:true,launchOptions:{channel:'chrome'}},
  webServer:{command:process.env.PLAYWRIGHT_SERVE_BUILD === '1'
    ? 'npm run preview -- --host 127.0.0.1 --port 4173'
    : 'npm run dev -- --host 127.0.0.1 --port 4173',url:'http://127.0.0.1:4173',reuseExistingServer:!process.env.CI},
})
