const TOKEN_KEY = 'wts_token'
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '')
export const AUTH_UNAUTHORIZED_EVENT = 'wts:unauthorized'

function clearSession() {
  setToken(null)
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

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers)
  if (typeof init.body === 'string' && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }
  const t = getToken()
  if (t) headers.set('Authorization', `Bearer ${t}`)
  const res = await fetch(getApiUrl(`/api${path}`), { ...init, headers })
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
