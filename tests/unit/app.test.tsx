import '@testing-library/jest-dom/vitest'
import React from 'react'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { HomePage } from '@/pages/storefront/home-page'
import { categories, collections, products } from '@/features/catalog/data'
import { filterProducts } from '@/features/catalog/selectors'
import { demoCatalogRepository } from '@/features/catalog/demo-repository'
import { getCatalogSource } from '@/features/catalog/source'
import { isSupabaseConfigured } from '@/config/env'
import { loginSchema } from '@/features/auth/login-schema'
import { formatPrice } from '@/lib/format'
import { describe, expect, it } from 'vitest'
describe('foundation storefront', () => {
  it('renders the homepage hero', () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>,
    )
    expect(screen.getByRole('heading', { name: /spaces shaped by living/i })).toBeInTheDocument()
  })
  it('keeps the illustrative catalogue structurally valid', () => {
    expect(products).toHaveLength(100)
    expect(categories).toHaveLength(12)
    expect(collections).toHaveLength(10)
    expect(new Set(products.map((product) => product.slug)).size).toBe(100)
    expect(new Set(products.map((product) => product.sku)).size).toBe(100)
    expect(products.filter((product) => product.featured)).toHaveLength(12)
    expect(products.filter((product) => product.newArrival)).toHaveLength(12)
    expect(products.every((product) => product.status === 'published')).toBe(true)
  })
  it('searches, filters and sorts local products', () => {
    expect(filterProducts(products, { query: 'bharat' })).toHaveLength(1)
    expect(filterProducts(products, { category: 'bedroom' })).toHaveLength(12)
    const sorted = filterProducts(products, { sort: 'price-high' })
    expect(sorted[0].price).toBeGreaterThanOrEqual(sorted.at(-1)!.price)
  })
  it('keeps missing Supabase configuration fail-closed in demo mode', () => {
    expect(isSupabaseConfigured).toBe(false)
    expect(getCatalogSource()).toBe('demo')
  })
  it('repository exposes only published products and null for invalid products', async () => {
    const visible = await demoCatalogRepository.listProducts()
    expect(visible.items).toHaveLength(12)
    expect(visible.items.every((product) => product.status === 'published')).toBe(true)
    await expect(demoCatalogRepository.getProduct('not-a-real-product')).resolves.toBeNull()
  })
  it('validates administrator credentials and formats prices', () => {
    expect(
      loginSchema.safeParse({ email: 'admin@example.test', password: 'long-enough' }).success,
    ).toBe(true)
    expect(loginSchema.safeParse({ email: 'invalid', password: 'short' }).success).toBe(false)
    expect(formatPrice(128000)).toBe('₹1,28,000')
  })
})
