import { useState, type FormEvent } from 'react'
import { api } from '../api'
import { errorMessage } from '../admin/format'

export default function AccountPage() {
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    if (next !== confirmation) {
      setError('The new passwords do not match.')
      return
    }
    setSaving(true)
    try {
      await api('/auth/change-password', {
        method: 'POST',
        body: JSON.stringify({ current, next }),
      })
      setCurrent('')
      setNext('')
      setConfirmation('')
      setSuccess('Your password has been updated.')
    } catch (reason) {
      setError(errorMessage(reason))
    } finally {
      setSaving(false)
    }
  }

  return (
    <section>
      <div className="admin-page-heading">
        <div><p className="admin-kicker">ACCOUNT</p><h1>Security</h1><p>Keep your administrator account secure.</p></div>
      </div>
      <section className="admin-panel admin-security-panel">
        <div className="admin-panel-heading">
          <div><h2>Change password</h2><p>Choose a new password you do not use elsewhere.</p></div>
        </div>
        {error && <div className="admin-alert admin-alert-error" role="alert">{error}</div>}
        {success && <div className="admin-alert admin-alert-success" role="status">{success}</div>}
        <form className="admin-form admin-security-form" onSubmit={submit}>
          <label>Current password<input type="password" autoComplete="current-password" required maxLength={128} value={current} onChange={(event) => setCurrent(event.target.value)} /></label>
          <label>New password<input type="password" autoComplete="new-password" required minLength={8} maxLength={128} value={next} onChange={(event) => setNext(event.target.value)} /><small className="admin-field-hint">Use at least 8 characters.</small></label>
          <label>Confirm new password<input type="password" autoComplete="new-password" required minLength={8} maxLength={128} value={confirmation} onChange={(event) => setConfirmation(event.target.value)} /></label>
          <div><button className="admin-primary-button" type="submit" disabled={saving}>{saving ? 'Updating...' : 'Update password'}</button></div>
        </form>
      </section>
    </section>
  )
}
