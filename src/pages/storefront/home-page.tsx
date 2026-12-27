import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { brand } from '@/config/brand'
import { useCatalogue } from '@/features/catalog/use-catalogue'
import { banners as demoBanners } from '@/features/catalog/data'
import { Button } from '@/components/ui/button'
import { FurnitureVisual } from '@/components/shared/furniture-visual'
import cabinet from '@/assets/furniture/cabinet.webp'

const heroLiving = '/images/furniture/hero-living-1600.webp'
const CategoryCard = lazy(() =>
  import('@/components/shared/category-card').then((module) => ({ default: module.CategoryCard })),
)
const ProductCard = lazy(() =>
  import('@/components/shared/product-card').then((module) => ({ default: module.ProductCard })),
)
const SectionHeading = lazy(() =>
  import('@/components/shared/section-heading').then((module) => ({
    default: module.SectionHeading,
  })),
)

export function HomePage() {
  const lowerFoldRef = useRef<HTMLDivElement>(null)
  const [showBelowFold, setShowBelowFold] = useState(false)
  useEffect(() => {
    const target = lowerFoldRef.current
    if (!target || typeof IntersectionObserver === 'undefined') {
      setShowBelowFold(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShowBelowFold(true)
          observer.disconnect()
        }
      },
      { rootMargin: '500px 0px' },
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [])
  const result = useCatalogue(showBelowFold ? 'homepage' : 'homepage-deferred', (repo) =>
    showBelowFold ? repo.listHomepageData() : Promise.resolve(null),
  )
  const categories = result.data?.categories ?? []
  const collections = result.data?.collections ?? []
  const banners = result.data?.banners ?? demoBanners
  const featured = result.data?.featured ?? []
  const arrivals = result.data?.arrivals ?? []
  return (
    <div>
      <section className="hero-section mx-auto grid max-w-7xl items-center gap-8 px-5 py-10 lg:grid-cols-[.82fr_1.18fr] lg:px-8 lg:py-16">
        <div className="order-2 lg:order-1">
          <p className="eyebrow">Furniture, thoughtfully made</p>
          <h1 className="mt-5 max-w-xl font-display text-[clamp(3.7rem,7vw,7.5rem)] leading-[.82] text-walnut">
            Spaces shaped by living.
          </h1>
          <p className="mt-8 max-w-md text-base leading-7 text-charcoal/70">
            A calm, tactile collection designed to bring warmth, balance and lasting character to
            the rooms you return to.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/shop">
                Shop the collection <ArrowRight size={16} />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/collections">Explore collections</Link>
            </Button>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <FurnitureVisual
            priority
            asset={{
              id: 'hero',
              alt: 'Editorial furniture composition',
              kind: 'remote',
              theme: 'ink',
              src: heroLiving,
              width: 1600,
              height: 1200,
            }}
            className="aspect-[4/3] lg:aspect-[1.18/1]"
          />
          <div className="mt-3 flex justify-between text-[10px] uppercase tracking-[.18em] text-charcoal/50">
            <span>Collection 01 / Atelier</span>
            <span>Illustrative demo</span>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8" aria-label="Homepage banners">
        <div className="grid gap-5 lg:grid-cols-3">
          {banners.map((banner) => (
            <Link
              key={banner.id}
              to={banner.ctaUrl ?? '/shop'}
              className="group overflow-hidden border border-walnut/10 bg-beige/20"
            >
              <FurnitureVisual
                asset={banner.image}
                className="aspect-[4/3] transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="p-5">
                <p className="eyebrow">Atelier House</p>
                <h2 className="mt-2 font-display text-3xl text-walnut">{banner.title}</h2>
                <p className="mt-2 text-sm leading-6 text-charcoal/65">{banner.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <div ref={lowerFoldRef} className="h-px" aria-hidden="true" />
      {showBelowFold && (
        <Suspense fallback={<div className="min-h-32" aria-hidden="true" />}>
          <>
            <section className="bg-beige/25 py-20">
              <div className="mx-auto max-w-7xl px-5 lg:px-8">
                <SectionHeading
                  eyebrow="Find your rhythm"
                  title="Shop by category"
                  description="Pieces for the rooms where life happens."
                />
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {categories.map((category) => (
                    <CategoryCard key={category.id} category={category} />
                  ))}
                </div>
              </div>
            </section>
            <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
              <SectionHeading
                eyebrow="The considered edit"
                title="Featured furniture"
                description="Quiet forms and honest materials, selected for everyday rituals."
                link={{ label: 'View all pieces', to: '/shop' }}
              />
              <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                {featured.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
            <section className="border-y border-walnut/10 bg-ivory py-20 pb-32">
              <div className="mx-auto max-w-7xl px-5 lg:px-8">
                <SectionHeading
                  eyebrow="A way of living"
                  title="Lifestyle collections"
                  description="Three points of view, one considered language."
                  link={{ label: 'See all collections', to: '/collections' }}
                />
                <div className="grid items-start gap-4 lg:grid-cols-3">
                  {collections.map((collection, index) => (
                    <Link
                      to={`/collections/${collection.slug}`}
                      key={collection.id}
                      className={`group relative overflow-hidden ${index === 1 ? 'lg:translate-y-12' : ''}`}
                    >
                      <FurnitureVisual
                        asset={collection.image}
                        className="aspect-[4/5] transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-charcoal p-5 text-white">
                        <p className="font-display text-3xl">{collection.name}</p>
                        <span className="mt-2 inline-flex items-center gap-2 text-xs uppercase tracking-[.14em]">
                          Explore <ArrowUpRight size={14} />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
            <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-24 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
              <div>
                <p className="eyebrow">Tamil Nadu craft, edited for today</p>
                <h2 className="mt-4 max-w-lg font-display text-5xl leading-[.92] text-walnut">
                  Make room for what matters.
                </h2>
                <p className="mt-6 max-w-md text-sm leading-7 text-charcoal/65">
                  {brand.description} The collection is presented as an illustrative demo, ready to
                  be shaped around the distinct character of your showroom.
                </p>
                <Link
                  to="/about"
                  className="mt-7 inline-flex items-center gap-2 text-sm text-walnut underline underline-offset-4"
                >
                  Read our story <ArrowRight size={15} />
                </Link>
              </div>
              <FurnitureVisual
                asset={{
                  id: 'story',
                  alt: 'Warm natural material study',
                  kind: 'remote',
                  theme: 'sand',
                  src: cabinet,
                  width: 1600,
                  height: 1200,
                }}
                className="aspect-[5/3]"
              />
            </section>
            <section className="bg-beige/25 py-20">
              <div className="mx-auto max-w-7xl px-5 lg:px-8">
                <SectionHeading
                  eyebrow="Just arrived"
                  title="New arrivals"
                  link={{ label: 'Discover new pieces', to: '/new-arrivals' }}
                />
                <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                  {arrivals.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            </section>
            <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
              <div className="flex flex-col items-start justify-between gap-8 border border-walnut/20 p-8 md:flex-row md:items-center md:p-12">
                <div>
                  <p className="eyebrow">Have a piece in mind?</p>
                  <h2 className="mt-3 font-display text-4xl text-walnut">Begin a conversation.</h2>
                  <p className="mt-4 max-w-lg text-sm leading-6 text-charcoal/65">
                    Our enquiry flow is ready for a verified client number and future product
                    details.
                  </p>
                </div>
                <Button asChild variant="outline">
                  <Link to="/contact">
                    Make an enquiry <ArrowRight size={16} />
                  </Link>
                </Button>
              </div>
            </section>
          </>
        </Suspense>
      )}
    </div>
  )
}
