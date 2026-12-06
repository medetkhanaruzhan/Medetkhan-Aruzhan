import {test, expect} from '@playwright/test'

test('source design details, supplied social links, confirmed skills and school placement', async ({page}) => {
  test.setTimeout(60000)
  await page.goto('/en')
  await expect(page.locator('h1')).toBeVisible()
  await expect(page.locator('.hero .social-links a[aria-label="LinkedIn"]')).toHaveAttribute('href','https://www.linkedin.com/in/aruzhan-medetkhan-14b904342/')
  await expect(page.locator('.hero .social-links a[aria-label="Instagram"]')).toHaveAttribute('href','https://www.instagram.com/aryyme/')
  await expect(page.locator('.portrait-image')).toHaveAttribute('src','/images/personal/portrait.webp')
  expect(await page.locator('.site-header').evaluate(el => getComputedStyle(el).backgroundImage)).toContain('stitch-floral.jpg')
  expect(await page.locator('.site-footer').evaluate(el => getComputedStyle(el).backgroundImage)).toContain('stitch-floral.jpg')
  expect(await page.locator('.portrait-mat').evaluate(el => getComputedStyle(el).backgroundImage)).toContain('linear-gradient')
  await expect(page.locator('.project-card h2')).toHaveText(['Scrawl','Student Marketplace','Smart Campus'])
  for (const locale of ['en','kk','ru','nl']) {
    for (const path of ['', '/about', '/skills']) {
      await page.goto('/'+locale+path)
      await expect(page.locator('h1')).toBeVisible()
      await expect(page.locator('main')).not.toContainText(/Lyceum|лицей|lyceum|ninth grade|девятом классе|тоғызыншы сынып|negende klas/i)
    }
  }
  await page.goto('/en/skills')
  await expect(page.locator('.skill-list li')).toHaveCount(15)
  await expect(page.locator('.skill-collection')).toContainText('Flask')
  await expect(page.locator('.skill-collection')).toContainText('React')
  await page.goto('/en/education')
  await expect(page.locator('main')).toContainText('Lyceum No. 39')
  await page.setViewportSize({width:390,height:844})
  await page.getByRole('button',{name:'Menu',exact:true}).click()
  await page.locator('#mobile-menu').getByRole('button',{name:'Nederlands',exact:true}).click()
  await expect(page).toHaveURL(/\/nl\/education$/)
  await expect(page.locator('#mobile-menu')).not.toBeVisible()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang','nl')
})
