import { Breadcrumbs } from '@/components/shared/breadcrumbs'
import { GalleryGrid } from '@/components/shared/gallery-grid'
export function GalleryPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]} />
      <div className="mb-12 max-w-2xl">
        <p className="eyebrow">In the room</p>
        <h1 className="mt-4 font-display text-6xl leading-none text-walnut">
          A gallery of considered spaces.
        </h1>
        <p className="mt-5 text-base leading-7 text-charcoal/65">
          A visual study of texture, proportion and the everyday atmosphere we are building toward.
        </p>
      </div>
      <GalleryGrid />
    </section>
  )
}
