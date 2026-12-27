/* eslint-disable @typescript-eslint/no-explicit-any */
import { banners, categories, collections, products } from '@/features/catalog/data'
import imageCompression from 'browser-image-compression'
import type { Database } from '@/lib/supabase/database.types'

type ProductInput = Database['public']['Tables']['products']['Insert']
type CategoryInput = Database['public']['Tables']['categories']['Insert']
type DemoState = {
  products: any[]
  categories: any[]
  collections: any[]
  banners: any[]
  settings: any
  staff: any[]
  audit: any[]
}

const databaseName = 'atelier-house-offline-demo'
const stateKey = 'catalogue'
let databasePromise: Promise<IDBDatabase> | undefined
let memoryState: DemoState | undefined

const id = () => globalThis.crypto?.randomUUID?.() ?? `demo-${Date.now()}-${Math.random()}`
const now = () => new Date().toISOString()
const availability = (value: string) =>
  value === 'In stock' ? 'in_stock' : value === 'Out of stock' ? 'out_of_stock' : 'made_to_order'
const contentStatus = (value: string) =>
  value === 'archived' ? 'archived' : value === 'draft' ? 'draft' : 'published'

function initialState(): DemoState {
  const categoryRows = categories.map((category, index) => ({
    id: category.slug,
    name: category.name,
    slug: category.slug,
    description: category.description,
    display_order: index,
    status: 'published',
    updated_at: now(),
  }))
  return {
    categories: categoryRows,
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
      categories: { name: product.categoryName },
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
      starts_at: null,
      ends_at: null,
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

async function readState() {
  if (typeof indexedDB === 'undefined') return memoryState ?? initialState()
  const database = await openDatabase()
  return new Promise<DemoState>((resolve, reject) => {
    const request = database.transaction('state', 'readonly').objectStore('state').get(stateKey)
    request.onsuccess = () => resolve((request.result as DemoState | undefined) ?? initialState())
    request.onerror = () => reject(request.error)
  })
}

async function writeState(state: DemoState) {
  if (typeof indexedDB === 'undefined') {
    memoryState = state
    return
  }
  const database = await openDatabase()
  return new Promise<void>((resolve, reject) => {
    const request = database
      .transaction('state', 'readwrite')
      .objectStore('state')
      .put(state, stateKey)
    request.onsuccess = () => resolve()
    request.onerror = () => reject(request.error)
  })
}

type DemoMediaRecord = {
  id: string
  blob?: Blob
  bytes?: ArrayBuffer
  original_filename: string
  file_size_bytes: number
  mime_type: string
  alt_text: string
  status: 'active'
  created_at: string
  width: number
  height: number
}

async function readMediaRecords() {
  if (typeof indexedDB === 'undefined') return []
  const database = await openDatabase()
  return new Promise<DemoMediaRecord[]>((resolve, reject) => {
    const request = database.transaction('media', 'readonly').objectStore('media').getAll()
    request.onsuccess = () => resolve((request.result as DemoMediaRecord[]) ?? [])
    request.onerror = () => reject(request.error)
  })
}
const recordBlob = (record: DemoMediaRecord) =>
  record.blob ?? (record.bytes ? new Blob([record.bytes], { type: record.mime_type }) : null)

async function state() {
  const current = await readState()
  if (!current.products?.length || !current.categories?.length) {
    const seeded = initialState()
    await writeState(seeded)
    return seeded
  }
  return current
}

export async function getDemoState() {
  return state()
}

export async function exportDemoBackup() {
  return JSON.stringify({ version: 1, exportedAt: now(), state: await state() }, null, 2)
}

export async function importDemoBackup(payload: unknown) {
  if (!payload || typeof payload !== 'object') throw new Error('The demo backup is not valid JSON.')
  const candidate = payload as { version?: unknown; state?: Partial<DemoState> }
  if (candidate.version !== 1 || !candidate.state) {
    throw new Error('Unsupported demo backup format.')
  }
  const imported = candidate.state
  if (!Array.isArray(imported.products) || !Array.isArray(imported.categories)) {
    throw new Error('The demo backup is missing catalogue records.')
  }
  const current = initialState()
  await writeState({
    ...current,
    ...imported,
    collections: Array.isArray(imported.collections) ? imported.collections : current.collections,
    banners: Array.isArray(imported.banners) ? imported.banners : current.banners,
    staff: current.staff,
    audit: Array.isArray(imported.audit) ? imported.audit : [],
  } as DemoState)
}

export async function resetDemoData() {
  await writeState(initialState())
}

async function mutate<T>(callback: (current: DemoState) => T | Promise<T>) {
  const current = await state()
  const result = await callback(current)
  await writeState(current)
  return result
}

function audit(
  current: DemoState,
  actorId: string,
  action: string,
  entityType: string,
  entityId: string | null,
) {
  current.audit.unshift({
    id: id(),
    actor_id: actorId,
    action,
    entity_type: entityType,
    entity_id: entityId,
    created_at: now(),
  })
}

export async function dashboardData() {
  const current = await state()
  return {
    counts: {
      total: current.products.length,
      published: current.products.filter((item) => item.status === 'published').length,
      draft: current.products.filter((item) => item.status === 'draft').length,
      archived: current.products.filter((item) => item.status === 'archived').length,
      inStock: current.products.filter((item) => item.availability === 'in_stock').length,
      outOfStock: current.products.filter((item) => item.availability === 'out_of_stock').length,
      madeToOrder: current.products.filter((item) => item.availability === 'made_to_order').length,
      categories: current.categories.length,
      collections: current.collections.length,
      banners: current.banners.filter((item) => item.status === 'published').length,
    },
    recent: current.products.slice(0, 5),
    activity: current.audit.slice(0, 8),
  }
}

export async function listProducts(filters: any = {}) {
  const current = await state()
  const page = Math.max(1, filters.page ?? 1)
  const pageSize = Math.min(50, Math.max(1, filters.pageSize ?? 12))
  let items = [...current.products]
  if (filters.search) {
    const search = String(filters.search).toLowerCase()
    items = items.filter((item) => `${item.name} ${item.sku}`.toLowerCase().includes(search))
  }
  if (filters.categoryId) items = items.filter((item) => item.category_id === filters.categoryId)
  if (filters.status) items = items.filter((item) => item.status === filters.status)
  if (filters.availability)
    items = items.filter((item) => item.availability === filters.availability)
  items.sort((a, b) => String(b.updated_at).localeCompare(String(a.updated_at)))
  return {
    items: items.slice((page - 1) * pageSize, page * pageSize),
    total: items.length,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil(items.length / pageSize)),
  }
}

export async function getProduct(productId: string) {
  return (await state()).products.find((item) => item.id === productId) ?? null
}

export async function saveProduct(
  input: ProductInput,
  actorId: string,
  productId?: string,
  expectedUpdatedAt?: string,
) {
  return mutate((current) => {
    const duplicate = current.products.find(
      (item) => (item.slug === input.slug || item.sku === input.sku) && item.id !== productId,
    )
    if (duplicate) throw new Error('A record with that slug or SKU already exists.')
    const existing = productId ? current.products.find((item) => item.id === productId) : undefined
    if (existing && expectedUpdatedAt && existing.updated_at !== expectedUpdatedAt)
      throw new Error('This product changed since it was loaded. Reload before saving.')
    const next = {
      ...(existing ?? {}),
      ...input,
      id: productId ?? id(),
      updated_at: now(),
      published_at: input.status === 'published' ? (input.published_at ?? now()) : null,
    }
    if (existing) Object.assign(existing, next)
    else current.products.unshift(next)
    audit(current, actorId, productId ? 'product.updated' : 'product.created', 'product', next.id)
    return next
  })
}

export async function transitionProduct(
  productId: string,
  status: 'draft' | 'published' | 'archived',
  actorId: string,
  expectedUpdatedAt?: string,
) {
  return mutate((current) => {
    const item = current.products.find((product) => product.id === productId)
    if (!item) throw new Error('Product not found.')
    if (expectedUpdatedAt && item.updated_at !== expectedUpdatedAt)
      throw new Error(
        'This product changed since it was loaded. Reload before changing its status.',
      )
    item.status = status
    item.published_at = status === 'published' ? now() : null
    item.updated_at = now()
    audit(current, actorId, `product.${status}`, 'product', productId)
    return item
  })
}

export async function listCategories() {
  const current = await state()
  return current.categories.map((category) => ({
    ...category,
    products: [
      { count: current.products.filter((product) => product.category_id === category.id).length },
    ],
  }))
}
export async function saveCategory(input: CategoryInput, actorId: string, categoryId?: string) {
  return mutate((current) => {
    if (current.categories.some((item) => item.slug === input.slug && item.id !== categoryId))
      throw new Error('A record with that slug already exists.')
    const next = {
      ...(current.categories.find((item) => item.id === categoryId) ?? {}),
      ...input,
      id: categoryId ?? id(),
      updated_at: now(),
    }
    const index = current.categories.findIndex((item) => item.id === categoryId)
    if (index >= 0) current.categories[index] = next
    else current.categories.push(next)
    audit(
      current,
      actorId,
      categoryId ? 'category.updated' : 'category.created',
      'category',
      next.id,
    )
    return next
  })
}
export async function listCollections() {
  return (await state()).collections
}
export async function saveCollection(input: any, actorId: string, collectionId?: string) {
  return mutate((current) => {
    if (current.collections.some((item) => item.slug === input.slug && item.id !== collectionId))
      throw new Error('A record with that slug already exists.')
    const next = {
      ...(current.collections.find((item) => item.id === collectionId) ?? {}),
      ...input,
      id: collectionId ?? id(),
      updated_at: now(),
      collection_products: input.collection_products ?? [],
    }
    const index = current.collections.findIndex((item) => item.id === collectionId)
    if (index >= 0) current.collections[index] = next
    else current.collections.push(next)
    audit(
      current,
      actorId,
      collectionId ? 'collection.updated' : 'collection.created',
      'collection',
      next.id,
    )
    return next
  })
}
export async function replaceCollectionProducts(
  collectionId: string,
  productIds: string[],
  expectedUpdatedAt: string,
) {
  return mutate((current) => {
    const collection = current.collections.find((item) => item.id === collectionId)
    if (!collection) throw new Error('Collection not found.')
    if (expectedUpdatedAt && collection.updated_at !== expectedUpdatedAt)
      throw new Error('This collection changed since it was loaded. Reload before saving.')
    if (new Set(productIds).size !== productIds.length)
      throw new Error('A product cannot be added to a collection more than once.')
    collection.collection_products = productIds.map((productId, index) => ({
      product_id: productId,
      display_order: index,
    }))
    collection.updated_at = now()
  })
}
export async function listBanners() {
  return (await state()).banners
}
export async function saveBanner(input: any, actorId: string, bannerId?: string) {
  return mutate((current) => {
    const next = {
      ...(current.banners.find((item) => item.id === bannerId) ?? {}),
      ...input,
      id: bannerId ?? id(),
      updated_at: now(),
    }
    const index = current.banners.findIndex((item) => item.id === bannerId)
    if (index >= 0) current.banners[index] = next
    else current.banners.push(next)
    audit(
      current,
      actorId,
      bannerId ? 'banner.updated' : 'banner.created',
      'homepage_banner',
      next.id,
    )
    return next
  })
}
export async function getSettings() {
  return (await state()).settings
}
export async function saveSettings(settingsId: string, payload: any, actorId: string) {
  return mutate((current) => {
    current.settings = { ...current.settings, ...payload, id: settingsId }
    audit(current, actorId, 'settings.updated', 'site_settings', settingsId)
    return current.settings
  })
}
export async function listStaff() {
  return (await state()).staff
}
export async function updateStaff(staffId: string, payload: any, actorId: string) {
  return mutate((current) => {
    const staff = current.staff.find((item) => item.id === staffId)
    if (!staff) throw new Error('Staff member not found.')
    Object.assign(staff, payload, { updated_at: now() })
    audit(current, actorId, 'staff.updated', 'admin_profile', staffId)
    return staff
  })
}
export async function listAudit(page = 1) {
  const items = (await state()).audit
  return { items: items.slice((page - 1) * 25, page * 25), total: items.length, page, pageSize: 25 }
}
export async function listMedia() {
  return (await readMediaRecords()).map((media) => ({
    id: media.id,
    bucket_name: 'offline-demo',
    object_path: media.id,
    original_filename: media.original_filename,
    file_size_bytes: media.file_size_bytes,
    width: media.width,
    height: media.height,
    alt_text: media.alt_text,
    status: 'published' as const,
    created_at: media.created_at,
  }))
}

export async function saveDemoMedia(file: File, altText: string) {
  const extensionType = /\.jpe?g$/i.test(file.name)
    ? 'image/jpeg'
    : /\.png$/i.test(file.name)
      ? 'image/png'
      : /\.webp$/i.test(file.name)
        ? 'image/webp'
        : ''
  const sourceType =
    file.type && file.type !== 'application/octet-stream' ? file.type : extensionType
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(sourceType))
    throw new Error('Choose a JPEG, PNG or WebP image.')
  if (file.size > 5 * 1024 * 1024) throw new Error('Demo images must be 5 MB or smaller.')
  let width = 0
  let height = 0
  try {
    const bitmap = await createImageBitmap(file)
    width = bitmap.width
    height = bitmap.height
    bitmap.close()
  } catch {
    const objectUrl = URL.createObjectURL(file)
    try {
      const image = await new Promise<HTMLImageElement>((resolve, reject) => {
        const element = new Image()
        element.onload = () => resolve(element)
        element.onerror = () => reject(new Error('invalid image'))
        element.src = objectUrl
      })
      width = image.naturalWidth
      height = image.naturalHeight
    } catch {
      throw new Error('The selected file is not a valid image.')
    } finally {
      URL.revokeObjectURL(objectUrl)
    }
  }
  if (width < 64 || height < 64 || width > 6000 || height > 6000) {
    throw new Error('Images must be between 64 and 6000 pixels in each dimension.')
  }
  let optimized: File
  try {
    optimized = await imageCompression(file, {
      maxSizeMB: 2,
      maxWidthOrHeight: 2400,
      useWebWorker: false,
      fileType: 'image/webp',
    })
  } catch {
    optimized = file
  }
  const media: DemoMediaRecord = {
    id: id(),
    blob: new Blob([await optimized.arrayBuffer()], { type: optimized.type || sourceType }),
    original_filename: file.name,
    file_size_bytes: optimized.size,
    mime_type: optimized.type || sourceType,
    alt_text: altText.trim() || file.name,
    status: 'active',
    created_at: now(),
    width,
    height,
  }
  const database = await openDatabase()
  await new Promise<void>((resolve, reject) => {
    const request = database.transaction('media', 'readwrite').objectStore('media').put(media)
    request.onsuccess = () => resolve()
    request.onerror = () => reject(request.error)
  }).catch(async () => {
    const binaryMedia = { ...media, blob: undefined, bytes: await optimized.arrayBuffer() }
    await new Promise<void>((resolve, reject) => {
      const request = database
        .transaction('media', 'readwrite')
        .objectStore('media')
        .put(binaryMedia)
      request.onsuccess = () => resolve()
      request.onerror = () => reject(request.error)
    })
  })
  return media
}

