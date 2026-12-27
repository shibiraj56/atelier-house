import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { FurnitureVisual } from './furniture-visual'
import { lifestyleGalleryAssets as assets } from '@/features/catalog/data'
export function GalleryGrid() {
  const [active, setActive] = useState<number | null>(null)
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (active === null) return
      if (event.key === 'Escape') setActive(null)
      if (event.key === 'ArrowRight') setActive((active + 1) % assets.length)
      if (event.key === 'ArrowLeft') setActive((active - 1 + assets.length) % assets.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])
  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {assets.map((asset, index) => (
          <button
            key={asset.id}
            onClick={() => setActive(index)}
            className={`text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze ${index % 3 === 0 ? 'md:row-span-2' : ''}`}
            aria-label={`Open ${asset.alt}`}
          >
            <FurnitureVisual
              asset={asset}
              className={index % 3 === 0 ? 'aspect-[3/4]' : 'aspect-square'}
            />
          </button>
        ))}
      </div>
      {active !== null && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-charcoal/80 p-5"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery viewer"
        >
          <div className="relative w-full max-w-3xl">
            <FurnitureVisual asset={assets[active]} className="aspect-[4/3] bg-ivory" />
            <button
              onClick={() => setActive(null)}
              className="absolute right-3 top-3 grid h-10 w-10 place-items-center bg-ivory text-walnut"
              aria-label="Close gallery"
            >
              <X />
            </button>
            <button
              onClick={() => setActive((active - 1 + assets.length) % assets.length)}
              className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center bg-ivory text-walnut"
              aria-label="Previous gallery image"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={() => setActive((active + 1) % assets.length)}
              className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center bg-ivory text-walnut"
              aria-label="Next gallery image"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
