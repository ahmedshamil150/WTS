import { Hono } from 'hono'
import { requireAuth, requireAdmin } from '../lib/auth'
import { readJsonRecord } from '../lib/request'
import { emailIsConfigured, escapeHtml, sendEmail } from '../lib/email'
import type { AppEnv } from '../lib/auth'
import type { Env, RepairJobRow } from '../types'

const REPAIR_STATUSES = ['new', 'in_progress', 'awaiting_parts', 'completed', 'cancelled'] as const
type RepairStatus = typeof REPAIR_STATUSES[number]
const CONTACT_METHODS = ['whatsapp', 'phone', 'email'] as const
type ContactMethod = typeof CONTACT_METHODS[number]

const DEFAULT_WHATSAPP = '923235599943'
const DEFAULT_ADMIN_EMAIL = 'wellnesstechnicalsolutions@gmail.com'

function normalizePhone(value: unknown): string | null {
  if (typeof value !== 'string') return null
  const digits = value.replace(/\D/g, '')
  return digits.length >= 7 && digits.length <= 15 ? digits : null
}

function referenceFor(id: string): string {
  return id.slice(0, 8).toUpperCase()
}

function htmlRows(rows: Array<[string, string | null]>): string {
  return rows
    .filter(([, value]) => Boolean(value))
    .map(([label, value]) => `<tr><td style="padding:6px 14px 6px 0;color:#72807f;font-size:12px;vertical-align:top;white-space:nowrap">${escapeHtml(label)}</td><td style="padding:6px 0;color:#243a3d;font-size:13px">${escapeHtml(value ?? '')}</td></tr>`)
    .join('')
}

function textRows(rows: Array<[string, string | null]>): string {
  return rows
    .filter(([, value]) => Boolean(value))
    .map(([label, value]) => `${label}: ${value}`)
    .join('\n')
}

async function sendRepairNotifications(env: Env, job: RepairJobRow) {
  const reference = referenceFor(job.id)
  const storeUrl = (env.STORE_URL || 'https://wellnesstechsolutions.pk').replace(/\/+$/, '')
  const adminEmail = env.ADMIN_NOTIFICATION_EMAIL || DEFAULT_ADMIN_EMAIL
  const whatsapp = (env.WHATSAPP_NUMBER || DEFAULT_WHATSAPP).replace(/\D/g, '') || DEFAULT_WHATSAPP
  const details: Array<[string, string | null]> = [
    ['Reference', reference],
    ['Name', job.customer_name],
    ['Phone', job.customer_phone],
    ['Email', job.customer_email],
    ['Equipment', job.equipment_type],
    ['Make / model', job.brand_model],
    ['Location', job.location],
    ['Preferred contact', job.preferred_contact],
    ['Reported issue', job.issue],
  ]

  const adminHtml = `
    <div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;color:#243a3d">
      <p style="font-size:11px;letter-spacing:.12em;color:#638f82;text-transform:uppercase">Wellness Technical Solutions</p>
      <h1 style="font-size:24px;font-weight:600;margin:0 0 8px">New repair request</h1>
      <p style="font-size:13px;color:#72807f;margin:0 0 20px">A customer submitted a repair request from the storefront.</p>
      <table style="border-collapse:collapse;width:100%;margin-bottom:22px">${htmlRows(details)}</table>
      <p style="margin:0 0 6px"><a href="${storeUrl}/admin" style="display:inline-block;background:#315d50;color:#fff;text-decoration:none;padding:10px 16px;border-radius:5px;font-size:13px">Open the admin panel</a></p>
    </div>`

  const adminText = `New repair request\n\n${textRows(details)}\n\nOpen the admin panel: ${storeUrl}/admin`

  const customerHtml = `
    <div style="font-family:Arial,sans-serif;max-width:620px;margin:0 auto;color:#243a3d">
      <p style="font-size:11px;letter-spacing:.12em;color:#638f82;text-transform:uppercase">Wellness Technical Solutions</p>
      <h1 style="font-size:24px;font-weight:600;margin:0 0 12px">We received your repair request</h1>
      <p style="font-size:14px;line-height:1.7">Hi ${escapeHtml(job.customer_name)},</p>
      <p style="font-size:14px;line-height:1.7">Thank you for contacting Wellness Technical Solutions. We have received your repair request and <strong>we will contact you soon</strong>.</p>
      <p style="font-size:13px;color:#72807f">Your reference is <strong style="color:#243a3d">${reference}</strong>.</p>
      <table style="border-collapse:collapse;width:100%;margin:18px 0 22px">${htmlRows([
        ['Equipment', job.equipment_type],
        ['Make / model', job.brand_model],
        ['Reported issue', job.issue],
      ])}</table>
      <p style="font-size:14px;line-height:1.7">If you need urgent help, call <a href="tel:+92515167348" style="color:#315d50">+92 51 5167348</a> or message us on <a href="https://wa.me/${whatsapp}" style="color:#315d50">WhatsApp</a>.</p>
      <p style="font-size:12px;color:#8a9695;line-height:1.6;margin-top:24px">Wellness Technical Solutions<br />${escapeHtml('House No 615-D, Ground Portion, Near Muhammadi Masjid, Lane No. 05, Peshawar Road, Rawalpindi, Pakistan')}</p>
    </div>`

  const customerText = `Hi ${job.customer_name},\n\nThank you for contacting Wellness Technical Solutions. We have received your repair request and we will contact you soon.\n\nYour reference is ${reference}.\n\n${textRows([
    ['Equipment', job.equipment_type],
    ['Make / model', job.brand_model],
    ['Reported issue', job.issue],
  ])}\n\nIf you need urgent help, call +92 51 5167348 or message us on WhatsApp: https://wa.me/${whatsapp}\n`

  const [adminResult, customerResult] = await Promise.all([
    sendEmail(env, {
      to: adminEmail,
      subject: `New repair request: ${job.equipment_type} — ${job.customer_name}`,
      html: adminHtml,
      text: adminText,
      replyTo: job.customer_email ?? undefined,
    }),
    job.customer_email
      ? sendEmail(env, {
          to: job.customer_email,
          subject: `We received your repair request — ${reference}`,
          html: customerHtml,
          text: customerText,
          replyTo: adminEmail,
        })
      : Promise.resolve({ sent: false, skipped: true }),
  ])

  const now = new Date().toISOString()
  const status = [
    `admin:${adminResult.sent ? 'sent' : adminResult.skipped ? 'skipped' : 'failed'}`,
    `customer:${job.customer_email ? customerResult.sent ? 'sent' : customerResult.skipped ? 'skipped' : 'failed' : 'no_email'}`,
  ].join(', ')

  await env.DB.prepare(
    "UPDATE repair_jobs SET admin_notified_at=?, customer_notified_at=?, notification_status=?, updated_at=datetime('now') WHERE id=?",
  ).bind(adminResult.sent ? now : null, customerResult.sent ? now : null, status, job.id).run()

  return { admin: adminResult, customer: customerResult, status }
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
