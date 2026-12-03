import { useEffect, useState, type FormEvent } from 'react'
import { api, setToken, takeSessionNotice } from '../api'
import type { AuthUser } from '../admin/types'

interface LoginResponse {
  token: string
  user: AuthUser
}

export default function Login({ onAuth }: { onAuth: (user: AuthUser) => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [bootstrapRequired, setBootstrapRequired] = useState(false)
  const [bootstrap, setBootstrap] = useState(false)
  const [checking, setChecking] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState(() => takeSessionNotice())

  useEffect(() => {
    let active = true
    api<{ bootstrapRequired: boolean }>('/auth/status')
      .then((status) => {
        if (active) setBootstrapRequired(status.bootstrapRequired)
      })
      .catch((reason: unknown) => {
        if (active) setError(reason instanceof Error ? reason.message : 'Could not reach the authentication service')
      })
      .finally(() => {
        if (active) setChecking(false)
      })
    return () => { active = false }
  }, [])

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setNotice('')
    setSubmitting(true)
    try {
      const response = await api<LoginResponse>(bootstrap ? '/auth/bootstrap' : '/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      setToken(response.token)
      onAuth(response.user)
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Sign-in failed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="admin-login-page">
      <a className="admin-back-link" href="/">Back to storefront</a>
      <section className="admin-login-card">
        <div className="admin-login-brand"><span>WTS</span><span>Wellness Technical Solutions</span></div>
        <p className="admin-kicker">STORE MANAGEMENT</p>
        <h1>{bootstrap ? 'Create your admin account' : 'Welcome back'}</h1>
        <p className="admin-login-copy">
          {bootstrap ? 'Set up the first administrator for this store.' : 'Sign in to manage products, orders and store content.'}
        </p>
        {checking ? <p className="admin-muted">Checking account setup...</p> : (
          <form className="admin-form" onSubmit={submit}>
            <label>
              Email address
              <input
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@company.com"
              />
            </label>
            <label>
              Password
              <input
                type="password"
                autoComplete={bootstrap ? 'new-password' : 'current-password'}
                minLength={8}
                maxLength={128}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
              />
            </label>
            {notice && !error && <div className="admin-alert admin-alert-info" role="status">{notice}</div>}
            {error && <div className="admin-alert admin-alert-error" role="alert">{error}</div>}
            <button className="admin-primary-button" type="submit" disabled={submitting}>
              {submitting ? 'Please wait...' : bootstrap ? 'Create administrator' : 'Sign in'}
            </button>
          </form>
        )}
        {bootstrapRequired && !checking && (
          <button
            className="admin-text-button"
            type="button"
            onClick={() => { setBootstrap(!bootstrap); setError('') }}
          >
            {bootstrap ? 'Return to sign in' : 'First time here? Set up the admin account'}
          </button>
        )}
      </section>
    </main>
  )
}
