import { test, expect } from '@playwright/test'
test('public pages, locale/theme, semester and honest contact', async ({page}) => {
  const errors:string[]=[]
  page.on('pageerror',error=>errors.push(error.message))
  await page.goto('/en')
  await expect(page.locator('h1')).toContainText('Aruzhan')
  await page.evaluate(() => document.fonts.ready)
  expect(await page.evaluate(() => document.fonts.check('16px Inter') && document.fonts.check('32px "Playfair Display"'))).toBeTruthy()
  for (const path of ['about','education','projects','skills','university-life','achievements','future-plans','contact','privacy']) {
    await page.goto('/en/'+path)
    await expect(page.locator('h1')).toBeVisible()
  }
  await page.goto('/en/education')
  await page.selectOption('#semester','additional')
  await expect(page.locator('.course-list')).toContainText('Turkish')
  await page.selectOption('#site-language','kk')
  await expect(page.locator('html')).toHaveAttribute('lang','kk')
  await expect(page.locator('#semester')).toHaveValue('additional')
  await page.getByRole('button',{name:'Қараңғы режим'}).click()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark')
  await page.goto('/en/contact')
  await page.getByRole('button',{name:'Check form'}).click()
  await expect(page.locator('[aria-invalid=true]')).toHaveCount(4)
  for (const [name,value] of Object.entries({name:'Test',email:'test@example.com',subject:'Question',message:'This is a valid test message.'})) await page.locator('[name='+name+']').fill(value)
  await page.getByRole('button',{name:'Check form'}).click()
  await expect(page.getByRole('status')).toContainText('No message was sent')
  expect(errors).toEqual([])
})
test('responsive four-locale matrix, assets and mobile menu', async ({page}) => {
  const failed:string[]=[]
  page.on('response',response=>{if(response.status()>=400)failed.push(response.url())})
  for (const width of [320,390,768,1024,1440,1920]) {
    await page.setViewportSize({width,height:900})
    for(const locale of ['en','kk','ru','nl']) {
      for(const path of ['', '/education','/contact']) {
        await page.goto('/'+locale+path)
        await page.evaluate(()=>document.fonts.ready)
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy()
      }
    }
  }
  await page.setViewportSize({width:390,height:844})
  await page.goto('/en')
  await page.getByRole('button',{name:'Menu',exact:true}).click()
  await expect(page.locator('#mobile-menu')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.locator('#mobile-menu')).not.toBeVisible()
  await page.waitForTimeout(800)
  await page.screenshot({animations:'disabled',path:'../docs/evidence/screenshots/phase-04-mobile.png',fullPage:true})
  await page.setViewportSize({width:1440,height:1000})
  await page.waitForTimeout(800)
  await page.screenshot({animations:'disabled',path:'../docs/evidence/screenshots/phase-04-desktop.png',fullPage:true})
  expect(failed).toEqual([])
})
test('synthetic project filtering and gallery, without changing owner content', async ({page}) => {
  await page.route('**/content/en.json*', async route => {
    const response = await route.fetch()
    const body = await response.text()
    const fixture = [
      {slug:'fixture-one',title:'Synthetic Alpha',short_description:'Test only',detailed_description:'Test detail',technologies:['TypeScript'],category:'Web',status:'published',gallery:[{source:'/images/olive-study.jpg',alt:'Synthetic gallery test'}]},
      {slug:'fixture-two',title:'Synthetic Beta',short_description:'Test only',detailed_description:'Test detail',technologies:['Python'],category:'Data',status:'published'},
    ]
    const replaced=body.replace(/const projects = \[\];/, 'const projects = '+JSON.stringify(fixture)+';')
    expect(replaced).not.toBe(body)
    await route.fulfill({response,body:replaced})
  })
  await page.goto('/en/projects')
  await expect(page.locator('.project-card')).toHaveCount(2)
  await page.selectOption('#category','Data')
  await expect(page.locator('.project-card')).toHaveCount(1)
  await expect(page.locator('.project-card')).toContainText('Synthetic Beta')
  await page.goto('/en/projects/fixture-one')
  await page.locator('.gallery-button').click()
  await expect(page.locator('.lightbox')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.locator('.lightbox')).not.toBeVisible()
})
