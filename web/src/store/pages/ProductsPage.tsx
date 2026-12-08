import { useMemo, useState } from 'react'
import { breadcrumbSchema, itemListSchema } from '../../../../shared/structuredData'
import ProductGrid from '../ProductGrid'
import { categoryHref, categoryName, featuredCategories, slugify } from '../storeData'
import { useSeo } from '../seo'
import { useProducts } from '../useProducts'

export default function ProductsPage() {
  const catalog = useProducts()
  useSeo({
    title: 'Ultrasound Machines, Probes & Spare Parts in Pakistan | WTS',
    description:
      'Browse ultrasound machines, probes and transducers, spare parts and accessories available through Wellness Technical Solutions in Pakistan. Request pricing and availability.',
    canonicalPath: '/products',
    image: '/machines.webp',
    jsonLd: [
      itemListSchema('Ultrasound equipment categories', [
        { name: 'Ultrasound machines', path: '/products/category/machines' },
        { name: 'Ultrasound probes & transducers', path: '/products/category/probes' },
        { name: 'Ultrasound spare parts', path: '/products/category/spare-parts' },
        { name: 'Ultrasound accessories', path: '/products/category/accessories' },
      ]),
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
      ]),
    ],
  })
  const [query, setQuery] = useState(() => new URLSearchParams(window.location.search).get('q') ?? '')
  const categories = useMemo(() => {
    const databaseCategories = catalog.products
      .map((product) => product.category)
      .filter((category): category is string => Boolean(category))
    return Array.from(new Map(
      [...featuredCategories.map((item) => item.category), ...databaseCategories]
        .map((category) => [slugify(category), category] as const),
    ).values())
  }, [catalog.products])
  const filtered = catalog.products.filter((product) =>
    `${product.name} ${product.category ?? ''} ${product.description ?? ''}`.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <section className="store-page-section">
      <div className="store-container">
        <div className="store-page-heading">
          <div><p className="store-eyebrow">WTS PRODUCT CATALOG</p><h1>Ultrasound machines & parts</h1><p>Browse ultrasound machines, probes, spare parts and accessories available in Pakistan. Contact our team for specifications, compatibility and current pricing.</p></div>
          <span className="store-heading-count">{catalog.loading ? 'Loading catalog' : `${catalog.products.length} products`}</span>
        </div>
        <div className="store-catalog-tools">
          <nav className="store-category-filter" aria-label="Product categories">
            <a className="is-current" href="/products" aria-current="page">All products</a>
            {categories.map((category) => (
              <a key={category} href={categoryHref(category)}>{categoryName(category)}</a>
            ))}
          </nav>
          <label className="store-search">
            <span className="store-search-icon" aria-hidden="true">⌕</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" aria-label="Search products" />
          </label>
        </div>
        <ProductGrid
          products={filtered}
          loading={catalog.loading}
          error={catalog.error}
          retry={catalog.retry}
          emptyMessage={query ? 'No products match your search.' : 'The catalog is being updated. Contact us for current availability.'}
        />
      </div>
    </section>
  )
}
