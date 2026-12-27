import { lazy, Suspense, type ReactNode } from 'react'
import { createBrowserRouter } from 'react-router-dom'

const AdminAuthBoundary = lazy(() =>
  import('@/features/auth/admin-auth-boundary').then((module) => ({
    default: module.AdminAuthBoundary,
  })),
)
const AdminRoute = lazy(() =>
  import('@/features/auth/admin-route').then((module) => ({ default: module.AdminRoute })),
)
const StorefrontLayout = lazy(() =>
  import('@/layouts/storefront-layout').then((module) => ({ default: module.StorefrontLayout })),
)
const HomePage = lazy(() =>
  import('@/pages/storefront/home-page').then((module) => ({ default: module.HomePage })),
)
const ShopPage = lazy(() =>
  import('@/pages/storefront/shop-page').then((module) => ({ default: module.ShopPage })),
)
const CategoryPage = lazy(() =>
  import('@/pages/storefront/category-page').then((module) => ({ default: module.CategoryPage })),
)
const ProductPage = lazy(() =>
  import('@/pages/storefront/product-page').then((module) => ({ default: module.ProductPage })),
)
const CollectionsPage = lazy(() =>
  import('@/pages/storefront/collections-page').then((module) => ({
    default: module.CollectionsPage,
  })),
)
const CollectionPage = lazy(() =>
  import('@/pages/storefront/collections-page').then((module) => ({
    default: module.CollectionPage,
  })),
)
const AboutPage = lazy(() =>
  import('@/pages/storefront/about-page').then((module) => ({ default: module.AboutPage })),
)
const GalleryPage = lazy(() =>
  import('@/pages/storefront/gallery-page').then((module) => ({ default: module.GalleryPage })),
)
const ContactPage = lazy(() =>
  import('@/pages/storefront/contact-page').then((module) => ({ default: module.ContactPage })),
)
const PrivacyPage = lazy(() =>
  import('@/pages/storefront/privacy-page').then((module) => ({ default: module.PrivacyPage })),
)
const NotFoundPage = lazy(() =>
  import('@/pages/not-found-page').then((module) => ({ default: module.NotFoundPage })),
)
const AdminLoginPage = lazy(() =>
  import('@/pages/admin/admin-login-page').then((module) => ({ default: module.AdminLoginPage })),
)
const AdminLayout = lazy(() =>
  import('@/pages/admin/admin-layout').then((module) => ({ default: module.AdminLayout })),
)
const AdminDashboardPage = lazy(() =>
  import('@/pages/admin/admin-dashboard-page').then((module) => ({
    default: module.AdminDashboardPage,
  })),
)
const AdminUnavailablePage = lazy(() =>
  import('@/pages/admin/admin-unavailable-page').then((module) => ({
    default: module.AdminUnavailablePage,
  })),
)
const AdminProductsPage = lazy(() =>
  import('@/pages/admin/admin-products-page').then((m) => ({ default: m.AdminProductsPage })),
)
const AdminProductEditorPage = lazy(() =>
  import('@/pages/admin/admin-product-editor-page').then((m) => ({
    default: m.AdminProductEditorPage,
  })),
)
const AdminProfilePage = lazy(() =>
  import('@/pages/admin/admin-profile-page').then((m) => ({ default: m.AdminProfilePage })),
)
const AdminCollectionsPage = lazy(() =>
  import('@/pages/admin/admin-collections-page').then((m) => ({ default: m.AdminCollectionsPage })),
)
const AdminContentPages = lazy(() =>
  import('@/pages/admin/admin-content-pages').then((m) => ({ default: m.AdminContentRouter })),
)

const fallback = (
  <div className="grid min-h-screen place-items-center bg-ivory text-xs uppercase tracking-[.16em] text-walnut">
    Loading Atelier House…
  </div>
)
const load = (element: ReactNode) => <Suspense fallback={fallback}>{element}</Suspense>

export const router = createBrowserRouter([
  {
    path: '/admin',
    element: load(<AdminAuthBoundary />),
    children: [
      { path: 'login', element: load(<AdminLoginPage />) },
      {
        element: load(<AdminRoute />),
        children: [
          {
            element: load(<AdminLayout />),
            children: [
              { index: true, element: load(<AdminDashboardPage />) },
              { path: 'products', element: load(<AdminProductsPage />) },
              { path: 'products/new', element: load(<AdminProductEditorPage />) },
              { path: 'products/:id/edit', element: load(<AdminProductEditorPage />) },
              {
                path: 'categories',
                element: load(<AdminContentPages />),
                handle: { component: 'categories' },
              },
              { path: 'collections', element: load(<AdminCollectionsPage />) },
              {
                path: 'banners',
                element: load(<AdminContentPages />),
                handle: { component: 'banners' },
              },
              {
                path: 'settings',
                element: load(<AdminContentPages />),
                handle: { component: 'settings' },
              },
              { path: 'profile', element: load(<AdminProfilePage />) },
              {
                path: 'staff',
                element: load(<AdminContentPages />),
                handle: { component: 'staff' },
              },
              {
                path: 'audit',
                element: load(<AdminContentPages />),
                handle: { component: 'audit' },
              },
              {
                path: 'media',
                element: load(<AdminContentPages />),
                handle: { component: 'media' },
              },
              { path: '*', element: load(<AdminUnavailablePage />) },
            ],
          },
        ],
      },
    ],
  },
  {
    path: '/',
    element: load(<StorefrontLayout />),
    children: [
      { index: true, element: load(<HomePage />) },
      { path: 'shop', element: load(<ShopPage />) },
      { path: 'category/:slug', element: load(<CategoryPage />) },
      { path: 'product/:slug', element: load(<ProductPage />) },
      { path: 'collections', element: load(<CollectionsPage />) },
      { path: 'collections/:slug', element: load(<CollectionPage />) },
      {
        path: 'new-arrivals',
        element: load(
          <ShopPage
            title="New arrivals"
            intro="The latest pieces to join the Atelier House collection."
            onlyNewArrivals
          />,
        ),
      },
      { path: 'about', element: load(<AboutPage />) },
      { path: 'gallery', element: load(<GalleryPage />) },
      { path: 'contact', element: load(<ContactPage />) },
      { path: 'privacy', element: load(<PrivacyPage />) },
    ],
  },
  { path: '*', element: load(<NotFoundPage />) },
])
