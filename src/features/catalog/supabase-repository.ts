import { supabase } from '@/lib/supabase/client'
import type { CatalogRepository, ProductQuery } from './repository'
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { HomepageBanner, ImageAsset, Product } from './types'
const placeholder = (id: string, alt: string): ImageAsset => ({
  id,
  alt,
  theme: 'sand',
  kind: 'placeholder',
})
const mapProduct = (row: any, category?: any): Product => ({
  id: row.id,
  slug: row.slug,
  name: row.name,
  sku: row.sku,
  categorySlug: row.category_slug ?? category?.slug ?? '',
  categoryName: row.category_name ?? category?.name ?? '',
  description: row.description || row.short_description || '',
  material: row.material,
  colour: row.colour,
  dimensions: row.dimensions,
  care: row.care_instructions,
  price: Number(row.regular_price ?? 0),
  discountPrice: row.sale_price == null ? undefined : Number(row.sale_price),
  priceVisibility: row.price_visibility,
  currency: row.currency,
  availability:
    row.availability === 'in_stock'
      ? 'In stock'
      : row.availability === 'made_to_order'
        ? 'Made to order'
        : 'Out of stock',
  customizable: row.customization_available,
  featured: row.is_featured,
  newArrival: row.is_new_arrival,
  status: row.status,
  image: placeholder(`${row.id}-hero`, row.name),
  gallery: [placeholder(`${row.id}-hero`, row.name)],
})
export function createSupabaseCatalogRepository(): CatalogRepository {
  if (!supabase) throw new Error('Supabase is not configured')
  const client = supabase
  const categoriesPromise = async () => {
    const { data, error } = await client
      .from('categories')
      .select('id,slug,name,description,image_asset_id')
      .eq('status', 'published')
      .order('display_order')
    if (error) throw error
    return data ?? []
  }
  const productRows = async (query: ProductQuery = {}) => {
    let request: any = (client as any)
      .from('public_catalogue_products')
      .select('*', { count: 'exact' })
      .eq('status', 'published')
    if (query.category) request = request.eq('category_slug', query.category)
    if (query.availability)
      request = request.eq(
        'availability',
        query.availability === 'In stock'
          ? 'in_stock'
          : query.availability === 'Made to order'
            ? 'made_to_order'
            : 'out_of_stock',
      )
    if (query.onlyNewArrivals) request = request.eq('is_new_arrival', true)
    if (query.query)
      request = request.ilike('search_text', `%${query.query.replace(/[%_,]/g, '')}%`)
    if (query.min !== undefined) request = request.gte('effective_price', query.min)
    if (query.max !== undefined) request = request.lte('effective_price', query.max)
    const sort =
      query.sort === 'price-low'
        ? ['effective_price', true]
        : query.sort === 'price-high'
          ? ['effective_price', false]
          : query.sort === 'name'
            ? ['name', true]
            : ['display_order', true]
    request = request.order(sort[0], { ascending: sort[1] }).order('id', { ascending: true })
    const page = Math.max(1, query.page ?? 1)
    const pageSize = Math.min(48, Math.max(1, query.pageSize ?? 12))
    const { data, error, count } = await request.range((page - 1) * pageSize, page * pageSize - 1)
    if (error) throw error
    return { data: data ?? [], count: count ?? 0, page, pageSize }
  }
  const repo: CatalogRepository = {
    async listCategories() {
      const rows = await categoriesPromise()
      return rows.map((r: any) => ({
        id: r.id,
        slug: r.slug,
        name: r.name,
        description: r.description,
        image: placeholder(r.image_asset_id ?? r.id, `${r.name} furniture`),
      }))
    },
    async listProducts(query = {}) {
      const result = await productRows(query)
      return {
        items: result.data.map((r: any) => mapProduct(r)),
        total: result.count,
        page: result.page,
        pageSize: result.pageSize,
        totalPages: Math.max(1, Math.ceil(result.count / result.pageSize)),
      }
    },
    async getProduct(slug) {
      const { data, error } = await (client as any)
        .from('public_catalogue_products')
        .select('*')
        .eq('slug', slug)
        .eq('status', 'published')
        .maybeSingle()
      if (error) throw error
      return data ? mapProduct(data) : null
    },
    async listCollections() {
      const { data, error } = await client
        .from('collections')
        .select('id,slug,name,description,cover_asset_id')
        .eq('status', 'published')
        .order('display_order')
      if (error) throw error
      return (data ?? []).map((r: any) => ({
        id: r.id,
        slug: r.slug,
        name: r.name,
        description: r.description,
        image: placeholder(r.cover_asset_id ?? r.id, r.name),
        productSlugs: [],
      }))
    },
    async getCollection(slug) {
      const list = await repo.listCollections()
      return list.find((c) => c.slug === slug) ?? null
    },
    async getPublicSettings() {
      const { data, error } = await client
        .from('site_settings')
        .select(
          'brand_name,brand_tagline,business_description,email_address,business_phone,business_address,opening_hours,social_links,seo_title,seo_description,enquiry_enabled,whatsapp_number',
        )
        .eq('is_public', true)
        .maybeSingle()
      if (error) throw error
      return data
        ? {
            brandName: data.brand_name,
            tagline: data.brand_tagline,
            description: data.business_description,
            email: data.email_address,
            phone: data.business_phone,
            address: data.business_address,
            openingHours: data.opening_hours,
            socialLinks: (data.social_links ?? {}) as Record<string, string>,
            seoTitle: data.seo_title,
            seoDescription: data.seo_description,
            enquiryEnabled: data.enquiry_enabled,
            whatsappNumber: data.whatsapp_number ?? '',
            whatsappAvailable: Boolean(data.whatsapp_number),
          }
        : null
    },
    async listHomepageData() {
      const [categories, collections, all, settings] = await Promise.all([
        repo.listCategories(),
        repo.listCollections(),
        repo.listProducts({ pageSize: 48 }),
        repo.getPublicSettings(),
      ])
      const { data: banners, error } = await client
        .from('homepage_banners')
        .select('id,title,subtitle,cta_label,cta_url')
        .eq('status', 'published')
        .order('display_order')
      if (error) throw error
      return {
        categories,
        collections,
        featured: all.items.filter((p) => p.featured).slice(0, 4),
        arrivals: all.items.filter((p) => p.newArrival).slice(0, 4),
        banners: (banners ?? []).map((b: any) => ({
          id: b.id,
          title: b.title,
          subtitle: b.subtitle,
          ctaLabel: b.cta_label ?? undefined,
          ctaUrl: b.cta_url ?? undefined,
          image: placeholder(b.id, b.title),
        })) as HomepageBanner[],
        settings,
      }
    },
  }
  return repo
}
