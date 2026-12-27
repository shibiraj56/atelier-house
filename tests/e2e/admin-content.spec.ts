import { test, expect, type Page } from '@playwright/test'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = process.env.PHASE03_SUPABASE_URL
const anon = process.env.PHASE03_SUPABASE_ANON_KEY
const service = process.env.PHASE03_SUPABASE_SERVICE_ROLE_KEY
const configured = Boolean(url && anon && service)
const password = 'Phase051-Browser-Test-Password'
let admin: SupabaseClient
let email = ''
let userId = ''
let categoryId = ''
let productId = ''
let fixtureProductId = ''
const createdProductIds: string[] = []
let collectionId = ''
let bannerId = ''

async function login(page: Page) {
  await page.goto('/admin/login')
  await page.getByLabel('Email').fill(email)
  await page.getByLabel('Password').fill(password)
  await page.getByRole('button', { name: 'Sign in' }).click()
  await expect(page).toHaveURL(/\/admin$/)
  await expect(page.getByRole('heading', { name: /good to see you/i })).toBeVisible()
}

test.describe('Phase 05.1 admin content workflows', () => {
  test.skip(!configured, 'local Supabase credentials are required')
  test.describe.configure({ mode: 'serial' })
  test.beforeAll(async () => {
    admin = createClient(url!, service!, {
      auth: { autoRefreshToken: false, persistSession: false },
    })
    const stamp = Date.now()
    email = `phase051-owner-${stamp}@example.test`
    const created = await admin.auth.admin.createUser({ email, password, email_confirm: true })
    if (created.error || !created.data.user)
      throw created.error ?? new Error('owner creation failed')
    userId = created.data.user.id
    if (
      (
        await admin
          .from('admin_profiles')
          .insert({ id: userId, display_name: 'Phase 05.1 Owner', role: 'owner', status: 'active' })
      ).error
    )
      throw new Error('profile creation failed')
    const category = await admin
      .from('categories')
      .select('id')
      .eq('status', 'published')
      .limit(1)
      .single()
    categoryId = category.data!.id
    const fixture = await admin
      .from('products')
      .insert({
        category_id: categoryId,
        name: 'Thanjavur Wooden Sofa Set',
        slug: `phase051-fixture-${stamp}`,
        sku: `P051-FIXTURE-${stamp}`,
        short_description: 'Temporary browser acceptance fixture.',
        description: 'Temporary browser acceptance fixture.',
        regular_price: 100000,
        currency: 'INR',
        material: 'Teak',
        colour: 'Natural',
        dimensions: '200cm',
        care_instructions: 'Temporary fixture.',
        availability: 'made_to_order',
        status: 'published',
        published_at: new Date().toISOString(),
      })
      .select('id')
      .single()
    if (fixture.error || !fixture.data) throw fixture.error ?? new Error('fixture creation failed')
    fixtureProductId = fixture.data.id
  })
  test.afterAll(async () => {
    if (bannerId) await admin.from('homepage_banners').delete().eq('id', bannerId)
    if (collectionId) {
      await admin.from('collection_products').delete().eq('collection_id', collectionId)
      await admin.from('collections').delete().eq('id', collectionId)
    }
    if (fixtureProductId) await admin.from('products').delete().eq('id', fixtureProductId)
    for (const id of createdProductIds) await admin.from('products').delete().eq('id', id)
    await admin.from('products').delete().ilike('name', 'Phase 05.1 Chair%')
    await admin.from('collections').delete().eq('name', 'Phase 05.1 Collection')
    await admin.from('homepage_banners').delete().eq('title', 'Phase 05.1 Banner')
    if (userId) {
      await admin.from('admin_profiles').delete().eq('id', userId)
      await admin.auth.admin.deleteUser(userId)
    }
  })
  test('owner sees database-backed dashboard and mobile navigation', async ({ page }, info) => {
    await login(page)
    await expect(page.getByRole('heading', { name: /good to see you/i })).toBeVisible()
    await expect(page.getByText('Total products')).toBeVisible()
    await page.screenshot({
      path: `tests/evidence/admin-dashboard-${info.project.name}.png`,
      fullPage: true,
    })
    if (info.project.name === 'mobile') {
      await page.getByRole('button', { name: /open admin navigation/i }).click()
      await expect(page.getByRole('navigation', { name: /admin navigation/i })).toBeVisible()
    }
  })
  test('creates a draft product and preserves the database row', async ({ page }) => {
    await login(page)
    await page.goto('/admin/products/new')
    await page.getByLabel('Product name').fill(`Phase 05.1 Chair ${Date.now()}`)
    await page.getByLabel('SKU').fill(`P051-${Date.now()}`)
    await page.getByLabel('Category').selectOption(categoryId)
    await page.getByLabel('Description', { exact: true }).fill('Synthetic acceptance fixture.')
    await page.getByRole('button', { name: /save changes/i }).click()
    await expect(page).toHaveURL(/\/admin\/products$/)
    const row = await admin
      .from('products')
      .select('id,name,status')
      .ilike('name', 'Phase 05.1 Chair%')
      .limit(1)
      .single()
    expect(row.error).toBeNull()
    productId = row.data!.id
    createdProductIds.push(productId)
    expect(row.data!.status).toBe('draft')
  })
  test('creates collection membership through the transactional path', async ({ page }) => {
    await login(page)
    await page.goto('/admin/collections')
    await page.getByRole('button', { name: /new collection/i }).click()
    await page.getByLabel('Name').fill('Phase 05.1 Collection')
    await page.getByLabel('Slug').fill(`phase-051-${Date.now()}`)
    await page.getByLabel('Description').fill('Synthetic collection fixture.')
    await page
      .locator('label')
      .filter({ hasText: 'Thanjavur Wooden Sofa Set' })
      .getByRole('checkbox')
      .first()
      .check()
    await page.getByRole('button', { name: /save collection/i }).click()
    await expect(page.getByText('Phase 05.1 Collection')).toBeVisible()
    const row = await admin
      .from('collections')
      .select('id')
      .eq('name', 'Phase 05.1 Collection')
      .single()
    expect(row.error).toBeNull()
    collectionId = row.data!.id
    const membership = await admin
      .from('collection_products')
      .select('product_id')
      .eq('collection_id', collectionId)
    expect(membership.error).toBeNull()
    expect(membership.data?.length).toBeGreaterThan(0)
  })
  test('creates a scheduled banner with safe CTA validation', async ({ page }) => {
    page.on('pageerror', (error) => console.log('banner page error', error.message))
    await login(page)
    await page.goto('/admin/banners')
    await page.getByRole('button', { name: /new banner/i }).click()
    await page.getByLabel('Title', { exact: true }).fill('Phase 05.1 Banner')
    await page.getByLabel('Subtitle').fill('Synthetic banner fixture.')
    await page.getByLabel('CTA label').fill('Shop now')
    await page.getByLabel('CTA destination').fill('/shop')
    await page.getByRole('button', { name: /save banner/i }).click()
    await expect(
      page.getByRole('article').getByRole('heading', { name: 'Phase 05.1 Banner' }).first(),
    ).toBeVisible()
    const row = await admin
      .from('homepage_banners')
      .select('id,cta_url')
      .eq('title', 'Phase 05.1 Banner')
      .order('created_at', { ascending: false })
      .limit(1)
      .single()
    expect(row.error).toBeNull()
    bannerId = row.data!.id
    expect(row.data!.cta_url).toBe('/shop')
  })
  test('updates public settings only through the owner session', async ({ page }) => {
    await login(page)
    await page.goto('/admin/settings')
    const field = page.getByLabel('Brand name')
    const before = await field.inputValue()
    await field.fill(`${before} Phase051`)
    await page.getByRole('button', { name: /save settings/i }).click()
    await expect(page.getByText(/settings saved/i)).toBeVisible()
    const settings = await admin.from('site_settings').select('brand_name').single()
    expect(settings.data?.brand_name).toContain('Phase051')
    await admin
      .from('site_settings')
      .update({ brand_name: before })
      .eq('id', (await admin.from('site_settings').select('id').single()).data!.id)
  })
})
