import { Hono } from 'hono'
import { requireAuth, requireAdmin } from '../lib/auth'
import type { AppEnv } from '../lib/auth'
import type { ImageRow } from '../types'
import { writeAudit } from '../lib/auth'

const images = new Hono<AppEnv>()

const EXTENSIONS: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/avif': '.avif',
}

images.get('/', requireAuth, async (c) => {
  const requestedLimit = Number(c.req.query('limit') ?? 50)
  const requestedOffset = Number(c.req.query('offset') ?? 0)
  const limit = Number.isInteger(requestedLimit) ? Math.min(Math.max(requestedLimit, 1), 100) : 50
  const offset = Number.isInteger(requestedOffset) ? Math.max(requestedOffset, 0) : 0
  const rows = await c.env.DB.prepare(
    'SELECT id,filename,mime_type,size_bytes,uploaded_by,created_at FROM images ORDER BY created_at DESC LIMIT ? OFFSET ?',
  ).bind(limit, offset).all<Pick<ImageRow, 'id' | 'filename' | 'mime_type' | 'size_bytes' | 'uploaded_by' | 'created_at'>>()
  return c.json(rows.results ?? [])
})

images.post('/', requireAuth, requireAdmin, async (c) => {
  const form = await c.req.formData()
  const entry = form.get('file')
  const file = entry instanceof File ? entry : null
  if (!file) return c.json({ error: 'No file' }, 400)
  const extension = EXTENSIONS[file.type]
  if (!extension) return c.json({ error: 'Upload a JPEG, PNG, WebP, GIF or AVIF image' }, 400)
  const max = Number(c.env.MAX_UPLOAD_BYTES ?? 10485760)
  if (file.size === 0 || file.size > max) return c.json({ error: 'Image must be non-empty and within the upload size limit' }, 400)
  const key = `images/${crypto.randomUUID()}${extension}`
  const sanitized = file.name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 180) || `image${extension}`
  await c.env.IMAGES.put(key, file.stream(), { httpMetadata: { contentType: file.type } })
  const id = crypto.randomUUID()
  try {
    await c.env.DB.batch([
      c.env.DB.prepare('INSERT INTO images (id,r2_key,filename,mime_type,size_bytes,uploaded_by) VALUES (?,?,?,?,?,?)')
        .bind(id, key, sanitized, file.type, file.size, c.get('user').id),
      c.env.DB.prepare('INSERT INTO audit_log (id,actor_id,action,target) VALUES (?,?,?,?)')
        .bind(crypto.randomUUID(), c.get('user').id, 'upload_image', id),
    ])
  } catch (databaseError) {
    console.error('Failed to save uploaded image metadata', databaseError)
    try {
      await c.env.IMAGES.delete(key)
    } catch (cleanupError) {
      console.error('Failed to remove an image after its database insert failed', cleanupError)
    }
    return c.json({ error: 'DB insert failed' }, 500)
  }
  return c.json({ id, filename: sanitized, mime_type: file.type, size_bytes: file.size }, 201)
})

images.get('/:id', requireAuth, async (c) => {
  const row = await c.env.DB.prepare(
    'SELECT id,filename,mime_type,size_bytes,uploaded_by,created_at FROM images WHERE id = ?',
  ).bind(c.req.param('id')).first<Pick<ImageRow, 'id' | 'filename' | 'mime_type' | 'size_bytes' | 'uploaded_by' | 'created_at'>>()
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

images.get('/:id/public', async (c) => {
  const id = c.req.param('id')
  const rawPath = `/api/images/${id}/raw`
  const publicPath = `/api/images/${id}/public`
  const [productReference, galleryReference] = await Promise.all([
    c.env.DB.prepare(
      'SELECT id FROM products WHERE active=1 AND (instr(image_url, ?) > 0 OR instr(image_url, ?) > 0) LIMIT 1',
    ).bind(rawPath, publicPath).first(),
    c.env.DB.prepare(
      `SELECT pi.id FROM product_images pi JOIN products p ON p.id=pi.product_id
       WHERE p.active=1 AND (instr(pi.image_url, ?) > 0 OR instr(pi.image_url, ?) > 0) LIMIT 1`,
    ).bind(rawPath, publicPath).first(),
  ])
  if (!productReference && !galleryReference) return c.json({ error: 'Not found' }, 404)

  const row = await c.env.DB.prepare('SELECT r2_key,mime_type FROM images WHERE id=?').bind(id).first<{ r2_key: string; mime_type: string }>()
  if (!row) return c.json({ error: 'Not found' }, 404)
  const obj = await c.env.IMAGES.get(row.r2_key)
  if (!obj) return c.json({ error: 'Not found' }, 404)
  return new Response(obj.body, {
    headers: {
      'Content-Type': row.mime_type,
      'Cache-Control': 'public, max-age=300',
      'X-Content-Type-Options': 'nosniff',
    },
  })
})

images.delete('/:id', requireAuth, requireAdmin, async (c) => {
  const id = c.req.param('id')
  const row = await c.env.DB.prepare('SELECT r2_key FROM images WHERE id = ?').bind(id).first<{ r2_key: string }>()
  if (!row) return c.json({ error: 'Not found' }, 404)
  const rawPath = `/api/images/${id}/raw`
  const publicPath = `/api/images/${id}/public`
  const [productReference, galleryReference] = await Promise.all([
    c.env.DB.prepare(
      'SELECT id FROM products WHERE instr(image_url, ?) > 0 OR instr(image_url, ?) > 0 LIMIT 1',
    ).bind(rawPath, publicPath).first(),
    c.env.DB.prepare(
      'SELECT id FROM product_images WHERE instr(image_url, ?) > 0 OR instr(image_url, ?) > 0 LIMIT 1',
    ).bind(rawPath, publicPath).first(),
  ])
  if (productReference || galleryReference) {
    return c.json({ error: 'This image is linked to a product. Remove it from the product gallery before deleting it.' }, 409)
  }
  await c.env.IMAGES.delete(row.r2_key)
  await c.env.DB.batch([
    c.env.DB.prepare('DELETE FROM images WHERE id = ?').bind(id),
    c.env.DB.prepare('INSERT INTO audit_log (id,actor_id,action,target) VALUES (?,?,?,?)')
      .bind(crypto.randomUUID(), c.get('user').id, 'delete_image', id),
  ])
  return c.json({ ok: true })
})

export default images
