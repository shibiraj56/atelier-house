/* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/ban-ts-comment */
// @ts-nocheck
import { supabase } from '@/lib/supabase/client'
import { env } from '@/config/env'
import * as demo from './demo-admin-repository'
import type { Database } from '@/lib/supabase/database.types'
type ProductInput = Database['public']['Tables']['products']['Insert']
type CategoryInput = Database['public']['Tables']['categories']['Insert']
const client = () => {
  if (!supabase) throw new Error('Supabase is not configured.')
  return supabase
}
const safeError = (error: any) =>
  error?.code === '23505'
    ? 'A record with that slug or SKU already exists.'
    : error?.code === '23503'
      ? 'This record is referenced elsewhere and cannot be changed that way.'
      : (error?.message ?? 'The database request failed.')
async function audit(
  actorId: string,
  action: string,
  entityType: string,
  entityId: string | null,
  metadata: Record<string, unknown> = {},
) {
  const { error } = await client()
    .from('audit_events')
    .insert({ actor_id: actorId, action, entity_type: entityType, entity_id: entityId, metadata })
  if (error) throw error
}
async function supabaseDashboardData() {
  const db = client()
  const count = async (table: string, filter?: (q: any) => any) => {
    let q: any = db.from(table).select('*', { count: 'exact', head: true })
    if (filter) q = filter(q)
    const result = await q
    if (result.error) throw result.error
    return result.count ?? 0
  }
  const [
    total,
    published,
    draft,
    archived,
    inStock,
    outOfStock,
    madeToOrder,
    categories,
    collections,
    banners,
    recent,
    activity,
  ] = await Promise.all([
    count('products'),
    count('products', (q) => q.eq('status', 'published')),
    count('products', (q) => q.eq('status', 'draft')),
    count('products', (q) => q.eq('status', 'archived')),
    count('products', (q) => q.eq('availability', 'in_stock')),
    count('products', (q) => q.eq('availability', 'out_of_stock')),
    count('products', (q) => q.eq('availability', 'made_to_order')),
    count('categories'),
    count('collections'),
    count('homepage_banners', (q) => q.eq('status', 'published')),
    db
      .from('products')
      .select('id,name,sku,status,updated_at')
      .order('updated_at', { ascending: false })
      .limit(5),
    db
      .from('audit_events')
      .select('id,action,entity_type,entity_id,created_at,actor_id')
      .order('created_at', { ascending: false })
      .limit(8),
  ])
  if (recent.error) throw recent.error
  if (activity.error) throw activity.error
  return {
    counts: {
      total,
      published,
      draft,
      archived,
      inStock,
      outOfStock,
      madeToOrder,
      categories,
      collections,
      banners,
    },
    recent: recent.data ?? [],
    activity: activity.data ?? [],
  }
}
async function supabaseListProducts(
  filters: {
    search?: string
    categoryId?: string
    status?: string
    availability?: string
    page?: number
    pageSize?: number
  } = {},
) {
  const db = client()
  const page = Math.max(1, filters.page ?? 1)
  const pageSize = Math.min(50, Math.max(1, filters.pageSize ?? 12))
  let q: any = db
    .from('products')
    .select(
      'id,name,slug,sku,category_id,regular_price,sale_price,price_visibility,availability,status,is_featured,is_new_arrival,updated_at,categories(name)',
      { count: 'exact' },
    )
  if (filters.search)
    q = q.or(
      `name.ilike.%${filters.search.replace(/[%_,]/g, '')}%,sku.ilike.%${filters.search.replace(/[%_,]/g, '')}%`,
    )
  if (filters.categoryId) q = q.eq('category_id', filters.categoryId)
  if (filters.status) q = q.eq('status', filters.status)
  if (filters.availability) q = q.eq('availability', filters.availability)
  const { data, error, count } = await q
    .order('updated_at', { ascending: false })
    .order('id')
    .range((page - 1) * pageSize, page * pageSize - 1)
  if (error) throw error
  return {
    items: data ?? [],
    total: count ?? 0,
    page,
    pageSize,
    totalPages: Math.max(1, Math.ceil((count ?? 0) / pageSize)),
  }
}
async function supabaseGetProduct(id: string) {
  const { data, error } = await client().from('products').select('*').eq('id', id).maybeSingle()
  if (error) throw error
  return data
}
async function supabaseSaveProduct(
  input: ProductInput,
  actorId: string,
  id?: string,
  expectedUpdatedAt?: string,
) {
  const db = client()
  const payload: any = {
    ...input,
    published_at:
      input.status === 'published' ? (input.published_at ?? new Date().toISOString()) : null,
  }
  let result: any
  if (id) {
    let q: any = db.from('products').update(payload).eq('id', id)
    if (expectedUpdatedAt) q = q.eq('updated_at', expectedUpdatedAt)
    result = await q.select().maybeSingle()
    if (!result.data && !result.error)
      throw new Error('This product changed since it was loaded. Reload before saving.')
  } else result = await db.from('products').insert(payload).select().single()
  if (result.error) throw new Error(safeError(result.error))
  await audit(actorId, id ? 'product.updated' : 'product.created', 'product', result.data.id, {
    status: payload.status,
  })
  return result.data
}
async function supabaseTransitionProduct(
  id: string,
  status: 'draft' | 'published' | 'archived',
  actorId: string,
  expectedUpdatedAt?: string,
) {
  const db = client()
  let q: any = db
    .from('products')
    .update({ status, published_at: status === 'published' ? new Date().toISOString() : null })
    .eq('id', id)
  if (expectedUpdatedAt) q = q.eq('updated_at', expectedUpdatedAt)
  const { data, error } = await q.select().maybeSingle()
  if (error) throw new Error(safeError(error))
  if (!data)
    throw new Error('This product changed since it was loaded. Reload before changing its status.')
  await audit(actorId, `product.${status}`, 'product', id)
  return data
}
async function supabaseListCategories() {
  const { data, error } = await client()
    .from('categories')
    .select('id,name,slug,description,display_order,status,updated_at,products(count)')
    .order('display_order')
    .order('name')
  if (error) throw error
  return data ?? []
}
async function supabaseSaveCategory(input: CategoryInput, actorId: string, id?: string) {
  const db = client()
  const result: any = id
    ? await db.from('categories').update(input).eq('id', id).select().single()
    : await db.from('categories').insert(input).select().single()
  if (result.error) throw new Error(safeError(result.error))
  await audit(actorId, id ? 'category.updated' : 'category.created', 'category', result.data.id)
  return result.data
}
async function supabaseListCollections() {
  const { data, error } = await client()
    .from('collections')
    .select(
      'id,name,slug,description,display_order,status,updated_at,collection_products(product_id,display_order)',
    )
    .order('display_order')
    .order('name')
  if (error) throw error
  return data ?? []
}
async function supabaseSaveCollection(input: any, actorId: string, id?: string) {
  const db: any = client()
  const result = id
    ? await db.from('collections').update(input).eq('id', id).select().single()
    : await db.from('collections').insert(input).select().single()
  if (result.error) throw new Error(safeError(result.error))
  await audit(
    actorId,
    id ? 'collection.updated' : 'collection.created',
    'collection',
    result.data.id,
  )
  return result.data
}
async function supabaseReplaceCollectionProducts(
  collectionId: string,
  productIds: string[],
  expectedUpdatedAt: string,
) {
  const { error } = await client().rpc('admin_replace_collection_products', {
    p_collection_id: collectionId,
    p_product_ids: productIds,
    p_expected_updated_at: expectedUpdatedAt,
  })
  if (error) throw new Error(safeError(error))
}
async function supabaseListBanners() {
  const { data, error } = await client()
    .from('homepage_banners')
    .select('*')
    .order('display_order')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}
