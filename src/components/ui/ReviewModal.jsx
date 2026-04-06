import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Button from './Button'
import { submitReviewForm } from '../../lib/formsubmit'
import { addReview, hasConfig } from '../../lib/reviewsDb'

const ROLE_OPTIONS = [
  'Власник приватного будинку',
  'Квартира, ЖК',
  'Малий бізнес',
  'Будинок за містом',
  'Котедж',
  'Офіс',
  'Інше',
]

const inputStyle = {
  width: '100%',
  padding: '0.85rem 1rem',
  fontSize: '0.9375rem',
  fontFamily: 'var(--font-body)',
  borderRadius: '10px',
  border: '1.5px solid var(--color-border)',
  background: 'var(--color-offwhite)',
  color: 'var(--color-graphite-900)',
  outline: 'none',
  transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
}

export default function ReviewModal({ isOpen, onClose, onSuccess }) {
  const [formState, setFormState] = useState({
    name: '',
    role: '',
    rating: 5,
    text: '',
    phone: '',
    email: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      if (hasConfig) {
        const { success, error: dbErr } = await addReview({
          author: formState.name,
          role: formState.role,
          rating: formState.rating,
          text: formState.text,
        })
        if (!success) throw new Error(dbErr)
        onSuccess?.()
      }
      await submitReviewForm(formState)
      setSubmitted(true)
      setFormState({ name: '', role: '', rating: 5, text: '', phone: '', email: '' })
      setTimeout(() => {
        setSubmitted(false)
        onClose()
      }, 2500)
    } catch (err) {
      setError('Не вдалося надіслати. Спробуйте пізніше або зателефонуйте.')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormState((prev) => ({ ...prev, [name]: name === 'rating' ? parseInt(value, 10) : value }))
  }

  const inputFocus = (e) => {
    e.currentTarget.style.borderColor = 'var(--color-accent)'
    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(184, 69, 69, 0.1)'
  }
  const inputBlur = (e) => {
    e.currentTarget.style.borderColor = 'var(--color-border)'
    e.currentTarget.style.boxShadow = 'none'
  }

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      const onEscape = (e) => {
        if (e.key === 'Escape') onClose()
      }
      window.addEventListener('keydown', onEscape)
      return () => {
        document.body.style.overflow = ''
        window.removeEventListener('keydown', onEscape)
      }
    } else {
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  const content = (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleBackdropClick}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 1000,
              background: 'rgba(13, 14, 16, 0.6)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1rem',
              overflowY: 'auto',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: '100%',
                maxWidth: 480,
                maxHeight: 'min(90vh, 640px)',
                background: 'var(--color-white)',
                borderRadius: '20px',
                boxShadow: '0 24px 64px rgba(13,14,16,0.2), 0 0 0 1px rgba(13,14,16,0.04)',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Закрити"
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  width: 36,
                  height: 36,
                  borderRadius: '10px',
                  border: 'none',
                  background: 'rgba(28, 31, 36, 0.06)',
                  color: 'var(--color-graphite-600)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background 0.2s ease, color 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(184, 69, 69, 0.1)'
                  e.currentTarget.style.color = 'var(--color-accent)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(28, 31, 36, 0.06)'
                  e.currentTarget.style.color = 'var(--color-graphite-600)'
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>

              <form onSubmit={handleSubmit} style={{ padding: '2rem 1.75rem', overflowY: 'auto', flex: '1 1 auto' }}>
                <h2
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.375rem',
                    fontWeight: 700,
                    letterSpacing: '-0.02em',
                    color: 'var(--color-graphite-900)',
                    marginBottom: '0.5rem',
                  }}
                >
                  Додати відгук
                </h2>
                <p
                  style={{
                    fontSize: '0.9375rem',
                    color: 'var(--color-graphite-500)',
                    marginBottom: '1.5rem',
                    lineHeight: 1.6,
                  }}
                >
                  Поділіться враженнями — ваш відгук допоможе іншим обрати нас.
                </p>

                <div style={{ marginBottom: '1rem' }}>
                  <label htmlFor="rev-name" style={{ display: 'block', marginBottom: '0.375rem', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-graphite-700)' }}>
                    Ваше ім'я *
                  </label>
                  <input
                    id="rev-name"
                    name="name"
                    type="text"
                    placeholder="Олександр К."
                    value={formState.name}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                    onFocus={inputFocus}
                    onBlur={inputBlur}
                  />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label htmlFor="rev-role" style={{ display: 'block', marginBottom: '0.375rem', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-graphite-700)' }}>
                    Тип об'єкту
                  </label>
                  <select
                    id="rev-role"
                    name="role"
                    value={formState.role}
                    onChange={handleChange}
                    style={inputStyle}
                    onFocus={inputFocus}
                    onBlur={inputBlur}
                  >
                    <option value="">Оберіть...</option>
                    {ROLE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-graphite-700)' }}>
                    Оцінка *
                  </label>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    {[1, 2, 3, 4, 5].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setFormState((p) => ({ ...p, rating: s }))}
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: '10px',
                          border: '1.5px solid var(--color-border)',
                          background: formState.rating >= s ? 'var(--color-accent)' : 'var(--color-offwhite)',
                          color: formState.rating >= s ? 'white' : 'var(--color-graphite-400)',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'all 0.2s ease',
                        }}
                        onMouseEnter={(e) => {
                          if (formState.rating < s) e.currentTarget.style.borderColor = 'var(--color-accent)'
                        }}
                        onMouseLeave={(e) => {
                          if (formState.rating < s) e.currentTarget.style.borderColor = 'var(--color-border)'
                        }}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label htmlFor="rev-text" style={{ display: 'block', marginBottom: '0.375rem', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-graphite-700)' }}>
                    Ваш відгук *
                  </label>
                  <textarea
                    id="rev-text"
                    name="text"
                    placeholder="Опишіть ваш досвід співпраці з нами..."
                    value={formState.text}
                    onChange={handleChange}
                    rows={4}
                    required
                    style={{ ...inputStyle, resize: 'vertical', minHeight: '5rem' }}
                    onFocus={inputFocus}
                    onBlur={inputBlur}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div>
                    <label htmlFor="rev-phone" style={{ display: 'block', marginBottom: '0.375rem', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-graphite-700)' }}>
                      Телефон
                    </label>
                    <input
                      id="rev-phone"
                      name="phone"
                      type="tel"
                      placeholder="+38 (0__) ___ -__-__"
                      value={formState.phone}
                      onChange={handleChange}
                      style={inputStyle}
                      onFocus={inputFocus}
                      onBlur={inputBlur}
                    />
                  </div>
                  <div>
                    <label htmlFor="rev-email" style={{ display: 'block', marginBottom: '0.375rem', fontSize: '0.8125rem', fontWeight: 600, color: 'var(--color-graphite-700)' }}>
                      Email
                    </label>
                    <input
                      id="rev-email"
                      name="email"
                      type="email"
                      placeholder="email@example.com"
                      value={formState.email}
                      onChange={handleChange}
                      style={inputStyle}
                      onFocus={inputFocus}
                      onBlur={inputBlur}
                    />
                  </div>
                </div>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                      marginBottom: '1rem',
                      padding: '0.85rem 1.25rem',
                      borderRadius: '10px',
                      background: 'rgba(220, 53, 69, 0.08)',
                      border: '1px solid rgba(220, 53, 69, 0.2)',
                      color: '#b02a37',
                      fontSize: '0.9375rem',
                      fontWeight: 600,
                    }}
                  >
                    {error}
                  </motion.div>
                )}
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                      padding: '0.85rem 1.25rem',
                      borderRadius: '10px',
                      background: 'rgba(40, 167, 69, 0.08)',
                      border: '1px solid rgba(40, 167, 69, 0.2)',
                      color: '#1a7a38',
                      fontSize: '0.9375rem',
                      fontWeight: 600,
                    }}
                  >
                    {hasConfig ? 'Дякуємо! Ваш відгук з\'явиться на сайті.' : 'Дякуємо за відгук! Ми переглянемо його та додамо на сайт.'}
                  </motion.div>
                ) : (
                  <Button type="submit" variant="primary" arrow disabled={loading}>
                    {loading ? 'Відправка...' : 'Надіслати відгук'}
                  </Button>
                )}
              </form>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )

  return createPortal(content, document.body)
}
