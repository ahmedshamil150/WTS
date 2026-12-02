import type { Product } from '../admin/types'
import ProductCard from './ProductCard'

export default function ProductGrid({
  products,
  loading,
  error,
  retry,
  emptyMessage = 'There are no products in this collection yet.',
}: {
  products: Product[]
  loading: boolean
  error: string
  retry: () => void
  emptyMessage?: string
}) {
  if (loading) {
    return <div className="store-state" role="status">Loading products...</div>
  }
  if (error) {
    return (
      <div className="store-state store-state-error" role="alert">
        <p>{error}</p>
        <button className="store-button store-button-dark" type="button" onClick={retry}>Try again</button>
      </div>
    )
  }
  if (products.length === 0) return <div className="store-state">{emptyMessage}</div>

  return (
    <div className="store-product-grid">
      {products.map((product) => <ProductCard key={product.id} product={product} />)}
    </div>
  )
}
