import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Search, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { brand } from '@/config/brand'
import { useLanguage } from '@/features/localization/language-context'
const links = [
  ['Shop', '/shop'],
  ['Collections', '/collections'],
  ['New arrivals', '/new-arrivals'],
  ['Our story', '/about'],
  ['Contact', '/contact'],
]
export function SiteHeader() {
  const { language, toggle, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const location = useLocation()
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    setOpen(false)
    setSearchOpen(false)
  }, [location.pathname])
  useEffect(() => {
    if (open) closeRef.current?.focus()
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        setSearchOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <header
      className="sticky top-0 z-50 isolate border-b border-walnut/10 bg-ivory shadow-[0_8px_28px_rgba(89,69,54,0.08)] backdrop-blur-sm"
      data-testid="site-header"
    >
      <div className="bg-walnut px-4 py-2 text-center text-[10px] uppercase tracking-[0.2em] text-white">
        A considered collection for everyday rituals
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
        <Link to="/" className="flex items-center gap-3 text-walnut">
          <span className="grid h-8 w-8 place-items-center border border-walnut text-[10px] tracking-[0.1em]">
            {brand.mark}
          </span>
          <span className="font-display text-[2rem] leading-none tracking-tight md:text-3xl">
            {brand.name}
          </span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {links.map(([label, to]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  'text-[11px] uppercase tracking-[0.17em] text-charcoal/65 transition-colors hover:text-walnut',
                  isActive && 'text-walnut',
                )
              }
            >
              {t(label)}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <button
            onClick={toggle}
            className="px-2 text-[10px] uppercase tracking-[.12em] text-walnut"
            aria-label={language === 'en' ? 'Tamil தமிழ்' : 'English EN'}
          >
            {language === 'en' ? 'தமிழ்' : 'EN'}
          </button>
          <Link
            to="/shop"
            className="grid h-10 w-10 place-items-center text-walnut hover:bg-beige/50"
            aria-label={t('Search products')}
            onClick={() => setSearchOpen(true)}
          >
            <Search size={18} />
          </Link>
          <Link
            to="/contact"
            className="hidden border border-walnut px-4 py-2.5 text-[10px] uppercase tracking-[0.16em] text-walnut transition-colors hover:bg-walnut hover:text-white md:inline-flex"
          >
            {t('Make an enquiry')}
          </Link>
          <button
            className="grid h-10 w-10 place-items-center text-walnut lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open navigation"
            aria-expanded={open}
          >
            <Menu />
          </button>
        </div>
      </div>
      {searchOpen && (
        <form action="/shop" className="border-t border-walnut/10 px-5 py-3 lg:px-8">
          <label className="sr-only" htmlFor="global-search">
            Search products
          </label>
          <div className="mx-auto flex max-w-7xl items-center gap-3">
            <Search size={16} className="text-charcoal/50" />
            <input
              id="global-search"
              name="q"
              autoFocus
              placeholder="Search the collection"
              className="w-full bg-transparent py-2 text-sm outline-none placeholder:text-charcoal/40"
            />
            <button type="button" onClick={() => setSearchOpen(false)} aria-label="Close search">
              <X size={16} />
            </button>
          </div>
        </form>
      )}
      {open && (
        <div
          className="fixed inset-0 top-[73px] z-40 bg-charcoal/30 lg:hidden"
          onClick={() => setOpen(false)}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="h-full w-[min(86vw,380px)] bg-ivory p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.18em] text-bronze">
                {t('Explore')}
              </span>
              <button
                ref={closeRef}
                onClick={() => setOpen(false)}
                aria-label="Close navigation"
                className="grid h-10 w-10 place-items-center"
              >
                <X />
              </button>
            </div>
            <nav className="mt-10" aria-label="Mobile primary">
              {links.map(([label, to]) => (
                <NavLink
                  key={to}
                  to={to}
                  className="block border-b border-walnut/10 py-4 font-display text-3xl text-walnut"
                >
                  {t(label)}
                </NavLink>
              ))}
            </nav>
            <Link
              to="/contact"
              className="mt-10 inline-flex bg-walnut px-5 py-3 text-xs uppercase tracking-[0.16em] text-white"
            >
              {t('Make an enquiry')}
            </Link>
          </aside>
        </div>
      )}
    </header>
  )
}
