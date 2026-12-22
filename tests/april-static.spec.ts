import { test, expect } from '@playwright/test'

// The two features WordPress used to answer (public/ffc/april-static.js).
test('header search finds a word on the page', async ({ page }) => {
  await page.goto('/')
  // The icon is drawn by CSS on an empty span, so press where it shows.
  const icon = await page.locator('#et_top_search').boundingBox()
  await page.mouse.click(icon!.x + icon!.width / 2, 40)
  const box = page.locator('.et-search-field')
  await box.fill('Peloton-that-is-not-here')
  await box.press('Enter')
  await expect(box).toHaveAttribute('placeholder', 'Not found on this page')
  await box.fill('Opening Hours')
  await box.press('Enter')
  await expect(page.getByText('Opening Hours')).toBeInViewport()
  expect(await page.evaluate(() => String(window.getSelection()))).toBe('Opening Hours')
  expect(new URL(page.url()).search).toBe('')
})

test('Subscribe opens an email and posts nothing', async ({ page }) => {
  const posts: string[] = []
  page.on('request', (r) => {
    if (r.method() === 'POST') posts.push(r.url())
  })
  await page.goto('/')
  await page.locator('#et_pb_signup_email').fill('someone@example.org')
  const button = page.locator('.et_pb_newsletter_button')
  await expect(button).toHaveAttribute('href', /^mailto:info@aprilunlimited\.com/)
  await button.click()
  await expect(page.locator('#et_pb_signup_email')).toBeVisible()
  expect(posts).toEqual([])
})
