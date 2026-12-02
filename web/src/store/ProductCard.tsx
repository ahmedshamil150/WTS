import type { Product } from '../admin/types'
import { categoryName, formatPrice, productEnquiryUrl, productImageUrl } from './storeData'

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="store-product-card">
      <a className="store-product-image" href={`/products/${encodeURIComponent(product.id)}`} aria-label={`View ${product.name}`}>
        <img src={productImageUrl(product)} alt={product.name} loading="lazy" />
        {product.category && <span className="store-product-category">{categoryName(product.category)}</span>}
      </a>
      <div className="store-product-info">
        <div>
          <h2><a href={`/products/${encodeURIComponent(product.id)}`}>{product.name}</a></h2>
          <p>{product.description || 'Contact our team for specifications and availability.'}</p>
        </div>
        <div className="store-product-bottom">
          <strong>{formatPrice(product.price)}</strong>
          <a href={productEnquiryUrl(product)} target="_blank" rel="noreferrer">Enquire <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>
  )
}
