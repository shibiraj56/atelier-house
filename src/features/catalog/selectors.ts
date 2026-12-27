import type { Product } from './types'
export type SortOption = 'featured' | 'newest' | 'price-low' | 'price-high' | 'name'
export function filterProducts(
  items: Product[],
  options: {
    query?: string
    category?: string
    availability?: string
    min?: number
    max?: number
    sort?: SortOption
  },
) {
  const query = options.query?.trim().toLowerCase() ?? ''
  const filtered = items.filter(
    (item) =>
      (!query || `${item.name} ${item.categoryName}`.toLowerCase().includes(query)) &&
      (!options.category || item.categorySlug === options.category) &&
      (!options.availability || item.availability === options.availability) &&
      (!options.min || item.price >= options.min) &&
      (!options.max || item.price <= options.max),
  )
  return [...filtered].sort((a, b) =>
    options.sort === 'price-low'
      ? a.price - b.price
      : options.sort === 'price-high'
        ? b.price - a.price
        : options.sort === 'name'
          ? a.name.localeCompare(b.name)
          : options.sort === 'newest'
            ? Number(Boolean(b.newArrival)) - Number(Boolean(a.newArrival))
            : Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
  )
}
