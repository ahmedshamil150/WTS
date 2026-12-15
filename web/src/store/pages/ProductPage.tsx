import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { ApiError, api } from '../../api'
import type { Product } from '../../admin/types'
import { productPath, slugify } from '../../../../shared/slugs'
import { breadcrumbSchema, productSchema } from '../../../../shared/structuredData'
import OrderRequest from '../OrderRequest'
import { absoluteUrl, useSeo } from '../seo'
import { recordServiceHistory } from '../reviewPrompt'
import {
  categoryHref,
  categoryName,
  contactDetails,
  formatPrice,
  productEnquiryUrl,
  productImageUrls,
} from '../storeData'

interface StoredContact {
  name: string
  phone: string
  at: string
}

interface EnquiryResponse {
  id: string | null
  name: string
  phone: string
  product_name: string
  contact_count: number
  already_contacted: boolean
  whatsapp_url: string
}

interface SpecRow {
  label: string
  value: string
}

const CONTACT_PREFIX = 'wts:product-contact:'

function contactStorageKey(productId: string): string {
  return `${CONTACT_PREFIX}${productId}`
}

function readStoredContact(key: string): StoredContact | null {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<StoredContact>
    if (typeof parsed.name !== 'string' || typeof parsed.phone !== 'string') return null
    return { name: parsed.name, phone: parsed.phone, at: typeof parsed.at === 'string' ? parsed.at : '' }
  } catch {
    return null
  }
}

function writeStoredContact(key: string, contact: StoredContact) {
  try {
    window.localStorage.setItem(key, JSON.stringify(contact))
  } catch {
    // Private browsing can block storage; the revealed state still works for this visit.
  }
}

function clearStoredContact(key: string) {
  try {
    window.localStorage.removeItem(key)
  } catch {
    // Ignore unavailable storage.
  }
}

function parseSpecs(value: string): SpecRow[] {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const separator = line.indexOf(':')
      if (separator <= 0) return { label: '', value: line }
      return {
        label: line.slice(0, separator).trim(),
        value: line.slice(separator + 1).trim(),
      }
    })
    .filter((row) => row.value)
}

function EnquiryGate({ product }: { product: Product }) {
  const storageKey = contactStorageKey(product.id)
  const [contact, setContact] = useState<StoredContact | null>(() => readStoredContact(storageKey))
  const [name, setName] = useState(() => readStoredContact(storageKey)?.name ?? '')
  const [phone, setPhone] = useState(() => readStoredContact(storageKey)?.phone ?? '')
  const [website, setWebsite] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const stored = readStoredContact(storageKey)
    setContact(stored)
    setName(stored?.name ?? '')
    setPhone(stored?.phone ?? '')
    setError('')
  }, [storageKey])

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (website.trim()) return
    setSaving(true)
    setError('')
    try {
      const result = await api<EnquiryResponse>('/enquiries', {
        method: 'POST',
        body: JSON.stringify({ product_id: product.id, name, phone, website }),
      })
      const saved = { name: result.name, phone: result.phone, at: new Date().toISOString() }
      recordServiceHistory('enquiry', result.id ?? undefined)
      writeStoredContact(storageKey, saved)
      setContact(saved)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Your details could not be saved. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  const updateDetails = () => {
    clearStoredContact(storageKey)
    setContact(null)
    setError('')
  }

  if (contact) {
    return (
      <div className="store-enquiry-card store-enquiry-revealed" id="enquire">
        <p className="store-eyebrow">YOU ARE CONNECTED</p>
        <h2>Thanks, {contact.name}.</h2>
        <p>Our team has your details for <strong>{product.name}</strong>. Continue on WhatsApp and we will help you with pricing, compatibility and availability.</p>
        <div className="store-detail-actions">
          <a className="store-button store-button-dark" href={productEnquiryUrl(product, contact.name)} target="_blank" rel="noreferrer">
            Open WhatsApp <span aria-hidden="true">↗</span>
          </a>
          <a className="store-text-link" href={contactDetails.phones[0].href}>Call {contactDetails.phones[0].label}</a>
        </div>
        <OrderRequest product={product} contact={contact} />
        <p className="store-enquiry-footnote">We will reply to {contact.phone}. <button type="button" className="store-text-button" onClick={updateDetails}>Update my details</button></p>
      </div>
    )
  }

  return (
    <div className="store-enquiry-card" id="enquire">
      <p className="store-eyebrow">{product.price === null ? 'REQUEST PRICING' : 'ENQUIRE ABOUT THIS PRODUCT'}</p>
      <h2>Tell us how to reach you.</h2>
      <p>Share your name and phone number. We will reveal our WhatsApp contact link straight away so you can talk to our team.</p>
      <form className="store-enquiry-form" onSubmit={submit}>
        <div className="store-form-grid">
          <label>Your name<input required minLength={2} maxLength={120} autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Full name" /></label>
          <label>Phone / WhatsApp<input required minLength={7} maxLength={25} inputMode="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="e.g. 0323 5599943" /></label>
        </div>
        <label className="store-honeypot" aria-hidden="true">Website<input tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} /></label>
        {error && <p className="store-form-error" role="alert">{error}</p>}
        <button className="store-button store-button-dark" type="submit" disabled={saving}>{saving ? 'Saving your details...' : 'Continue to WhatsApp'} <span aria-hidden="true">↗</span></button>
        <p className="store-form-note">By continuing you agree to be contacted about this product. Your details are only shared with our team.</p>
      </form>
    </div>
  )
}

