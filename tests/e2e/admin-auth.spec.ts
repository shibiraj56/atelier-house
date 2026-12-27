import { test, expect } from '@playwright/test'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const url = process.env.PHASE03_SUPABASE_URL
const anonKey = process.env.PHASE03_SUPABASE_ANON_KEY
const serviceRoleKey = process.env.PHASE03_SUPABASE_SERVICE_ROLE_KEY
const configured = Boolean(url && anonKey && serviceRoleKey)
const password = 'Phase03-Browser-Test-Password'
let admin: SupabaseClient
let ownerEmail = ''
let ordinaryEmail = ''
let suspendedEmail = ''
let ownerId = ''
let ordinaryId = ''
let suspendedId = ''

test.describe('local Supabase administrator authentication', () => {
  test.describe.configure({ mode: 'serial' })
  test.skip(
    !configured,
    'set PHASE03_SUPABASE_URL, PHASE03_SUPABASE_ANON_KEY and PHASE03_SUPABASE_SERVICE_ROLE_KEY',
  )
  test.beforeAll(async () => {
    admin = createClient(url!, serviceRoleKey!, {
      auth: { autoRefreshToken: false, persistSession: false },
    })
    const stamp = Date.now()
    ownerEmail = `phase03-browser-owner-${stamp}@example.test`
    ordinaryEmail = `phase03-browser-ordinary-${stamp}@example.test`
    suspendedEmail = `phase03-browser-suspended-${stamp}@example.test`
    const create = async (email: string) => {
      const { data, error } = await admin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
      })
      if (error || !data.user) throw error ?? new Error('provisioning failed')
      return data.user.id
    }
    ownerId = await create(ownerEmail)
    ordinaryId = await create(ordinaryEmail)
    suspendedId = await create(suspendedEmail)
    const { error } = await admin.from('admin_profiles').insert([
      { id: ownerId, display_name: 'Browser Owner', role: 'owner', status: 'active' },
      { id: suspendedId, display_name: 'Browser Suspended', role: 'editor', status: 'suspended' },
    ])
    if (error) throw error
  })
  test.afterAll(async () => {
    await admin.from('admin_profiles').delete().eq('id', ownerId)
    await admin.from('admin_profiles').delete().eq('id', suspendedId)
    await admin.auth.admin.deleteUser(ownerId)
    await admin.auth.admin.deleteUser(ordinaryId)
    await admin.auth.admin.deleteUser(suspendedId)
  })
  test('active owner can sign in and restore the protected session', async ({ page }, testInfo) => {
    await page.goto('/admin/login')
    await page.getByLabel('Email').fill(ownerEmail)
    await page.getByLabel('Password').fill(password)
    await expect(page.getByRole('button', { name: 'Sign in' })).toBeEnabled()
    await page.getByRole('button', { name: 'Sign in' }).click()
    await expect(page).toHaveURL(/\/admin$/)
    await expect(page.getByRole('heading', { name: /good to see you/i })).toBeVisible()
    await page.reload()
    await expect(page.getByRole('heading', { name: /good to see you/i })).toBeVisible()
    if (testInfo.project.name === 'desktop') {
      await page.getByRole('button', { name: /sign out/i }).click()
      await expect(page).toHaveURL(/\/admin\/login$/)
    }
  })
  test('authenticated non-admin is denied admin access', async ({ page }) => {
    await page.goto('/admin/login')
    await page.getByLabel('Email').fill(ordinaryEmail)
    await page.getByLabel('Password').fill(password)
    await expect(page.getByRole('button', { name: 'Sign in' })).toBeEnabled()
    await page.getByRole('button', { name: 'Sign in' }).click()
    await expect(page).toHaveURL(/\/admin$/)
    await expect(page.getByRole('heading', { name: /access denied/i })).toBeVisible()
  })
  test('suspended administrator is denied even with valid credentials', async ({ page }) => {
    await page.goto('/admin/login')
    await page.getByLabel('Email').fill(suspendedEmail)
    await page.getByLabel('Password').fill(password)
    await expect(page.getByRole('button', { name: 'Sign in' })).toBeEnabled()
    await page.getByRole('button', { name: 'Sign in' }).click()
    await expect(page).toHaveURL(/\/admin$/)
    await expect(page.getByRole('heading', { name: /access denied/i })).toBeVisible()
  })
  test('invalid credentials remain on the login screen', async ({ page }) => {
    await page.goto('/admin/login')
    await page.getByLabel('Email').fill(`missing-${Date.now()}@example.test`)
    await page.getByLabel('Password').fill('Wrong-Password-Only')
    await expect(page.getByRole('button', { name: 'Sign in' })).toBeEnabled()
    await page.getByRole('button', { name: 'Sign in' }).click()
    await expect(page.getByRole('alert')).toHaveText(/email or password was not accepted/i)
    await expect(page).toHaveURL(/\/admin\/login$/)
  })
  test('expired stored session returns to login', async ({ page }) => {
    await page.goto('/admin/login')
    await page.getByLabel('Email').fill(ownerEmail)
    await page.getByLabel('Password').fill(password)
    await expect(page.getByRole('button', { name: 'Sign in' })).toBeEnabled()
    await page.getByRole('button', { name: 'Sign in' }).click()
    await expect(page).toHaveURL(/\/admin$/)
    await page.evaluate(() => {
      const key = Object.keys(localStorage).find((item) => item.includes('-auth-token'))
      if (!key) throw new Error('Supabase session storage key not found')
      const session = JSON.parse(localStorage.getItem(key) ?? '{}')
      session.expires_at = 0
      session.refresh_token = 'expired-test-refresh-token'
      localStorage.setItem(key, JSON.stringify(session))
    })
    await page.goto('/admin')
    await expect(page).toHaveURL(/\/admin\/login$/)
  })
})
