import { Link } from 'react-router-dom'
import { brand } from '@/config/brand'
export function SiteFooter() {
  return (
    <footer className="border-t border-walnut/10 bg-beige/25">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Link to="/" className="font-display text-3xl text-walnut">
            {brand.name}
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-charcoal/65">{brand.description}</p>
          <p className="mt-6 text-xs uppercase tracking-[0.14em] text-bronze">
            Illustrative demo brand
          </p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-bronze">Explore</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-charcoal/70">
            <Link to="/shop">Shop all</Link>
            <Link to="/collections">Collections</Link>
            <Link to="/new-arrivals">New arrivals</Link>
            <Link to="/about">Our story</Link>
          </div>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-bronze">Categories</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-charcoal/70">
            <Link to="/category/living-room">Living room</Link>
            <Link to="/category/bedroom">Bedroom</Link>
            <Link to="/category/dining-room">Dining room</Link>
            <Link to="/category/office-furniture">Office furniture</Link>
          </div>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-bronze">Contact</p>
          <div className="mt-4 flex flex-col gap-3 text-sm text-charcoal/70">
            <span>{brand.contact.email}</span>
            <span>{brand.contact.address}</span>
            <span>{brand.contact.hours}</span>
            <Link to="/contact" className="text-walnut underline underline-offset-4">
              Get in touch
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-walnut/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-xs text-charcoal/55 md:flex-row md:items-center md:justify-between lg:px-8">
          <span>© 2025 {brand.name}. Demo catalogue.</span>
          <Link to="/privacy" className="underline underline-offset-4">
            Privacy policy
          </Link>
          <span>
            Built by{' '}
            <a href="https://srcodelabs.com" className="text-walnut">
              SR Code Labs
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
