import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { env } from '@/config/env'

type SeoProps = {
  title: string
  description: string
  path?: string
  structuredData?: Record<string, unknown> | Record<string, unknown>[]
}

export function Seo({ title, description, path = '/', structuredData }: SeoProps) {
  useEffect(() => {
    document.title = title
    const set = (selector: string, attribute: string, value: string) => {
      const element = document.head.querySelector(selector) as
        HTMLMetaElement | HTMLLinkElement | null
      if (element) element.setAttribute(attribute, value)
    }
    set('meta[name="description"]', 'content', description)
    set('meta[property="og:title"]', 'content', title)
    set('meta[property="og:description"]', 'content', description)
    const siteUrl = env.VITE_SITE_URL.trim()
    const publicProduction =
      env.VITE_APP_MODE === 'production' && siteUrl && !/localhost|127\.0\.0\.1/i.test(siteUrl)
    set(
      'meta[name="robots"]',
      'content',
      publicProduction ? 'index, follow' : 'noindex, nofollow, noarchive',
    )
    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null
    if (publicProduction) {
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.rel = 'canonical'
        document.head.appendChild(canonical)
      }
      canonical.href = `${siteUrl.replace(/\/$/, '')}${path}`
    } else {
      canonical?.remove()
    }
    const existing = document.head.querySelector('script[data-route-structured-data]')
    existing?.remove()
    if (structuredData) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.dataset.routeStructuredData = 'true'
      script.textContent = JSON.stringify(structuredData)
      document.head.appendChild(script)
    }
  }, [description, path, structuredData, title])
  return null
}

export function RouteSeo() {
  const { pathname: path } = useLocation()
  const labels: Record<string, [string, string]> = {
    '/': [
      'Atelier House | Premium Tamil Nadu Furniture',
      'A considered collection of premium furniture for warm, enduring interiors.',
    ],
    '/shop': [
      'Shop Furniture | Atelier House',
      'Explore premium furniture made for considered Tamil Nadu interiors.',
    ],
    '/collections': [
      'Furniture Collections | Atelier House',
      'Discover curated furniture collections for everyday rituals.',
    ],
    '/new-arrivals': [
      'New Furniture Arrivals | Atelier House',
      'Explore the latest furniture pieces from Atelier House.',
    ],
    '/about': [
      'Our Story | Atelier House',
      'Learn about the considered approach behind Atelier House furniture.',
    ],
    '/gallery': [
      'Furniture Gallery | Atelier House',
      'Browse furniture and lifestyle interiors from Atelier House.',
    ],
    '/contact': [
      'Contact Atelier House',
      'Contact Atelier House for furniture enquiries and showroom information.',
    ],
  }
  const [title, description] =
    labels[path] ??
    (path.startsWith('/category/')
      ? [
          `${path.split('/').pop()?.replaceAll('-', ' ')} Furniture | Atelier House`,
          'Explore furniture for your home from Atelier House.',
        ]
      : path.startsWith('/collections/')
        ? [
            `Curated Furniture Collection | Atelier House`,
            'Explore a curated Atelier House furniture collection.',
          ]
        : ['Atelier House Furniture', 'Premium furniture for considered interiors.'])
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Atelier House',
    description,
  }
  return <Seo title={title} description={description} path={path} structuredData={organization} />
}
