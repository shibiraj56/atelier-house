import { expect, test } from '@playwright/test'

test('product enquiry stays local, protects demo links and exposes safe metadata', async ({
  page,
}) => {
  const supabaseRequests: string[] = []
  page.on('request', (request) => {
    if (/supabase|54321/i.test(request.url()) && !request.url().startsWith('http://127.0.0.1'))
      supabaseRequests.push(request.url())
  })
  await page.goto('/product/marlow-sofa')
  await expect(page.getByRole('heading', { name: 'Thanjavur Wooden Sofa Set' })).toBeVisible()
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0)
  await page.getByLabel('Your message').fill('Please share finish options.')
  await page.getByRole('button', { name: /copy preview/i }).click()
  await expect(page.getByText(/whatsapp is not configured/i)).toBeVisible()
  expect(supabaseRequests).toEqual([])
})

test('contact enquiry can be previewed and edited without sending', async ({ page }) => {
  await page.goto('/contact')
  await page.getByLabel('Name').fill('Ananya')
  await page.getByLabel('Email').fill('ananya@example.com')
  await page.getByLabel('How can we help?').fill('I would like to learn about delivery options.')
  await page.getByRole('button', { name: /preview enquiry/i }).click()
  await expect(page.getByText(/your enquiry is ready for review/i)).toBeVisible()
  await expect(page.getByLabel('Message preview')).toHaveValue(/delivery options/)
  await page.getByLabel('Message preview').fill('தமிழில் மேலும் தகவல் தெரிவிக்கவும்.')
  await expect(page.getByLabel('Message preview')).toHaveValue(/தமிழில்/)
})

test('demo contact settings validate and persist a WhatsApp configuration', async ({ page }) => {
  await page.goto('/admin/login')
  await page.getByLabel('Email').fill('demo@atelier-house.local')
  await page.getByLabel('Password').fill('demo-mode')
  await page.getByRole('button', { name: /sign in/i }).click()
  await page.goto('/admin/settings')
  await page.getByLabel('WhatsApp number (international format)').fill('+91 98765 43210')
  await page.getByLabel('Enable WhatsApp enquiry actions').check()
  await page.getByRole('button', { name: /save settings/i }).click()
  await expect(page.getByText(/settings saved/i)).toBeVisible()
  await page.reload()
  await expect(page.getByLabel('WhatsApp number (international format)')).toHaveValue(
    '+91 98765 43210',
  )
  await expect(page.getByLabel('Enable WhatsApp enquiry actions')).toBeChecked()
})
