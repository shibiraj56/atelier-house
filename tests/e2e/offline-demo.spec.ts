import { expect, test } from '@playwright/test'
import path from 'node:path'
import fs from 'node:fs/promises'

test.describe('offline demo mode', () => {
  test('renders without Supabase requests and signs into the demo admin', async ({ page }) => {
    const supabaseRequests: string[] = []
    page.on('request', (request) => {
      if (/supabase|54321/i.test(request.url()) && !request.url().startsWith('http://127.0.0.1')) {
        supabaseRequests.push(request.url())
      }
    })

    await page.goto('/')
    await expect(page.getByRole('heading', { name: /spaces shaped by living/i })).toBeVisible({
      timeout: 15000,
    })
    await page.goto('/admin/login')
    await page.getByLabel('Email').fill('demo@atelier-house.local')
    await page.getByLabel('Password').fill('demo-mode')
    await page.getByRole('button', { name: /sign in/i }).click()
    await expect(page).toHaveURL(/\/admin$/)
    await expect(
      page.getByRole('heading', { name: /good to see you, offline demo owner/i }),
    ).toBeVisible()
    expect(supabaseRequests).toEqual([])
  })

  test('persists local settings and supports a JSON demo backup', async ({ page, context }) => {
    await page.goto('/admin/login')
    await page.getByLabel('Email').fill('demo@atelier-house.local')
    await page.getByLabel('Password').fill('demo-mode')
    await page.getByRole('button', { name: /sign in/i }).click()
    await expect(page).toHaveURL(/\/admin$/)
    await expect(
      page.getByRole('heading', { name: /good to see you, offline demo owner/i }),
    ).toBeVisible()
    await page.goto('/admin/settings')
    await page.getByLabel('Tagline').fill('Local demo showroom')
    await page.getByRole('button', { name: /save settings/i }).click()
    await expect(page.getByText(/settings saved/i)).toBeVisible()
    await page.reload()
    await expect(page.getByLabel('Tagline')).toHaveValue('Local demo showroom')

    await page.getByRole('button', { name: /export demo data/i }).click()
    await expect(page.getByText(/demo data backup downloaded/i)).toBeVisible()
    await context.clearCookies()
  })

  test('uploads and associates a local photograph with a product', async ({ page }, testInfo) => {
    await page.goto('/admin/login')
    await page.getByLabel('Email').fill('demo@atelier-house.local')
    await page.getByLabel('Password').fill('demo-mode')
    await page.getByRole('button', { name: /sign in/i }).click()
    await expect(page).toHaveURL(/\/admin$/)
    await page.goto('/admin/products')
    await page.getByRole('link', { name: 'Edit' }).first().click()
    await expect(page.getByRole('heading', { name: /refine this piece/i })).toBeVisible({
      timeout: 15000,
    })
    await page
      .locator('input[type="file"]')
      .setInputFiles(
        path.resolve(
          'public/images/furniture/products/AH-BHARAT-WOODEN-THREE-SEATER-primary-1440.webp',
        ),
      )
    await expect(
      page.getByText('AH-BHARAT-WOODEN-THREE-SEATER-primary-1440.webp', { exact: true }),
    ).toHaveCount(1, { timeout: 15000 })
    await page
      .getByRole('button', { name: /primary selected|make primary/i })
      .first()
      .click()
    await expect(page.getByRole('button', { name: 'Primary selected' })).toBeVisible()
    await page.getByRole('button', { name: /save changes/i }).click()
    await page.waitForTimeout(1000)
    const savedPrimary = await page.evaluate(
      async () =>
        new Promise((resolve) => {
          const request = indexedDB.open('atelier-house-offline-demo')
          request.onsuccess = () => {
            const get = request.result.transaction('state').objectStore('state').get('catalogue')
            get.onsuccess = () =>
              resolve(
                get.result.products.find(
                  (item: { id: string; demo_primary_media_id?: string }) =>
                    item.demo_primary_media_id,
                )?.demo_primary_media_id ?? null,
              )
          }
        }),
    )
    expect(savedPrimary).toBeTruthy()
    await expect(page).toHaveURL(/\/admin\/products$/)

    await page.goto('/admin/settings')
    const download = page.waitForEvent('download')
    await page.getByRole('button', { name: /complete ZIP backup/i }).click()
    const backup = await download
    expect(backup.suggestedFilename()).toBe('atelier-house-demo-backup.zip')
    if (testInfo.project.name === 'desktop') {
      const backupPath = await backup.path()
      if (!backupPath) throw new Error('The ZIP backup download has no local path.')
      page.on('dialog', async (dialog) => dialog.accept())
      await page.locator('input[accept=".zip,application/zip"]').setInputFiles({
        name: 'atelier-house-demo-backup.zip',
        mimeType: 'application/zip',
        buffer: await fs.readFile(backupPath),
      })
      await expect(page).toHaveURL(/\/admin\/settings/)
    }
  })
})
