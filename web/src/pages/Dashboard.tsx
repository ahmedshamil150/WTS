import { useEffect, useState } from 'react'
import { api } from '../api'
import type { AdminSummary } from '../admin/types'
import { errorMessage, formatDate, formatMoney } from '../admin/format'

type SummaryDestination = 'products' | 'orders' | 'images' | 'repairs' | 'enquiries'

export default function Dashboard({ onNavigate }: { onNavigate: (section: SummaryDestination) => void }) {
  const [summary, setSummary] = useState<AdminSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async () => {
    setError('')
    try {
      setSummary(await api<AdminSummary>('/admin/summary'))
    } catch (reason) {
      setError(errorMessage(reason))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { void load() }, [])

  const counts = summary?.counts

  return (
    <section>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">STORE OVERVIEW</p>
          <h1>Good to see you.</h1>
          <p>Here is what is happening with your store.</p>
        </div>
        <button className="admin-secondary-button" type="button" onClick={() => void load()}>Refresh</button>
      </div>

      {error && <div className="admin-alert admin-alert-error" role="alert">{error}</div>}

      <div className="admin-stat-grid">
        <button className="admin-stat-card" type="button" onClick={() => onNavigate('products')}>
          <span className="admin-stat-label">Total products</span>
          <strong>{loading ? '—' : counts?.products ?? 0}</strong>
          <span className="admin-stat-meta">{counts?.activeProducts ?? 0} active in the catalog</span>
        </button>
        <button className="admin-stat-card" type="button" onClick={() => onNavigate('orders')}>
          <span className="admin-stat-label">Order requests</span>
          <strong>{loading ? '—' : counts?.orders ?? 0}</strong>
          <span className="admin-stat-meta">{counts?.pendingOrders ?? 0} awaiting confirmation</span>
        </button>
        <button className="admin-stat-card" type="button" onClick={() => onNavigate('repairs')}>
          <span className="admin-stat-label">Repair requests</span>
          <strong>{loading ? '—' : counts?.repairJobs ?? 0}</strong>
          <span className="admin-stat-meta">{counts?.newRepairJobs ?? 0} new requests to review</span>
        </button>
        <button className="admin-stat-card" type="button" onClick={() => onNavigate('enquiries')}>
          <span className="admin-stat-label">Product enquiries</span>
          <strong>{loading ? '—' : counts?.enquiries ?? 0}</strong>
          <span className="admin-stat-meta">Leads captured before WhatsApp</span>
        </button>
      </div>

      <section className="admin-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>Recent order requests</h2>
            <p>Your latest customer requests.</p>
          </div>
          <button className="admin-text-button" type="button" onClick={() => onNavigate('orders')}>View all order requests</button>
        </div>
        {loading ? <div className="admin-empty">Loading recent order requests...</div> : !summary?.recentOrders.length ? (
          <div className="admin-empty">No order requests yet.</div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th></tr>
              </thead>
              <tbody>
                {summary.recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="admin-mono">#{order.id.slice(0, 8)}</td>
                    <td>{order.customer_name}</td>
                    <td>{formatDate(order.created_at)}</td>
                    <td>{order.price_on_request === 1 ? 'On request' : formatMoney(order.total)}</td>
                    <td><span className={`admin-status status-${order.status}`}>{order.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="admin-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>Recent repair requests</h2>
            <p>The latest support requests from the storefront.</p>
          </div>
          <button className="admin-text-button" type="button" onClick={() => onNavigate('repairs')}>View all requests</button>
        </div>
        {loading ? <div className="admin-empty">Loading repair requests...</div> : !summary?.recentRepairs.length ? (
          <div className="admin-empty">No repair requests yet.</div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Reference</th><th>Customer</th><th>Equipment</th><th>Date</th><th>Status</th></tr></thead>
              <tbody>
                {summary.recentRepairs.map((job) => (
                  <tr key={job.id}>
                    <td className="admin-mono">{job.id.slice(0, 8).toUpperCase()}</td>
                    <td>{job.customer_name}</td>
                    <td>{job.equipment_type}</td>
                    <td>{formatDate(job.created_at)}</td>
                    <td><span className={`admin-status status-${job.status}`}>{job.status.replace(/_/g, ' ')}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </section>
  )
}
