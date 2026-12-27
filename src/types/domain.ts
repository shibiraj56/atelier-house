export type ProductStatus = 'draft' | 'published' | 'archived'
export interface Product {
  id: string
  name: string
  slug: string
  sku: string
  status: ProductStatus
  price: number | null
}
