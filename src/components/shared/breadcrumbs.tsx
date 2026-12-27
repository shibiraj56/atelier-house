import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
export function Breadcrumbs({ items }: { items: { label: string; to?: string }[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-8 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.14em] text-charcoal/50"
    >
      {items.map((item, index) => (
        <span className="inline-flex items-center gap-2" key={`${item.label}-${index}`}>
          {index > 0 && <ChevronRight size={13} aria-hidden="true" />}
          {item.to ? (
            <Link className="hover:text-walnut" to={item.to}>
              {item.label}
            </Link>
          ) : (
            <span aria-current="page" className="text-charcoal/70">
              {item.label}
            </span>
          )}
        </span>
      ))}
    </nav>
  )
}
