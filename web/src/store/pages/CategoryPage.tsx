import { useMemo } from 'react'
import { categorySeo } from '../../../../shared/site'
import { productPath } from '../../../../shared/slugs'
import { breadcrumbSchema, itemListSchema } from '../../../../shared/structuredData'
import ProductGrid from '../ProductGrid'
import { categoryName, featuredCategories, slugify } from '../storeData'
import { useSeo } from '../seo'
import { useProducts } from '../useProducts'

export default function CategoryPage({ categorySlug }: { categorySlug: string }) {
  const catalog = useProducts()
  const category = useMemo(() => {
    const storedCategory = catalog.products.find((product) => slugify(product.category ?? '') === categorySlug)?.category
    return storedCategory ?? featuredCategories.find((item) => slugify(item.category) === categorySlug)?.category ?? categorySlug
  }, [catalog.products, categorySlug])
  const products = catalog.products.filter((product) => slugify(product.category ?? '') === categorySlug)
  const seoEntry = categorySeo[categorySlug]
  const displayName = seoEntry?.name ?? categoryName(category)
  const canonicalPath = `/products/category/${encodeURIComponent(categorySlug)}`

  useSeo({
    title: `${displayName} in Pakistan | WTS`,
    description:
      seoEntry?.metaDescription ??
      `Browse ${displayName.toLowerCase()} available through Wellness Technical Solutions in Pakistan. Compare options, request pricing and ask our team about compatibility and support.`,
    canonicalPath,
    image: seoEntry?.image,
    jsonLd: [
      itemListSchema(
        `${displayName} in Pakistan`,
        products.map((product) => ({ name: product.name, path: productPath(product) })),
      ),
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
        { name: displayName, path: canonicalPath },
      ]),
    ],
  })

  return (
    <section className="store-page-section">
      <div className="store-container">
        <nav className="store-breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span>/</span><a href="/products">Products</a><span>/</span><span>{displayName}</span>
        </nav>
        <div className="store-page-heading">
          <div>
            <p className="store-eyebrow">SHOP BY CATEGORY</p>
            <h1>{displayName}</h1>
            <p>{seoEntry?.description ?? 'Explore products in this collection and contact our team for details.'}</p>
          </div>
          {!catalog.loading && <span className="store-heading-count">{products.length} {products.length === 1 ? 'product' : 'products'}</span>}
        </div>
        <ProductGrid
          products={products}
          loading={catalog.loading}
          error={catalog.error}
          retry={catalog.retry}
          emptyMessage="There are no products in this category right now. Contact us and we may still be able to help."
        />
      </div>
    </section>
  )
}
