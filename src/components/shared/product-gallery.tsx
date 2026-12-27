import { useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import type { Product } from '@/features/catalog/types'
import { FurnitureVisual } from './furniture-visual'
export function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState(false)
  const asset = product.gallery[active]
  const next = () => setActive((value) => (value + 1) % product.gallery.length)
  const prev = () =>
    setActive((value) => (value - 1 + product.gallery.length) % product.gallery.length)
  return (
    <>
      <div className="grid gap-3 lg:grid-cols-[6.5rem_1fr]">
        <div className="order-2 flex gap-3 lg:order-1 lg:flex-col">
          {product.gallery.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActive(index)}
              className={`overflow-hidden border-2 ${active === index ? 'border-walnut' : 'border-transparent'}`}
              aria-label={`View ${item.alt}`}
              aria-current={active === index}
            >
              <FurnitureVisual asset={item} className="h-20 w-16" />
            </button>
          ))}
        </div>
        <div className="group relative order-1 lg:order-2">
          <FurnitureVisual asset={asset} className="aspect-[4/5] w-full" />
          <button
            onClick={() => setLightbox(true)}
            className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-ivory px-4 py-3 text-xs uppercase tracking-[0.13em] text-walnut"
            aria-label="Enlarge product image"
          >
            <Maximize2 size={15} /> View larger
          </button>
        </div>
      </div>
      {lightbox && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-charcoal/80 p-5"
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} image viewer`}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setLightbox(false)
            if (event.key === 'ArrowRight') next()
            if (event.key === 'ArrowLeft') prev()
          }}
          tabIndex={-1}
        >
          <div className="relative w-full max-w-2xl">
            <FurnitureVisual asset={asset} className="aspect-[4/5] bg-ivory" />
            <button
              className="absolute right-3 top-3 grid h-10 w-10 place-items-center bg-ivory text-walnut"
              onClick={() => setLightbox(false)}
              aria-label="Close image viewer"
            >
              <X />
            </button>
            <button
              className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center bg-ivory text-walnut"
              onClick={prev}
              aria-label="Previous image"
            >
              <ChevronLeft />
            </button>
            <button
              className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center bg-ivory text-walnut"
              onClick={next}
              aria-label="Next image"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
