const TOKEN_KEY = 'wts_token'

export function getToken() { return localStorage.getItem(TOKEN_KEY) }
export function setToken(t: string | null) {
  if (t) localStorage.setItem(TOKEN_KEY, t)
  else localStorage.removeItem(TOKEN_KEY)
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers)
  const t = getToken()
  if (t) headers.set('Authorization', `Bearer ${t}`)
  const res = await fetch(`/api${path}`, { ...init, headers })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error((data as any).error || res.statusText)
  }
  if (res.status === 204) return undefined as T
  return res.json() as Promise<T>
}

export async function fetchImageBlobUrl(id: string): Promise<string> {
  const t = getToken()
  const res = await fetch(`/api/images/${id}/raw`, { headers: t ? { Authorization: `Bearer ${t}` } : {} })
  if (!res.ok) throw new Error('Image load failed')
  const blob = await res.blob()
  return URL.createObjectURL(blob)
}