export async function getDemoMediaBlob(mediaId: string) {
  const record = (await readMediaRecords()).find((item) => item.id === mediaId)
  return record ? recordBlob(record) : null
}

export async function getDemoMediaObjectUrl(mediaId: string) {
  const blob = await getDemoMediaBlob(mediaId)
  return blob ? URL.createObjectURL(blob) : null
}

export async function updateDemoMediaAltText(mediaId: string, altText: string) {
  const records = await readMediaRecords()
  const record = records.find((item) => item.id === mediaId)
  if (!record) throw new Error('Demo media was not found.')
  record.alt_text = altText.trim() || record.original_filename
  const database = await openDatabase()
  await new Promise<void>((resolve, reject) => {
    const request = database.transaction('media', 'readwrite').objectStore('media').put(record)
    request.onsuccess = () => resolve()
    request.onerror = () => reject(request.error)
  })
}

type BackupEntry = { path: string; data: Uint8Array }
type DemoBackupSummary = { products: number; media: number; bytes: number; exportedAt: string }

const crc32 = (bytes: Uint8Array) => {
  let crc = 0xffffffff
  for (const byte of bytes) {
    crc ^= byte
    for (let bit = 0; bit < 8; bit += 1) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1))
  }
  return (crc ^ 0xffffffff) >>> 0
}
const write32 = (view: DataView, offset: number, value: number) =>
  view.setUint32(offset, value, true)
