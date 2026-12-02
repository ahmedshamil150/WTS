import { Hono } from 'hono'
import { requireAuth, requireAdmin } from '../lib/auth'
import { normalizeEmail, readJsonRecord } from '../lib/request'
import { hashPassword, validatePasswordStrength } from '../lib/password'
import type { AppEnv } from '../lib/auth'
import type { UserRow } from '../types'

const users = new Hono<AppEnv>()

users.get('/', requireAuth, requireAdmin, async (c) => {
  const rows = await c.env.DB.prepare(
    'SELECT id,email,role,active,created_at,updated_at FROM users ORDER BY created_at',
  ).all()
  return c.json(rows.results ?? [])
})

users.post('/', requireAuth, requireAdmin, async (c) => {
  const body = await readJsonRecord(c)
  const email = body ? normalizeEmail(body.email) : null
  if (!body || !email || typeof body.password !== 'string') return c.json({ error: 'Enter a valid email and password' }, 400)
  const passwordError = validatePasswordStrength(body.password)
  if (passwordError) return c.json({ error: passwordError }, 400)
  if (body.role !== undefined && body.role !== 'admin' && body.role !== 'user') {
    return c.json({ error: 'Role must be admin or user' }, 400)
  }
  const exists = await c.env.DB.prepare('SELECT id FROM users WHERE lower(email) = ?').bind(email).first()
  if (exists) return c.json({ error: 'An account with that email already exists' }, 409)

  const id = crypto.randomUUID()
  const role = body.role === 'admin' ? 'admin' : 'user'
  const passwordHash = await hashPassword(body.password)
  await c.env.DB.batch([
    c.env.DB.prepare('INSERT INTO users (id,email,password_hash,role) VALUES (?,?,?,?)').bind(id, email, passwordHash, role),
    c.env.DB.prepare('INSERT INTO audit_log (id,actor_id,action,target) VALUES (?,?,?,?)')
      .bind(crypto.randomUUID(), c.get('user').id, 'create_user', id),
  ])
  return c.json({ id, email, role }, 201)
})

users.patch('/:id', requireAuth, requireAdmin, async (c) => {
  const body = await readJsonRecord(c)
  if (!body) return c.json({ error: 'Invalid JSON body' }, 400)
  if (body.role !== undefined && body.role !== 'admin' && body.role !== 'user') {
    return c.json({ error: 'Role must be admin or user' }, 400)
  }
  if (body.active !== undefined && body.active !== 0 && body.active !== 1) {
    return c.json({ error: 'Active must be 0 or 1' }, 400)
  }
  if (body.role === undefined && body.active === undefined) return c.json({ error: 'Provide a role or active status' }, 400)

  const id = c.req.param('id')
  const target = await c.env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(id).first<UserRow>()
  if (!target) return c.json({ error: 'Not found' }, 404)
  if (id === c.get('user').id && body.active === 0) return c.json({ error: 'You cannot deactivate your own account' }, 400)
  if (id === c.get('user').id && body.role === 'user') return c.json({ error: 'You cannot demote your own account' }, 400)

  const newRole = body.role === undefined ? target.role : body.role
  const newActive = body.active === undefined ? target.active : body.active
  if (target.role === 'admin' && target.active === 1 && (newRole !== 'admin' || newActive === 0)) {
    const count = await c.env.DB.prepare("SELECT COUNT(*) as n FROM users WHERE role='admin' AND active=1").first<{ n: number }>()
    if ((count?.n ?? 0) <= 1) return c.json({ error: 'The last active admin cannot be demoted or deactivated' }, 400)
  }

  await c.env.DB.batch([
    c.env.DB.prepare("UPDATE users SET role=?, active=?, updated_at=datetime('now') WHERE id=?").bind(newRole, newActive, id),
    c.env.DB.prepare('INSERT INTO audit_log (id,actor_id,action,target) VALUES (?,?,?,?)')
      .bind(crypto.randomUUID(), c.get('user').id, 'update_user', id),
  ])
  return c.json({ ok: true })
})

users.delete('/:id', requireAuth, requireAdmin, async (c) => {
  const id = c.req.param('id')
  if (id === c.get('user').id) return c.json({ error: 'You cannot deactivate your own account' }, 400)
  const target = await c.env.DB.prepare('SELECT role,active FROM users WHERE id = ?').bind(id).first<{ role: string; active: number }>()
  if (!target) return c.json({ error: 'Not found' }, 404)
  if (target.role === 'admin' && target.active === 1) {
    const count = await c.env.DB.prepare("SELECT COUNT(*) as n FROM users WHERE role='admin' AND active=1").first<{ n: number }>()
    if ((count?.n ?? 0) <= 1) return c.json({ error: 'The last active admin cannot be deactivated' }, 400)
  }
  await c.env.DB.batch([
    c.env.DB.prepare("UPDATE users SET active=0, updated_at=datetime('now') WHERE id=?").bind(id),
    c.env.DB.prepare('INSERT INTO audit_log (id,actor_id,action,target) VALUES (?,?,?,?)')
      .bind(crypto.randomUUID(), c.get('user').id, 'deactivate_user', id),
  ])
  return c.json({ ok: true })
})

export default users
