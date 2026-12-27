import { ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useCatalogue, useProductListing } from '@/features/catalog/use-catalogue'
import { Breadcrumbs } from '@/components/shared/breadcrumbs'
import { FurnitureVisual } from '@/components/shared/furniture-visual'
import { ProductCard } from '@/components/shared/product-card'
export function CollectionsPage() {
  const result = useCatalogue('collections', (repo) => repo.listCollections())
  const collections = result.data ?? []
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Collections' }]} />
      <div className="mb-12 max-w-2xl">
        <p className="eyebrow">A way of living</p>
        <h1 className="mt-4 font-display text-6xl leading-none text-walnut">
          Lifestyle collections
        </h1>
        <p className="mt-5 text-base leading-7 text-charcoal/65">
          Three distinct moods, composed around the same belief: a room should feel like yours.
        </p>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {result.loading ? (
          <p className="text-charcoal/60">Loading collections…</p>
        ) : (
          collections.map((collection) => (
            <Link to={`/collections/${collection.slug}`} key={collection.id} className="group">
              <FurnitureVisual
                asset={collection.image}
                className="aspect-[4/5] transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <h2 className="mt-5 font-display text-3xl text-walnut">{collection.name}</h2>
              <p className="mt-2 text-sm leading-6 text-charcoal/60">{collection.description}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[.15em] text-walnut">
                Explore <ArrowUpRight size={14} />
              </span>
            </Link>
          ))
        )}
      </div>
    </section>
  )
}
export function CollectionPage() {
  const { slug = '' } = useParams()
  const result = useCatalogue(`collection:${slug}`, (repo) => repo.getCollection(slug))
  const collection = result.data
  const itemsResult = useProductListing({ collectionSlug: slug, pageSize: 48 })
  if (result.loading)
    return (
      <section className="mx-auto max-w-5xl px-5 py-24 text-charcoal/60">
        Loading collection…
      </section>
    )
  if (!collection)
    return (
      <section className="mx-auto max-w-5xl px-5 py-24 lg:px-8">
        <p className="eyebrow">Collection not found</p>
        <h1 className="mt-4 font-display text-6xl text-walnut">A new composition awaits.</h1>
      </section>
    )
  const items = itemsResult.data?.items ?? []
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Collections', to: '/collections' },
          { label: collection.name },
        ]}
      />
      <div className="grid items-center gap-10 bg-beige/30 p-6 md:grid-cols-[.9fr_1.1fr] md:p-10">
        <FurnitureVisual asset={collection.image} className="aspect-[4/3]" />
        <div>
          <p className="eyebrow">The collection edit</p>
          <h1 className="mt-4 font-display text-6xl leading-none text-walnut">{collection.name}</h1>
          <p className="mt-5 max-w-md text-base leading-7 text-charcoal/65">
            {collection.description}
          </p>
        </div>
      </div>
      <div className="mt-16">
        <p className="eyebrow">The pieces</p>
        <div className="mt-6 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
