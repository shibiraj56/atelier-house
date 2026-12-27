import { test, expect } from '@playwright/test'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import AxeBuilder from '@axe-core/playwright'

const url = process.env.PHASE03_SUPABASE_URL
const anon = process.env.PHASE03_SUPABASE_ANON_KEY
const service = process.env.PHASE03_SUPABASE_SERVICE_ROLE_KEY
const configured = Boolean(url && anon && service)
const password = 'Phase0521-Evidence-Password'
let admin: SupabaseClient
let email = ''
let userId = ''

const routes = [
  ['dashboard', '/admin'],
  ['products', '/admin/products'],
  ['product-create', '/admin/products/new'],
  ['categories', '/admin/categories'],
  ['collections', '/admin/collections'],
  ['banners', '/admin/banners'],
  ['settings', '/admin/settings'],
  ['staff', '/admin/staff'],
  ['audit', '/admin/audit'],
  ['profile', '/admin/profile'],
]

test.describe('Phase 05.2.1 responsive and accessibility evidence', () => {
  test.skip(!configured, 'local Supabase credentials are required')
  test.describe.configure({ mode: 'serial' })

  test.beforeAll(async () => {
    admin = createClient(url!, service!, {
      auth: { autoRefreshToken: false, persistSession: false },
    })
    email = `phase0521-evidence-${Date.now()}@example.test`
    const created = await admin.auth.admin.createUser({ email, password, email_confirm: true })
    if (created.error || !created.data.user)
      throw created.error ?? new Error('user creation failed')
    userId = created.data.user.id
    const profile = await admin.from('admin_profiles').insert({
      id: userId,
      display_name: 'Phase 05.2.1 Evidence',
      role: 'owner',
      status: 'active',
    })
    if (profile.error) throw profile.error
  })

  test.afterAll(async () => {
    if (userId) {
      await admin.from('admin_profiles').delete().eq('id', userId)
      await admin.auth.admin.deleteUser(userId)
    }
  })

  test('captures six-width admin evidence and representative accessibility checks', async ({
    page,
  }) => {
    await page.goto('/admin/login')
    await page.getByLabel('Email').fill(email)
    await page.getByLabel('Password').fill(password)
    await page.getByRole('button', { name: 'Sign in' }).click()
    await expect(page).toHaveURL(/\/admin$/)

    for (const width of [320, 375, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 1000 })
      for (const [name, route] of routes) {
        await page.goto(route)
        await expect(page.locator('body')).toBeVisible()
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
        )
        expect(overflow, `${route} overflows at ${width}px`).toBe(false)
        await page.screenshot({
          path: `tests/evidence/phase0521-${name}-${width}.png`,
          fullPage: true,
        })
        if (width === 320 || width === 1440) {
          const results = await new AxeBuilder({ page }).analyze()
          expect(results.violations, `${route} has accessibility violations`).toEqual([])
        }
      }
    }
  })
})
