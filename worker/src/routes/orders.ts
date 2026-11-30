import { Hono } from 'hono'
import { requireAuth, requireAdmin } from '../lib/auth'
import type { AppEnv } from '../lib/auth'

const orders = new Hono<AppEnv>()

orders.post('/', async (c) => {
  const b = await c.req.json<any>()
  const id = crypto.randomUUID()
  await c.env.DB.prepare('INSERT INTO orders (id,customer_name,customer_email,customer_phone,address,total) VALUES (?,?,?,?,?,?)')
    .bind(id, b.name, b.email, b.phone ?? '', b.address, b.total).run()
  for (const it of b.items) {
    await c.env.DB.prepare('INSERT INTO order_items (id,order_id,product_id,quantity,price) VALUES (?,?,?,?,?)')
      .bind(crypto.randomUUID(), id, it.id, it.qty, it.price).run()
  }
  return c.json({ id }, 201)
})

orders.get('/', requireAuth, requireAdmin, async (c) => {
  const rows = await c.env.DB.prepare('SELECT * FROM orders ORDER BY created_at DESC').all()
  return c.json(rows.results ?? [])
})

export default orders
