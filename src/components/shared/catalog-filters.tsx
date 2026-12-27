import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useState } from 'react'
import type { Category } from '@/features/catalog/types'
import type { SortOption } from '@/features/catalog/selectors'
export interface FilterState {
  query: string
  category: string
  availability: string
  min: string
  max: string
  sort: SortOption
}
export function CatalogFilters({
  state,
  setState,
  count,
  categories = [],
}: {
  state: FilterState
  setState: (next: FilterState) => void
  count: number
  categories?: Category[]
}) {
  const [open, setOpen] = useState(false)
  const activeFilterCount = [
    state.query,
    state.category,
    state.availability,
    state.min,
    state.max,
  ].filter(Boolean).length
  const update = (key: keyof FilterState, value: string) => setState({ ...state, [key]: value })
  const fields = (
    <>
      <label className="block">
        <span className="filter-label">Search</span>
        <span className="relative block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal/40" size={16} />
          <input
            value={state.query}
            onChange={(event) => update('query', event.target.value)}
            placeholder="Search furniture"
            className="filter-input pl-10"
          />
        </span>
      </label>
      <label className="block">
        <span className="filter-label">Category</span>
        <select
          value={state.category}
          onChange={(event) => update('category', event.target.value)}
          className="filter-input"
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
      </label>
      <div>
        <span className="filter-label">Price range</span>
        <div className="grid grid-cols-2 gap-2">
          <input
            inputMode="numeric"
            value={state.min}
            onChange={(event) => update('min', event.target.value)}
            placeholder="Min"
            className="filter-input"
            aria-label="Minimum price"
          />
          <input
            inputMode="numeric"
            value={state.max}
            onChange={(event) => update('max', event.target.value)}
            placeholder="Max"
            className="filter-input"
            aria-label="Maximum price"
          />
        </div>
      </div>
      <label className="block">
        <span className="filter-label">Availability</span>
        <select
          value={state.availability}
          onChange={(event) => update('availability', event.target.value)}
          className="filter-input"
        >
          <option value="">Any availability</option>
          <option>In stock</option>
          <option>Made to order</option>
        </select>
      </label>
      <label className="block">
        <span className="filter-label">Sort by</span>
        <select
          value={state.sort}
          onChange={(event) => update('sort', event.target.value as SortOption)}
          className="filter-input"
        >
          <option value="featured">Featured</option>
          <option value="newest">New arrivals</option>
          <option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option>
          <option value="name">Name</option>
        </select>
      </label>
    </>
  )
  return (
    <>
      <div className="mb-8 flex items-center justify-between gap-4 border-y border-walnut/10 py-4">
        <p className="text-sm text-charcoal/60">
          <strong className="font-medium text-charcoal">{count}</strong> pieces
        </p>
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 border border-walnut/20 px-4 py-2 text-xs uppercase tracking-[0.15em] text-walnut lg:hidden"
        >
          <SlidersHorizontal size={15} /> Filters
          {activeFilterCount ? ` (${activeFilterCount})` : ''}
        </button>
        <button
          onClick={() =>
            setState({
              query: '',
              category: '',
              availability: '',
              min: '',
              max: '',
              sort: 'featured',
            })
          }
          className="hidden items-center gap-2 text-xs uppercase tracking-[0.14em] text-charcoal/55 hover:text-walnut sm:inline-flex"
        >
          <X size={14} /> Clear filters
        </button>
      </div>
      <aside className="hidden w-64 shrink-0 space-y-5 lg:block">
        {fields}
        <button
          onClick={() =>
            setState({
              query: '',
              category: '',
              availability: '',
              min: '',
              max: '',
              sort: 'featured',
            })
          }
          className="text-xs uppercase tracking-[0.14em] text-charcoal/55 underline underline-offset-4"
        >
          Clear filters
        </button>
      </aside>
      {open && (
        <div className="fixed inset-0 z-50 bg-charcoal/30 lg:hidden" onClick={() => setOpen(false)}>
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Product filters"
            className="ml-auto h-full w-[min(88vw,380px)] overflow-y-auto bg-ivory p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-3xl text-walnut">Filter pieces</h2>
              <button onClick={() => setOpen(false)} aria-label="Close filters">
                <X />
              </button>
            </div>
            <div className="mt-8 space-y-5">{fields}</div>
          </aside>
        </div>
      )}
    </>
  )
}
