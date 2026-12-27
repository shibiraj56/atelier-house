import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Product } from '@/features/catalog/types'
import { formatPrice } from '@/lib/format'
import { FurnitureVisual } from './furniture-visual'
export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group">
      <Link
        to={`/product/${product.slug}`}
        className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
      >
        <div className="relative">
          <FurnitureVisual asset={product.image} className="aspect-[4/5]" />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            {product.featured && (
              <span className="bg-ivory px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-walnut">
                Featured
              </span>
            )}
            {product.newArrival && (
              <span className="bg-walnut px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-white">
                New
              </span>
            )}
          </div>
          <span className="absolute bottom-4 right-4 grid h-10 w-10 translate-y-2 place-items-center bg-ivory text-walnut opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight size={17} />
          </span>
        </div>
        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-charcoal/45">
              {product.material || product.categoryName}
            </p>
            <h3 className="mt-1 font-display text-2xl text-walnut">{product.name}</h3>
          </div>
          <div className="text-right text-sm">
            <p
              className={product.discountPrice ? 'text-charcoal/45 line-through' : 'text-charcoal'}
            >
              {product.priceVisibility === 'request_quote'
                ? 'Request a quote'
                : formatPrice(product.price)}
            </p>
            {product.discountPrice && product.priceVisibility !== 'request_quote' && (
              <p className="text-walnut">{formatPrice(product.discountPrice)}</p>
            )}
          </div>
        </div>
        <p className="mt-3 flex items-center gap-2 text-xs text-charcoal/50">
          {product.availability}
          {product.customizable && <span aria-hidden="true">·</span>}
          {product.customizable ? 'Customizable' : ''}
        </p>
      </Link>
    </article>
  )
}
