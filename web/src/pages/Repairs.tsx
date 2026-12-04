import { useEffect, useState } from 'react'
import { api } from '../api'
import { errorMessage, formatDate } from '../admin/format'
import type { RepairJob, RepairStatus } from '../admin/types'

const statuses: RepairStatus[] = ['new', 'in_progress', 'awaiting_parts', 'completed', 'cancelled']

const statusLabels: Record<RepairStatus, string> = {
  new: 'New',
  in_progress: 'In progress',
  awaiting_parts: 'Awaiting parts',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

function notificationText(value: string | null): string {
  if (!value) return 'No notification attempted yet.'
  if (value.includes('skipped')) return 'Email provider is not configured (RESEND_API_KEY missing).'
  if (value.includes('failed')) return 'One or more emails failed to send. Try resending.'
  if (value.includes('no_email')) return 'Admin notification sent. The customer did not provide an email address.'
  return 'Confirmation and admin notification emails were sent.'
}

export default function RepairsPage() {
  const [jobs, setJobs] = useState<RepairJob[]>([])
  const [selected, setSelected] = useState<RepairJob | null>(null)
  const [notes, setNotes] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState('')
  const [saving, setSaving] = useState(false)
  const [notifying, setNotifying] = useState(false)

  const load = async () => {
    setError('')
    try {
      setJobs(await api<RepairJob[]>('/repairs'))
    } catch (reason) {
      setError(errorMessage(reason))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { void load() }, [])

  const viewJob = async (id: string) => {
    setError('')
    setNotice('')
    try {
      const job = await api<RepairJob>(`/repairs/${encodeURIComponent(id)}`)
      setSelected(job)
      setNotes(job.admin_notes ?? '')
    } catch (reason) {
      setError(errorMessage(reason))
    }
  }

  const updateStatus = async (job: RepairJob, status: RepairStatus) => {
    setBusy(job.id)
    setError('')
    try {
      await api(`/repairs/${encodeURIComponent(job.id)}`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      })
      setJobs((current) => current.map((item) => item.id === job.id ? { ...item, status } : item))
      setSelected((current) => current?.id === job.id ? { ...current, status } : current)
    } catch (reason) {
      setError(errorMessage(reason))
    } finally {
      setBusy('')
    }
  }

  const saveDetails = async () => {
    if (!selected) return
    setSaving(true)
    setError('')
    setNotice('')
    try {
      await api(`/repairs/${encodeURIComponent(selected.id)}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: selected.status, admin_notes: notes }),
      })
      const updated = { ...selected, admin_notes: notes.trim() || null }
      setSelected(updated)
      setJobs((current) => current.map((item) => item.id === updated.id ? { ...item, admin_notes: updated.admin_notes } : item))
      setNotice('Repair job updated.')
    } catch (reason) {
      setError(errorMessage(reason))
    } finally {
      setSaving(false)
    }
  }

  const resendNotifications = async () => {
    if (!selected) return
    setNotifying(true)
    setError('')
    setNotice('')
    try {
      await api(`/repairs/${encodeURIComponent(selected.id)}/notify`, { method: 'POST' })
      const job = await api<RepairJob>(`/repairs/${encodeURIComponent(selected.id)}`)
      setSelected(job)
      setJobs((current) => current.map((item) => item.id === job.id ? job : item))
      setNotice(job.notification_status?.includes('skipped')
        ? 'Emails were skipped because the email provider is not configured yet.'
        : 'Notification emails sent.')
    } catch (reason) {
      setError(errorMessage(reason))
    } finally {
      setNotifying(false)
    }
  }

  const visibleJobs = statusFilter === 'all' ? jobs : jobs.filter((job) => job.status === statusFilter)
  const emailSkipped = jobs.some((job) => job.notification_status?.includes('skipped'))

  return (
    <section>
      <div className="admin-page-heading">
        <div><p className="admin-kicker">SERVICE INBOX</p><h1>Repair requests</h1><p>Review repair jobs submitted from the storefront and keep customers updated.</p></div>
        <button className="admin-secondary-button" type="button" onClick={() => void load()}>Refresh</button>
      </div>
      {error && <div className="admin-alert admin-alert-error" role="alert">{error}</div>}
      {notice && <div className="admin-alert admin-alert-success" role="status">{notice}</div>}
      {emailSkipped && <div className="admin-alert admin-alert-info" role="status">Some repair emails were skipped because <code>RESEND_API_KEY</code> is not configured. Add the Worker secret, then open a request and choose “Resend emails”.</div>}

      <section className="admin-panel">
        <div className="admin-toolbar">
          <label className="admin-filter-label">Status
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
              <option value="all">All requests</option>
              {statuses.map((status) => <option value={status} key={status}>{statusLabels[status]}</option>)}
            </select>
          </label>
          <span className="admin-toolbar-count">{visibleJobs.length} requests</span>
        </div>
        {loading ? <div className="admin-empty">Loading repair requests...</div> : visibleJobs.length === 0 ? (
          <div className="admin-empty">{jobs.length ? 'No repair requests match this status.' : 'No repair requests have been submitted yet.'}</div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Reference</th><th>Customer</th><th>Equipment</th><th>Received</th><th>Status</th><th>Details</th></tr></thead>
              <tbody>
                {visibleJobs.map((job) => (
                  <tr key={job.id}>
                    <td className="admin-mono">{job.id.slice(0, 8).toUpperCase()}</td>
                    <td><strong>{job.customer_name}</strong><small className="admin-cell-subtitle">{job.customer_phone}</small></td>
                    <td><strong>{job.equipment_type}</strong><small className="admin-cell-subtitle">{job.brand_model || 'Make / model not provided'}</small></td>
                    <td>{formatDate(job.created_at)}</td>
                    <td>
                      <select
                        className={`admin-status-select status-${job.status}`}
                        value={job.status}
                        disabled={busy === job.id}
                        aria-label={`Update status for repair request ${job.id.slice(0, 8)}`}
                        onChange={(event) => void updateStatus(job, event.target.value as RepairStatus)}
                      >
                        {statuses.map((status) => <option value={status} key={status}>{statusLabels[status]}</option>)}
                      </select>
                    </td>
                    <td><button className="admin-inline-button" type="button" onClick={() => void viewJob(job.id)}>View request</button></td>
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
          <section className="admin-modal admin-modal-wide" role="dialog" aria-modal="true" aria-labelledby="repair-dialog-title">
            <div className="admin-modal-heading">
              <div><p className="admin-kicker">REPAIR REQUEST</p><h2 id="repair-dialog-title">#{selected.id.slice(0, 8).toUpperCase()}</h2></div>
              <button className="admin-icon-button" type="button" aria-label="Close dialog" onClick={() => setSelected(null)}>×</button>
            </div>
            {error && <div className="admin-alert admin-alert-error" role="alert">{error}</div>}
            {notice && <div className="admin-alert admin-alert-success" role="status">{notice}</div>}

            <div className="admin-order-customer">
              <div><span>Customer</span><strong>{selected.customer_name}</strong></div>
              <div><span>Phone / WhatsApp</span><a href={`tel:${selected.customer_phone}`}>{selected.customer_phone}</a></div>
              <div><span>Email</span>{selected.customer_email ? <a href={`mailto:${selected.customer_email}`}>{selected.customer_email}</a> : <strong>Not provided</strong>}</div>
              <div><span>Preferred contact</span><strong>{selected.preferred_contact}</strong></div>
              <div><span>Equipment</span><strong>{selected.equipment_type}</strong></div>
              <div><span>Make / model</span><strong>{selected.brand_model || 'Not provided'}</strong></div>
              <div><span>Location</span><strong>{selected.location || 'Not provided'}</strong></div>
              <div><span>Received</span><strong>{formatDate(selected.created_at)}</strong></div>
              <div><span>Status</span><span className={`admin-status status-${selected.status}`}>{statusLabels[selected.status]}</span></div>
              <div><span>Email notifications</span><strong>{notificationText(selected.notification_status)}</strong></div>
            </div>

            <h3 className="admin-subheading">Reported issue</h3>
            <p className="admin-repair-issue">{selected.issue}</p>

            <h3 className="admin-subheading">Update request</h3>
            <div className="admin-form">
              <label>Status
                <select value={selected.status} onChange={(event) => setSelected({ ...selected, status: event.target.value as RepairStatus })}>
                  {statuses.map((status) => <option value={status} key={status}>{statusLabels[status]}</option>)}
                </select>
              </label>
              <label>Internal notes<textarea rows={4} maxLength={5000} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Parts ordered, visit scheduled, customer feedback..." /></label>
              <div className="admin-modal-actions">
                <button className="admin-secondary-button" type="button" onClick={() => void resendNotifications()} disabled={notifying}>{notifying ? 'Sending...' : 'Resend emails'}</button>
                <button className="admin-primary-button" type="button" onClick={() => void saveDetails()} disabled={saving}>{saving ? 'Saving...' : 'Save update'}</button>
              </div>
            </div>
          </section>
        </div>
      )}
    </section>
  )
}
