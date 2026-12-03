const TOKEN_KEY = 'wts_token'
const SESSION_NOTICE_KEY = 'wts_session_notice'
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '')
const REQUEST_TIMEOUT_MS = 20_000

export const AUTH_UNAUTHORIZED_EVENT = 'wts:unauthorized'
export const SESSION_EXPIRED_MESSAGE = 'Your session has expired. Please sign in again.'

function setSessionNotice(message: string) {
  if (typeof window === 'undefined') return
  try { window.sessionStorage.setItem(SESSION_NOTICE_KEY, message) } catch { /* storage unavailable */ }
}

/** Read and clear the one-time notice shown on the sign-in screen. */
export function takeSessionNotice(): string {
  if (typeof window === 'undefined') return ''
  try {
    const message = window.sessionStorage.getItem(SESSION_NOTICE_KEY) ?? ''
    window.sessionStorage.removeItem(SESSION_NOTICE_KEY)
    return message
  } catch {
    return ''
  }
}

function clearSession(message = SESSION_EXPIRED_MESSAGE) {
  setToken(null)
  setSessionNotice(message)
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(AUTH_UNAUTHORIZED_EVENT))
}

export function getToken() { return localStorage.getItem(TOKEN_KEY) }
export function getApiUrl(path: string) { return `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}` }

export function setToken(t: string | null) {
  if (t) localStorage.setItem(TOKEN_KEY, t)
  else localStorage.removeItem(TOKEN_KEY)
}

export class ApiError extends Error {
  constructor(message: string, public readonly status: number) {
    super(message)
    this.name = 'ApiError'
  }
}

/** Reject tokens that are already past their expiry instead of waiting for a 401. */
function tokenIsExpired(token: string): boolean {
  try {
    const payloadPart = token.split('.')[1]
    if (!payloadPart) return true
    const normalized = payloadPart.replace(/-/g, '+').replace(/_/g, '/')
    const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '=')
    const payload = JSON.parse(atob(padded)) as { exp?: unknown }
    return typeof payload.exp !== 'number' || payload.exp * 1000 <= Date.now()
  } catch {
    return true
  }
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers)
  if (typeof init.body === 'string' && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  const t = getToken()
  if (t && tokenIsExpired(t)) {
    clearSession()
    throw new ApiError(SESSION_EXPIRED_MESSAGE, 401)
  }
  if (t) headers.set('Authorization', `Bearer ${t}`)

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
  let res: Response
  try {
    res = await fetch(getApiUrl(`/api${path}`), {
      ...init,
      headers,
      signal: init.signal ?? controller.signal,
    })
  } catch (reason) {
    if (reason instanceof DOMException && reason.name === 'AbortError') {
      throw new ApiError('The store API took too long to respond. Please try again.', 0)
    }
    throw new ApiError('Could not reach the store API. Check your connection and try again.', 0)
  } finally {
    clearTimeout(timeout)
  }

  if (!res.ok) {
    const data = await res.json().catch(() => null) as { error?: unknown } | null
    if (res.status === 401) clearSession()
    throw new ApiError(typeof data?.error === 'string' ? data.error : res.statusText, res.status)
  }
  if (res.status === 204) return undefined as T
  return res.json() as Promise<T>
}

export async function fetchImageBlobUrl(id: string): Promise<string> {
  const t = getToken()
  const res = await fetch(getApiUrl(`/api/images/${encodeURIComponent(id)}/raw`), {
    headers: t ? { Authorization: `Bearer ${t}` } : {},
  })
  if (!res.ok) {
    if (res.status === 401) clearSession()
    throw new ApiError('Image load failed', res.status)
  }
  const blob = await res.blob()
  return URL.createObjectURL(blob)
}
