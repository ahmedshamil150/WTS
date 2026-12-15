import { useCallback, useEffect, useRef, useState } from 'react'
import { GOOGLE_REVIEW_URL } from '../../../shared/site'
import {
  markReviewPromptClicked,
  markReviewPromptDismissed,
  shouldShowReviewPrompt,
} from './reviewPrompt'

export default function ReviewPopup() {
  const [open, setOpen] = useState(false)
  const reviewLinkRef = useRef<HTMLAnchorElement>(null)

  const dismiss = useCallback(() => {
    markReviewPromptDismissed()
    setOpen(false)
  }, [])

  useEffect(() => {
    if (!shouldShowReviewPrompt()) return
    const timer = window.setTimeout(() => setOpen(true), 1800)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dismiss()
    }
    window.addEventListener('keydown', onKeyDown)
    reviewLinkRef.current?.focus()
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [dismiss, open])

  if (!open) return null

  return (
    <div
      className="store-review-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) dismiss()
      }}
    >
      <section
        className="store-review-popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="store-review-title"
        aria-describedby="store-review-copy"
      >
        <button type="button" className="store-review-close" aria-label="Close review prompt" onClick={dismiss}>
          <span aria-hidden="true">×</span>
        </button>
        <div className="store-review-stars" aria-hidden="true">★★★★★</div>
        <p className="store-eyebrow">PREVIOUS CUSTOMER?</p>
        <h2 id="store-review-title">Had service from WTS?</h2>
        <p id="store-review-copy">
          If our team previously repaired or supported your ultrasound equipment, we’d really appreciate a short
          Google review. It helps other clinics across Pakistan find reliable support.
        </p>
        <div className="store-review-actions">
          <a
            ref={reviewLinkRef}
            className="store-button store-button-dark"
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={markReviewPromptClicked}
          >
            Leave a Google review <span aria-hidden="true">↗</span>
          </a>
          <button className="store-text-button" type="button" onClick={dismiss}>Not now</button>
        </div>
      </section>
    </div>
  )
}
