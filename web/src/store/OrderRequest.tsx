import { useEffect, useState, type FormEvent } from 'react'
import { api } from '../api'
import type { Product } from '../admin/types'
import { formatPrice } from './storeData'
import { recordServiceHistory } from './reviewPrompt'

interface OrderContact {
  name: string
  phone: string
}

interface OrderResponse {
  id: string
  reference: string
  total: number | null
  price_on_request: boolean
  whatsapp_url: string
}

interface StoredOrder {
  reference: string
  quantity: number
  total: number | null
  priceOnRequest: boolean
  whatsappUrl: string
  at: string
}

const ORDER_PREFIX = 'wts:product-order:'

function orderStorageKey(productId: string): string {
  return `${ORDER_PREFIX}${productId}`
}

function readStoredOrder(key: string): StoredOrder | null {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<StoredOrder>
    if (typeof parsed.reference !== 'string' || typeof parsed.quantity !== 'number' || typeof parsed.whatsappUrl !== 'string') return null
    return {
      reference: parsed.reference,
      quantity: parsed.quantity,
      total: typeof parsed.total === 'number' ? parsed.total : null,
      priceOnRequest: parsed.priceOnRequest === true,
      whatsappUrl: parsed.whatsappUrl,
      at: typeof parsed.at === 'string' ? parsed.at : '',
    }
  } catch {
    return null
  }
}

function writeStoredOrder(key: string, order: StoredOrder) {
  try {
    window.localStorage.setItem(key, JSON.stringify(order))
  } catch {
    // Storage can be unavailable in private browsing; the current visit still works.
  }
}

function clearStoredOrder(key: string) {
  try {
    window.localStorage.removeItem(key)
  } catch {
    // Ignore unavailable storage.
  }
}

export default function OrderRequest({ product, contact }: { product: Product; contact: OrderContact }) {
  const storageKey = orderStorageKey(product.id)
  const [placed, setPlaced] = useState<StoredOrder | null>(() => readStoredOrder(storageKey))
  const [open, setOpen] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [email, setEmail] = useState('')
  const [address, setAddress] = useState('')
  const [website, setWebsite] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const stored = readStoredOrder(storageKey)
    setPlaced(stored)
    setOpen(false)
    setQuantity(1)
    setEmail('')
    setAddress('')
    setError('')
  }, [storageKey])

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (website.trim()) return
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 1000) {
      setError('Choose a quantity between 1 and 1000.')
      return
    }
    setSaving(true)
    setError('')
    try {
      const result = await api<OrderResponse>('/orders', {
        method: 'POST',
        body: JSON.stringify({
          name: contact.name,
          phone: contact.phone,
          email,
          address,
          website,
          items: [{ id: product.id, qty: quantity }],
        }),
      })
      const stored: StoredOrder = {
        reference: result.reference,
        quantity,
        total: result.total,
        priceOnRequest: result.price_on_request,
        whatsappUrl: result.whatsapp_url,
        at: new Date().toISOString(),
      }
      recordServiceHistory('order', result.reference)
      writeStoredOrder(storageKey, stored)
      setPlaced(stored)
      setOpen(false)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Your order request could not be sent. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const requestAnother = () => {
    clearStoredOrder(storageKey)
    setPlaced(null)
    setOpen(true)
  }

  if (placed) {
    return (
      <div className="store-order-panel store-order-placed" id="order-request">
        <p className="store-eyebrow">REQUEST SENT</p>
        <h3>We have your request.</h3>
        <p>
          Reference <strong>{placed.reference}</strong> for <strong>{placed.quantity} × {product.name}</strong>.
          Continue on WhatsApp and we will confirm the price, availability and delivery.
        </p>
        <p className="store-order-total">
          {placed.priceOnRequest || placed.total === null
            ? 'Price to be confirmed on WhatsApp.'
            : `Indicative total: ${formatPrice(placed.total)}`}
        </p>
        <div className="store-detail-actions">
          <a className="store-button store-button-dark" href={placed.whatsappUrl} target="_blank" rel="noreferrer">
            Confirm on WhatsApp <span aria-hidden="true">↗</span>
          </a>
          <button className="store-text-button" type="button" onClick={requestAnother}>Request another quantity</button>
        </div>
      </div>
    )
  }

  return (
    <div className="store-order-panel" id="order-request">
      <p className="store-eyebrow">ORDER REQUEST</p>
      <h3>Request this item.</h3>
      <p>Tell us the quantity you need. We will confirm the final price, stock and delivery with you on WhatsApp. No payment is taken online.</p>
      {!open ? (
        <button className="store-button store-button-light" type="button" onClick={() => setOpen(true)}>
          Request this item <span aria-hidden="true">→</span>
        </button>
      ) : (
        <form className="store-order-form" onSubmit={submit}>
          <div className="store-form-grid">
            <label>Quantity
              <input
                type="number"
                required
                min={1}
                max={1000}
                step={1}
                inputMode="numeric"
                value={quantity}
                onChange={(event) => setQuantity(Number(event.target.value))}
              />
            </label>
            <label>Email <span className="store-optional">(optional)</span>
              <input type="email" maxLength={254} autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
            </label>
          </div>
          <label>Delivery city / address <span className="store-optional">(optional)</span>
            <input maxLength={1000} autoComplete="street-address" value={address} onChange={(event) => setAddress(event.target.value)} placeholder="City or clinic address" />
          </label>
          <label className="store-honeypot" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} /></label>
          {error && <p className="store-form-error" role="alert">{error}</p>}
          <div className="store-order-form-actions">
            <button className="store-button store-button-dark" type="submit" disabled={saving}>{saving ? 'Sending request...' : 'Send order request'} <span aria-hidden="true">↗</span></button>
            <button className="store-text-button" type="button" onClick={() => setOpen(false)} disabled={saving}>Cancel</button>
          </div>
          <p className="store-form-note">We will use your saved name and phone number to confirm this request.</p>
        </form>
      )}
    </div>
  )
}
