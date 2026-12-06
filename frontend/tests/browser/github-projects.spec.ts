import {test, expect} from '@playwright/test'
import catalog from '../../../content/github-projects.json' with {type:'json'}

test('reviewed GitHub projects, localized filters, contribution and responsive detail pages', async ({page}) => {
  test.setTimeout(90000)
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto('/en/projects')
  await expect(page.locator('.project-card')).toHaveCount(catalog.projects.length)
  for (const item of catalog.projects) {
    const card = page.locator('.project-card').filter({has: page.getByRole('heading', {name:item.title, exact:true})})
    await expect(card.getByRole('link', {name:'GitHub : '+item.title, exact:true})).toHaveAttribute('href', item.source_url)
  }
  for (const locale of ['en','kk','ru','nl']) {
    const data = await (await page.request.get('/api/v1/content?locale='+locale)).json()
    for (const project of data.projects) {
      await page.goto('/'+locale+'/projects/'+project.slug)
      await expect(page.locator('h1')).toHaveText(project.title)
      await expect(page.locator('main a[href="'+project.github_url+'"]')).toHaveCount(1)
    }
  }
  await page.goto('/en/projects')
  await page.selectOption('#category', 'Games & graphics')
  await expect(page.locator('.project-card')).toHaveCount(5)
  await page.getByRole('button',{name:'Русский',exact:true}).click()
  await expect(page.locator('#category')).toHaveValue('Games & graphics')
  await expect(page.locator('#category option:checked')).toHaveText('Игры и графика')
  await page.goto('/en/projects/scrawl')
  await expect(page.locator('main')).toContainText('Backend development')
  await page.goto('/en/projects/student-marketplace')
  await expect(page.locator('main')).toContainText('RBAC')
  await expect(page.locator('main')).toContainText('messaging')
  for (const width of [320,390,768,1024,1440,1920]) {
    await page.setViewportSize({width,height:900})
    for (const locale of ['en','kk','ru','nl']) {
      await page.goto('/'+locale+'/projects')
      await expect(page.locator('.project-card')).toHaveCount(20)
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy()
    }
  }
  expect(errors).toEqual([])
})
