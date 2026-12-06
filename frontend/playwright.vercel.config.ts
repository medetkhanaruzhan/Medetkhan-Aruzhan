import {defineConfig} from '@playwright/test'
export default defineConfig({
  testDir:'tests/deployment',workers:1,
  use:{baseURL:process.env.VERCEL_LOCAL_URL || 'http://127.0.0.1:3199',headless:true,launchOptions:{channel:'chrome'}},
})
