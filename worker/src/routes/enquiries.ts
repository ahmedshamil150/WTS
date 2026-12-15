import { Hono } from 'hono'
import { requireAuth, requireAdmin } from '../lib/auth'
import { sendFormSubmit } from '../lib/email'
import { readJsonRecord } from '../lib/request'
import type { AppEnv } from '../lib/auth'
import type { ProductEnquiryRow } from '../types'

const DEFAULT_WHATSAPP = '923235599943'

function normalizePhone(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const digits = value.replace(/\D/g, '')
  return digits.length >= 7 && digits.length <= 15 ? digits : null
}

function whatsappUrl(env: AppEnv['Bindings'], message: string): string {
  const number = (env.WHATSAPP_NUMBER ?? DEFAULT_WHATSAPP).replace(/\D/g, '') || DEFAULT_WHATSAPP
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

const enquiries = new Hono<AppEnv>()

// Public: capture a visitor's details before revealing the WhatsApp contact link.
enquiries.post('/', async (c) => {
  const body = await readJsonRecord(c)
  if (!body) return c.json({ error: 'Invalid JSON body' }, 400)

  // Simple bot trap. Real visitors never fill this hidden field.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return c.json({ error: 'Unable to submit this enquiry' }, 400)
  }

  if (typeof body.product_id !== 'string' || body.product_id.length > 64) {
    return c.json({ error: 'Choose a product to enquire about' }, 400)
  }
  if (typeof body.name !== 'string' || body.name.trim().length < 2 || body.name.trim().length > 120) {
    return c.json({ error: 'Enter your name' }, 400)
  }
  const phone = normalizePhone(body.phone)
  if (!phone) return c.json({ error: 'Enter a valid phone or WhatsApp number' }, 400)
  const name = body.name.trim()
  const message = typeof body.message === 'string' ? body.message.trim() : ''
  if (message.length > 1000) return c.json({ error: 'Message is too long' }, 400)

  const product = await c.env.DB.prepare('SELECT id,name FROM products WHERE id=? AND active=1')
    .bind(body.product_id).first<{ id: string; name: string }>()
  if (!product) return c.json({ error: 'This product is no longer available' }, 404)

  await c.env.DB.batch([
    c.env.DB.prepare(
      `INSERT INTO product_enquiries (id,product_id,product_name,name,phone,message)
       VALUES (?,?,?,?,?,?)
       ON CONFLICT(product_id, phone) DO UPDATE SET
         name=excluded.name,
         message=excluded.message,
         contact_count=product_enquiries.contact_count + 1,
         updated_at=datetime('now')`,
    ).bind(crypto.randomUUID(), product.id, product.name, name, phone, message),
    c.env.DB.prepare('INSERT INTO audit_log (id,actor_id,action,target) VALUES (?,?,?,?)')
      .bind(crypto.randomUUID(), null, 'product_enquiry', product.id),
  ])

  const storeUrl = (c.env.STORE_URL || 'https://wellnesstechsolutions.pk').replace(/\/+$/, '')
  const notification = sendFormSubmit(c.env, {
    subject: `New product enquiry: ${product.name}`,
    fields: {
      Product: product.name,
      Name: name,
      Phone: phone,
      Message: message,
      'Admin panel': `${storeUrl}/admin`,
    },
  }).catch((error) => {
    console.error('Enquiry notification failed', error)
  })
  try {
    c.executionCtx.waitUntil(notification)
  } catch {
    await notification
  }

  const saved = await c.env.DB.prepare(
    'SELECT id,name,phone,product_name,contact_count FROM product_enquiries WHERE product_id=? AND phone=?',
  ).bind(product.id, phone).first<Pick<ProductEnquiryRow, 'id' | 'name' | 'phone' | 'product_name' | 'contact_count'>>()

  const greeting = `Hello, I'm ${name}. I would like to discuss ${product.name}.`
  return c.json({
    id: saved?.id ?? null,
    name,
    phone,
    product_name: product.name,
    contact_count: saved?.contact_count ?? 1,
    already_contacted: (saved?.contact_count ?? 1) > 1,
    whatsapp_url: whatsappUrl(c.env, greeting),
  }, 201)
})

enquiries.get('/', requireAuth, requireAdmin, async (c) => {
  const rows = await c.env.DB.prepare(
    `SELECT id,product_id,product_name,name,phone,message,contact_count,created_at,updated_at
     FROM product_enquiries ORDER BY created_at DESC LIMIT 500`,
  ).all<ProductEnquiryRow>()
  return c.json(rows.results ?? [])
})

export default enquiries
