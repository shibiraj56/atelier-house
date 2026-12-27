import { test, expect, type Page } from '@playwright/test'

const categories = [
  'living-room',
  'bedroom',
  'dining-room',
  'office-furniture',
  'storage-furniture',
  'outdoor-furniture',
  'wardrobes',
  'tv-units',
  'pooja-furniture',
  'oonjal-swings',
  'dressing-tables',
  'coffee-side-tables',
]
const collections = [
  'modern-living',
  'natural-comfort',
  'timeless-elegance',
  'timeless-teak',
  'signature-living',
  'family-dining',
  'compact-living',
  'sacred-spaces',
  'work-study',
  'outdoor-retreat',
]

async function expectRenderedImages(page: Page) {
  await page.waitForSelector('img', { state: 'attached' })
  const images = page.locator('img')
  for (let index = 0; index < (await images.count()); index += 1) {
    const image = images.nth(index)
    await image.scrollIntoViewIfNeeded()
    try {
      await expect
        .poll(() => image.evaluate((element) => element.complete && element.naturalWidth > 0), {
          timeout: 15000,
        })
        .toBe(true)
    } catch (error) {
      console.log('Unloaded storefront image', index, await image.getAttribute('src'))
      throw error
    }
  }
  const result = await page.locator('img').evaluateAll((images) =>
    images.map((image) => ({
      src: image.currentSrc || image.src,
      naturalWidth: image.naturalWidth,
      naturalHeight: image.naturalHeight,
      visible: Boolean(image.getBoundingClientRect().width && image.getBoundingClientRect().height),
      fallback: image.parentElement?.classList.contains('image-fallback') ?? false,
    })),
  )
  expect(result.length).toBeGreaterThan(0)
  expect(result.every((image) => image.naturalWidth > 0 && image.naturalHeight > 0)).toBe(true)
  expect(result.every((image) => image.visible)).toBe(true)
  expect(result.every((image) => !image.fallback)).toBe(true)
}

test.describe('demo storefront image rendering', () => {
  test.describe.configure({ timeout: 180000 })
  test('renders all product pages through shop pagination', async ({ page }) => {
    for (let pageNumber = 1; pageNumber <= 9; pageNumber += 1) {
      await page.goto(`/shop?page=${pageNumber}`)
      await expectRenderedImages(page)
      await expect(page.locator('article.group')).toHaveCount(pageNumber === 9 ? 4 : 12)
    }
  })

  test('renders homepage, banners, categories, collections and lifestyle gallery', async ({
    page,
  }) => {
    await page.goto('/')
    await expectRenderedImages(page)
    await expect(page.getByRole('region', { name: 'Homepage banners' }).locator('img')).toHaveCount(
      3,
    )
    await page.goto('/gallery')
    await expectRenderedImages(page)
    for (const slug of categories) {
      await page.goto(`/category/${slug}`)
      await expectRenderedImages(page)
    }
    for (const slug of collections) {
      await page.goto(`/collections/${slug}`)
      await expectRenderedImages(page)
    }
  })

  test('renders the product detail gallery and responsive image sources', async ({ page }) => {
    await page.goto('/product/marlow-sofa')
    await expectRenderedImages(page)
    const sources = await page
      .locator('img')
      .evaluateAll((images) =>
        images.map((image) => ({ src: image.currentSrc, srcSet: image.srcset })),
      )
    expect(sources.some((image) => image.srcSet.includes('1600w'))).toBe(true)
    expect(
      sources.every((image) => image.src.startsWith('/images/') || image.src.startsWith('http')),
    ).toBe(true)
  })

  test('captures six-width visual evidence in English and Tamil', async ({ page }, testInfo) => {
    test.skip(
      testInfo.project.name !== 'desktop',
      'Six-width full-page capture runs in desktop Chromium; mobile image rendering is validated separately.',
    )
    const pages = [
      ['home', '/'],
      ['shop', '/shop'],
      ['category', '/category/living-room'],
      ['collection', '/collections/modern-living'],
      ['product', '/product/marlow-sofa'],
      ['gallery', '/gallery'],
    ] as const
    for (const width of [320, 375, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 1000 })
      for (const [name, route] of pages) {
        await page.goto(route)
        await expectRenderedImages(page)
        await page.screenshot({
          path: `tests/evidence/rendering-${name}-${width}.png`,
          fullPage: testInfo.project.name === 'desktop' && width >= 768,
        })
      }
    }
    await page.goto('/')
    await page.evaluate(() => localStorage.setItem('atelier-language', 'ta'))
    await page.reload()
    await expect(page.locator('html')).toHaveAttribute('lang', 'ta')
    await expectRenderedImages(page)
    await page.screenshot({ path: 'tests/evidence/rendering-home-tamil-1440.png', fullPage: true })
  })
})
