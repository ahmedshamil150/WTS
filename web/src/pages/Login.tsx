import { useState } from 'react'
import { api, setToken } from '../api'

export default function Login({ onAuth }: { onAuth: (u: any) => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [bootstrap, setBootstrap] = useState(false)
  const [status, setStatus] = useState<{ bootstrapRequired: boolean } | null>(null)
  const [error, setError] = useState('')

  useState(() => {
    api('/auth/status').then(setStatus).catch(() => {})
  })

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    try {
      if (bootstrap) {
        const r: any = await api('/auth/bootstrap', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) })
        setToken(r.token); onAuth(r.user)
      } else {
        const r: any = await api('/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) })
        setToken(r.token); onAuth(r.user)
      }
    } catch (err: any) { setError(err.message) }
  }

  return (
    <div className="container">
      <div className="card" style={{ maxWidth: 400, margin: '80px auto' }}>
        <h2>{bootstrap ? 'Bootstrap Admin' : 'Login'}</h2>
        {status?.bootstrapRequired && !bootstrap && (
          <p><button onClick={() => setBootstrap(true)}>First run? Bootstrap admin</button></p>
        )}
        <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 12 }}>
          <input placeholder="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="password" placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <button className="primary" type="submit">Submit</button>
          {error && <div className="error">{error}</div>}
        </form>
      </div>
    </div>
  )
}
