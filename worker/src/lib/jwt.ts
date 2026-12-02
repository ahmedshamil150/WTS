const enc = new TextEncoder()

function b64url(buf: ArrayBuffer) {
  const bytes = new Uint8Array(buf)
  let s = ''
  for (const b of bytes) s += String.fromCharCode(b)
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function b64urlDecode(s: string) {
  s = s.replace(/-/g, '+').replace(/_/g, '/')
  while (s.length % 4) s += '='
  const bin = atob(s)
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  return bytes
}

async function key(secret: string) {
  return crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify'])
}

export async function signJwt(payload: Record<string, unknown>, secret: string, expiresInSeconds = 8 * 3600) {
  const header = { alg: 'HS256', typ: 'JWT' }
  const now = Math.floor(Date.now() / 1000)
  const body = { ...payload, iat: now, exp: now + expiresInSeconds }
  const h = b64url(enc.encode(JSON.stringify(header)).buffer as ArrayBuffer)
  const p = b64url(enc.encode(JSON.stringify(body)).buffer as ArrayBuffer)
  const data = enc.encode(`${h}.${p}`)
  const k = await key(secret)
  const sig = await crypto.subtle.sign('HMAC', k, data)
  return `${h}.${p}.${b64url(sig)}`
}

export async function verifyJwt(token: string, secret: string): Promise<Record<string, unknown> | null> {
  const parts = token.split('.')
  if (parts.length !== 3) return null
  const [h, p, s] = parts
  const k = await key(secret)
  const ok = await crypto.subtle.verify('HMAC', k, b64urlDecode(s), enc.encode(`${h}.${p}`))
  if (!ok) return null
  let payload: any
  try { payload = JSON.parse(new TextDecoder().decode(b64urlDecode(p))) } catch { return null }
  if (typeof payload.exp !== 'number' || payload.exp < Math.floor(Date.now() / 1000)) return null
  return payload
}
