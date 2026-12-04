import { useEffect, useState } from 'react'
import { ApiError, api, AUTH_UNAUTHORIZED_EVENT, getApiUrl, getToken, setToken } from '../api'
import Dashboard from '../pages/Dashboard'
import ImagesPage from '../pages/Images'
import Login from '../pages/Login'
import OrdersPage from '../pages/Orders'
import ProductsPage from '../pages/Products'
import EnquiriesPage from '../pages/Enquiries'
import RepairJobsPage from '../pages/Repairs'
import UsersPage from '../pages/Users'
import AccountPage from '../pages/Account'
import AuditPage from '../pages/Audit'
import type { AuthUser } from './types'
import './admin.css'

const sections = [
  { id: 'overview', label: 'Overview', group: 'STORE' },
  { id: 'products', label: 'Products', group: 'STORE' },
  { id: 'enquiries', label: 'Product enquiries', group: 'STORE' },
  { id: 'repairs', label: 'Repair requests', group: 'STORE' },
  { id: 'orders', label: 'Order requests', group: 'STORE' },
  { id: 'images', label: 'Image library', group: 'STORE' },
  { id: 'users', label: 'Team access', group: 'ACCOUNT' },
  { id: 'activity', label: 'Activity log', group: 'ACCOUNT' },
  { id: 'security', label: 'Security', group: 'ACCOUNT' },
] as const

type SectionId = typeof sections[number]['id']
type ApiStatus = 'checking' | 'online' | 'offline'

export default function AdminApp() {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [checkingSession, setCheckingSession] = useState(true)
  const [sessionError, setSessionError] = useState('')
  const [section, setSection] = useState<SectionId>('overview')
  const [apiStatus, setApiStatus] = useState<ApiStatus>('checking')

  useEffect(() => {
    document.title = 'Store admin | Wellness Technical Solutions'
    const handleUnauthorized = () => setUser(null)
    window.addEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized)
    if (!getToken()) {
      setCheckingSession(false)
      return () => window.removeEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized)
    }

    let active = true
    api<AuthUser>('/auth/me')
      .then((currentUser) => {
        if (active) setUser(currentUser)
      })
      .catch((reason: unknown) => {
        if (!active) return
        if (reason instanceof ApiError && reason.status === 401) {
          setToken(null)
          return
        }
        setSessionError(reason instanceof Error ? reason.message : 'Could not verify the current session')
      })
      .finally(() => {
        if (active) setCheckingSession(false)
      })
    return () => {
      active = false
      window.removeEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized)
    }
  }, [])

  // Keep the connection badge honest: it reflects a real API + D1 health check
  // instead of assuming the database is always reachable.
  useEffect(() => {
    let active = true
    const checkConnection = async () => {
      try {
        const res = await fetch(getApiUrl('/api/health'), { cache: 'no-store' })
        const data = await res.json().catch(() => null) as { ok?: unknown; database?: unknown } | null
        if (!active) return
        setApiStatus(res.ok && data?.ok === true && data.database === true ? 'online' : 'offline')
      } catch {
        if (active) setApiStatus('offline')
      }
    }

    void checkConnection()
    const timer = window.setInterval(() => { void checkConnection() }, 60_000)
    const handleOnline = () => { void checkConnection() }
    const handleOffline = () => setApiStatus('offline')
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    return () => {
      active = false
      window.clearInterval(timer)
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  if (checkingSession) {
    return <main className="admin-loading"><span className="admin-spinner" /> Checking your session...</main>
  }
  if (sessionError) {
    return (
      <main className="admin-login-page">
        <section className="admin-login-card">
          <h1>Admin is unavailable</h1>
          <p className="admin-login-copy">{sessionError}</p>
          <button className="admin-primary-button" onClick={() => window.location.reload()}>Try again</button>
          <a className="admin-back-link" href="/">Back to storefront</a>
        </section>
      </main>
    )
  }
  if (!user) return <Login onAuth={setUser} />
  if (user.role !== 'admin') {
    return (
      <main className="admin-login-page">
        <section className="admin-login-card">
          <h1>Administrator access required</h1>
          <p className="admin-login-copy">This account does not have permission to manage the store.</p>
          <button className="admin-primary-button" onClick={() => { setToken(null); setUser(null) }}>Sign out</button>
        </section>
      </main>
    )
  }

  const logout = () => {
    setToken(null)
    setUser(null)
    setSection('overview')
  }

  const currentPage = () => {
    switch (section) {
      case 'products': return <ProductsPage />
      case 'enquiries': return <EnquiriesPage />
      case 'repairs': return <RepairJobsPage />
      case 'orders': return <OrdersPage />
      case 'images': return <ImagesPage />
      case 'users': return <UsersPage currentUserId={user.id} />
      case 'activity': return <AuditPage />
      case 'security': return <AccountPage />
      default: return <Dashboard onNavigate={setSection} />
    }
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <a className="admin-brand" href="/admin" aria-label="WTS administration">
          <span className="admin-brand-mark">WTS</span>
          <span><strong>Wellness Tech</strong><small>STORE ADMIN</small></span>
        </a>
        <nav className="admin-navigation" aria-label="Admin navigation">
          {(['STORE', 'ACCOUNT'] as const).map((group) => (
            <div className="admin-nav-group" key={group}>
              <span className="admin-nav-heading">{group}</span>
              {sections.filter((item) => item.group === group).map((item) => (
                <button
                  type="button"
                  className={section === item.id ? 'admin-nav-item active' : 'admin-nav-item'}
                  key={item.id}
                  onClick={() => setSection(item.id)}
                  aria-current={section === item.id ? 'page' : undefined}
                >
                  <span className={`admin-nav-icon nav-${item.id}`} aria-hidden="true" />
                  {item.label}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="admin-sidebar-bottom">
          <a href="/">View storefront <span aria-hidden="true">↗</span></a>
          <button type="button" onClick={logout}>Sign out</button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div className="admin-mobile-brand">
            <span className="admin-brand-mark">WTS</span>
            <span>Store admin</span>
          </div>
          <div className="admin-topbar-spacer" />
          <span className={`admin-connection is-${apiStatus}`} role="status" aria-live="polite">
            <span aria-hidden="true" />
            {apiStatus === 'online'
              ? 'Store API & database connected'
              : apiStatus === 'offline'
                ? 'Store API unreachable'
                : 'Checking connection...'}
          </span>
          <div className="admin-profile">
            <span className="admin-avatar">{user.email.slice(0, 1).toUpperCase()}</span>
            <span className="admin-profile-email">{user.email}</span>
          </div>
          <button className="admin-mobile-signout" type="button" onClick={logout}>Sign out</button>
        </header>
        <div className="admin-page-content">{currentPage()}</div>
      </main>
    </div>
  )
}
