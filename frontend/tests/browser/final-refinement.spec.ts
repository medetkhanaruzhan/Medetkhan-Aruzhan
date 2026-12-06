import {test, expect} from '@playwright/test'

test('final public composition: four locales, both themes, desktop/mobile, metadata and photographs', async ({page}) => {
  test.setTimeout(180000)
  const errors:string[]=[]
  const failures:string[]=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.status()>=400) failures.push(r.url())})
  for (const width of [320,390,1440]) {
    await page.setViewportSize({width,height:1000})
    for (const locale of ['en','kk','ru','nl']) for (const theme of ['light','dark']) {
      await page.goto('/'+locale)
      await page.evaluate(theme=>{localStorage.setItem('portfolio-theme',theme);document.documentElement.dataset.theme=theme},theme)
      for (const path of ['', '/about','/education','/projects','/skills','/university-life','/contact','/future-plans','/privacy']) {
        await page.goto('/'+locale+path)
        await expect(page.locator('h1')).toBeVisible()
        await expect(page.locator('html')).toHaveAttribute('lang',locale)
        await expect(page.locator('html')).toHaveAttribute('data-theme',theme)
        await page.evaluate(()=>document.fonts.ready)
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`${width} ${locale} ${theme} ${path}`).toBeTruthy()
        await expect(page.locator('meta[name="description"]')).not.toHaveAttribute('content','')
        await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content',new RegExp('^'+locale))
        const images = await page.locator('main img').evaluateAll(async nodes => {
          await Promise.all(nodes.map(node=>{const img=node as HTMLImageElement;img.loading='eager';return img.decode().catch(()=>{})}))
          return nodes.map(node=>{const img=node as HTMLImageElement;return {src:img.getAttribute('src'),alt:img.alt,loaded:img.complete&&img.naturalWidth>0}})
        })
        expect(images.every(img=>img.loaded)).toBeTruthy()
        expect(images.filter(img=>img.src?.includes('/personal/')).every(img=>img.alt.length>8)).toBeTruthy()
        expect(images.some(img=>/IMG_8582|badge|qr-code/i.test(img.src||''))).toBeFalsy()
      }
    }
  }
  await page.setViewportSize({width:1440,height:1000});await page.goto('/en');await expect(page.locator('.desktop-nav a')).toHaveCount(7)
  expect(await page.locator('.desktop-nav a').evaluateAll(nodes=>nodes.map(n=>new URL((n as HTMLAnchorElement).href).pathname))).toEqual(['/en','/en/about','/en/education','/en/projects','/en/skills','/en/university-life','/en/contact'])
  await expect(page.locator('footer a[href="/en/future-plans"]')).toBeVisible()
  await expect(page.locator('footer a[href="/en/privacy"]')).toBeVisible()
  await expect(page.locator('footer a')).toHaveCount(3)
  await expect(page.locator('footer .social-links, footer .footer-brand')).toHaveCount(0)
  await expect(page.getByRole('heading', {name: 'Recent Projects'})).toBeVisible()
  await page.screenshot({path:'test-results/screenshots/final-home-desktop.png',animations:'disabled',fullPage:true})
  await page.setViewportSize({width:390,height:844})
  await page.getByRole('button',{name:'Menu',exact:true}).click()
  await expect(page.locator('#mobile-menu nav a')).toHaveCount(7)
  await expect(page.locator('#mobile-menu a[href*=future],#mobile-menu a[href*=privacy],#mobile-menu a[href*=achievements]')).toHaveCount(0)
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button',{name:'Menu',exact:true})).toBeFocused()
  for(const alias of ['activities','university-activities','achievements']) {
    await page.goto('/nl/'+alias+'?ref=old#top')
    await expect(page).toHaveURL('/nl/university-life?ref=old#top')
  }
  for(const path of ['unknown-page','projects/unknown-project']) {
    await page.goto('/en/'+path)
    await expect(page.locator('h1')).toHaveText('Page not found')
  }
  await page.goto('/en/about')
  await expect(page.locator('main')).toContainText('summer 2026')
  await expect(page.locator('main')).toContainText('workshops and IT events')
  await expect(page.locator('main')).toContainText('Kazakh, Russian and English')
  await expect(page.locator('.editorial-photo')).toHaveCount(7)
  await expect(page.locator('figcaption')).toHaveCount(0)
  await page.screenshot({path:'test-results/screenshots/final-about-mobile.png',animations:'disabled',fullPage:true})
  await page.goto('/en/university-life')
  await expect(page.locator('.editorial-photo')).toHaveCount(4)
  await expect(page.locator('figcaption')).toHaveCount(0)
  await expect(page.locator('main')).toContainText('2026')
  await page.screenshot({path:'test-results/screenshots/final-university-mobile.png',animations:'disabled',fullPage:true})
  await page.goto('/en/future-plans')
  await expect(page.locator('main')).toContainText('plan to study')
  await expect(page.locator('main')).toContainText('master’s degree')
  await expect(page.locator('.editorial-photo')).toHaveCount(2)
  expect(failures).toEqual([])
  expect(errors).toEqual([])
})
