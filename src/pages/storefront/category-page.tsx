import { useParams } from 'react-router-dom'
import { useCatalogue, useProductListing } from '@/features/catalog/use-catalogue'
import { Breadcrumbs } from '@/components/shared/breadcrumbs'
import { FurnitureVisual } from '@/components/shared/furniture-visual'
import { ProductCard } from '@/components/shared/product-card'
export function CategoryPage() {
  const { slug = '' } = useParams()
  const categories = useCatalogue('categories', (repo) => repo.listCategories())
  const category = categories.data?.find((item) => item.slug === slug)
  const itemsResult = useProductListing({ category: slug, pageSize: 48 })
  if (categories.loading)
    return (
      <section className="mx-auto max-w-5xl px-5 py-24 text-charcoal/60">Loading category…</section>
    )
  if (!category)
    return (
      <section className="mx-auto max-w-5xl px-5 py-24 lg:px-8">
        <p className="eyebrow">Category not found</p>
        <h1 className="mt-4 font-display text-6xl text-walnut">Let’s find another room.</h1>
      </section>
    )
  const items = itemsResult.data?.items ?? []
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Shop', to: '/shop' },
          { label: category.name },
        ]}
      />
      <div className="grid items-end gap-8 border-b border-walnut/10 pb-12 lg:grid-cols-[1fr_22rem]">
        <div>
          <p className="eyebrow">Shop by room</p>
          <h1 className="mt-4 font-display text-6xl leading-none text-walnut">{category.name}</h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-charcoal/65">
            {category.description}
          </p>
        </div>
        <FurnitureVisual asset={category.image} className="aspect-[4/3]" />
      </div>
      <div className="mt-14 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
