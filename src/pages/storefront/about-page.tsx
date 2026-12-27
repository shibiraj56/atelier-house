import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { brand } from '@/config/brand'
import { FurnitureVisual } from '@/components/shared/furniture-visual'
import heroLiving from '@/assets/furniture/hero-living.webp'
export function AboutPage() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="eyebrow">Our point of view</p>
          <h1 className="mt-4 max-w-xl font-display text-7xl leading-[.86] text-walnut">
            A quieter way to furnish a room.
          </h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-charcoal/70">
            {brand.description} This illustrative story is a placeholder for each showroom’s own
            voice, values and material language.
          </p>
        </div>
        <FurnitureVisual
          asset={{
            id: 'about',
            alt: 'Editorial furniture material composition',
            kind: 'remote',
            theme: 'clay',
            src: heroLiving,
            width: 1600,
            height: 1200,
          }}
          className="aspect-[4/5]"
        />
      </div>
      <div className="mx-auto mt-24 grid max-w-4xl gap-12 border-y border-walnut/10 py-16 md:grid-cols-2">
        <div>
          <p className="eyebrow">01 / Considered forms</p>
          <h2 className="mt-4 font-display text-4xl text-walnut">Less noise, more belonging.</h2>
        </div>
        <p className="text-sm leading-7 text-charcoal/65">
          Furniture is at its best when it supports the rituals around it. We use proportion,
          texture and restraint to create pieces that stay relevant as a room, and a life, evolves.
        </p>
      </div>
      <div className="mt-24 text-center">
        <p className="eyebrow">Find your next piece</p>
        <h2 className="mt-4 font-display text-5xl text-walnut">
          Start with the room you return to.
        </h2>
        <Link
          to="/shop"
          className="mt-7 inline-flex items-center gap-2 text-sm text-walnut underline underline-offset-4"
        >
          Explore the collection <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  )
}
