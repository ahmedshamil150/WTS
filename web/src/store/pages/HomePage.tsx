import type { Product } from '../../admin/types'
import { itemListSchema } from '../../../../shared/structuredData'
import ProductGrid from '../ProductGrid'
import { categoryHref, featuredCategories, slugify } from '../storeData'
import { useSeo } from '../seo'
import { useProducts } from '../useProducts'

export default function HomePage() {
  const catalog = useProducts()
  useSeo({
    title: 'Ultrasound Machine Repair & Equipment in Pakistan | WTS',
    description:
      'Ultrasound machines, probes, spare parts and repair across Pakistan. We also buy used or broken ultrasound equipment. Call +92 323 5599943.',
    canonicalPath: '/',
    image: '/og-cover.jpg',
    jsonLd: [
      itemListSchema('Ultrasound services in Pakistan', [
        { name: 'Ultrasound machine repair', path: '/ultrasound-machine-repair-pakistan' },
        { name: 'Ultrasound probe repair', path: '/ultrasound-probe-repair-pakistan' },
        { name: 'Ultrasound maintenance', path: '/ultrasound-machine-maintenance-pakistan' },
        { name: 'Ultrasound machine price guide', path: '/ultrasound-machine-price-pakistan' },
        { name: 'Sell used or broken ultrasound equipment', path: '/sell-used-ultrasound-machine-pakistan' },
      ]),
    ],
  })
  const extraCategories = Array.from(new Set(catalog.products.map((product) => product.category).filter((category): category is string => Boolean(category))))
    .filter((category) => !featuredCategories.some((featured) => slugify(featured.category) === slugify(category)))

  const categories = [
    ...featuredCategories.map((category) => ({
      name: category.name,
      category: category.category,
      image: category.image,
      description: category.description,
    })),
    ...extraCategories.map((category) => ({
      name: category,
      category,
      image: '/machines.webp',
      description: `Browse ${category.toLowerCase()} in our store catalog.`,
    })),
  ]

  const featuredProducts: Product[] = catalog.products.slice(0, 4)

  return (
    <>
      <section className="store-home-hero">
        <div className="store-home-copy">
          <p className="store-eyebrow"><span /> WELLNESS TECHNICAL SOLUTIONS</p>
          <h1>Ultrasound equipment.{' '}<br /><em>Repair you can reach.</em></h1>
          <p>Ultrasound machines, probes, spare parts and repair services for clinics, hospitals and diagnostic centres across Pakistan.</p>
          <div className="store-home-actions">
            <a className="store-button store-button-dark" href="/products">Browse products <span aria-hidden="true">→</span></a>
            <a className="store-text-link" href="/repairs">Explore repair services <span aria-hidden="true">↗</span></a>
          </div>
          <div className="store-home-note"><span>+</span> Supporting healthcare providers across Pakistan</div>
        </div>
        <div className="store-home-art">
          <img src="/hero-1.webp" alt="Ultrasound equipment in a clinical setting" />
          <div className="store-home-art-caption"><span /> Technology for better diagnostics</div>
          <div className="store-home-stamp"><strong>WTS</strong><small>WELLNESS<br />TECHNICAL<br />SOLUTIONS</small></div>
        </div>
      </section>

      <section className="store-section store-category-section">
        <div className="store-container">
          <div className="store-section-heading">
            <div><p className="store-eyebrow">SHOP BY CATEGORY</p><h2>Equipment for every step<br />of the journey.</h2></div>
            <p>Browse our product ranges, from ultrasound systems and probes to parts and accessories.</p>
          </div>
          <div className="store-category-grid">
            {categories.map((category, index) => {
              const count = catalog.products.filter((product) => slugify(product.category ?? '') === slugify(category.category)).length
              return (
                <a className="store-category-card" href={categoryHref(category.category)} key={category.category}>
                  <div className="store-category-image">
                    <img src={category.image} alt="" loading="lazy" />
                    <span className="store-category-number">{String(index + 1).padStart(2, '0')}</span>
                    <span className="store-category-arrow" aria-hidden="true">↗</span>
                  </div>
                  <div className="store-category-title"><h3>{category.name}</h3><span>{catalog.loading ? 'Browse range' : catalog.error ? 'Ask for availability' : `${count} ${count === 1 ? 'item' : 'items'}`}</span></div>
                  <p>{category.description}</p>
                </a>
              )
            })}
          </div>
          <div className="store-centered-link"><a href="/products">View all products <span aria-hidden="true">→</span></a></div>
        </div>
      </section>

      <section className="store-section store-featured-section">
        <div className="store-container">
          <div className="store-section-heading">
            <div><p className="store-eyebrow">FROM OUR CATALOG</p><h2>Featured products.</h2></div>
            <a className="store-text-link" href="/products">See the full catalog <span aria-hidden="true">→</span></a>
          </div>
          <ProductGrid
            products={featuredProducts}
            loading={catalog.loading}
            error={catalog.error}
            retry={catalog.retry}
            emptyMessage="New products are being added to our catalog. Contact us for current availability."
          />
        </div>
      </section>

      <section className="store-home-service">
        <div className="store-container store-home-service-inner">
          <div><p className="store-eyebrow">NEED TECHNICAL SUPPORT?</p><h2>Equipment needs care, too.</h2><p>Talk to us about repair and service support — and about selling used or non-working ultrasound equipment.</p></div>
          <div className="store-home-service-actions">
            <a className="store-button store-button-light" href="/repairs">Our repair services <span aria-hidden="true">→</span></a>
            <a href="/sell-used-ultrasound-machine-pakistan">We buy old equipment <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </>
  )
}
