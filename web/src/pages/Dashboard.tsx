import { useEffect, useState } from 'react'
import { api } from '../api'
import type { AdminSummary } from '../admin/types'
import { errorMessage, formatDate, formatMoney } from '../admin/format'

type SummaryDestination = 'products' | 'orders' | 'images'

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
          <span className="admin-stat-label">Orders</span>
          <strong>{loading ? '—' : counts?.orders ?? 0}</strong>
          <span className="admin-stat-meta">{counts?.pendingOrders ?? 0} need attention</span>
        </button>
        <button className="admin-stat-card" type="button" onClick={() => onNavigate('images')}>
          <span className="admin-stat-label">Images stored</span>
          <strong>{loading ? '—' : counts?.images ?? 0}</strong>
          <span className="admin-stat-meta">Saved in your image library</span>
        </button>
        <div className="admin-stat-card admin-stat-static">
          <span className="admin-stat-label">Team members</span>
          <strong>{loading ? '—' : counts?.users ?? 0}</strong>
          <span className="admin-stat-meta">Active store accounts</span>
        </div>
      </div>

      <section className="admin-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>Recent orders</h2>
            <p>Your latest customer activity.</p>
          </div>
          <button className="admin-text-button" type="button" onClick={() => onNavigate('orders')}>View all orders</button>
        </div>
        {loading ? <div className="admin-empty">Loading recent orders...</div> : !summary?.recentOrders.length ? (
          <div className="admin-empty">No orders yet.</div>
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
                    <td>{formatMoney(order.total)}</td>
                    <td><span className={`admin-status status-${order.status}`}>{order.status}</span></td>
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
