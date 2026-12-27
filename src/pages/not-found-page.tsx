import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
export function NotFoundPage() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-24 lg:px-8">
      <p className="eyebrow">404 / Page not found</p>
      <h1 className="mt-5 font-display text-7xl leading-none text-walnut">That room is empty.</h1>
      <p className="mt-6 max-w-md text-base leading-7 text-charcoal/65">
        The page you’re looking for doesn’t exist, but there is plenty more to explore.
      </p>
      <div className="mt-8 flex flex-wrap gap-5">
        <Link
          className="inline-flex items-center gap-2 text-sm text-walnut underline underline-offset-4"
          to="/"
        >
          Return home <ArrowRight size={15} />
        </Link>
        <Link
          className="inline-flex items-center gap-2 text-sm text-walnut underline underline-offset-4"
          to="/shop"
        >
          Browse the collection <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  )
}
