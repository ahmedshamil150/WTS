export type ServiceKind = 'repair' | 'order' | 'enquiry'

export interface ServiceHistory {
  kind: ServiceKind
  reference?: string
  at: string
}

interface ReviewPromptState {
  dismissedAt?: string
  clickedAt?: string
}

const SERVICE_HISTORY_KEY = 'wts:service-history'
const REVIEW_PROMPT_KEY = 'wts:review-prompt'
const DISMISS_DAYS = 30
const DAY_MS = 24 * 60 * 60 * 1000

function readJson<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return null
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

function writeJson(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Private browsing can block storage; the request itself still succeeds.
  }
}

export function readServiceHistory(): ServiceHistory | null {
  const value = readJson<Partial<ServiceHistory>>(SERVICE_HISTORY_KEY)
  if (!value || typeof value.at !== 'string') return null
  if (value.kind !== 'repair' && value.kind !== 'order' && value.kind !== 'enquiry') return null
  return {
    kind: value.kind,
    reference: typeof value.reference === 'string' ? value.reference : undefined,
    at: value.at,
  }
}

/**
 * Remember that this browser has submitted a service, order or product request
 * so the storefront can invite the visitor to leave a Google review on a later
 * visit. Stored locally only — no extra personal data is recorded.
 */
export function recordServiceHistory(kind: ServiceKind, reference?: string) {
  const existing = readServiceHistory()
  writeJson(SERVICE_HISTORY_KEY, {
    kind,
    reference: reference || existing?.reference,
    at: new Date().toISOString(),
  } satisfies ServiceHistory)
}

function readPromptState(): ReviewPromptState {
  return readJson<ReviewPromptState>(REVIEW_PROMPT_KEY) ?? {}
}

export function shouldShowReviewPrompt(): boolean {
  if (!readServiceHistory()) return false

  const state = readPromptState()
  if (state.clickedAt) return false
  if (state.dismissedAt) {
    const dismissed = Date.parse(state.dismissedAt)
    if (Number.isFinite(dismissed) && Date.now() - dismissed < DISMISS_DAYS * DAY_MS) return false
  }
  return true
}

export function markReviewPromptDismissed() {
  writeJson(REVIEW_PROMPT_KEY, {
    ...readPromptState(),
    dismissedAt: new Date().toISOString(),
  } satisfies ReviewPromptState)
}

export function markReviewPromptClicked() {
  writeJson(REVIEW_PROMPT_KEY, {
    ...readPromptState(),
    clickedAt: new Date().toISOString(),
  } satisfies ReviewPromptState)
}
