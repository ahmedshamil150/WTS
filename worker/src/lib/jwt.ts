const enc = new TextEncoder()

function b64url(buf: ArrayBuffer) {
  const bytes = new Uint8Array(buf)
  let s = ''
  for (const b of bytes) s += String.fromCharCode(b)
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function b64urlDecode(s: string) {
  if (!s || !/^[A-Za-z0-9_-]+$/.test(s) || s.length % 4 === 1) throw new Error('Invalid base64url data')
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
  if (token.length > 4096) return null
  try {
    const parts = token.split('.')
    if (parts.length !== 3 || parts.some((part) => !part)) return null
    const [headerPart, payloadPart, signaturePart] = parts
    const header: unknown = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(b64urlDecode(headerPart)))
    if (!header || typeof header !== 'object' || Array.isArray(header)) return null
    const headerRecord = header as Record<string, unknown>
    if (headerRecord.alg !== 'HS256' || (headerRecord.typ !== undefined && headerRecord.typ !== 'JWT')) return null

    const valid = await crypto.subtle.verify(
      'HMAC',
      await key(secret),
      b64urlDecode(signaturePart),
      enc.encode(`${headerPart}.${payloadPart}`),
    )
    if (!valid) return null

    const payload: unknown = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(b64urlDecode(payloadPart)))
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return null
    const payloadRecord = payload as Record<string, unknown>
    if (typeof payloadRecord.exp !== 'number' || !Number.isFinite(payloadRecord.exp) || payloadRecord.exp <= Math.floor(Date.now() / 1000)) {
      return null
    }
    return payloadRecord
  } catch {
    return null
  }
}
