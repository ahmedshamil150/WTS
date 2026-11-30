import type { Context, Next } from 'hono'
import type { Env, AuthUser, UserRow } from '../types'
import { verifyJwt } from './jwt'

export type AppEnv = { Bindings: Env; Variables: { user: AuthUser } }

export async function requireAuth(c: Context<AppEnv>, next: Next) {
  const auth = c.req.header('Authorization') || ''
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : ''
  if (!token) return c.json({ error: 'Unauthorized' }, 401)
  const payload = await verifyJwt(token, c.env.JWT_SECRET)
  if (!payload || typeof payload.sub !== 'string') return c.json({ error: 'Unauthorized' }, 401)
  const row = await c.env.DB.prepare('SELECT id,email,role,active FROM users WHERE id = ?').bind(payload.sub).first<UserRow>()
  if (!row || row.active !== 1) return c.json({ error: 'Unauthorized' }, 401)
  c.set('user', { id: row.id, email: row.email, role: row.role })
  await next()
}

export function requireAdmin(c: Context<AppEnv>, next: Next) {
  const user = c.get('user')
  if (!user || user.role !== 'admin') return c.json({ error: 'Forbidden' }, 403)
  return next()
}

export async function writeAudit(db: D1Database, actorId: string | null, action: string, target: string | null) {
  const id = crypto.randomUUID()
  await db.prepare('INSERT INTO audit_log (id, actor_id, action, target) VALUES (?, ?, ?, ?)').bind(id, actorId, action, target).run()
}
