'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { useLang } from '@/lib/LangContext'

// Where the messages go. The form is shared with CrystalEdu Lab for now, so APP_NAME and
// SUBJECT are what keep the two apps apart in the inbox. To give QE Lab its own Formspree
// form, only this address has to change.
const FORMSPREE = 'https://formspree.io/f/xzdjdnyb'
const APP_NAME = 'QE Post-processing Lab'
const SUBJECT = '[QE Lab] New feedback'

export default function FeedbackModal({ open, onClose }) {
  const { t } = useLang()
  const pathname = usePathname()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [rating, setRating] = useState(0)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const sendingRef = useRef(false) // set at once, so fast repeated clicks send one message

  const close = useCallback(() => {
    setError('')
    setSuccess(false)
    onClose()
  }, [onClose])

  useEffect(() => {
    if (!open) return
    function onKeyDown(e) {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, close])

  async function handleSubmit(e) {
    e.preventDefault()
    if (sendingRef.current) return
    if (!message.trim()) {
      setError(t('fbErrEmpty'))
      return
    }
    setError('')
    sendingRef.current = true
    setSubmitting(true)
    try {
      const res = await fetch(FORMSPREE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: SUBJECT,
          app: APP_NAME,
          page: pathname,
          name: name.trim() || '(anonymous)',
          // Formspree rejects the whole message if "email" is present but not a real
          // address, so the key is left out when the field is empty.
          email: email.trim() || undefined,
          rating: rating ? `${rating}/5` : '(not rated)',
          message: message.trim(),
        }),
      })
      if (!res.ok) {
        setError(t('fbErrServer'))
        return
      }
      setSuccess(true)
      setName('')
      setEmail('')
      setMessage('')
      setRating(0)
    } catch {
      setError(t('fbErrNetwork'))
    } finally {
      sendingRef.current = false
      setSubmitting(false)
    }
  }

  if (!open) return null

  return (
    <div className="feedback-overlay" onClick={(e) => { if (e.target === e.currentTarget) close() }}>
      <div className="feedback-modal" role="dialog" aria-modal="true" aria-labelledby="fm-title">
        <div className="fm-header">
          <span className="fm-title" id="fm-title">{t('fbTitle')}</span>
          <button type="button" className="fm-close" onClick={close} aria-label={t('fbClose')}>✕</button>
        </div>

        {success ? (
          <div className="fm-success" role="status">
            <div className="fm-success-mark" aria-hidden="true">✓</div>
            <div className="fm-success-title">{t('fbSentTitle')}</div>
            <p>{t('fbThankYou')}</p>
            <button type="button" className="btn-action" onClick={() => setSuccess(false)}>{t('fbSendAnother')}</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <p className="fm-desc">{t('fbDesc')}</p>
            <div className="fm-row">
              <div>
                <label className="fm-label" htmlFor="fm-name">{t('fbName')} <span>{t('fbOptional')}</span></label>
                <input id="fm-name" className="fm-input" type="text" autoComplete="name"
                       placeholder={t('fbNamePlaceholder')} value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div>
                <label className="fm-label" htmlFor="fm-email">{t('fbEmail')} <span>{t('fbOptional')}</span></label>
                <input id="fm-email" className="fm-input" type="email" autoComplete="email"
                       placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
            </div>

            <span className="fm-label" id="fm-rating">{t('fbRating')} <span>{t('fbOptional')}</span></span>
            <div className="fm-rating" role="group" aria-labelledby="fm-rating">
              {[1, 2, 3, 4, 5].map((i) => (
                <button key={i} type="button" className={rating >= i ? 'active' : ''} aria-label={`${i}/5`}
                        aria-pressed={rating === i} onClick={() => setRating(rating === i ? 0 : i)}>
                  ★
                </button>
              ))}
            </div>

            <label className="fm-label" htmlFor="fm-message">{t('fbMessage')} *</label>
            <textarea id="fm-message" className="fm-input fm-textarea" autoFocus
                      placeholder={t('fbMessagePlaceholder')} value={message} onChange={(e) => setMessage(e.target.value)} />

            {error && <div className="error-message" role="alert">{error}</div>}

            <button type="submit" className="btn-primary fm-submit" disabled={submitting}>
              {submitting ? t('fbSending') : t('fbSend')}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
