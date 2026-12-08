import { findContentPage } from '../../shared/seoContent'
import { productIdFromSegment } from '../../shared/slugs'
import StoreLayout from './store/StoreLayout'
import AboutPage from './store/pages/AboutPage'
import CategoryPage from './store/pages/CategoryPage'
import ContactPage from './store/pages/ContactPage'
import ContentPage from './store/pages/ContentPage'
import GuidesPage from './store/pages/GuidesPage'
import HomePage from './store/pages/HomePage'
import ProductPage from './store/pages/ProductPage'
import ProductsPage from './store/pages/ProductsPage'
import RepairsPage from './store/pages/RepairsPage'
import { useSeo } from './store/seo'

function NotFoundPage() {
  useSeo({
    title: 'Page not found | Wellness Technical Solutions',
    description:
      'The page you requested could not be found. Browse ultrasound equipment and repair services from WTS Pakistan.',
    canonicalPath: window.location.pathname,
    robots: 'noindex, follow',
  })

  return (
    <section className="store-page-section">
      <div className="store-container">
        <div className="store-state">
          <p className="store-eyebrow">PAGE NOT FOUND</p>
          <h1>This page isn’t in our catalog.</h1>
          <p>Try browsing our products or return to the home page.</p>
          <a className="store-button store-button-dark" href="/">Go to home <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  )
}

function getRoute(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/') return { section: 'home' as const, title: 'Home', page: <HomePage /> }
  if (path === '/products') return { section: 'products' as const, title: 'Products', page: <ProductsPage /> }
  if (path === '/repairs') return { section: 'repairs' as const, title: 'Repair services', page: <RepairsPage /> }
  if (path === '/about') return { section: 'about' as const, title: 'About', page: <AboutPage /> }
  if (path === '/contact') return { section: 'contact' as const, title: 'Contact', page: <ContactPage /> }
  if (path === '/guides') return { section: 'home' as const, title: 'Ultrasound guides', page: <GuidesPage /> }

  const contentPage = findContentPage(path)
  if (contentPage) {
    return {
      section: contentPage.kind === 'service' ? 'repairs' as const : 'home' as const,
      title: contentPage.h1,
      page: <ContentPage page={contentPage} />,
    }
  }

  const categoryMatch = path.match(/^\/products\/category\/([^/]+)$/)
  if (categoryMatch) {
    try {
      return { section: 'products' as const, title: 'Product category', page: <CategoryPage categorySlug={decodeURIComponent(categoryMatch[1])} /> }
    } catch {
      return { section: 'products' as const, title: 'Not found', page: <NotFoundPage /> }
    }
  }

  const productMatch = path.match(/^\/products\/([^/]+)$/)
  if (productMatch) {
    try {
      return { section: 'products' as const, title: 'Product details', page: <ProductPage productId={productIdFromSegment(decodeURIComponent(productMatch[1]))} /> }
    } catch {
      return { section: 'products' as const, title: 'Not found', page: <NotFoundPage /> }
    }
  }

  return { section: 'home' as const, title: 'Not found', page: <NotFoundPage /> }
}

export default function App() {
  const route = getRoute(window.location.pathname)
  return (
    <StoreLayout activeSection={route.section} pageTitle={route.title}>
      {route.page}
    </StoreLayout>
  )
}
