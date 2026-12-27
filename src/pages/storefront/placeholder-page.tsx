import { Link, useLocation } from 'react-router-dom'
import { Button } from '@/components/ui/button'
export function PlaceholderPage() {
  const { pathname } = useLocation()
  const title =
    pathname === '/shop'
      ? 'The collection'
      : pathname.includes('admin')
        ? 'Admin access'
        : pathname
            .split('/')
            .filter(Boolean)
            .map((part) => part.replaceAll('-', ' '))
            .join(' / ') || 'Atelier House'
  const admin = pathname.includes('admin')
  return (
    <section className="mx-auto max-w-5xl px-5 py-24 lg:px-8">
      <p className="text-xs uppercase tracking-[0.22em] text-bronze">
        {admin ? 'Secure area' : 'Phase 01 foundation'}
      </p>
      <h1 className="mt-5 max-w-2xl font-display text-6xl capitalize leading-none text-walnut">
        {title}
      </h1>
      <p className="mt-7 max-w-xl text-lg leading-8 text-charcoal/70">
        {admin
          ? 'Admin functionality is intentionally disabled until Supabase authentication and authorization are configured.'
          : 'This route is prepared for the next phase of the Atelier House catalogue experience.'}
      </p>
      <Button asChild className="mt-9">
        <Link to="/">Return home</Link>
      </Button>
    </section>
  )
}
