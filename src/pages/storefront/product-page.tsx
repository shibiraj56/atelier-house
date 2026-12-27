import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Check, Copy, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { useCatalogue, useProductListing } from '@/features/catalog/use-catalogue'
import { Breadcrumbs } from '@/components/shared/breadcrumbs'
import { ProductCard } from '@/components/shared/product-card'
import { formatPrice } from '@/lib/format'
import { ProductGallery } from '@/components/shared/product-gallery'
import { Seo } from '@/components/shared/seo'
import { useLanguage } from '@/features/localization/language-context'
import { productEnquiryMessage, whatsappUrl } from '@/features/enquiries/whatsapp'
export function ProductPage() {
  const { language } = useLanguage()
  const { slug = '' } = useParams()
  const productResult = useCatalogue(`product:${slug}`, (repo) => repo.getProduct(slug))
  const product = productResult.data
  const settingsResult = useCatalogue('product-settings', (repo) => repo.getPublicSettings())
  const [enquiryNote, setEnquiryNote] = useState('')
  const [copied, setCopied] = useState(false)
  const relatedResult = useProductListing({ category: product?.categorySlug, pageSize: 4 })
  if (productResult.loading)
    return (
      <section className="mx-auto max-w-5xl px-5 py-24 text-charcoal/60">Loading piece…</section>
    )
  if (productResult.error)
    return (
      <section className="mx-auto max-w-5xl px-5 py-24">
        <p className="eyebrow">Catalogue unavailable</p>
        <button className="mt-5 underline" onClick={productResult.retry}>
          Try again
        </button>
      </section>
    )
  if (!product)
    return (
      <section className="mx-auto max-w-5xl px-5 py-24 lg:px-8">
        <p className="eyebrow">Piece not found</p>
        <h1 className="mt-4 font-display text-6xl text-walnut">That piece has moved on.</h1>
        <p className="mt-5 text-charcoal/65">
          Explore the current collection for something that feels right.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-flex items-center gap-2 text-sm text-walnut underline underline-offset-4"
        >
          Browse all furniture <ArrowRight size={15} />
        </Link>
      </section>
    )
  const related = (relatedResult.data?.items ?? [])
    .filter((item) => item.id !== product.id)
    .slice(0, 3)
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
      <Seo
        title={`${product.name} | Atelier House`}
        description={product.description}
        path={`/product/${product.slug}`}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.name,
          description: product.description,
          sku: product.sku,
          category: product.categoryName,
          ...(product.priceVisibility === 'request_quote'
            ? {}
            : {
                offers: {
                  '@type': 'Offer',
                  priceCurrency: product.currency ?? 'INR',
                  price: product.discountPrice ?? product.price,
                  availability:
                    product.availability === 'In stock'
                      ? 'https://schema.org/InStock'
                      : 'https://schema.org/PreOrder',
                },
              }),
        }}
      />
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: product.categoryName, to: `/category/${product.categorySlug}` },
          { label: product.name },
        ]}
      />
      <div className="grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-20">
        <ProductGallery product={product} />
        <div className="lg:pt-5">
          <p className="eyebrow">{product.categoryName}</p>
          <h1 className="mt-4 font-display text-6xl leading-[.9] text-walnut">{product.name}</h1>
          <p className="mt-4 text-xs uppercase tracking-[.15em] text-charcoal/45">
            SKU {product.sku}
          </p>
          <div className="mt-8 flex items-center gap-3 text-lg">
            <span
              className={product.discountPrice ? 'text-charcoal/45 line-through' : 'text-charcoal'}
            >
              {product.priceVisibility === 'request_quote'
                ? 'Request a quote'
                : formatPrice(product.price)}
            </span>
            {product.discountPrice && product.priceVisibility !== 'request_quote' && (
              <span className="text-walnut">{formatPrice(product.discountPrice)}</span>
            )}
          </div>
          <p className="mt-6 max-w-lg text-sm leading-7 text-charcoal/70">{product.description}</p>
          <div className="mt-8 border-y border-walnut/10 py-5">
            <p className="flex items-center gap-2 text-sm text-charcoal">
              <Check size={16} className="text-bronze" /> {product.availability}
            </p>
            {product.customizable && (
              <p className="mt-3 flex items-center gap-2 text-sm text-charcoal">
                <Check size={16} className="text-bronze" /> Customization available
              </p>
            )}
          </div>
          <div className="mt-8 space-y-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 border border-walnut px-6 py-4 text-xs uppercase tracking-[.16em] text-walnut hover:bg-beige"
            >
              General enquiry <ArrowRight size={16} />
            </Link>
            <div className="border border-walnut/15 bg-beige/25 p-5">
              <p className="text-xs uppercase tracking-[.14em] text-bronze">Product enquiry</p>
              <label className="field-label mt-3">
                Your message
                <textarea
                  value={enquiryNote}
                  onChange={(event) => setEnquiryNote(event.target.value)}
                  className="field-input min-h-24"
                  placeholder="Tell us what you would like to know."
                />
              </label>
              {(() => {
                const message = productEnquiryMessage(
                  product,
                  settingsResult.data ?? null,
                  language,
                  enquiryNote,
                )
                const link = whatsappUrl(
                  settingsResult.data?.whatsappAvailable
                    ? settingsResult.data.whatsappNumber
                    : undefined,
                  message,
                )
                return (
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={async () => {
                        await navigator.clipboard?.writeText(message)
                        setCopied(true)
                      }}
                      className="inline-flex items-center gap-2 border border-walnut px-4 py-3 text-xs uppercase tracking-[.1em]"
                    >
                      <Copy size={15} /> {copied ? 'Copied' : 'Copy preview'}
                    </button>
                    {link ? (
                      <a
                        href={link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 bg-walnut px-4 py-3 text-xs uppercase tracking-[.1em] text-white"
                      >
                        WhatsApp enquiry <ExternalLink size={15} />
                      </a>
                    ) : (
                      <span className="text-xs leading-5 text-charcoal/60">
                        WhatsApp is not configured. Copy the prepared enquiry instead.
                      </span>
                    )}
                  </div>
                )
              })()}
            </div>
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-walnut/10 pt-8 text-sm">
            <div>
              <dt className="text-xs uppercase tracking-[.14em] text-charcoal/45">Material</dt>
              <dd className="mt-2 text-charcoal/75">{product.material}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[.14em] text-charcoal/45">Colour</dt>
              <dd className="mt-2 text-charcoal/75">{product.colour}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[.14em] text-charcoal/45">Dimensions</dt>
              <dd className="mt-2 text-charcoal/75">{product.dimensions}</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[.14em] text-charcoal/45">Care</dt>
              <dd className="mt-2 text-charcoal/75">{product.care}</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="mt-24">
        <p className="eyebrow">You may also like</p>
        <h2 className="mt-3 font-display text-4xl text-walnut">More from {product.categoryName}</h2>
        <div className="mt-8 grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
