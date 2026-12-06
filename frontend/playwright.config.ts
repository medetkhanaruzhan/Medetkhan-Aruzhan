import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir:'tests/browser',
  // CMS tests and read-only catalog checks share one isolated database.
  workers:1,
  use:{baseURL:'http://127.0.0.1:4173',headless:true,launchOptions:{channel:'chrome'}},
  webServer:{command:'npm run dev -- --host 127.0.0.1 --port 4173',url:'http://127.0.0.1:4173',reuseExistingServer:true},
})
