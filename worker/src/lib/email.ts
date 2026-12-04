import type { Env } from '../types'

export interface EmailMessage {
  to: string
  subject: string
  html: string
  text: string
  replyTo?: string
}

export interface EmailResult {
  sent: boolean
  skipped?: boolean
  error?: string
}

export function emailIsConfigured(env: Env): boolean {
  return typeof env.RESEND_API_KEY === 'string' && env.RESEND_API_KEY.trim().length > 0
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
 * Send transactional email through Resend. The integration is optional: when
 * no API key is configured the caller still gets a successful database write
 * and the notification is recorded as skipped instead of failing the request.
 */
export async function sendEmail(env: Env, message: EmailMessage): Promise<EmailResult> {
  if (!emailIsConfigured(env)) {
    console.warn('Email skipped: RESEND_API_KEY is not configured')
    return { sent: false, skipped: true }
  }

  const from = env.EMAIL_FROM?.trim() || 'WTS Store <onboarding@resend.dev>'
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [message.to],
        // Keep user-supplied values from injecting extra mail headers.
        subject: message.subject.replace(/[\r\n]+/g, ' ').slice(0, 200),
        html: message.html,
        text: message.text,
        ...(message.replyTo ? { reply_to: message.replyTo } : {}),
      }),
    })

    if (!response.ok) {
      const detail = (await response.text().catch(() => '')).slice(0, 500)
      console.error('Resend rejected an email', response.status, detail)
      return { sent: false, error: `Email provider returned ${response.status}` }
    }
    return { sent: true }
  } catch (error) {
    console.error('Email delivery failed', error)
    return { sent: false, error: error instanceof Error ? error.message : 'Email delivery failed' }
  }
}