const asArrayBuffer = (bytes: Uint8Array) =>
  bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer

function createZip(entries: BackupEntry[]) {
  const chunks: Uint8Array[] = []
  const central: Uint8Array[] = []
  let offset = 0
  for (const entry of entries) {
    const name = new TextEncoder().encode(entry.path)
    const local = new Uint8Array(30 + name.length)
    const localView = new DataView(local.buffer)
    write32(localView, 0, 0x04034b50)
    localView.setUint16(4, 20, true)
    localView.setUint16(6, 0, true)
    localView.setUint16(8, 0, true)
    localView.setUint32(14, crc32(entry.data), true)
    localView.setUint32(18, entry.data.length, true)
    localView.setUint32(22, entry.data.length, true)
    localView.setUint16(26, name.length, true)
    local.set(name, 30)
    chunks.push(local, entry.data)
    const centralEntry = new Uint8Array(46 + name.length)
    const centralView = new DataView(centralEntry.buffer)
    write32(centralView, 0, 0x02014b50)
    centralView.setUint16(4, 20, true)
    centralView.setUint16(6, 20, true)
    centralView.setUint32(14, crc32(entry.data), true)
    centralView.setUint32(18, entry.data.length, true)
    centralView.setUint32(22, entry.data.length, true)
    centralView.setUint16(28, name.length, true)
    centralView.setUint32(42, offset, true)
    centralEntry.set(name, 46)
    central.push(centralEntry)
    offset += local.length + entry.data.length
  }
  const centralSize = central.reduce((total, item) => total + item.length, 0)
  const end = new Uint8Array(22)
  const endView = new DataView(end.buffer)
  write32(endView, 0, 0x06054b50)
  endView.setUint16(8, entries.length, true)
  endView.setUint16(10, entries.length, true)
  endView.setUint32(12, centralSize, true)
  endView.setUint32(16, offset, true)
  return new Blob([...chunks, ...central, end].map(asArrayBuffer), { type: 'application/zip' })
}

