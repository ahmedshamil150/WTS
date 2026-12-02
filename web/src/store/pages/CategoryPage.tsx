import { useMemo } from 'react'
import ProductGrid from '../ProductGrid'
import { categoryName, featuredCategories, slugify } from '../storeData'
import { useProducts } from '../useProducts'

export default function CategoryPage({ categorySlug }: { categorySlug: string }) {
  const catalog = useProducts()
  const category = useMemo(() => {
    const storedCategory = catalog.products.find((product) => slugify(product.category ?? '') === categorySlug)?.category
    return storedCategory ?? featuredCategories.find((item) => slugify(item.category) === categorySlug)?.category ?? categorySlug
  }, [catalog.products, categorySlug])
  const products = catalog.products.filter((product) => slugify(product.category ?? '') === categorySlug)

  return (
    <section className="store-page-section">
      <div className="store-container">
        <nav className="store-breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span>/</span><a href="/products">Products</a><span>/</span><span>{categoryName(category)}</span>
        </nav>
        <div className="store-page-heading">
          <div><p className="store-eyebrow">SHOP BY CATEGORY</p><h1>{categoryName(category)}</h1><p>Explore products in this collection and contact our team for details.</p></div>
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
