/* eslint-disable @typescript-eslint/no-explicit-any */
import { banners, categories, collections, products } from './data'

type DemoState = {
  products: any[]
  categories: any[]
  collections: any[]
  banners: any[]
  settings: any
  staff: any[]
  audit: any[]
}

type DemoMediaRecord = {
  id: string
  blob?: Blob
  bytes?: ArrayBuffer
  mime_type: string
}

const databaseName = 'atelier-house-offline-demo'
const stateKey = 'catalogue'
let databasePromise: Promise<IDBDatabase> | undefined
let initializationPromise: Promise<void> | undefined
let memoryState: DemoState | undefined

const now = () => new Date().toISOString()
const availability = (value: string) =>
  value === 'In stock' ? 'in_stock' : value === 'Out of stock' ? 'out_of_stock' : 'made_to_order'
const contentStatus = (value: string) =>
  value === 'archived' ? 'archived' : value === 'draft' ? 'draft' : 'published'

function initialState(): DemoState {
  return {
    categories: categories.map((category, index) => ({
      id: category.slug,
      name: category.name,
      slug: category.slug,
      description: category.description,
      display_order: index,
      status: 'published',
      updated_at: now(),
    })),
    products: products.map((product, index) => ({
      id: product.id,
      category_id: product.categorySlug,
      name: product.name,
      slug: product.slug,
      sku: product.sku,
      short_description: product.description,
      description: product.description,
      regular_price: product.price,
      sale_price: product.discountPrice ?? null,
      currency: product.currency,
      price_visibility: product.priceVisibility,
      material: product.material,
      colour: product.colour,
      dimensions: product.dimensions,
      care_instructions: product.care,
      availability: availability(product.availability),
      customization_available: product.customizable,
      is_featured: product.featured,
      is_new_arrival: product.newArrival,
      status: contentStatus(product.status),
      display_order: index,
      published_at: product.status === 'published' ? now() : null,
      updated_at: now(),
    })),
    collections: collections.map((collection, index) => ({
      id: collection.id,
      name: collection.name,
      slug: collection.slug,
      description: collection.description,
      display_order: index,
      status: 'published',
      updated_at: now(),
      collection_products: collection.productSlugs.map((productId, productIndex) => ({
        product_id: productId,
        display_order: productIndex,
      })),
    })),
    banners: banners.map((banner, index) => ({
      id: banner.id,
      title: banner.title,
      subtitle: banner.subtitle,
      cta_label: banner.ctaLabel,
      cta_url: banner.ctaUrl,
      display_order: index,
      status: 'published',
      updated_at: now(),
    })),
    settings: {
      id: 'demo-settings',
      brand_name: 'Atelier House',
      brand_tagline: 'Furniture with a sense of place.',
      email_address: 'hello@atelier-house.demo',
      business_phone: '',
      business_address: '',
      opening_hours: '',
      seo_title: 'Atelier House | Premium Tamil Nadu Furniture',
      seo_description: 'A local demo catalogue for Atelier House furniture.',
      business_description: '',
      contact_email: 'hello@atelier-house.demo',
      contact_phone: '',
      whatsapp_number: '',
      whatsapp_available: false,
      default_enquiry_message: '',
      google_maps_url: '',
      instagram_url: '',
      facebook_url: '',
      website_url: '',
      is_public: true,
    },
    staff: [
      {
        id: 'demo-owner',
        display_name: 'Offline Demo Owner',
        role: 'owner',
        status: 'active',
        created_at: now(),
        updated_at: now(),
      },
    ],
    audit: [],
  }
}

function openDatabase() {
  if (typeof indexedDB === 'undefined') {
    return Promise.reject(new Error('IndexedDB is unavailable outside a browser.'))
  }
  if (databasePromise) return databasePromise
  databasePromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(databaseName, 1)
    request.onupgradeneeded = () => {
      request.result.createObjectStore('state')
      request.result.createObjectStore('media', { keyPath: 'id' })
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error ?? new Error('Offline demo storage unavailable.'))
  })
  return databasePromise
}

export async function getDemoState() {
  if (typeof indexedDB === 'undefined') return memoryState ?? (memoryState = initialState())
  if (!initializationPromise) {
    initializationPromise = (async () => {
      const database = await openDatabase()
      const current = await new Promise<DemoState | undefined>((resolve, reject) => {
        const request = database.transaction('state', 'readonly').objectStore('state').get(stateKey)
        request.onsuccess = () => resolve(request.result as DemoState | undefined)
        request.onerror = () => reject(request.error)
      })
      if (current?.products?.length && current?.categories?.length) return
      const seeded = initialState()
      await new Promise<void>((resolve, reject) => {
        const request = database
          .transaction('state', 'readwrite')
          .objectStore('state')
          .put(seeded, stateKey)
        request.onsuccess = () => resolve()
        request.onerror = () => reject(request.error)
      })
    })()
  }
  await initializationPromise
  const database = await openDatabase()
  return new Promise<DemoState>((resolve, reject) => {
    const request = database.transaction('state', 'readonly').objectStore('state').get(stateKey)
    request.onsuccess = () => resolve((request.result as DemoState | undefined) ?? initialState())
    request.onerror = () => reject(request.error)
  })
}

export async function getDemoMediaBlob(mediaId: string) {
  const database = await openDatabase()
  const record = await new Promise<DemoMediaRecord | undefined>((resolve, reject) => {
    const request = database.transaction('media', 'readonly').objectStore('media').get(mediaId)
    request.onsuccess = () => resolve(request.result as DemoMediaRecord | undefined)
    request.onerror = () => reject(request.error)
  })
  return (
    record?.blob ?? (record?.bytes ? new Blob([record.bytes], { type: record.mime_type }) : null)
  )
}

export async function getDemoMediaObjectUrl(mediaId: string) {
  const blob = await getDemoMediaBlob(mediaId)
  return blob ? URL.createObjectURL(blob) : null
}
