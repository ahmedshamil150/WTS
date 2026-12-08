import type { Product } from '../admin/types'
import { productPath } from '../../../shared/slugs'
import { categoryName, formatPrice, productImageUrl } from './storeData'

export default function ProductCard({ product }: { product: Product }) {
  const href = productPath(product)
  return (
    <article className="store-product-card">
      <a className="store-product-image" href={href} aria-label={`View ${product.name}`}>
        <img src={productImageUrl(product)} alt={product.name} loading="lazy" />
        {product.category && <span className="store-product-category">{categoryName(product.category)}</span>}
      </a>
      <div className="store-product-info">
        <div>
          <h2><a href={href}>{product.name}</a></h2>
          <p>{product.description || 'Contact our team for specifications and availability.'}</p>
        </div>
        <div className="store-product-bottom">
          <strong>{formatPrice(product.price)}</strong>
          <a href={`${href}#enquire`}>Enquire <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </article>
  )
}
