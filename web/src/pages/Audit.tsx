import { useEffect, useState } from 'react'
import { api } from '../api'
import { errorMessage, formatDate } from '../admin/format'
import type { AuditEntry } from '../admin/types'

const actionLabels: Record<string, string> = {
  bootstrap: 'Created the first administrator',
  create_user: 'Created a team account',
  update_user: 'Updated a team account',
  deactivate_user: 'Deactivated a team account',
  create_product: 'Created a product',
  update_product: 'Updated a product',
  archive_product: 'Archived a product',
  create_order: 'Created an order',
  update_order_status: 'Updated an order status',
  upload_image: 'Uploaded an image',
  delete_image: 'Deleted an image',
  change_password: 'Changed a password',
}

export default function AuditPage() {
  const [entries, setEntries] = useState<AuditEntry[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async () => {
    setError('')
    try {
      setEntries(await api<AuditEntry[]>('/admin/audit?limit=200'))
    } catch (reason) {
      setError(errorMessage(reason))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { void load() }, [])

  return (
    <section>
      <div className="admin-page-heading">
        <div><p className="admin-kicker">ACCOUNTABILITY</p><h1>Activity log</h1><p>Recent changes made in your store admin.</p></div>
        <button className="admin-secondary-button" type="button" onClick={() => void load()}>Refresh</button>
      </div>
      {error && <div className="admin-alert admin-alert-error" role="alert">{error}</div>}
      <section className="admin-panel">
        {loading ? <div className="admin-empty">Loading activity...</div> : entries.length === 0 ? (
          <div className="admin-empty">No activity has been recorded yet.</div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Activity</th><th>Account</th><th>Target</th><th>Date</th></tr></thead>
              <tbody>
                {entries.map((entry) => (
                  <tr key={entry.id}>
                    <td><strong>{actionLabels[entry.action] ?? entry.action.replace(/_/g, ' ')}</strong></td>
                    <td>{entry.actor_email || 'System / customer'}</td>
                    <td className="admin-mono">{entry.target ? entry.target.slice(0, 12) : '—'}</td>
                    <td>{formatDate(entry.created_at)}</td>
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
