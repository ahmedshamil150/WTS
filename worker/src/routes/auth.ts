import { Hono } from 'hono'
import { requireAuth } from '../lib/auth'
import { signJwt, verifyJwt } from '../lib/jwt'
import { hashPassword, verifyPassword, validatePasswordStrength } from '../lib/password'
import { writeAudit } from '../lib/auth'
import type { Env, UserRow } from '../types'
import type { AppEnv } from '../lib/auth'

const auth = new Hono<AppEnv>()

auth.get('/status', async (c) => {
  const row = await c.env.DB.prepare('SELECT COUNT(*) as n FROM users').first<{ n: number }>()
  return c.json({ bootstrapRequired: (row?.n ?? 0) === 0 })
})

auth.post('/bootstrap', async (c) => {
  const count = await c.env.DB.prepare('SELECT COUNT(*) as n FROM users').first<{ n: number }>()
  if ((count?.n ?? 0) > 0) return c.json({ error: 'Bootstrap disabled' }, 403)
  const body = await c.req.json<{ email: string; password: string }>()
  if (!body.email || !body.password) return c.json({ error: 'Missing fields' }, 400)
  const err = validatePasswordStrength(body.password)
  if (err) return c.json({ error: err }, 400)
  const id = crypto.randomUUID()
  const hash = await hashPassword(body.password)
  await c.env.DB.prepare('INSERT INTO users (id, email, password_hash, role) VALUES (?, ?, ?, ?)').bind(id, body.email, hash, 'admin').run()
  const token = await signJwt({ sub: id, role: 'admin' }, c.env.JWT_SECRET)
  await writeAudit(c.env.DB, id, 'bootstrap', id)
  return c.json({ token, user: { id, email: body.email, role: 'admin' } })
})

auth.post('/login', async (c) => {
  const body = await c.req.json<{ email: string; password: string }>()
  const row = await c.env.DB.prepare('SELECT * FROM users WHERE email = ?').bind(body.email).first<UserRow>()
  if (!row || row.active !== 1) return c.json({ error: 'Invalid credentials' }, 401)
  const ok = await verifyPassword(body.password, row.password_hash)
  if (!ok) return c.json({ error: 'Invalid credentials' }, 401)
  const token = await signJwt({ sub: row.id, role: row.role }, c.env.JWT_SECRET)
  return c.json({ token, user: { id: row.id, email: row.email, role: row.role } })
})

auth.get('/me', requireAuth, async (c) => {
  const u = c.get('user')
  return c.json(u)
})

auth.post('/change-password', requireAuth, async (c) => {
  const u = c.get('user')
  const body = await c.req.json<{ current: string; next: string }>()
  const row = await c.env.DB.prepare('SELECT password_hash FROM users WHERE id = ?').bind(u.id).first<{ password_hash: string }>()
  if (!row) return c.json({ error: 'Not found' }, 404)
  const ok = await verifyPassword(body.current, row.password_hash)
  if (!ok) return c.json({ error: 'Invalid current password' }, 400)
  const err = validatePasswordStrength(body.next)
  if (err) return c.json({ error: err }, 400)
  const hash = await hashPassword(body.next)
  await c.env.DB.prepare("UPDATE users SET password_hash = ?, updated_at = datetime('now') WHERE id = ?").bind(hash, u.id).run()
  await writeAudit(c.env.DB, u.id, 'change_password', u.id)
  return c.json({ ok: true })
})

export default auth