async function supabaseSaveBanner(input: any, actorId: string, id?: string) {
  const db: any = client()
  const result = id
    ? await db.from('homepage_banners').update(input).eq('id', id).select().single()
    : await db.from('homepage_banners').insert(input).select().single()
  if (result.error) throw new Error(safeError(result.error))
  await audit(actorId, id ? 'banner.updated' : 'banner.created', 'homepage_banner', result.data.id)
  return result.data
}
async function supabaseGetSettings() {
  const { data, error } = await client().from('site_settings').select('*').maybeSingle()
  if (error) throw error
  return data
}
async function supabaseSaveSettings(id: string, payload: any, actorId: string) {
  const { data, error } = await client()
    .from('site_settings')
    .update(payload)
    .eq('id', id)
    .select()
    .single()
  if (error) throw new Error(safeError(error))
  await audit(actorId, 'settings.updated', 'site_settings', id)
  return data
}
async function supabaseListStaff() {
  const { data, error } = await client()
    .from('admin_profiles')
    .select('id,display_name,role,status,created_at,updated_at')
    .order('display_name')
  if (error) throw error
  return data ?? []
}
async function supabaseUpdateStaff(
  id: string,
  payload: { display_name?: string; role?: 'owner' | 'editor'; status?: 'active' | 'suspended' },
  actorId: string,
) {
  const { data, error } = await client()
    .from('admin_profiles')
    .update(payload)
    .eq('id', id)
    .select()
    .single()
  if (error) throw new Error(safeError(error))
  await audit(actorId, 'staff.updated', 'admin_profile', id, { fields: Object.keys(payload) })
  return data
}
async function supabaseListAudit(page = 1) {
  const pageSize = 25
  const { data, error, count } = await client()
    .from('audit_events')
    .select('id,action,entity_type,entity_id,actor_id,created_at,metadata', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range((page - 1) * pageSize, page * pageSize - 1)
  if (error) throw error
  return { items: data ?? [], total: count ?? 0, page, pageSize }
}
async function supabaseListMedia() {
  const { data, error } = await client()
    .from('media_assets')
    .select(
      'id,bucket_name,object_path,original_filename,file_size_bytes,width,height,alt_text,status,created_at',
    )
    .order('created_at', { ascending: false })
  if (error) throw error
  return data ?? []
}

const offlineDemo = env.VITE_APP_MODE === 'demo' && env.VITE_CATALOGUE_SOURCE === 'demo'
export const dashboardData = offlineDemo ? demo.dashboardData : supabaseDashboardData
export const listProducts = offlineDemo ? demo.listProducts : supabaseListProducts
export const getProduct = offlineDemo ? demo.getProduct : supabaseGetProduct
export const saveProduct = offlineDemo ? demo.saveProduct : supabaseSaveProduct
export const transitionProduct = offlineDemo ? demo.transitionProduct : supabaseTransitionProduct
export const listCategories = offlineDemo ? demo.listCategories : supabaseListCategories
export const saveCategory = offlineDemo ? demo.saveCategory : supabaseSaveCategory
export const listCollections = offlineDemo ? demo.listCollections : supabaseListCollections
export const saveCollection = offlineDemo ? demo.saveCollection : supabaseSaveCollection
export const replaceCollectionProducts = offlineDemo
  ? demo.replaceCollectionProducts
  : supabaseReplaceCollectionProducts
export const listBanners = offlineDemo ? demo.listBanners : supabaseListBanners
export const saveBanner = offlineDemo ? demo.saveBanner : supabaseSaveBanner
export const getSettings = offlineDemo ? demo.getSettings : supabaseGetSettings
export const saveSettings = offlineDemo ? demo.saveSettings : supabaseSaveSettings
export const listStaff = offlineDemo ? demo.listStaff : supabaseListStaff
export const updateStaff = offlineDemo ? demo.updateStaff : supabaseUpdateStaff
export const listAudit = offlineDemo ? demo.listAudit : supabaseListAudit
export const listMedia = offlineDemo ? demo.listMedia : supabaseListMedia
