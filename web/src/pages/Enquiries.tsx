import { useEffect, useState } from 'react'
import { api } from '../api'
import { errorMessage, formatDate } from '../admin/format'
import type { ProductEnquiry } from '../admin/types'

function whatsappHref(phone: string): string {
  let digits = phone.replace(/\D/g, '')
  if (digits.startsWith('0') && digits.length === 11) digits = `92${digits.slice(1)}`
  return `https://wa.me/${digits}`
}

export default function EnquiriesPage() {
  const [enquiries, setEnquiries] = useState<ProductEnquiry[]>([])
  const [selected, setSelected] = useState<ProductEnquiry | null>(null)
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async () => {
    setError('')
    try {
      setEnquiries(await api<ProductEnquiry[]>('/enquiries'))
    } catch (reason) {
      setError(errorMessage(reason))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { void load() }, [])

  const filtered = enquiries.filter((enquiry) => {
    const haystack = `${enquiry.name} ${enquiry.phone} ${enquiry.product_name} ${enquiry.message ?? ''}`.toLowerCase()
    return haystack.includes(query.toLowerCase())
  })

  return (
    <section>
      <div className="admin-page-heading">
        <div><p className="admin-kicker">CUSTOMER LEADS</p><h1>Product enquiries</h1><p>Visitors who shared their name and number before contacting you on WhatsApp.</p></div>
        <button className="admin-secondary-button" type="button" onClick={() => void load()}>Refresh</button>
      </div>
      {error && <div className="admin-alert admin-alert-error" role="alert">{error}</div>}

      <section className="admin-panel">
        <div className="admin-toolbar">
          <input
            className="admin-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search name, number or product..."
            aria-label="Search product enquiries"
          />
          <span className="admin-toolbar-count">{filtered.length} enquiries</span>
        </div>
        {loading ? <div className="admin-empty">Loading product enquiries...</div> : filtered.length === 0 ? (
          <div className="admin-empty">{enquiries.length ? 'No enquiries match this search.' : 'No product enquiries have been captured yet.'}</div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Customer</th><th>Product</th><th>Contacted</th><th>Times</th><th>Message</th><th>Details</th></tr></thead>
              <tbody>
                {filtered.map((enquiry) => (
                  <tr key={enquiry.id}>
                    <td><strong>{enquiry.name}</strong><small className="admin-cell-subtitle">{enquiry.phone}</small></td>
                    <td>{enquiry.product_name}</td>
                    <td>{formatDate(enquiry.created_at)}</td>
                    <td>{enquiry.contact_count}</td>
                    <td className="admin-enquiry-preview">{enquiry.message || '—'}</td>
                    <td><button className="admin-inline-button" type="button" onClick={() => setSelected(enquiry)}>View details</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {selected && (
        <div className="admin-modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelected(null)
        }}>
          <section className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="enquiry-dialog-title">
            <div className="admin-modal-heading">
              <div><p className="admin-kicker">PRODUCT ENQUIRY</p><h2 id="enquiry-dialog-title">{selected.name}</h2></div>
              <button className="admin-icon-button" type="button" aria-label="Close dialog" onClick={() => setSelected(null)}>×</button>
            </div>
            <div className="admin-order-customer">
              <div><span>Product</span><strong>{selected.product_name}</strong></div>
              <div><span>Phone / WhatsApp</span><a href={`tel:${selected.phone}`}>{selected.phone}</a></div>
              <div><span>First contact</span><strong>{formatDate(selected.created_at)}</strong></div>
              <div><span>Last contact</span><strong>{formatDate(selected.updated_at)}</strong></div>
              <div><span>Enquiries</span><strong>{selected.contact_count}</strong></div>
            </div>
            <h3 className="admin-subheading">Message</h3>
            <p className="admin-repair-issue">{selected.message || 'No message was included.'}</p>
            <div className="admin-modal-actions">
              <a className="admin-primary-button" href={whatsappHref(selected.phone)} target="_blank" rel="noreferrer">Open WhatsApp <span aria-hidden="true">↗</span></a>
              <button className="admin-secondary-button" type="button" onClick={() => setSelected(null)}>Close</button>
            </div>
          </section>
        </div>
      )}
    </section>
  )
}
