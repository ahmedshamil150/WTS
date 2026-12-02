import { Hono } from 'hono'
import { requireAuth, requireAdmin } from '../lib/auth'
import { normalizeEmail, readJsonRecord } from '../lib/request'
import type { AppEnv } from '../lib/auth'

const ORDER_STATUSES = ['pending', 'processing', 'shipped', 'completed', 'cancelled'] as const
type OrderStatus = typeof ORDER_STATUSES[number]

interface RequestedItem {
  id: string
  quantity: number
}

interface OrderProduct {
  id: string
  price: number
  active: number
}

const orders = new Hono<AppEnv>()

orders.post('/', async (c) => {
  const body = await readJsonRecord(c)
  const email = body ? normalizeEmail(body.email) : null
  if (!body || typeof body.name !== 'string' || typeof body.address !== 'string' || !email) {
    return c.json({ error: 'Name, valid email, and address are required' }, 400)
  }
  const name = body.name.trim()
  const address = body.address.trim()
  const phone = typeof body.phone === 'string' ? body.phone.trim() : ''
  if (name.length < 2 || name.length > 120 || address.length === 0 || address.length > 1000 || phone.length > 40) {
    return c.json({ error: 'Customer details are invalid' }, 400)
  }
  if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 100) {
    return c.json({ error: 'Add at least one product to the order' }, 400)
  }

  const requested: RequestedItem[] = []
  for (const item of body.items) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) return c.json({ error: 'Invalid order item' }, 400)
    const record = item as Record<string, unknown>
    if (typeof record.id !== 'string' || record.id.length > 64 || !Number.isInteger(record.qty) || Number(record.qty) < 1 || Number(record.qty) > 1000) {
      return c.json({ error: 'Each order item needs a product and a valid quantity' }, 400)
    }
    requested.push({ id: record.id, quantity: Number(record.qty) })
  }

  const quantities = new Map<string, number>()
  for (const item of requested) quantities.set(item.id, (quantities.get(item.id) ?? 0) + item.quantity)
  if ([...quantities.values()].some((quantity) => quantity > 1000)) return c.json({ error: 'Order quantity is too large' }, 400)

  const productRows = await Promise.all(
    [...quantities.keys()].map((id) =>
      c.env.DB.prepare('SELECT id,price,active FROM products WHERE id=?').bind(id).first<OrderProduct>(),
    ),
  )
  const availableProducts = productRows.filter(
    (product): product is OrderProduct => product !== null && product.active === 1,
  )
  if (availableProducts.length !== productRows.length) {
    return c.json({ error: 'One or more products are unavailable' }, 400)
  }

  const prices = new Map(availableProducts.map((product) => [product.id, product.price]))
  const itemRows = [...quantities].map(([id, quantity]) => {
    const price = prices.get(id)
    if (price === undefined) throw new Error('Validated order product is missing from the price list')
    return { id, quantity, price }
  })
  const total = itemRows.reduce((sum, item) => sum + item.price * item.quantity, 0)
  if (!Number.isFinite(total) || total > 1_000_000_000_000) return c.json({ error: 'Order total is invalid' }, 400)

  const orderId = crypto.randomUUID()
  const statements = [
    c.env.DB.prepare(
      'INSERT INTO orders (id,customer_name,customer_email,customer_phone,address,total) VALUES (?,?,?,?,?,?)',
    ).bind(orderId, name, email, phone, address, total),
    ...itemRows.map((item) =>
      c.env.DB.prepare('INSERT INTO order_items (id,order_id,product_id,quantity,price) VALUES (?,?,?,?,?)')
        .bind(crypto.randomUUID(), orderId, item.id, item.quantity, item.price),
    ),
    c.env.DB.prepare('INSERT INTO audit_log (id,actor_id,action,target) VALUES (?,?,?,?)')
      .bind(crypto.randomUUID(), null, 'create_order', orderId),
  ]
  await c.env.DB.batch(statements)
  return c.json({ id: orderId }, 201)
})

orders.get('/', requireAuth, requireAdmin, async (c) => {
  const rows = await c.env.DB.prepare(
    'SELECT id,customer_name,customer_email,customer_phone,address,total,status,created_at FROM orders ORDER BY created_at DESC LIMIT 500',
  ).all()
  return c.json(rows.results ?? [])
})

orders.get('/:id', requireAuth, requireAdmin, async (c) => {
  const id = c.req.param('id')
  const order = await c.env.DB.prepare(
    'SELECT id,customer_name,customer_email,customer_phone,address,total,status,created_at FROM orders WHERE id=?',
  ).bind(id).first()
  if (!order) return c.json({ error: 'Not found' }, 404)
  const items = await c.env.DB.prepare(
    'SELECT oi.id,oi.product_id,COALESCE(p.name,\'Unavailable product\') AS product_name,oi.quantity,oi.price FROM order_items oi LEFT JOIN products p ON p.id=oi.product_id WHERE oi.order_id=?',
  ).bind(id).all()
  return c.json({ ...order, items: items.results ?? [] })
})

orders.patch('/:id', requireAuth, requireAdmin, async (c) => {
  const body = await readJsonRecord(c)
  if (!body || typeof body.status !== 'string' || !ORDER_STATUSES.includes(body.status as OrderStatus)) {
    return c.json({ error: `Status must be one of: ${ORDER_STATUSES.join(', ')}` }, 400)
  }
  const id = c.req.param('id')
  const exists = await c.env.DB.prepare('SELECT id FROM orders WHERE id=?').bind(id).first()
  if (!exists) return c.json({ error: 'Not found' }, 404)
  await c.env.DB.batch([
    c.env.DB.prepare('UPDATE orders SET status=? WHERE id=?').bind(body.status, id),
    c.env.DB.prepare('INSERT INTO audit_log (id,actor_id,action,target) VALUES (?,?,?,?)')
      .bind(crypto.randomUUID(), c.get('user').id, 'update_order_status', id),
  ])
  return c.json({ ok: true })
})

export default orders
