import { Hono } from 'hono'
import { requireAuth } from '../lib/auth'
import { signJwt } from '../lib/jwt'
import { hashPassword, verifyPassword, validatePasswordStrength } from '../lib/password'
import { normalizeEmail, readJsonRecord } from '../lib/request'
import type { AppEnv } from '../lib/auth'
import type { UserRow } from '../types'

const auth = new Hono<AppEnv>()

auth.get('/status', async (c) => {
  const row = await c.env.DB.prepare('SELECT COUNT(*) as n FROM users').first<{ n: number }>()
  return c.json({ bootstrapRequired: (row?.n ?? 0) === 0 })
})

auth.post('/bootstrap', async (c) => {
  const body = await readJsonRecord(c)
  if (!body) return c.json({ error: 'Invalid JSON body' }, 400)
  const email = normalizeEmail(body.email)
  if (!email || typeof body.password !== 'string') return c.json({ error: 'Enter a valid email and password' }, 400)
  const passwordError = validatePasswordStrength(body.password)
  if (passwordError) return c.json({ error: passwordError }, 400)

  const id = crypto.randomUUID()
  const passwordHash = await hashPassword(body.password)
  const [created] = await c.env.DB.batch([
    c.env.DB.prepare(
      "INSERT INTO users (id,email,password_hash,role) SELECT ?,?,?, 'admin' WHERE NOT EXISTS (SELECT 1 FROM users)",
    ).bind(id, email, passwordHash),
    c.env.DB.prepare(
      "INSERT INTO audit_log (id,actor_id,action,target) SELECT ?,?,'bootstrap',? WHERE EXISTS (SELECT 1 FROM users WHERE id=?)",
    ).bind(crypto.randomUUID(), id, id, id),
  ])
  if ((created.meta.changes ?? 0) !== 1) return c.json({ error: 'Bootstrap disabled' }, 403)

  const token = await signJwt({ sub: id, role: 'admin' }, c.env.JWT_SECRET)
  return c.json({ token, user: { id, email, role: 'admin' } })
})

auth.post('/login', async (c) => {
  const body = await readJsonRecord(c)
  const email = body ? normalizeEmail(body.email) : null
  const password = body?.password
  if (!email || typeof password !== 'string' || password.length > 128) {
    return c.json({ error: 'Invalid credentials' }, 401)
  }
  const row = await c.env.DB.prepare('SELECT * FROM users WHERE lower(email) = ?').bind(email).first<UserRow>()
  if (!row || row.active !== 1) return c.json({ error: 'Invalid credentials' }, 401)
  const valid = await verifyPassword(password, row.password_hash)
  if (!valid) return c.json({ error: 'Invalid credentials' }, 401)
  const token = await signJwt({ sub: row.id, role: row.role }, c.env.JWT_SECRET)
  return c.json({ token, user: { id: row.id, email: row.email, role: row.role } })
})

auth.get('/me', requireAuth, async (c) => c.json(c.get('user')))

auth.post('/change-password', requireAuth, async (c) => {
  const body = await readJsonRecord(c)
  if (!body || typeof body.current !== 'string' || typeof body.next !== 'string') {
    return c.json({ error: 'Current and new passwords are required' }, 400)
  }
  const user = c.get('user')
  const row = await c.env.DB.prepare('SELECT password_hash FROM users WHERE id = ?').bind(user.id).first<{ password_hash: string }>()
  if (!row) return c.json({ error: 'Account not found' }, 404)
  if (!(await verifyPassword(body.current, row.password_hash))) return c.json({ error: 'Current password is incorrect' }, 400)
  const passwordError = validatePasswordStrength(body.next)
  if (passwordError) return c.json({ error: passwordError }, 400)

  const passwordHash = await hashPassword(body.next)
  await c.env.DB.batch([
    c.env.DB.prepare("UPDATE users SET password_hash = ?, updated_at = datetime('now') WHERE id = ?").bind(passwordHash, user.id),
    c.env.DB.prepare('INSERT INTO audit_log (id,actor_id,action,target) VALUES (?,?,?,?)')
      .bind(crypto.randomUUID(), user.id, 'change_password', user.id),
  ])
  return c.json({ ok: true })
})

export default auth
