import { banners, categories, collections, getProduct, products } from './data'
import { getDemoMediaObjectUrl, getDemoState } from './demo-store'
import type { CatalogRepository } from './repository'
import type { Product, PublicSettings } from './types'
export const demoCatalogRepository: CatalogRepository = {
  async listCategories() {
    const current = await getDemoState()
    return categories.map((category) => {
      const row = current.categories.find(
        (item) => item.id === category.id || item.slug === category.slug,
      )
      return row ? { ...category, name: row.name, description: row.description } : category
    })
  },
  async listProducts(query = {}) {
    const current = await getDemoState()
    const categoryRows = current.categories
    const page = Math.max(1, query.page ?? 1)
    const pageSize = Math.min(48, Math.max(1, query.pageSize ?? 12))
    const collection = query.collectionSlug
      ? collections.find((item) => item.slug === query.collectionSlug)
      : undefined
    const candidates = current.products
      .filter((row) => row.status === 'published')
      .filter((row) => {
        const category = categoryRows.find((item) => item.id === row.category_id)
        return !query.category || category?.slug === query.category
      })
      .filter((row) => !query.onlyNewArrivals || Boolean(row.is_new_arrival))
      .filter(
        (row) =>
          !query.availability ||
          (query.availability === 'In stock'
            ? row.availability === 'in_stock'
            : query.availability === 'Made to order'
              ? row.availability === 'made_to_order'
              : row.availability === 'out_of_stock'),
      )
      .filter(
        (row) =>
          !query.query ||
          `${row.name} ${row.description || row.short_description || ''} ${row.material || ''}`
            .toLowerCase()
            .includes(query.query.toLowerCase()),
      )
      .filter(
        (row) =>
          query.min === undefined || Number(row.sale_price ?? row.regular_price ?? 0) >= query.min,
      )
      .filter(
        (row) =>
          query.max === undefined || Number(row.sale_price ?? row.regular_price ?? 0) <= query.max,
      )
      .filter((row) => !collection || collection.productSlugs.includes(row.slug))
      .sort((a, b) => {
        if (query.sort === 'price-low')
          return Number(a.sale_price ?? a.regular_price) - Number(b.sale_price ?? b.regular_price)
        if (query.sort === 'price-high')
          return Number(b.sale_price ?? b.regular_price) - Number(a.sale_price ?? a.regular_price)
        if (query.sort === 'name') return String(a.name).localeCompare(String(b.name))
        if (query.sort === 'newest')
          return Number(Boolean(b.is_new_arrival)) - Number(Boolean(a.is_new_arrival))
        return Number(Boolean(b.is_featured)) - Number(Boolean(a.is_featured))
      })
    const pageRows = candidates.slice((page - 1) * pageSize, page * pageSize)
    const persistedProducts = await Promise.all(
      pageRows.map(async (row) => {
        const original = products.find((item) => item.id === row.id || item.slug === row.slug)
        const category = categoryRows.find((item) => item.id === row.category_id)
        const primaryUrl = row.demo_primary_media_id
          ? await getDemoMediaObjectUrl(row.demo_primary_media_id)
          : null
        const galleryUrls = await Promise.all(
          (row.demo_gallery_media_ids ?? []).map((mediaId: string) =>
            getDemoMediaObjectUrl(mediaId),
          ),
        )
        const selectedImage = primaryUrl
          ? {
              id: row.demo_primary_media_id,
              alt: row.name,
              kind: 'remote' as const,
              theme: 'sand',
              src: primaryUrl,
              width: 1600,
              height: 1200,
            }
          : original?.image
        const mapped: Product = original
          ? {
              ...original,
              name: row.name,
              slug: row.slug,
              sku: row.sku,
              description: row.description || row.short_description,
              price: Number(row.regular_price ?? original.price),
              discountPrice: row.sale_price == null ? undefined : Number(row.sale_price),
              priceVisibility: row.price_visibility,
              material: row.material,
              colour: row.colour,
              dimensions: row.dimensions,
              care: row.care_instructions,
              availability:
                row.availability === 'in_stock'
                  ? 'In stock'
                  : row.availability === 'out_of_stock'
                    ? 'Out of stock'
                    : 'Made to order',
              customizable: row.customization_available,
              featured: row.is_featured,
              newArrival: row.is_new_arrival,
              status: row.status,
              image: selectedImage ?? original.image,
              gallery: row.demo_gallery_media_ids?.length
                ? galleryUrls.filter(Boolean).map((src, index) => ({
                    id: row.demo_gallery_media_ids[index],
                    alt: row.name,
                    kind: 'remote' as const,
                    theme: 'sand',
                    src: src as string,
                    width: 1600,
                    height: 1200,
                  }))
                : original.gallery,
            }
          : {
              id: row.id,
              slug: row.slug,
              name: row.name,
              sku: row.sku,
              categorySlug: category?.slug ?? '',
              categoryName: category?.name ?? '',
              description: row.description || row.short_description || '',
              material: row.material || '',
              colour: row.colour || '',
              dimensions: row.dimensions || '',
              care: row.care_instructions || '',
              price: Number(row.regular_price ?? 0),
              discountPrice: row.sale_price == null ? undefined : Number(row.sale_price),
              priceVisibility: row.price_visibility,
              currency: row.currency,
              availability:
                row.availability === 'in_stock'
                  ? 'In stock'
                  : row.availability === 'out_of_stock'
                    ? 'Out of stock'
                    : 'Made to order',
              customizable: Boolean(row.customization_available),
              featured: Boolean(row.is_featured),
              newArrival: Boolean(row.is_new_arrival),
              status: row.status,
              image: {
                id: `${row.id}-placeholder`,
                alt: row.name,
                kind: 'placeholder',
                theme: 'sand',
              },
              gallery: [
                { id: `${row.id}-placeholder`, alt: row.name, kind: 'placeholder', theme: 'sand' },
              ],
            }
        return category
          ? { ...mapped, categorySlug: category.slug, categoryName: category.name }
          : mapped
      }),
    )
    return {
      items: persistedProducts,
      total: candidates.length,
      page,
      pageSize,
      totalPages: Math.max(1, Math.ceil(candidates.length / pageSize)),
    }
  },
  async getProduct(slug) {
    const result = await this.listProducts({ pageSize: 200 })
    return result.items.find((item) => item.slug === slug) ?? getProduct(slug) ?? null
  },
  async listCollections() {
    const current = await getDemoState()
    return collections.map((collection) => {
      const row = current.collections.find(
        (item) => item.id === collection.id || item.slug === collection.slug,
      )
      return row
        ? {
            ...collection,
            name: row.name,
            description: row.description,
            productSlugs: row.collection_products.map(
              (item: { product_id: string }) => item.product_id,
            ),
          }
        : collection
    })
  },
  async getCollection(slug) {
    return (await this.listCollections()).find((c) => c.slug === slug) ?? null
  },
  async getPublicSettings() {
    const settings = (await getDemoState()).settings
    if (!settings.is_public) return null
    const publicSettings: PublicSettings = {
      brandName: settings.brand_name ?? 'Atelier House',
      tagline: settings.brand_tagline ?? '',
      description: settings.business_description ?? '',
      email: settings.email_address ?? settings.contact_email ?? '',
      phone: settings.business_phone ?? settings.contact_phone ?? '',
      address: settings.business_address ?? '',
      openingHours: settings.opening_hours ?? '',
      socialLinks: {},
      seoTitle: settings.seo_title ?? '',
      seoDescription: settings.seo_description ?? '',
      enquiryEnabled: true,
      whatsappNumber: settings.whatsapp_number ?? '',
      whatsappAvailable: Boolean(settings.whatsapp_available),
      defaultEnquiryMessage: settings.default_enquiry_message ?? '',
      googleMapsUrl: settings.google_maps_url ?? '',
      websiteUrl: settings.website_url ?? '',
    }
    return publicSettings
  },
  async listHomepageData() {
    const [page, categoryRows, collectionRows, current, settings] = await Promise.all([
      this.listProducts({ pageSize: 48 }),
      this.listCategories(),
      this.listCollections(),
      getDemoState(),
      this.getPublicSettings(),
    ])
    return {
      categories: categoryRows,
      collections: collectionRows,
      featured: page.items.filter((p) => p.featured).slice(0, 4),
      arrivals: page.items.filter((p) => p.newArrival).slice(0, 4),
      banners: current.banners.flatMap((banner) => {
        const original = banners.find((item) => item.id === banner.id)
        return original
          ? [
              {
                ...original,
                title: banner.title,
                subtitle: banner.subtitle,
                ctaLabel: banner.cta_label || undefined,
                ctaUrl: banner.cta_url || undefined,
              },
            ]
          : []
      }),
      settings,
    }
  },
}
