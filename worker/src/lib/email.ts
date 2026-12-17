import type { Env } from '../types'

export interface EmailResult {
  sent: boolean
  skipped?: boolean
  error?: string
}

export interface FormSubmitOptions {
  subject: string
  fields: Record<string, string | number | null | undefined>
  /** Address that should receive replies to the notification. */
  replyTo?: string
  /** Optional auto-reply sent by FormSubmit to the form's `email` field. */
  autoresponse?: string
}

/** Inbox used by FormSubmit when none is configured on the Worker. */
const DEFAULT_FORM_SUBMIT_EMAIL = 'shamilsohaib@gmail.com'

/**
 * The inbox that receives every public form submission. `FORM_SUBMIT_EMAIL`
 * wins, then the older `ADMIN_NOTIFICATION_EMAIL`, then the fallback above.
 */
export function formSubmitRecipient(env: Env): string {
  return (
    env.FORM_SUBMIT_EMAIL?.trim() ||
    env.ADMIN_NOTIFICATION_EMAIL?.trim() ||
    DEFAULT_FORM_SUBMIT_EMAIL
  )
}

export function emailIsConfigured(env: Env): boolean {
  return Boolean(formSubmitRecipient(env))
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/**
 * Send a form submission to the business inbox through FormSubmit.
 *
 * FormSubmit is optional in the sense that a delivery failure never fails the
 * customer's request: the row is already written to D1 before this runs. The
 * first submission to a new address triggers FormSubmit's activation email,
 * which the inbox owner must confirm once.
 */
export async function sendFormSubmit(
  env: Env,
  options: FormSubmitOptions,
): Promise<EmailResult> {
  const recipient = formSubmitRecipient(env)
  if (!recipient) {
    console.warn('FormSubmit skipped: no recipient configured')
    return { sent: false, skipped: true }
  }

  const storeUrl = (env.STORE_URL || 'https://wellnesstechsolutions.pk').replace(/\/+$/, '')
  const payload: Record<string, string> = {
    _subject: options.subject.replace(/[\r\n]+/g, ' ').slice(0, 200),
    _template: 'table',
    _captcha: 'false',
    _url: storeUrl,
  }
  if (options.replyTo) payload._replyto = options.replyTo
  if (options.autoresponse) payload._autoresponse = options.autoresponse

  for (const [label, value] of Object.entries(options.fields)) {
    if (value === null || value === undefined) continue
    const text = String(value).trim()
    if (text) payload[label] = text.slice(0, 5000)
  }

  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 15000)

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipient)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: (env.STORE_URL || 'https://wellnesstechsolutions.pk').replace(/\/+$/, ''),
        'User-Agent': 'WTS-Website/1.0 (+https://wellnesstechsolutions.pk)',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })

    if (!response.ok) {
      const detail = (await response.text().catch(() => '')).slice(0, 500)
      console.error('FormSubmit rejected a notification', response.status, detail)
      return { sent: false, error: `FormSubmit returned ${response.status}` }
    }

    const data = (await response.json().catch(() => null)) as
      | { success?: string | boolean; message?: string }
      | null
    if (data && (data.success === false || data.success === 'false')) {
      console.error('FormSubmit did not accept the notification', data.message)
      return { sent: false, error: data.message || 'FormSubmit rejected the notification' }
    }

    return { sent: true }
  } catch (error) {
    console.error('FormSubmit delivery failed', error)
    const message = error instanceof Error ? error.message : 'FormSubmit delivery failed'
    return { sent: false, error: controller.signal.aborted ? 'FormSubmit timed out' : message }
  } finally {
    clearTimeout(timeout)
  }
}
