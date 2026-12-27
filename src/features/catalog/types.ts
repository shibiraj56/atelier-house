export type ProductStatus = 'draft' | 'published' | 'archived'
export interface ImageAsset {
  id: string
  alt: string
  kind: 'placeholder' | 'remote'
  theme: string
  src?: string
  srcSet?: string
  width?: number
  height?: number
}
export interface Category {
  id: string
  slug: string
  name: string
  description: string
  image: ImageAsset
}
export interface Product {
  id: string
  slug: string
  name: string
  sku: string
  categorySlug: string
  categoryName: string
  description: string
  material: string
  colour: string
  dimensions: string
  care: string
  price: number
  discountPrice?: number
  priceVisibility?: 'visible' | 'request_quote'
  currency?: string
  availability: 'In stock' | 'Made to order' | 'Out of stock'
  customizable: boolean
  featured?: boolean
  newArrival?: boolean
  status: ProductStatus
  image: ImageAsset
  gallery: ImageAsset[]
}
export interface HomepageBanner {
  id: string
  title: string
  subtitle: string
  image: ImageAsset
  ctaLabel?: string
  ctaUrl?: string
}
export interface PublicSettings {
  brandName: string
  tagline: string
  description: string
  email: string
  phone: string
  address: string
  openingHours: string
  socialLinks: Record<string, string>
  seoTitle: string
  seoDescription: string
  enquiryEnabled: boolean
  whatsappNumber?: string
  whatsappAvailable?: boolean
  defaultEnquiryMessage?: string
  googleMapsUrl?: string
  websiteUrl?: string
}
export interface Collection {
  id: string
  slug: string
  name: string
  description: string
  image: ImageAsset
  productSlugs: string[]
}
