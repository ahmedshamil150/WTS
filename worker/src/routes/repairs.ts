import { Hono } from 'hono'
import { requireAuth, requireAdmin } from '../lib/auth'
import { readJsonRecord } from '../lib/request'
import { emailIsConfigured, sendFormSubmit } from '../lib/email'
import type { AppEnv } from '../lib/auth'
import type { Env, RepairJobRow } from '../types'

const REPAIR_STATUSES = ['new', 'in_progress', 'awaiting_parts', 'completed', 'cancelled'] as const
type RepairStatus = typeof REPAIR_STATUSES[number]
const CONTACT_METHODS = ['whatsapp', 'phone', 'email'] as const
type ContactMethod = typeof CONTACT_METHODS[number]

const DEFAULT_WHATSAPP = '923235599943'

function normalizePhone(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const digits = value.replace(/\D/g, '')
  return digits.length >= 7 && digits.length <= 15 ? digits : null
}

function referenceFor(id: string): string {
  return id.slice(0, 8).toUpperCase()
}

async function sendRepairNotifications(env: Env, job: RepairJobRow) {
  const reference = referenceFor(job.id)
  const storeUrl = (env.STORE_URL || 'https://wellnesstechsolutions.pk').replace(/\/+$/, '')
  const whatsapp = (env.WHATSAPP_NUMBER || DEFAULT_WHATSAPP).replace(/\D/g, '') || DEFAULT_WHATSAPP

  const customerLines = [
    `Hi ${job.customer_name},`,
    '',
    'Thank you for contacting Wellness Technical Solutions. We have received your repair request and will contact you soon.',
    '',
    `Your reference is ${reference}.`,
    `Equipment: ${job.equipment_type}`,
  ]
  if (job.brand_model) customerLines.push(`Make / model: ${job.brand_model}`)
  customerLines.push(
    `Reported issue: ${job.issue}`,
    '',
    `If you need urgent help, call +92 51 5167348 or message us on WhatsApp: https://wa.me/${whatsapp}`,
  )

  const result = await sendFormSubmit(env, {
    subject: `New repair request: ${job.equipment_type} — ${job.customer_name}`,
    fields: {
      Reference: reference,
      Name: job.customer_name,
      Phone: job.customer_phone,
      email: job.customer_email,
      Equipment: job.equipment_type,
      'Make / model': job.brand_model,
      Location: job.location,
      'Preferred contact': job.preferred_contact,
      'Reported issue': job.issue,
      'Admin panel': `${storeUrl}/admin`,
    },
    replyTo: job.customer_email ?? undefined,
    autoresponse: job.customer_email ? customerLines.join('\n') : undefined,
  })

  const now = new Date().toISOString()
  const status = [
    `admin:${result.sent ? 'sent' : result.skipped ? 'skipped' : 'failed'}`,
    `customer:${job.customer_email ? (result.sent ? 'autoresponse' : 'failed') : 'no_email'}`,
  ].join(', ')

  await env.DB.prepare(
    "UPDATE repair_jobs SET admin_notified_at=?, customer_notified_at=?, notification_status=?, updated_at=datetime('now') WHERE id=?",
  )
    .bind(result.sent ? now : null, result.sent && job.customer_email ? now : null, status, job.id)
    .run()

  return { admin: result, status }
}

const repairs = new Hono<AppEnv>()

