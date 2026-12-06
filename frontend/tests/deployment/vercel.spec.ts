import {test,expect} from '@playwright/test'
import {readFileSync} from 'node:fs'
import manifest from '../../../content/final-refinement.json' with {type:'json'}
const credentials=JSON.parse(readFileSync(process.env.E2E_CREDENTIALS_PATH || '/tmp/portfolio-vercel-prep/e2e-credentials.json','utf8'))
test('Vercel Services same-origin routing, media, SPA deep links, auth, CMS and contact',async({page,baseURL})=>{
  test.setTimeout(90000)
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message))
  const health=await page.request.get('/api/v1/health')
  expect(health.ok()).toBeTruthy();expect((await health.json()).status).toBe('ok')
  expect(health.headers()['cache-control']).toContain('no-store')
  const unknown=await page.request.get('/api/v1/unknown-resource')
  expect(unknown.status()).toBe(404);expect(unknown.headers()['content-type']).toContain('application/json')
  await page.goto('/nl/projects/scrawl');await expect(page.locator('h1')).toHaveText('Scrawl')
  for(const locale of ['en','kk','ru','nl']) for(const theme of ['light','dark']) {
    await page.goto('/'+locale);await expect(page.locator('h1')).toBeVisible()
    await page.evaluate(t=>localStorage.setItem('portfolio-theme',t),theme);await page.reload()
    await expect(page.locator('html')).toHaveAttribute('lang',locale)
    await expect(page.locator('html')).toHaveAttribute('data-theme',theme)
    await expect(page.locator('.portrait-image')).toHaveAttribute('src','/images/personal/portrait.webp')
  }
  const snapshot=await (await page.request.get('/api/v1/content?locale=en')).json()
  const recordMedia=snapshot.records.flatMap((r:{media?:{source:string}[]})=>(r.media||[]).map(m=>m.source))
  const projectMedia=snapshot.projects.flatMap((p:{cover_image?:{source:string};gallery?:{source:string}[]})=>[p.cover_image,...(p.gallery||[])].flatMap(m=>m?[m.source]:[]))
  const sources=new Set<string>([...recordMedia,...projectMedia])
  expect([...sources].sort()).toEqual(manifest.media.map(m=>m.source).sort())
  for(const source of sources) {
    const image=await page.request.get(source);expect(image.ok()).toBeTruthy()
    expect(image.headers()['content-type']).toContain('image/webp')
  }
  await page.goto('/admin/login');await page.getByLabel('Email',{exact:true}).fill(credentials.email)
  await page.getByLabel('Password',{exact:true}).fill(credentials.password)
  await page.getByRole('button',{name:'Sign in',exact:true}).click();await expect(page.locator('h1')).toHaveText('dashboard')
  const cookie=(await page.context().cookies()).find(c=>c.name==='portfolio_admin')
  expect(cookie?.httpOnly).toBeTruthy();expect(cookie?.sameSite).toBe('Lax')
  const me=await (await page.request.get('/api/v1/auth/me')).json()
  const headers={Origin:baseURL!,'X-CSRF-Token':me.csrfToken}
  const translations=Object.fromEntries(['en','kk','ru','nl'].map(l=>[l,{title:'Deployment fixture',body:'Synthetic deployment routing activity'}]))
  const created=await page.request.post('/api/v1/admin/content',{headers,data:{kind:'activity',slug:'vercel-routing-fixture',status:'published',sort_order:999,translations}})
  expect(created.status()).toBe(201);const row=await created.json()
  try {await page.goto('/en/university-life');await expect(page.locator('main')).toContainText('Synthetic deployment routing activity')}
  finally {expect((await page.request.delete('/api/v1/admin/content/'+row.id,{headers})).status()).toBe(204)}
  const rejected=await page.request.post('/api/v1/admin/content',{headers:{Origin:baseURL!},data:{}})
  expect(rejected.status()).toBe(403)
  await page.goto('/en/contact')
  for(const [name,value] of Object.entries({name:'Deployment test',email:'deployment@example.invalid',subject:'Vercel local verification',message:'Synthetic local Vercel Services contact verification.'})) await page.locator('[name='+name+']').fill(value)
  await page.getByRole('button',{name:'Send message',exact:true}).click();await expect(page.getByRole('status')).toHaveText('Your message was accepted.')
  await page.goto('/admin/messages');await expect(page.getByRole('heading',{name:'Vercel local verification'})).toBeVisible()
  await page.getByRole('button',{name:'Log out',exact:true}).click()
  expect((await page.request.get('/api/v1/admin/content')).status()).toBe(401)
  expect(errors).toEqual([])
})
