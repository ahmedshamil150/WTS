import { Hono } from 'hono'
import { requireAuth, requireAdmin } from '../lib/auth'
import { readJsonRecord } from '../lib/request'
import type { AppEnv } from '../lib/auth'

interface ProductInput {
  name?: string
  description?: string
  price?: number
  image_url?: string
  category?: string
  stock?: number
  active?: number
}

function parseProductInput(body: Record<string, unknown>, partial: boolean): { value: ProductInput; error?: string } {
  const value: ProductInput = {}
  const has = (key: string) => Object.prototype.hasOwnProperty.call(body, key)

  if (!partial || has('name')) {
    if (typeof body.name !== 'string' || body.name.trim().length < 2 || body.name.trim().length > 160) {
      return { value, error: 'Name must be between 2 and 160 characters' }
    }
    value.name = body.name.trim()
  }
  if (!partial || has('description')) {
    if (body.description !== undefined && typeof body.description !== 'string') return { value, error: 'Description must be text' }
    const description = typeof body.description === 'string' ? body.description.trim() : ''
    if (description.length > 5000) return { value, error: 'Description is too long' }
    value.description = description
  }
  if (!partial || has('price')) {
    if (typeof body.price !== 'number' || !Number.isFinite(body.price) || body.price < 0 || body.price > 1_000_000_000) {
      return { value, error: 'Price must be a non-negative number' }
    }
    value.price = body.price
  }
  if (!partial || has('image_url')) {
    if (body.image_url !== undefined && typeof body.image_url !== 'string') return { value, error: 'Image URL must be text' }
    const imageUrl = typeof body.image_url === 'string' ? body.image_url.trim() : ''
    if (imageUrl.length > 2048 || (imageUrl !== '' && !imageUrl.startsWith('/') && !/^https:\/\//i.test(imageUrl))) {
      return { value, error: 'Image URL must be a relative path or HTTPS URL' }
    }
    value.image_url = imageUrl
  }
  if (!partial || has('category')) {
    if (body.category !== undefined && typeof body.category !== 'string') return { value, error: 'Category must be text' }
    const category = typeof body.category === 'string' ? body.category.trim() : ''
    if (category.length > 100) return { value, error: 'Category is too long' }
    value.category = category
  }
  if (!partial || has('stock')) {
    if (typeof body.stock !== 'number' || !Number.isInteger(body.stock) || body.stock < 0 || body.stock > 1_000_000) {
      return { value, error: 'Stock must be a non-negative whole number' }
    }
    value.stock = body.stock
  }
  if (has('active')) {
    if (body.active !== 0 && body.active !== 1) return { value, error: 'Active must be 0 or 1' }
    value.active = body.active
  }

  if (partial && Object.keys(value).length === 0) return { value, error: 'Provide at least one field to update' }
  return { value }
}

const products = new Hono<AppEnv>()

products.get('/', async (c) => {
  const rows = await c.env.DB.prepare(
    'SELECT id,name,description,price,image_url,category,stock,active,created_at FROM products WHERE active=1 ORDER BY created_at DESC',
  ).all()
  return c.json(rows.results ?? [])
})

products.get('/admin', requireAuth, requireAdmin, async (c) => {
  const rows = await c.env.DB.prepare(
    'SELECT id,name,description,price,image_url,category,stock,active,created_at FROM products ORDER BY created_at DESC',
  ).all()
  return c.json(rows.results ?? [])
})

products.get('/:id', async (c) => {
  const row = await c.env.DB.prepare('SELECT * FROM products WHERE id=? AND active=1').bind(c.req.param('id')).first()
  if (!row) return c.json({ error: 'Not found' }, 404)
  return c.json(row)
})

products.post('/', requireAuth, requireAdmin, async (c) => {
  const body = await readJsonRecord(c)
  if (!body) return c.json({ error: 'Invalid JSON body' }, 400)
  const parsed = parseProductInput(body, false)
  if (parsed.error) return c.json({ error: parsed.error }, 400)

  const id = crypto.randomUUID()
  const p = parsed.value
  await c.env.DB.batch([
    c.env.DB.prepare('INSERT INTO products (id,name,description,price,image_url,category,stock,active) VALUES (?,?,?,?,?,?,?,?)')
      .bind(id, p.name, p.description, p.price, p.image_url, p.category, p.stock, p.active ?? 1),
    c.env.DB.prepare('INSERT INTO audit_log (id,actor_id,action,target) VALUES (?,?,?,?)')
      .bind(crypto.randomUUID(), c.get('user').id, 'create_product', id),
  ])
  return c.json({ id }, 201)
})

products.patch('/:id', requireAuth, requireAdmin, async (c) => {
  const body = await readJsonRecord(c)
  if (!body) return c.json({ error: 'Invalid JSON body' }, 400)
  const parsed = parseProductInput(body, true)
  if (parsed.error) return c.json({ error: parsed.error }, 400)
  const id = c.req.param('id')
  const exists = await c.env.DB.prepare('SELECT id FROM products WHERE id=?').bind(id).first()
  if (!exists) return c.json({ error: 'Not found' }, 404)

  const columns: Array<keyof ProductInput> = ['name', 'description', 'price', 'image_url', 'category', 'stock', 'active']
  const changes = columns.filter((key) => Object.prototype.hasOwnProperty.call(parsed.value, key))
  const assignments = changes.map((key) => `${key}=?`).join(',')
  const values = changes.map((key) => parsed.value[key])
  await c.env.DB.batch([
    c.env.DB.prepare(`UPDATE products SET ${assignments} WHERE id=?`).bind(...values, id),
    c.env.DB.prepare('INSERT INTO audit_log (id,actor_id,action,target) VALUES (?,?,?,?)')
      .bind(crypto.randomUUID(), c.get('user').id, 'update_product', id),
  ])
  return c.json({ ok: true })
})

products.delete('/:id', requireAuth, requireAdmin, async (c) => {
  const id = c.req.param('id')
  const exists = await c.env.DB.prepare('SELECT id FROM products WHERE id=?').bind(id).first()
  if (!exists) return c.json({ error: 'Not found' }, 404)
  await c.env.DB.batch([
    c.env.DB.prepare('UPDATE products SET active=0 WHERE id=?').bind(id),
    c.env.DB.prepare('INSERT INTO audit_log (id,actor_id,action,target) VALUES (?,?,?,?)')
      .bind(crypto.randomUUID(), c.get('user').id, 'archive_product', id),
  ])
  return c.json({ ok: true })
})

export default products