// Public: submit a repair job. Emails are sent in the background so the
// customer never waits on an email provider.
repairs.post('/', async (c) => {
  const body = await readJsonRecord(c)
  if (!body) return c.json({ error: 'Invalid JSON body' }, 400)

  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return c.json({ error: 'Unable to submit this request' }, 400)
  }
  if (typeof body.name !== 'string' || body.name.trim().length < 2 || body.name.trim().length > 120) {
    return c.json({ error: 'Enter your name' }, 400)
  }
  const phone = normalizePhone(body.phone)
  if (!phone) return c.json({ error: 'Enter a valid phone or WhatsApp number' }, 400)
  if (body.email !== undefined && body.email !== null && body.email !== '' && typeof body.email !== 'string') {
    return c.json({ error: 'Email must be text' }, 400)
  }
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    return c.json({ error: 'Enter a valid email address' }, 400)
  }
  if (typeof body.equipment_type !== 'string' || body.equipment_type.trim().length < 2 || body.equipment_type.trim().length > 120) {
    return c.json({ error: 'Tell us what type of equipment needs attention' }, 400)
  }
  if (body.brand_model !== undefined && typeof body.brand_model !== 'string') return c.json({ error: 'Make / model must be text' }, 400)
  if (body.location !== undefined && typeof body.location !== 'string') return c.json({ error: 'Location must be text' }, 400)
  if (typeof body.issue !== 'string' || body.issue.trim().length < 5 || body.issue.trim().length > 3000) {
    return c.json({ error: 'Describe the issue in a little more detail' }, 400)
  }
  const brandModel = typeof body.brand_model === 'string' ? body.brand_model.trim() : ''
  const location = typeof body.location === 'string' ? body.location.trim() : ''
  if (brandModel.length > 160 || location.length > 300) return c.json({ error: 'Some details are too long' }, 400)

  const preferredContact = typeof body.preferred_contact === 'string' && CONTACT_METHODS.includes(body.preferred_contact as ContactMethod)
    ? body.preferred_contact
    : 'whatsapp'

  const id = crypto.randomUUID()
  const job: RepairJobRow = {
    id,
    customer_name: body.name.trim(),
    customer_phone: phone,
    customer_email: email || null,
    equipment_type: body.equipment_type.trim(),
    brand_model: brandModel || null,
    issue: body.issue.trim(),
    location: location || null,
    preferred_contact: preferredContact,
    status: 'new',
    admin_notes: null,
    admin_notified_at: null,
    customer_notified_at: null,
    notification_status: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }

  await c.env.DB.batch([
    c.env.DB.prepare(
      'INSERT INTO repair_jobs (id,customer_name,customer_phone,customer_email,equipment_type,brand_model,issue,location,preferred_contact) VALUES (?,?,?,?,?,?,?,?,?)',
    ).bind(id, job.customer_name, job.customer_phone, job.customer_email, job.equipment_type, job.brand_model, job.issue, job.location, job.preferred_contact),
    c.env.DB.prepare('INSERT INTO audit_log (id,actor_id,action,target) VALUES (?,?,?,?)')
      .bind(crypto.randomUUID(), null, 'create_repair_job', id),
  ])

  const notification = sendRepairNotifications(c.env, job).catch((error) => {
    console.error('Repair notification task failed', error)
  })
  try {
    c.executionCtx.waitUntil(notification)
  } catch {
    await notification
  }

  return c.json({
    id,
    reference: referenceFor(id),
    email_configured: emailIsConfigured(c.env),
  }, 201)
})

repairs.get('/', requireAuth, requireAdmin, async (c) => {
  const requestedLimit = Number(c.req.query('limit') ?? 300)
  const limit = Number.isInteger(requestedLimit) ? Math.min(Math.max(requestedLimit, 1), 500) : 300
  const rows = await c.env.DB.prepare(
    'SELECT * FROM repair_jobs ORDER BY created_at DESC LIMIT ?',
  ).bind(limit).all<RepairJobRow>()
  return c.json(rows.results ?? [])
})

repairs.get('/:id', requireAuth, requireAdmin, async (c) => {
  const row = await c.env.DB.prepare('SELECT * FROM repair_jobs WHERE id=?').bind(c.req.param('id')).first<RepairJobRow>()
  if (!row) return c.json({ error: 'Not found' }, 404)
  return c.json(row)
})

repairs.patch('/:id', requireAuth, requireAdmin, async (c) => {
  const body = await readJsonRecord(c)
  if (!body) return c.json({ error: 'Invalid JSON body' }, 400)
  const id = c.req.param('id')
  const exists = await c.env.DB.prepare('SELECT id FROM repair_jobs WHERE id=?').bind(id).first()
  if (!exists) return c.json({ error: 'Not found' }, 404)

  const changes: string[] = []
  const values: Array<string | null> = []
  if (body.status !== undefined) {
    if (typeof body.status !== 'string' || !REPAIR_STATUSES.includes(body.status as RepairStatus)) {
      return c.json({ error: `Status must be one of: ${REPAIR_STATUSES.join(', ')}` }, 400)
    }
    changes.push('status=?')
    values.push(body.status)
  }
  if (body.admin_notes !== undefined) {
    if (body.admin_notes !== null && typeof body.admin_notes !== 'string') return c.json({ error: 'Notes must be text' }, 400)
    const notes = typeof body.admin_notes === 'string' ? body.admin_notes.trim() : ''
    if (notes.length > 5000) return c.json({ error: 'Notes are too long' }, 400)
    changes.push('admin_notes=?')
    values.push(notes || null)
  }
  if (!changes.length) return c.json({ error: 'Provide a status or note to update' }, 400)

  await c.env.DB.batch([
    c.env.DB.prepare(`UPDATE repair_jobs SET ${changes.join(',')}, updated_at=datetime('now') WHERE id=?`).bind(...values, id),
    c.env.DB.prepare('INSERT INTO audit_log (id,actor_id,action,target) VALUES (?,?,?,?)')
      .bind(crypto.randomUUID(), c.get('user').id, 'update_repair_job', id),
  ])
  return c.json({ ok: true })
})

repairs.post('/:id/notify', requireAuth, requireAdmin, async (c) => {
  const row = await c.env.DB.prepare('SELECT * FROM repair_jobs WHERE id=?').bind(c.req.param('id')).first<RepairJobRow>()
  if (!row) return c.json({ error: 'Not found' }, 404)
  const result = await sendRepairNotifications(c.env, row)
  return c.json(result)
})

export default repairs