function readZip(buffer: ArrayBuffer) {
  const bytes = new Uint8Array(buffer)
  const view = new DataView(buffer)
  const entries: Record<string, Uint8Array> = {}
  let offset = 0
  while (offset + 4 <= bytes.length && view.getUint32(offset, true) === 0x04034b50) {
    const nameLength = view.getUint16(offset + 26, true)
    const extraLength = view.getUint16(offset + 28, true)
    const compressedSize = view.getUint32(offset + 18, true)
    const method = view.getUint16(offset + 8, true)
    const name = new TextDecoder().decode(bytes.slice(offset + 30, offset + 30 + nameLength))
    if (!name || name.includes('..') || name.startsWith('/') || method !== 0)
      throw new Error('Unsafe or unsupported backup archive entry.')
    const start = offset + 30 + nameLength + extraLength
    const data = bytes.slice(start, start + compressedSize)
    if (data.length !== compressedSize || crc32(data) !== view.getUint32(offset + 14, true))
      throw new Error(`Backup file integrity check failed: ${name}`)
    entries[name] = data
    offset = start + compressedSize
  }
  return entries
}

const jsonBytes = (value: unknown) => new TextEncoder().encode(JSON.stringify(value, null, 2))
const parseJson = <T>(bytes: Uint8Array, name: string) => {
  try {
    return JSON.parse(new TextDecoder().decode(bytes)) as T
  } catch {
    throw new Error(`The backup file ${name} is not valid JSON.`)
  }
}
const sha256 = async (data: Uint8Array) => {
  const hash = await crypto.subtle.digest('SHA-256', asArrayBuffer(data))
  return Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

async function backupEntries() {
  const current = await state()
  const media = await readMediaRecords()
  const exportedAt = now()
  const catalogue = { ...current, settings: undefined }
  const entries: BackupEntry[] = [
    { path: 'catalogue.json', data: jsonBytes(catalogue) },
    { path: 'settings.json', data: jsonBytes(current.settings) },
    { path: 'audit.json', data: jsonBytes(current.audit) },
  ]
  const mediaManifest = []
  for (const item of media) {
    const blob = recordBlob(item)
    if (!blob) throw new Error('An uploaded media record has no binary content.')
    const data = new Uint8Array(await blob.arrayBuffer())
    const path = `media/${item.id}.webp`
    entries.push({ path, data })
    mediaManifest.push({
      id: item.id,
      path,
      original_filename: item.original_filename,
      file_size_bytes: data.length,
      mime_type: item.mime_type,
      alt_text: item.alt_text,
      width: item.width,
      height: item.height,
      sha256: await sha256(data),
      created_at: item.created_at,
    })
  }
  const manifest = {
    schemaVersion: 1,
    application: 'Atelier House',
    applicationVersion: '0.1.0',
    exportedAt,
    counts: { products: current.products.length, media: media.length },
    media: mediaManifest,
  }
  entries.unshift({ path: 'manifest.json', data: jsonBytes(manifest) })
  return { entries, exportedAt, counts: manifest.counts }
}

export async function exportDemoBackupArchive() {
  const result = await backupEntries()
  return createZip(result.entries)
}

async function validateBackupArchive(file: Blob) {
  if (file.size > 100 * 1024 * 1024) throw new Error('Backup archives must be 100 MB or smaller.')
  const entries = readZip(await file.arrayBuffer())
  for (const required of ['manifest.json', 'catalogue.json', 'settings.json', 'audit.json'])
    if (!entries[required]) throw new Error(`The backup is missing ${required}.`)
  const manifest = parseJson<any>(entries['manifest.json'], 'manifest.json')
  if (manifest.schemaVersion !== 1 || !Array.isArray(manifest.media))
    throw new Error('Unsupported or malformed backup schema.')
  const catalogue = parseJson<DemoState>(entries['catalogue.json'], 'catalogue.json')
  const settings = parseJson<any>(entries['settings.json'], 'settings.json')
  const audit = parseJson<any[]>(entries['audit.json'], 'audit.json')
  if (!Array.isArray(catalogue.products) || !Array.isArray(catalogue.categories))
    throw new Error('The backup catalogue is incomplete.')
  if (manifest.media.length > 500) throw new Error('The backup contains too many images.')
  const media: DemoMediaRecord[] = []
  for (const item of manifest.media) {
    if (typeof item.id !== 'string' || !/^media\/[\w-]+\.webp$/.test(item.path))
      throw new Error('The backup contains an invalid media association.')
    const data = entries[item.path]
    if (
      !data ||
      (item.mime_type !== 'image/webp' &&
        item.mime_type !== 'image/jpeg' &&
        item.mime_type !== 'image/png')
    )
      throw new Error('The backup contains an invalid image file.')
    if ((await sha256(data)) !== item.sha256)
      throw new Error(`Image integrity failed: ${item.path}`)
    media.push({
      ...item,
      blob: new Blob([asArrayBuffer(data)], { type: item.mime_type }),
      status: 'active',
    })
  }
  return {
    state: { ...catalogue, settings, audit, staff: initialState().staff },
    media,
    summary: {
      products: catalogue.products.length,
      media: media.length,
      bytes: file.size,
      exportedAt: manifest.exportedAt,
    } satisfies DemoBackupSummary,
  }
}

export async function inspectDemoBackupArchive(file: Blob): Promise<DemoBackupSummary> {
  return (await validateBackupArchive(file)).summary
}

export async function restoreDemoBackupArchive(file: Blob) {
  const validated = await validateBackupArchive(file)
  if (typeof indexedDB === 'undefined') {
    memoryState = validated.state
    return validated.summary
  }
  const database = await openDatabase()
  await new Promise<void>((resolve, reject) => {
    const transaction = database.transaction(['state', 'media'], 'readwrite')
    transaction.objectStore('state').put(validated.state, stateKey)
    const mediaStore = transaction.objectStore('media')
    mediaStore.clear()
    validated.media.forEach((item) => mediaStore.put(item))
    transaction.oncomplete = () => resolve()
    transaction.onerror = () => reject(transaction.error)
    transaction.onabort = () =>
      reject(transaction.error ?? new Error('Backup restoration aborted.'))
  })
  return validated.summary
}
