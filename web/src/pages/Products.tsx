import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { api, fetchImageBlobUrl } from '../api'
import { errorMessage, formatMoney } from '../admin/format'
import type { Product, StoreImage } from '../admin/types'

const MAX_IMAGES = 10

interface ProductInput {
  name: string
  description: string
  specs: string
  price: string
  priceOnRequest: boolean
  category: string
  stock: string
  images: string[]
}

function emptyForm(): ProductInput {
  return {
    name: '',
    description: '',
    specs: '',
    price: '',
    priceOnRequest: false,
    category: '',
    stock: '0',
    images: [],
  }
}

function imageId(url: string): string | null {
  const match = url.match(/\/api\/images\/([^/]+)\/raw/)
  return match ? match[1] : null
}

function ProductThumb({ url }: { url: string }) {
  const [src, setSrc] = useState('')

  useEffect(() => {
    let active = true
    let objectUrl = ''
    const id = imageId(url)
    if (id) {
      fetchImageBlobUrl(id)
        .then((blobUrl) => {
          if (!active) {
            URL.revokeObjectURL(blobUrl)
            return
          }
          objectUrl = blobUrl
          setSrc(blobUrl)
        })
        .catch(() => { if (active) setSrc('') })
    } else {
      setSrc(url)
    }
    return () => {
      active = false
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [url])

  return src
    ? <img className="admin-image-thumb" src={src} alt="" />
    : <span className="admin-image-thumb admin-image-thumb-empty" aria-hidden="true" />
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [images, setImages] = useState<StoreImage[]>([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState<Product | null>(null)
  const [formOpen, setFormOpen] = useState(false)
  const [form, setForm] = useState<ProductInput>(emptyForm)
  const [libraryChoice, setLibraryChoice] = useState('')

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

  const closeForm = () => {
    setEditing(null)
    setFormOpen(false)
    setForm(emptyForm())
    setLibraryChoice('')
  }

  const openNew = () => {
    setEditing(null)
    setForm(emptyForm())
    setFormOpen(true)
    setLibraryChoice('')
    setError('')
  }

  const openEdit = (product: Product) => {
    setEditing(product)
    setFormOpen(true)
    setForm({
      name: product.name,
      description: product.description ?? '',
      specs: product.specs ?? '',
      price: product.price === null ? '' : String(product.price),
      priceOnRequest: product.price_on_request || product.price === null,
      category: product.category ?? '',
      stock: String(product.stock),
      images: product.images?.length ? product.images : product.image_url ? [product.image_url] : [],
    })
    setLibraryChoice('')
    setError('')
  }

  const uploadFiles = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? [])
    event.target.value = ''
    if (!files.length) return
    if (form.images.length + files.length > MAX_IMAGES) {
      setError(`A product can have up to ${MAX_IMAGES} images.`)
      return
    }
    setUploading(true)
    setError('')
    try {
      const urls: string[] = []
      for (const file of files) {
        const body = new FormData()
        body.append('file', file)
        const result = await api<{ id: string }>('/images', { method: 'POST', body })
        urls.push(`/api/images/${result.id}/raw`)
      }
      setForm((current) => ({ ...current, images: [...current.images, ...urls].slice(0, MAX_IMAGES) }))
      setImages(await api<StoreImage[]>('/images?limit=100'))
    } catch (reason) {
      setError(errorMessage(reason))
    } finally {
      setUploading(false)
    }
  }

  const addFromLibrary = () => {
    if (!libraryChoice) return
    const url = `/api/images/${libraryChoice}/raw`
    if (form.images.includes(url)) return
    if (form.images.length >= MAX_IMAGES) {
      setError(`A product can have up to ${MAX_IMAGES} images.`)
      return
    }
    setForm((current) => ({ ...current, images: [...current.images, url] }))
    setLibraryChoice('')
  }

  const moveImage = (index: number, direction: -1 | 1) => {
    setForm((current) => {
      const target = index + direction
      if (target < 0 || target >= current.images.length) return current
      const next = [...current.images]
      ;[next[index], next[target]] = [next[target], next[index]]
      return { ...current, images: next }
    })
  }

  const removeImage = (index: number) => {
    setForm((current) => ({ ...current, images: current.images.filter((_, itemIndex) => itemIndex !== index) }))
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const stock = Number(form.stock)
    const price = form.priceOnRequest ? null : Number(form.price)
    if (!Number.isInteger(stock) || stock < 0) {
      setError('Enter a whole-number stock quantity.')
      return
    }
    if (!form.priceOnRequest && (form.price.trim() === '' || price === null || !Number.isFinite(price) || price < 0)) {
      setError('Enter a valid non-negative price, or mark the product as price on request.')
      return
    }
    setSaving(true)
    setError('')
    try {
      const payload = {
        name: form.name,
        description: form.description,
        specs: form.specs,
        price,
        price_on_request: form.priceOnRequest,
        images: form.images,
        category: form.category,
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
      closeForm()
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
          <p>Manage your store catalog, galleries and pricing.</p>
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
              <thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Images</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {filtered.map((product) => (
                  <tr key={product.id}>
                    <td><strong>{product.name}</strong><small className="admin-cell-subtitle">{product.id.slice(0, 8)}</small></td>
                    <td>{product.category || '—'}</td>
                    <td>{product.price === null ? <span className="admin-status status-pending">On request</span> : formatMoney(product.price)}</td>
                    <td>{product.images?.length ?? 0}</td>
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
          if (event.target === event.currentTarget) closeForm()
        }}>
          <section className="admin-modal admin-modal-wide" role="dialog" aria-modal="true" aria-labelledby="product-form-title">
            <div className="admin-modal-heading">
              <div><p className="admin-kicker">{editing ? 'EDIT CATALOG ITEM' : 'NEW CATALOG ITEM'}</p><h2 id="product-form-title">{editing ? 'Edit product' : 'Add product'}</h2></div>
              <button className="admin-icon-button" type="button" aria-label="Close dialog" onClick={closeForm}>×</button>
            </div>
            <form className="admin-form" onSubmit={submit}>
              {error && <div className="admin-alert admin-alert-error" role="alert">{error}</div>}
              <label>Product name<input required maxLength={160} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
              <label>Description<textarea rows={4} maxLength={5000} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label>
              <label>Specifications<textarea rows={4} maxLength={5000} value={form.specs} onChange={(event) => setForm({ ...form, specs: event.target.value })} placeholder={'One per line, for example:\nDisplay: 15 inch LED\nProbe ports: 3\nWarranty: 12 months'} /><small className="admin-field-hint">Each line appears as a specification row on the product page. Use “Label: Value” for a clean two-column layout.</small></label>
              <div className="admin-form-row">
                <label>Price (PKR)
                  <input type="number" min="0" step="1" required={!form.priceOnRequest} disabled={form.priceOnRequest} value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} />
                  <span className="admin-checkbox">
                    <input type="checkbox" checked={form.priceOnRequest} onChange={(event) => setForm({ ...form, priceOnRequest: event.target.checked })} />
                    Price on request (hide the price)
                  </span>
                </label>
                <label>Stock quantity<input type="number" min="0" step="1" required value={form.stock} onChange={(event) => setForm({ ...form, stock: event.target.value })} /></label>
              </div>
              <label>Category<input maxLength={100} value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} placeholder="e.g. Machines, Probes, Spare Parts" /></label>

              <div className="admin-image-field">
                <span className="admin-field-label">Product images</span>
                <div className="admin-image-upload">
                  <input type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/avif" multiple disabled={uploading || form.images.length >= MAX_IMAGES} onChange={(event) => void uploadFiles(event)} />
                  <small className="admin-field-hint">{uploading ? 'Uploading images...' : `Upload up to ${MAX_IMAGES} images. The first image is the main photo.`}</small>
                </div>
                <div className="admin-image-library-add">
                  <select value={libraryChoice} onChange={(event) => setLibraryChoice(event.target.value)}>
                    <option value="">Choose from image library...</option>
                    {images
                      .filter((image) => !form.images.includes(`/api/images/${image.id}/raw`))
                      .map((image) => <option key={image.id} value={image.id}>{image.filename}</option>)}
                  </select>
                  <button className="admin-secondary-button" type="button" onClick={addFromLibrary} disabled={!libraryChoice}>Add image</button>
                </div>
                {form.images.length === 0 ? (
                  <div className="admin-empty admin-empty-small">No images selected. Upload new images or add one from the library.</div>
                ) : (
                  <div className="admin-image-list">
                    {form.images.map((url, index) => (
                      <div className="admin-image-item" key={url}>
                        <ProductThumb url={url} />
                        <div className="admin-image-meta">
                          <strong>{index === 0 ? 'Main image' : `Image ${index + 1}`}</strong>
                          <span>{images.find((image) => image.id === imageId(url))?.filename ?? 'Uploaded image'}</span>
                        </div>
                        <div className="admin-image-actions">
                          <button className="admin-inline-button" type="button" disabled={index === 0} onClick={() => moveImage(index, -1)} aria-label="Move image up">↑</button>
                          <button className="admin-inline-button" type="button" disabled={index === form.images.length - 1} onClick={() => moveImage(index, 1)} aria-label="Move image down">↓</button>
                          <button className="admin-inline-button danger" type="button" onClick={() => removeImage(index)}>Remove</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="admin-modal-actions">
                <button className="admin-secondary-button" type="button" onClick={closeForm}>Cancel</button>
                <button className="admin-primary-button" type="submit" disabled={saving || uploading}>{saving ? 'Saving...' : editing ? 'Save changes' : 'Create product'}</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </section>
  )
}
