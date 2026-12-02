import { useEffect, useState, type FormEvent } from 'react'
import { api } from '../api'
import { errorMessage, formatMoney } from '../admin/format'
import type { Product, StoreImage } from '../admin/types'

interface ProductInput {
  name: string
  description: string
  price: string
  image_url: string
  category: string
  stock: string
}

const emptyForm: ProductInput = {
  name: '',
  description: '',
  price: '',
  image_url: '',
  category: '',
  stock: '0',
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [images, setImages] = useState<StoreImage[]>([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState<Product | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState<ProductInput>(emptyForm)

  const load = async () => {
    setError('')
    try {
      const [productRows, imageResult] = await Promise.all([
        api<Product[]>('/products/admin'),
        api<StoreImage[]>('/images?limit=100'),
      ])
      setProducts(productRows)
      setImages(imageResult)
    } catch (reason) {
      setError(errorMessage(reason))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { void load() }, [])

  const openNew = () => {
    setEditing(null)
    setForm(emptyForm)
    setFormOpen(true)
    setError('')
  }

  const openEdit = (product: Product) => {
    setEditing(product)
    setFormOpen(true)
    setForm({
      name: product.name,
      description: product.description ?? '',
      price: String(product.price),
      image_url: product.image_url ?? '',
      category: product.category ?? '',
      stock: String(product.stock),
    })
    setError('')
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const price = Number(form.price)
    const stock = Number(form.stock)
    if (!Number.isFinite(price) || price < 0 || !Number.isInteger(stock) || stock < 0) {
      setError('Enter a valid non-negative price and whole-number stock quantity.')
      return
    }
    setSaving(true)
    setError('')
    try {
      const payload = {
        ...form,
        price,
        stock,
      }
      if (editing) {
        await api(`/products/${editing.id}`, {
          method: 'PATCH',
          body: JSON.stringify(payload),
        })
      } else {
        await api('/products', { method: 'POST', body: JSON.stringify(payload) })
      }
      setEditing(null)
      setFormOpen(false)
      setForm(emptyForm)
      await load()
    } catch (reason) {
      setError(errorMessage(reason))
    } finally {
      setSaving(false)
    }
  }

  const toggleProduct = async (product: Product) => {
    setError('')
    try {
      await api(`/products/${product.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ active: product.active ? 0 : 1 }),
      })
      await load()
    } catch (reason) {
      setError(errorMessage(reason))
    }
  }

  const archiveProduct = async (product: Product) => {
    if (!window.confirm(`Archive "${product.name}"? Existing orders will remain unchanged.`)) return
    setError('')
    try {
      await api(`/products/${product.id}`, { method: 'DELETE' })
      await load()
    } catch (reason) {
      setError(errorMessage(reason))
    }
  }

  const filtered = products.filter((product) => {
    const haystack = `${product.name} ${product.category ?? ''}`.toLowerCase()
    return haystack.includes(query.toLowerCase())
  })

  return (
    <section>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">CATALOG</p>
          <h1>Products</h1>
          <p>Manage your store catalog and availability.</p>
        </div>
        <button className="admin-primary-button" type="button" onClick={openNew}>Add product <span aria-hidden="true">+</span></button>
      </div>
      {error && <div className="admin-alert admin-alert-error" role="alert">{error}</div>}

      <section className="admin-panel">
        <div className="admin-toolbar">
          <input
            className="admin-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
          />
          <span className="admin-toolbar-count">{filtered.length} products</span>
        </div>
        {loading ? <div className="admin-empty">Loading products...</div> : filtered.length === 0 ? (
          <div className="admin-empty">{query ? 'No matching products.' : 'No products yet. Add one to get started.'}</div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {filtered.map((product) => (
                  <tr key={product.id}>
                    <td><strong>{product.name}</strong><small className="admin-cell-subtitle">{product.id.slice(0, 8)}</small></td>
                    <td>{product.category || '—'}</td>
                    <td>{formatMoney(product.price)}</td>
                    <td>{product.stock}</td>
                    <td><span className={`admin-status ${product.active ? 'status-active' : 'status-inactive'}`}>{product.active ? 'Active' : 'Inactive'}</span></td>
                    <td className="admin-actions">
                      <button className="admin-inline-button" type="button" onClick={() => openEdit(product)}>Edit</button>
                      <button className="admin-inline-button" type="button" onClick={() => void toggleProduct(product)}>
                        {product.active ? 'Deactivate' : 'Activate'}
                      </button>
                      <button className="admin-inline-button danger" type="button" onClick={() => void archiveProduct(product)}>Archive</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {formOpen && (
        <div className="admin-modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) { setEditing(null); setFormOpen(false); setForm(emptyForm) }
        }}>
          <section className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="product-form-title">
            <div className="admin-modal-heading">
              <div><p className="admin-kicker">{editing ? 'EDIT CATALOG ITEM' : 'NEW CATALOG ITEM'}</p><h2 id="product-form-title">{editing ? 'Edit product' : 'Add product'}</h2></div>
              <button className="admin-icon-button" type="button" aria-label="Close dialog" onClick={() => { setEditing(null); setFormOpen(false); setForm(emptyForm) }}>×</button>
            </div>
            <form className="admin-form" onSubmit={submit}>
              {error && <div className="admin-alert admin-alert-error" role="alert">{error}</div>}
              <label>Product name<input required maxLength={160} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
              <label>Description<textarea rows={4} maxLength={5000} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label>
              <div className="admin-form-row">
                <label>Price (PKR)<input type="number" min="0" step="1" required value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} /></label>
                <label>Stock quantity<input type="number" min="0" step="1" required value={form.stock} onChange={(event) => setForm({ ...form, stock: event.target.value })} /></label>
              </div>
              <label>Category<input maxLength={100} value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} placeholder="e.g. Recovery" /></label>
              <label>Product image
                <select value={form.image_url} onChange={(event) => setForm({ ...form, image_url: event.target.value })}>
                  <option value="">No image selected</option>
                  {form.image_url && !images.some((image) => `/api/images/${image.id}/raw` === form.image_url) && (
                    <option value={form.image_url}>Keep existing image</option>
                  )}
                  {images.map((image) => <option key={image.id} value={`/api/images/${image.id}/raw`}>{image.filename}</option>)}
                </select>
                <small className="admin-field-hint">Upload images in the Image library before selecting them here.</small>
              </label>
              <div className="admin-modal-actions">
                <button className="admin-secondary-button" type="button" onClick={() => { setEditing(null); setFormOpen(false); setForm(emptyForm) }}>Cancel</button>
                <button className="admin-primary-button" type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Save changes' : 'Create product'}</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </section>
  )
}
