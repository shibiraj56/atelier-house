import { Outlet } from 'react-router-dom'
import { SiteFooter } from '@/components/shared/site-footer'
import { SiteHeader } from '@/components/shared/site-header'
import { ScrollManager } from '@/components/shared/scroll-manager'
import { LanguageProvider } from '@/features/localization/language-context'
import { RouteSeo } from '@/components/shared/seo'
export function StorefrontLayout() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-ivory text-charcoal">
        <ScrollManager />
        <RouteSeo />
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </LanguageProvider>
  )
}
