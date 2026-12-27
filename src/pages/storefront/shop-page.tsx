import { useSearchParams } from 'react-router-dom'
import { useMemo } from 'react'
import { Breadcrumbs } from '@/components/shared/breadcrumbs'
import { CatalogFilters, type FilterState } from '@/components/shared/catalog-filters'
import { ProductCard } from '@/components/shared/product-card'
import { useCatalogue, useProductListing } from '@/features/catalog/use-catalogue'
export function ShopPage({
  initialCategory = '',
  title = 'The collection',
  intro = 'Furniture for the rooms where life unfolds.',
  onlyNewArrivals = false,
}: {
  initialCategory?: string
  title?: string
  intro?: string
  onlyNewArrivals?: boolean
}) {
  const [params, setParams] = useSearchParams()
  const state = useMemo<FilterState>(
    () => ({
      query: params.get('q') ?? '',
      category: params.get('category') ?? initialCategory,
      availability: params.get('availability') ?? '',
      min: params.get('min') ?? '',
      max: params.get('max') ?? '',
      sort: (params.get('sort') as FilterState['sort']) ?? 'featured',
    }),
    [params, initialCategory],
  )
  const page = Number(params.get('page')) || 1
  const result = useProductListing({
    query: state.query,
    category: state.category,
    availability: state.availability,
    min: Number(state.min) || undefined,
    max: Number(state.max) || undefined,
    sort: state.sort,
    page,
    pageSize: 12,
    onlyNewArrivals,
  })
  const categories = useCatalogue('categories', (repo) => repo.listCategories())
  const setState = (next: FilterState) => {
    const updated = new URLSearchParams()
    Object.entries(next).forEach(([key, value]) => {
      if (value && !(key === 'sort' && value === 'featured')) updated.set(key, value)
    })
    setParams(updated)
  }
  if (result.error)
    return (
      <section className="mx-auto max-w-5xl px-5 py-24">
        <p className="eyebrow">Catalogue unavailable</p>
        <h1 className="mt-4 font-display text-5xl text-walnut">
          We could not load the collection.
        </h1>
        <button className="mt-6 underline" onClick={result.retry}>
          Try again
        </button>
      </section>
    )
  const items = result.data?.items ?? []
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: title }]} />
      <div className="mb-12 max-w-2xl">
        <p className="eyebrow">A considered edit</p>
        <h1 className="mt-4 font-display text-6xl leading-none text-walnut">{title}</h1>
        <p className="mt-5 text-base leading-7 text-charcoal/65">{intro}</p>
      </div>
      <CatalogFilters
        state={state}
        setState={setState}
        count={result.data?.total ?? 0}
        categories={categories.data}
      />
      <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
        <div className="hidden lg:block" />
        <div>
          {result.loading ? (
            <div className="border border-walnut/10 px-6 py-16 text-center text-charcoal/60">
              Loading the collection…
            </div>
          ) : items.length ? (
            <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="border border-walnut/15 px-6 py-16 text-center">
              <p className="eyebrow">Nothing found</p>
              <h2 className="mt-3 font-display text-3xl text-walnut">Try a softer search.</h2>
              <p className="mt-3 text-sm text-charcoal/60">
                Clear your filters to return to the full collection.
              </p>
            </div>
          )}
          {!result.loading && result.data && result.data.totalPages > 1 && (
            <nav
              className="mt-12 flex items-center justify-between border-t border-walnut/10 pt-5"
              aria-label="Catalogue pages"
            >
              <button
                disabled={page <= 1}
                className="text-sm underline disabled:opacity-30"
                onClick={() => {
                  const next = new URLSearchParams(params)
                  next.set('page', String(page - 1))
                  setParams(next)
                }}
              >
                Previous
              </button>
              <span className="text-sm text-charcoal/60">
                Page {page} of {result.data.totalPages}
              </span>
              <button
                disabled={page >= result.data.totalPages}
                className="text-sm underline disabled:opacity-30"
                onClick={() => {
                  const next = new URLSearchParams(params)
                  next.set('page', String(page + 1))
                  setParams(next)
                }}
              >
                Next
              </button>
            </nav>
          )}
        </div>
      </div>
    </section>
  )
}