export default function ProductPage({ productId }: { productId: string }) {
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    let active = true
    setProduct(null)
    setLoading(true)
    setError('')
    setActiveImage(0)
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

  const images = useMemo(() => product ? productImageUrls(product) : [], [product])
  const specs = useMemo(() => parseSpecs(product?.specs ?? ''), [product?.specs])

  const seoDescription = product
    ? (product.description?.trim() ||
        `${product.name} available through Wellness Technical Solutions in Pakistan. Enquire about pricing, compatibility and availability.`)
    : 'Product details from Wellness Technical Solutions in Pakistan.'

  useSeo({
    title: product ? `${product.name} | WTS Pakistan` : 'Product details | Wellness Technical Solutions',
    description: seoDescription,
    canonicalPath: product ? productPath(product) : `/products/${encodeURIComponent(productId)}`,
    image: images[0] ? absoluteUrl(images[0]) : undefined,
    type: 'product',
    robots: product ? undefined : 'noindex, follow',
    jsonLd: product
      ? [
          productSchema({
            id: product.id,
            name: product.name,
            description: seoDescription,
            url: absoluteUrl(productPath(product)),
            images: images.map(absoluteUrl),
            category: product.category,
            price: product.price,
            priceOnRequest: product.price === null,
            inStock: product.stock > 0,
            specs: product.specs,
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Products', path: '/products' },
            ...(product.category
              ? [{ name: product.category, path: `/products/category/${encodeURIComponent(slugify(product.category))}` }]
              : []),
            { name: product.name, path: productPath(product) },
          ]),
        ]
      : [],
  })

  useEffect(() => {
    if (!product || window.location.hash !== '#enquire') return
    const timer = window.setTimeout(() => {
      document.getElementById('enquire')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 60)
    return () => window.clearTimeout(timer)
  }, [product])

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

  const currentImage = images[Math.min(activeImage, images.length - 1)] ?? images[0]

  return (
    <section className="store-page-section">
      <div className="store-container">
        <nav className="store-breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span>/</span><a href="/products">Products</a>
          {product.category && <><span>/</span><a href={categoryHref(product.category)}>{categoryName(product.category)}</a></>}
          <span>/</span><span>{product.name}</span>
        </nav>
        <div className="store-product-detail">
          <div className="store-product-gallery">
            <div className="store-product-detail-image"><img src={currentImage} alt={product.name} /></div>
            {images.length > 1 && (
              <div className="store-product-thumbs" aria-label="Product images">
                {images.map((image, index) => (
                  <button
                    type="button"
                    className={index === activeImage ? 'store-product-thumb is-active' : 'store-product-thumb'}
                    key={`${image}-${index}`}
                    onClick={() => setActiveImage(index)}
                    aria-label={`Show image ${index + 1} of ${images.length}`}
                    aria-pressed={index === activeImage}
                  >
                    <img src={image} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="store-product-detail-copy">
            <p className="store-eyebrow">{product.category ? categoryName(product.category) : 'WTS CATALOG'}</p>
            <h1>{product.name}</h1>
            <strong className={product.price === null ? 'store-detail-price is-on-request' : 'store-detail-price'}>{formatPrice(product.price)}</strong>
            <p className="store-detail-description">{product.description || 'Contact our team for specifications, compatibility and current availability.'}</p>
            <div className="store-product-availability">
              <span className={product.stock > 0 ? 'store-stock-dot is-available' : 'store-stock-dot'} />
              {product.stock > 0 ? 'Available to enquire' : 'Ask us about availability'}
            </div>
            <EnquiryGate product={product} />
            {specs.length > 0 && (
              <div className="store-product-specs">
                <h2>Specifications</h2>
                <dl className="store-spec-list">
                  {specs.map((spec, index) => (
                    <div className="store-spec-row" key={`${spec.label}-${index}`}>
                      {spec.label && <dt>{spec.label}</dt>}
                      <dd className={spec.label ? '' : 'is-wide'}>{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            <p className="store-detail-note">Our team can help you with product details and suitability for your equipment.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
