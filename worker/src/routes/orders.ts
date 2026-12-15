import { Hono } from 'hono'
import { requireAuth, requireAdmin } from '../lib/auth'
import { sendFormSubmit } from '../lib/email'
import { normalizeEmail, readJsonRecord } from '../lib/request'
import type { AppEnv } from '../lib/auth'
import type { Env } from '../types'

const ORDER_STATUSES = ['pending', 'processing', 'shipped', 'completed', 'cancelled'] as const
type OrderStatus = typeof ORDER_STATUSES[number]

const DEFAULT_WHATSAPP = '923235599943'

interface RequestedItem {
  id: string
  quantity: number
}

interface OrderProduct {
  id: string
  name: string
  price: number
  price_on_request: number
  active: number
}

interface PricedItem {
  id: string
  name: string
  quantity: number
  price: number
  priceOnRequest: boolean
}

function normalizePhone(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const digits = value.replace(/\D/g, '')
  return digits.length >= 7 && digits.length <= 15 ? digits : null
}

function referenceFor(id: string): string {
  return id.slice(0, 8).toUpperCase()
}

function orderWhatsAppUrl(env: Env, name: string, reference: string, items: PricedItem[]): string {
  const whatsapp = (env.WHATSAPP_NUMBER || DEFAULT_WHATSAPP).replace(/\D/g, '') || DEFAULT_WHATSAPP
  const lines = items.map((item) => `${item.quantity} × ${item.name}`).join(', ')
  const message = `Hello, I'm ${name}. I would like to request order ${reference}: ${lines}. Please confirm the price, availability and delivery.`
  return `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`
}

const orders = new Hono<AppEnv>()

// Public: submit an order request from the storefront. No payment is taken;
// the customer is handed to WhatsApp to confirm price and delivery.
orders.post('/', async (c) => {
  const body = await readJsonRecord(c)
  if (!body) return c.json({ error: 'Invalid JSON body' }, 400)

  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return c.json({ error: 'Unable to submit this request' }, 400)
  }
  if (typeof body.name !== 'string' || body.name.trim().length < 2 || body.name.trim().length > 120) {
    return c.json({ error: 'Enter your name' }, 400)
  }
  const name = body.name.trim()
  const phone = normalizePhone(body.phone)
  if (!phone) return c.json({ error: 'Enter a valid phone or WhatsApp number' }, 400)

  if (body.email !== undefined && body.email !== null && body.email !== '' && typeof body.email !== 'string') {
    return c.json({ error: 'Email must be text' }, 400)
  }
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    return c.json({ error: 'Enter a valid email address' }, 400)
  }
  if (body.address !== undefined && body.address !== null && typeof body.address !== 'string') {
    return c.json({ error: 'Delivery details must be text' }, 400)
  }
  const address = typeof body.address === 'string' ? body.address.trim() : ''
  if (address.length > 1000) return c.json({ error: 'Delivery details are too long' }, 400)

  if (!Array.isArray(body.items) || body.items.length === 0 || body.items.length > 100) {
    return c.json({ error: 'Add at least one product to the request' }, 400)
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
      c.env.DB.prepare('SELECT id,name,price,price_on_request,active FROM products WHERE id=?').bind(id).first<OrderProduct>(),
    ),
  )
  const availableProducts = productRows.filter(
    (product): product is OrderProduct => product !== null && product.active === 1,
  )
  if (availableProducts.length !== productRows.length) {
    return c.json({ error: 'One or more products are unavailable' }, 400)
  }

  const productsById = new Map(availableProducts.map((product) => [product.id, product]))
  const itemRows: PricedItem[] = [...quantities].map(([id, quantity]) => {
    const product = productsById.get(id)
    if (!product) throw new Error('Validated order product is missing from the price list')
    const priceOnRequest = product.price_on_request === 1
    return { id, name: product.name, quantity, price: priceOnRequest ? 0 : product.price, priceOnRequest }
  })
  const total = itemRows.reduce((sum, item) => sum + item.price * item.quantity, 0)
  if (!Number.isFinite(total) || total > 1_000_000_000_000) return c.json({ error: 'Order total is invalid' }, 400)
  const priceOnRequest = itemRows.some((item) => item.priceOnRequest)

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

  const reference = referenceFor(orderId)

  const storeUrl = (c.env.STORE_URL || 'https://wellnesstechsolutions.pk').replace(/\/+$/, '')
  const itemSummary = itemRows.map((item) => `${item.quantity} × ${item.name}`).join('\n')
  const notification = sendFormSubmit(c.env, {
    subject: `New order request ${reference}`,
    fields: {
      Reference: reference,
      Name: name,
      Phone: phone,
      email: email,
      'Delivery details': address,
      Items: itemSummary,
      Total: priceOnRequest ? 'Price on request' : `PKR ${total.toLocaleString('en-PK')}`,
      'Admin panel': `${storeUrl}/admin`,
    },
    replyTo: email || undefined,
    autoresponse: email
      ? `Hi ${name},\n\nThank you for your order request ${reference}. Our team will contact you to confirm price, availability and delivery.\n\nItems:\n${itemSummary}\n\nRegards,\nWellness Technical Solutions`
      : undefined,
  }).catch((error) => {
    console.error('Order notification failed', error)
  })
  try {
    c.executionCtx.waitUntil(notification)
  } catch {
    await notification
  }

  return c.json({
    id: orderId,
    reference,
    total: priceOnRequest ? null : total,
    price_on_request: priceOnRequest,
    whatsapp_url: orderWhatsAppUrl(c.env, name, reference, itemRows),
  }, 201)
})

orders.get('/', requireAuth, requireAdmin, async (c) => {
  const rows = await c.env.DB.prepare(
    `SELECT o.id,o.customer_name,o.customer_email,o.customer_phone,o.address,o.total,o.status,o.created_at,
       EXISTS(
         SELECT 1 FROM order_items oi JOIN products p ON p.id=oi.product_id
         WHERE oi.order_id=o.id AND p.price_on_request=1
       ) AS price_on_request
     FROM orders o ORDER BY o.created_at DESC LIMIT 500`,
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
    `SELECT oi.id,oi.product_id,COALESCE(p.name,'Unavailable product') AS product_name,oi.quantity,oi.price,
       COALESCE(p.price_on_request,0) AS price_on_request
     FROM order_items oi LEFT JOIN products p ON p.id=oi.product_id WHERE oi.order_id=?`,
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
