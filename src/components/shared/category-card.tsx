import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Category } from '@/features/catalog/types'
import { FurnitureVisual } from './furniture-visual'
export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      to={`/category/${category.slug}`}
      className="group relative block min-h-64 overflow-hidden bg-beige focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
    >
      <FurnitureVisual
        asset={category.image}
        className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div className="relative flex h-full min-h-64 flex-col justify-end bg-walnut/10 p-6">
        <p className="max-w-[15rem] font-display text-3xl text-white drop-shadow-sm">
          {category.name}
        </p>
        <span className="mt-3 flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-white">
          Explore <ArrowUpRight size={14} />
        </span>
      </div>
    </Link>
  )
}
