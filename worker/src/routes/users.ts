import { Hono } from 'hono'
import { requireAuth, requireAdmin } from '../lib/auth'
import type { AppEnv } from '../lib/auth'
import type { UserRow } from '../types'
import { hashPassword, validatePasswordStrength } from '../lib/password'
import { writeAudit } from '../lib/auth'

const users = new Hono<AppEnv>()

users.get('/', requireAuth, requireAdmin, async (c) => {
  const rows = await c.env.DB.prepare('SELECT id,email,role,active,created_at,updated_at FROM users ORDER BY created_at').all()
  return c.json(rows.results ?? [])
})

users.post('/', requireAuth, requireAdmin, async (c) => {
  const body = await c.req.json<{ email: string; password: string; role: 'admin' | 'user' }>()
  if (!body.email || !body.password) return c.json({ error: 'Missing fields' }, 400)
  const err = validatePasswordStrength(body.password)
  if (err) return c.json({ error: err }, 400)
  const exists = await c.env.DB.prepare('SELECT id FROM users WHERE email = ?').bind(body.email).first()
  if (exists) return c.json({ error: 'Email exists' }, 409)
  const id = crypto.randomUUID()
  const hash = await hashPassword(body.password)
  const role = body.role === 'admin' ? 'admin' : 'user'
  await c.env.DB.prepare('INSERT INTO users (id, email, password_hash, role) VALUES (?, ?, ?, ?)').bind(id, body.email, hash, role).run()
  await writeAudit(c.env.DB, c.get('user').id, 'create_user', id)
  return c.json({ id, email: body.email, role }, 201)
})

users.patch('/:id', requireAuth, requireAdmin, async (c) => {
  const id = c.req.param('id')
  const body = await c.req.json<{ role?: 'admin' | 'user'; active?: 0 | 1 }>()
  const target = await c.env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(id).first<UserRow>()
  if (!target) return c.json({ error: 'Not found' }, 404)
  if (id === c.get('user').id && (body.active === 0)) return c.json({ error: 'Cannot deactivate self' }, 400)
  // last active admin protection
  if (target.role === 'admin' && target.active === 1 && (body.role === 'user' || body.active === 0)) {
    const cnt = await c.env.DB.prepare("SELECT COUNT(*) as n FROM users WHERE role='admin' AND active=1").first<{ n: number }>()
    if ((cnt?.n ?? 0) <= 1) return c.json({ error: 'Last admin' }, 400)
  }
  const newRole = body.role ?? target.role
  const newActive = body.active ?? target.active
  await c.env.DB.prepare("UPDATE users SET role=?, active=?, updated_at=datetime('now') WHERE id=?").bind(newRole, newActive, id).run()
  await writeAudit(c.env.DB, c.get('user').id, 'update_user', id)
  return c.json({ ok: true })
})

users.delete('/:id', requireAuth, requireAdmin, async (c) => {
  const id = c.req.param('id')
  if (id === c.get('user').id) return c.json({ error: 'Cannot delete self' }, 400)
  const target = await c.env.DB.prepare('SELECT role,active FROM users WHERE id = ?').bind(id).first<{ role: string; active: number }>()
  if (!target) return c.json({ error: 'Not found' }, 404)
  if (target.role === 'admin' && target.active === 1) {
    const cnt = await c.env.DB.prepare("SELECT COUNT(*) as n FROM users WHERE role='admin' AND active=1").first<{ n: number }>()
    if ((cnt?.n ?? 0) <= 1) return c.json({ error: 'Last admin' }, 400)
  }
  await c.env.DB.prepare('DELETE FROM users WHERE id = ?').bind(id).run()
  await writeAudit(c.env.DB, c.get('user').id, 'delete_user', id)
  return c.json({ ok: true })
})

export default users
