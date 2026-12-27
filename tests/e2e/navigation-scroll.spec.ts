import { expect, test, type Page } from '@playwright/test'

async function scrollDown(page: Page) {
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollHeight), { timeout: 10000 })
    .toBeGreaterThan(1000)
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  await expect
    .poll(() => page.evaluate(() => window.scrollY), { timeout: 5000 })
    .toBeGreaterThan(300)
}

async function expectAtTop(page: Page) {
  await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 5000 }).toBeLessThan(8)
}

async function navigateFromHeader(page: Page, label: string, mobile: boolean) {
  if (mobile) {
    await page.getByRole('button', { name: 'Open navigation' }).click()
    const link = page
      .getByRole('dialog', { name: /mobile navigation/i })
      .getByRole('link', { name: new RegExp(`${label}|கடை`) })
    await link.evaluate((element) => (element as HTMLAnchorElement).click())
  } else {
    await page
      .getByRole('link', { name: label, exact: true })
      .first()
      .evaluate((element) => (element as HTMLAnchorElement).click())
  }
}

test.describe('navigation scroll restoration', () => {
  test('storefront links start new pages at the top', async ({ page }, testInfo) => {
    const mobile = testInfo.project.name === 'mobile'
    await page.goto('/shop')
    await scrollDown(page)
    await navigateFromHeader(page, 'New arrivals', mobile)
    await expect(page).toHaveURL(/\/new-arrivals$/)
    await expectAtTop(page)

    await page.goto('/shop')
    await scrollDown(page)
    await navigateFromHeader(page, 'Collections', mobile)
    await expect(page).toHaveURL(/\/collections$/)
    await expectAtTop(page)

    await page.goto('/shop')
    await scrollDown(page)
    await navigateFromHeader(page, 'Contact', mobile)
    await expect(page).toHaveURL(/\/contact$/)
    await expectAtTop(page)
  })

  test('product, category and collection links start at the top', async ({ page }, testInfo) => {
    const mobile = testInfo.project.name === 'mobile'
    await page.goto('/shop')
    await scrollDown(page)
    await page.locator('article a[href^="/product/"]').first().click()
    await expect(page).toHaveURL(/\/product\//)
    await expectAtTop(page)

    await page.goto('/category/living-room')
    await scrollDown(page)
    await navigateFromHeader(page, 'Shop', mobile)
    await expect(page).toHaveURL(/\/shop$/)
    await expectAtTop(page)

    await page.goto('/collections/modern-living')
    await scrollDown(page)
    await navigateFromHeader(page, 'Shop', mobile)
    await expect(page).toHaveURL(/\/shop$/)
    await expectAtTop(page)
  })

  test('back and forward restore the previous route position', async ({ page }, testInfo) => {
    const mobile = testInfo.project.name === 'mobile'
    await page.goto('/shop')
    await scrollDown(page)
    const shopPosition = await page.evaluate(() => window.scrollY)
    if (mobile) {
      await page
        .locator('nav[aria-label="Primary"] a[href="/collections"]')
        .evaluate((element) => (element as HTMLAnchorElement).click())
    } else {
      await navigateFromHeader(page, 'Collections', false)
    }
    await expect(page).toHaveURL(/\/collections$/)
    await expectAtTop(page)
    await page.goBack()
    await expect(page).toHaveURL(/\/shop$/)
    await expect
      .poll(() => page.evaluate(() => window.scrollY), { timeout: 5000 })
      .toBeGreaterThan(mobile ? 300 : shopPosition - 40)
    await page.goForward()
    await expect(page).toHaveURL(/\/collections$/)
    await expectAtTop(page)
  })

  test('filter changes and language switching preserve scroll', async ({ page }, testInfo) => {
    await page.goto('/shop')
    await scrollDown(page)
    const search =
      testInfo.project.name === 'mobile'
        ? page.getByRole('dialog', { name: 'Product filters' }).getByPlaceholder('Search furniture')
        : page.getByPlaceholder('Search furniture')
    if (testInfo.project.name === 'mobile')
      await page.getByRole('button', { name: 'Filters' }).click()
    await search.fill('Thanjavur')
    await expect(page).toHaveURL(/query=Thanjavur/)
    await expect
      .poll(() => page.evaluate(() => window.scrollY), { timeout: 5000 })
      .toBeGreaterThan(80)

    if (testInfo.project.name === 'mobile') {
      await page
        .getByRole('dialog', { name: 'Product filters' })
        .getByRole('button', { name: 'Close filters' })
        .click()
    }
    await page.getByRole('button', { name: /Tamil/ }).click()
    await expect
      .poll(() => page.evaluate(() => window.scrollY), { timeout: 5000 })
      .toBeGreaterThan(80)
  })

  test('mobile navigation starts the destination at the top', async ({ page }, testInfo) => {
    test.skip(
      testInfo.project.name !== 'mobile',
      'mobile navigation is covered by the mobile project',
    )
    await page.goto('/shop')
    await scrollDown(page)
    await page.getByRole('button', { name: 'Open navigation' }).click()
    await page
      .getByRole('dialog', { name: /mobile navigation/i })
      .getByRole('link', { name: 'Contact', exact: true })
      .click()
    await expect(page).toHaveURL(/\/contact$/)
    await expectAtTop(page)
  })

  test('sticky header stays opaque and readable over content', async ({ page }) => {
    await page.goto('/shop')
    const header = page.getByTestId('site-header')
    await expect(header).toBeVisible()
    const details = await header.evaluate((element) => {
      const style = getComputedStyle(element)
      return {
        position: style.position,
        zIndex: style.zIndex,
        backgroundColor: style.backgroundColor,
      }
    })
    expect(details.position).toBe('sticky')
    expect(Number(details.zIndex)).toBeGreaterThanOrEqual(50)
    expect(details.backgroundColor).toMatch(/250,\s*248,\s*244/)
    await page.evaluate(() => window.scrollTo(0, 900))
    await expect(header).toBeVisible()
    await expect(header.getByRole('link', { name: /Atelier House/i })).toBeVisible()
  })
})
