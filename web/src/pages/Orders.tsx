import { useEffect, useState } from 'react'
import { api } from '../api'
import { errorMessage, formatDate, formatMoney } from '../admin/format'
import type { Order } from '../admin/types'

const statuses = ['pending', 'processing', 'shipped', 'completed', 'cancelled'] as const
const isOrderStatus = (status: string): status is typeof statuses[number] =>
  statuses.some((knownStatus) => knownStatus === status)

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [selected, setSelected] = useState<Order | null>(null)
  const [statusFilter, setStatusFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyOrder, setBusyOrder] = useState('')

  const load = async () => {
    setError('')
    try {
      setOrders(await api<Order[]>('/orders'))
    } catch (reason) {
      setError(errorMessage(reason))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { void load() }, [])

  const viewOrder = async (id: string) => {
    setError('')
    try {
      setSelected(await api<Order>(`/orders/${encodeURIComponent(id)}`))
    } catch (reason) {
      setError(errorMessage(reason))
    }
  }

  const updateStatus = async (id: string, status: string) => {
    setBusyOrder(id)
    setError('')
    try {
      await api(`/orders/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      })
      setOrders((current) => current.map((order) => order.id === id ? { ...order, status } : order))
      setSelected((current) => current?.id === id ? { ...current, status } : current)
    } catch (reason) {
      setError(errorMessage(reason))
    } finally {
      setBusyOrder('')
    }
  }

  const visibleOrders = statusFilter === 'all' ? orders : orders.filter((order) => order.status === statusFilter)
  const orderOnRequest = (order: Order) => order.price_on_request === 1 || Boolean(order.items?.some((item) => item.price_on_request === 1))

  return (
    <section>
      <div className="admin-page-heading">
        <div><p className="admin-kicker">CUSTOMER ACTIVITY</p><h1>Order requests</h1><p>Review requests sent from the storefront and update their status.</p></div>
        <button className="admin-secondary-button" type="button" onClick={() => void load()}>Refresh</button>
      </div>
      {error && <div className="admin-alert admin-alert-error" role="alert">{error}</div>}
      <section className="admin-panel">
        <div className="admin-toolbar">
          <label className="admin-filter-label">Status
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
              <option value="all">All order requests</option>
              {statuses.map((status) => <option value={status} key={status}>{status}</option>)}
            </select>
          </label>
          <span className="admin-toolbar-count">{visibleOrders.length} order requests</span>
        </div>
        {loading ? <div className="admin-empty">Loading order requests...</div> : visibleOrders.length === 0 ? (
          <div className="admin-empty">{orders.length ? 'No order requests match this status.' : 'No order requests have been sent yet.'}</div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Order</th><th>Customer</th><th>Placed</th><th>Total</th><th>Status</th><th>Details</th></tr></thead>
              <tbody>
                {visibleOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="admin-mono">#{order.id.slice(0, 8)}</td>
                    <td><strong>{order.customer_name}</strong><small className="admin-cell-subtitle">{order.customer_email || order.customer_phone || 'No contact details'}</small></td>
                    <td>{formatDate(order.created_at)}</td>
                    <td>{order.price_on_request === 1 ? 'On request' : formatMoney(order.total)}</td>
                    <td>
                      <select
                        className={`admin-status-select status-${order.status}`}
                        value={order.status}
                        disabled={busyOrder === order.id || !isOrderStatus(order.status)}
                        aria-label={`Update status for order ${order.id.slice(0, 8)}`}
                        onChange={(event) => void updateStatus(order.id, event.target.value)}
                      >
                        {!isOrderStatus(order.status) && <option value={order.status}>{order.status}</option>}
                        {statuses.map((status) => <option value={status} key={status}>{status}</option>)}
                      </select>
                    </td>
                    <td><button className="admin-inline-button" type="button" onClick={() => void viewOrder(order.id)}>View details</button></td>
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
          <section className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="order-dialog-title">
            <div className="admin-modal-heading">
              <div><p className="admin-kicker">ORDER DETAILS</p><h2 id="order-dialog-title">Order #{selected.id.slice(0, 8)}</h2></div>
              <button className="admin-icon-button" type="button" aria-label="Close dialog" onClick={() => setSelected(null)}>×</button>
            </div>
            <div className="admin-order-customer">
              <div><span>Customer</span><strong>{selected.customer_name}</strong></div>
              <div><span>Email</span>{selected.customer_email ? <a href={`mailto:${selected.customer_email}`}>{selected.customer_email}</a> : <strong>Not provided</strong>}</div>
              <div><span>Phone / WhatsApp</span><strong>{selected.customer_phone || 'Not provided'}</strong></div>
              <div><span>Delivery details</span><strong>{selected.address || 'To be confirmed on WhatsApp'}</strong></div>
              <div><span>Placed</span><strong>{formatDate(selected.created_at)}</strong></div>
              <div><span>Status</span><span className={`admin-status status-${selected.status}`}>{selected.status}</span></div>
            </div>
            <h3 className="admin-subheading">Items</h3>
            {!selected.items?.length ? <div className="admin-empty">No line items found.</div> : (
              <div className="admin-order-items">
                {selected.items.map((item) => (
                  <div className="admin-order-item" key={item.id}>
                    <div>
                      <strong>{item.product_name}</strong>
                      <span>Qty {item.quantity} · {item.price_on_request === 1 ? 'Price on request' : `${formatMoney(item.price)} each`}</span>
                    </div>
                    <strong>{item.price_on_request === 1 ? 'On request' : formatMoney(item.quantity * item.price)}</strong>
                  </div>
                ))}
                <div className="admin-order-total">
                  <span>Total</span>
                  <strong>{orderOnRequest(selected) ? 'Confirm on WhatsApp' : formatMoney(selected.total)}</strong>
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </section>
  )
}
