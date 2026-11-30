import { Hono } from 'hono'
import { requireAuth, requireAdmin } from '../lib/auth'
import type { AppEnv } from '../lib/auth'
import type { ImageRow } from '../types'

const images = new Hono<AppEnv>()

const ALLOWED = ['image/jpeg','image/png','image/webp','image/gif','image/avif','image/svg+xml']

images.get('/', requireAuth, async (c) => {
  const limit = Math.min(Number(c.req.query('limit') ?? 50), 100)
  const offset = Number(c.req.query('offset') ?? 0)
  const rows = await c.env.DB.prepare('SELECT * FROM images ORDER BY created_at DESC LIMIT ? OFFSET ?').bind(limit, offset).all<ImageRow>()
  return c.json(rows.results ?? [])
})

images.post('/', requireAuth, requireAdmin, async (c) => {
  const form = await c.req.formData()
  const file = form.get('file') as File | null
  if (!file) return c.json({ error: 'No file' }, 400)
  if (!ALLOWED.includes(file.type)) return c.json({ error: 'Unsupported type' }, 400)
  const max = Number(c.env.MAX_UPLOAD_BYTES ?? 10485760)
  if (file.size > max) return c.json({ error: 'File too large' }, 400)
  const ext = file.name.includes('.') ? '.' + file.name.split('.').pop() : ''
  const key = `images/${crypto.randomUUID()}${ext}`
  const sanitized = file.name.replace(/[^a-zA-Z0-9._-]/g, '_')
  await c.env.IMAGES.put(key, file.stream(), { httpMetadata: { contentType: file.type } })
  const id = crypto.randomUUID()
  try {
    await c.env.DB.prepare('INSERT INTO images (id, r2_key, filename, mime_type, size_bytes, uploaded_by) VALUES (?, ?, ?, ?, ?, ?)').bind(id, key, sanitized, file.type, file.size, c.get('user').id).run()
  } catch (e) {
    await c.env.IMAGES.delete(key)
    return c.json({ error: 'DB insert failed' }, 500)
  }
  return c.json({ id, r2_key: key, filename: sanitized, mime_type: file.type, size_bytes: file.size }, 201)
})

images.get('/:id', requireAuth, async (c) => {
  const row = await c.env.DB.prepare('SELECT * FROM images WHERE id = ?').bind(c.req.param('id')).first<ImageRow>()
  if (!row) return c.json({ error: 'Not found' }, 404)
  return c.json(row)
})

images.get('/:id/raw', requireAuth, async (c) => {
  const row = await c.env.DB.prepare('SELECT r2_key, mime_type FROM images WHERE id = ?').bind(c.req.param('id')).first<{ r2_key: string; mime_type: string }>()
  if (!row) return c.json({ error: 'Not found' }, 404)
  const obj = await c.env.IMAGES.get(row.r2_key)
  if (!obj) return c.json({ error: 'Not found' }, 404)
  return new Response(obj.body, { headers: { 'Content-Type': row.mime_type, 'Cache-Control': 'private, max-age=3600' } })
})

images.delete('/:id', requireAuth, requireAdmin, async (c) => {
  const row = await c.env.DB.prepare('SELECT r2_key FROM images WHERE id = ?').bind(c.req.param('id')).first<{ r2_key: string }>()
  if (!row) return c.json({ error: 'Not found' }, 404)
  await c.env.IMAGES.delete(row.r2_key)
  await c.env.DB.prepare('DELETE FROM images WHERE id = ?').bind(c.req.param('id')).run()
  await (await import('../lib/auth')).writeAudit(c.env.DB, c.get('user').id, 'delete_image', c.req.param('id'))
  return c.json({ ok: true })
})

export default images
