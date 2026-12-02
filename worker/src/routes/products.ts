import { Hono } from 'hono'
import { requireAuth, requireAdmin } from '../lib/auth'
import type { AppEnv } from '../lib/auth'

const products = new Hono<AppEnv>()

products.get('/', async (c) => {
  const rows = await c.env.DB.prepare('SELECT * FROM products WHERE active=1 ORDER BY created_at DESC').all()
  return c.json(rows.results ?? [])
})

products.get('/:id', async (c) => {
  const row = await c.env.DB.prepare('SELECT * FROM products WHERE id=?').bind(c.req.param('id')).first()
  if (!row) return c.json({ error: 'Not found' }, 404)
  return c.json(row)
})

products.post('/', requireAuth, requireAdmin, async (c) => {
  const b = await c.req.json<any>()
  const id = crypto.randomUUID()
  await c.env.DB.prepare('INSERT INTO products (id,name,description,price,image_url,category,stock) VALUES (?,?,?,?,?,?,?)')
    .bind(id, b.name, b.description ?? '', b.price, b.image_url ?? '', b.category ?? '', b.stock ?? 0).run()
  return c.json({ id }, 201)
})

products.patch('/:id', requireAuth, requireAdmin, async (c) => {
  const b = await c.req.json<any>()
  await c.env.DB.prepare('UPDATE products SET name=?,description=?,price=?,image_url=?,category=?,stock=?,active=? WHERE id=?')
    .bind(b.name, b.description, b.price, b.image_url, b.category, b.stock, b.active ?? 1, c.req.param('id')).run()
  return c.json({ ok: true })
})

products.delete('/:id', requireAuth, requireAdmin, async (c) => {
  await c.env.DB.prepare('DELETE FROM products WHERE id=?').bind(c.req.param('id')).run()
  return c.json({ ok: true })
})

export default products
