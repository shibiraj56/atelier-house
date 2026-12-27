import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('homepage renders and passes automated accessibility checks', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /spaces shaped by living/i })).toBeVisible()
  await page.waitForTimeout(900)
  const results = await new AxeBuilder({ page }).analyze()
  expect(results.violations).toEqual([])
})

test('desktop navigation reaches collections', async ({ page }, testInfo) => {
  await page.goto('/')
  if (testInfo.project.name === 'mobile') {
    await page.getByRole('button', { name: 'Open navigation' }).click()
  }
  await page.getByRole('link', { name: 'Collections', exact: true }).first().click()
  await expect(page).toHaveURL(/\/collections$/)
  await expect(page.getByRole('heading', { name: /lifestyle collections/i })).toBeVisible()
})

test('mobile navigation opens and closes accessibly', async ({ page }, testInfo) => {
  test.skip(
    testInfo.project.name !== 'mobile',
    'mobile navigation is covered by the mobile project',
  )
  await page.goto('/')
  await page.getByRole('button', { name: 'Open navigation' }).click()
  await expect(page.getByRole('dialog', { name: /mobile navigation/i })).toBeVisible()
  await page.getByRole('button', { name: 'Close navigation' }).click()
  await expect(page.getByRole('dialog', { name: /mobile navigation/i })).toHaveCount(0)
})

test('shop search, filters and sorting work', async ({ page }, testInfo) => {
  await page.goto('/shop')
  if (testInfo.project.name === 'mobile') {
    await page.getByRole('button', { name: 'Filters' }).click()
    const filterDialog = page.getByRole('dialog', { name: 'Product filters' })
    await expect(filterDialog).toBeVisible()
    await filterDialog.getByPlaceholder('Search furniture').fill('Thanjavur')
    await expect(page.getByRole('heading', { name: 'Thanjavur Wooden Sofa Set' })).toBeVisible()
    await filterDialog.getByPlaceholder('Search furniture').fill('')
    await filterDialog.getByLabel('Sort by').selectOption('price-high')
  } else {
    await page.getByPlaceholder('Search furniture').fill('Thanjavur')
    await expect(page.getByRole('heading', { name: 'Thanjavur Wooden Sofa Set' })).toBeVisible()
    await page.getByPlaceholder('Search furniture').fill('')
    await page.getByLabel('Sort by').selectOption('price-high')
  }
  await expect(page.getByText('100 pieces')).toBeVisible()
})

test('product detail, gallery and contact validation work', async ({ page }) => {
  await page.goto('/product/marlow-sofa')
  await expect(page.getByRole('heading', { name: 'Thanjavur Wooden Sofa Set' })).toBeVisible()
  await page.getByRole('button', { name: /enlarge product image/i }).click()
  await expect(page.getByRole('dialog', { name: /image viewer/i })).toBeVisible()
  await page.keyboard.press('Escape')
  await page.goto('/contact')
  await page.getByRole('button', { name: /preview enquiry/i }).click()
  await expect(page.getByText(/please enter your name/i)).toBeVisible()
})

test('unknown route and admin foundation remain safe', async ({ page }) => {
  await page.goto('/missing-room')
  await expect(page.getByRole('heading', { name: /that room is empty/i })).toBeVisible()
  await page.goto('/admin')
  await expect(
    page.getByRole('heading', { name: /access denied|quieter way to manage/i }),
  ).toBeVisible()
  await page.goto('/admin/login')
  await expect(page.getByText(/demo credentials/i)).toBeVisible()
})

test('responsive pages do not overflow and save evidence screenshots', async ({
  page,
}, testInfo) => {
  if (testInfo.project.name === 'desktop') {
    for (const width of [320, 375, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/')
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      )
      expect(overflow, `homepage overflows at ${width}px`).toBe(false)
    }
  }
  const pages = [
    ['home', '/'],
    ['shop', '/shop'],
    ['product', '/product/marlow-sofa'],
    ['collection', '/collections/modern-living'],
  ]
  for (const [name, path] of pages) {
    await page.goto(path)
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    )
    expect(overflow, `${path} overflows horizontally`).toBe(false)
    await page.screenshot({
      path: `tests/evidence/${name}-${testInfo.project.name}.png`,
    })
  }
})
