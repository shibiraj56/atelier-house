import type { Category, Collection, HomepageBanner, Product, PublicSettings } from './types'
export type SortOption = 'featured' | 'newest' | 'price-low' | 'price-high' | 'name'
export interface ProductQuery {
  query?: string
  category?: string
  availability?: string
  min?: number
  max?: number
  sort?: SortOption
  page?: number
  pageSize?: number
  onlyNewArrivals?: boolean
  collectionSlug?: string
}
export interface ProductPage {
  items: Product[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}
export interface HomepageData {
  categories: Category[]
  collections: Collection[]
  featured: Product[]
  arrivals: Product[]
  banners: HomepageBanner[]
  settings: PublicSettings | null
}
export interface CatalogRepository {
  listCategories(): Promise<Category[]>
  listProducts(query?: ProductQuery): Promise<ProductPage>
  getProduct(slug: string): Promise<Product | null>
  listCollections(): Promise<Collection[]>
  getCollection(slug: string): Promise<Collection | null>
  listHomepageData(): Promise<HomepageData>
  getPublicSettings(): Promise<PublicSettings | null>
}
export type CatalogSource = 'demo' | 'supabase'
