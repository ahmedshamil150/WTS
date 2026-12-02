import { useEffect, useState, type FormEvent } from 'react'
import { api } from '../api'
import { errorMessage, formatDate } from '../admin/format'
import type { StoreUser } from '../admin/types'

interface UserForm {
  email: string
  password: string
  role: 'admin' | 'user'
}

const emptyForm: UserForm = { email: '', password: '', role: 'user' }

export default function UsersPage({ currentUserId }: { currentUserId: string }) {
  const [users, setUsers] = useState<StoreUser[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState<UserForm>(emptyForm)

  const load = async () => {
    setError('')
    try {
      setUsers(await api<StoreUser[]>('/users'))
    } catch (reason) {
      setError(errorMessage(reason))
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => { void load() }, [])

  const addUser = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSaving(true)
    try {
      await api('/users', { method: 'POST', body: JSON.stringify(form) })
      setModalOpen(false)
      setForm(emptyForm)
      await load()
    } catch (reason) {
      setError(errorMessage(reason))
    } finally {
      setSaving(false)
    }
  }

  const updateUser = async (user: StoreUser, changes: { active?: number; role?: 'admin' | 'user' }) => {
    setError('')
    try {
      await api(`/users/${encodeURIComponent(user.id)}`, {
        method: 'PATCH',
        body: JSON.stringify(changes),
      })
      await load()
    } catch (reason) {
      setError(errorMessage(reason))
    }
  }

  return (
    <section>
      <div className="admin-page-heading">
        <div><p className="admin-kicker">ACCESS CONTROL</p><h1>Team access</h1><p>Manage administrator and staff accounts.</p></div>
        <button className="admin-primary-button" type="button" onClick={() => { setError(''); setForm(emptyForm); setModalOpen(true) }}>Add team member <span aria-hidden="true">+</span></button>
      </div>
      {error && <div className="admin-alert admin-alert-error" role="alert">{error}</div>}
      <section className="admin-panel">
        {loading ? <div className="admin-empty">Loading team members...</div> : users.length === 0 ? (
          <div className="admin-empty">No user accounts found.</div>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Account</th><th>Role</th><th>Created</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td><strong>{user.email}</strong>{user.id === currentUserId && <small className="admin-cell-subtitle">You</small>}</td>
                    <td>
                      <select
                        className="admin-role-select"
                        aria-label={`Role for ${user.email}`}
                        value={user.role}
                        disabled={user.id === currentUserId}
                        onChange={(event) => void updateUser(user, { role: event.target.value === 'admin' ? 'admin' : 'user' })}
                      >
                        <option value="admin">Admin</option><option value="user">Staff</option>
                      </select>
                    </td>
                    <td>{formatDate(user.created_at)}</td>
                    <td><span className={`admin-status ${user.active ? 'status-active' : 'status-inactive'}`}>{user.active ? 'Active' : 'Inactive'}</span></td>
                    <td>
                      <button
                        className={`admin-inline-button ${user.active ? 'danger' : ''}`}
                        type="button"
                        disabled={user.id === currentUserId && user.active === 1}
                        onClick={() => void updateUser(user, { active: user.active ? 0 : 1 })}
                      >
                        {user.active ? 'Deactivate' : 'Reactivate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {modalOpen && (
        <div className="admin-modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setModalOpen(false)
        }}>
          <section className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="user-form-title">
            <div className="admin-modal-heading">
              <div><p className="admin-kicker">NEW ACCOUNT</p><h2 id="user-form-title">Add team member</h2></div>
              <button className="admin-icon-button" type="button" aria-label="Close dialog" onClick={() => setModalOpen(false)}>×</button>
            </div>
            <form className="admin-form" onSubmit={addUser}>
              {error && <div className="admin-alert admin-alert-error" role="alert">{error}</div>}
              <label>Email address<input type="email" autoComplete="email" required maxLength={254} value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
              <label>Temporary password<input type="password" autoComplete="new-password" required minLength={8} maxLength={128} value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} /><small className="admin-field-hint">At least 8 characters. Share it securely with the new member.</small></label>
              <label>Role<select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value === 'admin' ? 'admin' : 'user' })}><option value="user">Staff</option><option value="admin">Admin</option></select></label>
              <div className="admin-modal-actions">
                <button className="admin-secondary-button" type="button" onClick={() => setModalOpen(false)}>Cancel</button>
                <button className="admin-primary-button" type="submit" disabled={saving}>{saving ? 'Creating...' : 'Create account'}</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </section>
  )
}
