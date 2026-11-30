import { useEffect, useState } from 'react'
import { api } from './api'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Users from './pages/Users'

export default function App() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [route, setRoute] = useState(window.location.pathname)

  useEffect(() => {
    api('/auth/me').then(setUser).catch(() => setUser(null)).finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    const onPop = () => setRoute(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  if (loading) return <div className="container">Loading…</div>
  if (!user) return <Login onAuth={setUser} />

  const nav = (p: string) => { window.history.pushState({}, '', p); setRoute(p) }

  return (
    <>
      <nav className="nav">
        <strong>WTS</strong>
        <a href="#" onClick={(e) => { e.preventDefault(); nav('/') }}>Dashboard</a>
        {user.role === 'admin' && <a href="#" onClick={(e) => { e.preventDefault(); nav('/users') }}>Users</a>}
        <span className="spacer" />
        <span>{user.email}</span>
        <button onClick={() => { localStorage.removeItem('wts_token'); setUser(null) }}>Logout</button>
      </nav>
      <div className="container">
        {route === '/users' && user.role === 'admin' ? <Users /> : <Dashboard user={user} />}
      </div>
    </>
  )
}
