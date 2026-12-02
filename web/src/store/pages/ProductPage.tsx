import { useEffect, useState } from 'react'
import { ApiError, api } from '../../api'
import type { Product } from '../../admin/types'
import { categoryHref, categoryName, formatPrice, generalEnquiryUrl, productEnquiryUrl, productImageUrl } from '../storeData'

export default function ProductPage({ productId }: { productId: string }) {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setProduct(null)
    setLoading(true)
    setError('')
    api<Product>(`/products/${encodeURIComponent(productId)}`)
      .then((row) => { if (active) setProduct(row) })
      .catch((reason: unknown) => {
        if (!active) return
        if (reason instanceof ApiError && reason.status === 404) setError('We could not find that product.')
        else setError(reason instanceof Error ? reason.message : 'Product details could not be loaded.')
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [productId])

  if (loading) return <section className="store-page-section"><div className="store-container"><div className="store-state" role="status">Loading product details...</div></div></section>
  if (!product) {
    return (
      <section className="store-page-section">
        <div className="store-container">
          <div className="store-state store-state-error" role="alert">{error || 'Product not found.'}<a className="store-button store-button-dark" href="/products">Browse all products</a></div>
        </div>
      </section>
    )
  }

  return (
    <section className="store-page-section">
      <div className="store-container">
        <nav className="store-breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span>/</span><a href="/products">Products</a>
          {product.category && <><span>/</span><a href={categoryHref(product.category)}>{categoryName(product.category)}</a></>}
          <span>/</span><span>{product.name}</span>
        </nav>
        <div className="store-product-detail">
          <div className="store-product-detail-image"><img src={productImageUrl(product)} alt={product.name} /></div>
          <div className="store-product-detail-copy">
            <p className="store-eyebrow">{product.category ? categoryName(product.category) : 'WTS CATALOG'}</p>
            <h1>{product.name}</h1>
            <strong className="store-detail-price">{formatPrice(product.price)}</strong>
            <p className="store-detail-description">{product.description || 'Contact our team for specifications, compatibility and current availability.'}</p>
            <div className="store-product-availability">
              <span className={product.stock > 0 ? 'store-stock-dot is-available' : 'store-stock-dot'} />
              {product.stock > 0 ? 'Available to enquire' : 'Ask us about availability'}
            </div>
            <div className="store-detail-actions">
              <a className="store-button store-button-dark" href={productEnquiryUrl(product)} target="_blank" rel="noreferrer">Enquire about this product <span aria-hidden="true">↗</span></a>
              <a className="store-text-link" href={generalEnquiryUrl('Hello, I have a question about a WTS product.')}>Ask a question</a>
            </div>
            <p className="store-detail-note">Our team can help you with product details and suitability for your equipment.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
