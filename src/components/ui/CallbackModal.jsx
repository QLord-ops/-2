import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useCallbackModal } from '../../context/CallbackContext'
import Button from './Button'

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

import { submitCallbackForm } from '../../lib/formsubmit'

export default function CallbackModal() {
  const { isOpen, closeCallbackModal } = useCallbackModal()
  const [formState, setFormState] = useState({ name: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const ok = await submitCallbackForm(formState)
      if (!ok) throw new Error('Помилка відправки')
      setSubmitted(true)
      setFormState({ name: '', phone: '', message: '' })
      setTimeout(() => {
        setSubmitted(false)
        closeCallbackModal()
      }, 2500)
    } catch (err) {
      setError('Не вдалося надіслати. Спробуйте зателефонувати.')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }))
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
    if (e.target === e.currentTarget) closeCallbackModal()
  }

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      const onEscape = (e) => {
        if (e.key === 'Escape') closeCallbackModal()
      }
      window.addEventListener('keydown', onEscape)
      return () => {
        document.body.style.overflow = ''
        window.removeEventListener('keydown', onEscape)
      }
    } else {
      document.body.style.overflow = ''
    }
  }, [isOpen, closeCallbackModal])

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
              className="callback-modal-panel"
              style={{
                width: '100%',
                maxWidth: 420,
                maxHeight: 'min(90vh, 600px)',
                background: 'var(--color-white)',
                borderRadius: '20px',
                boxShadow: '0 24px 64px rgba(13,14,16,0.2), 0 0 0 1px rgba(13,14,16,0.04)',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Close button */}
              <button
                type="button"
                onClick={closeCallbackModal}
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

              <form onSubmit={handleSubmit} className="callback-modal-form" style={{ padding: '2rem 1.75rem', overflowY: 'auto', flex: '1 1 auto' }}>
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
                  Замовити дзвінок
                </h2>
                <p
                  style={{
                    fontSize: '0.9375rem',
                    color: 'var(--color-graphite-500)',
                    marginBottom: '1.5rem',
                    lineHeight: 1.6,
                  }}
                >
                  Залиште контакт — ми передзвонимо протягом 15 хвилин у робочий час.
                </p>

                <div style={{ marginBottom: '1rem' }}>
                  <label
                    htmlFor="cb-name"
                    style={{
                      display: 'block',
                      marginBottom: '0.375rem',
                      fontSize: '0.8125rem',
                      fontWeight: 600,
                      color: 'var(--color-graphite-700)',
                    }}
                  >
                    Ваше ім'я
                  </label>
                  <input
                    id="cb-name"
                    name="name"
                    type="text"
                    placeholder="Олександр"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                    onFocus={inputFocus}
                    onBlur={inputBlur}
                  />
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label
                    htmlFor="cb-phone"
                    style={{
                      display: 'block',
                      marginBottom: '0.375rem',
                      fontSize: '0.8125rem',
                      fontWeight: 600,
                      color: 'var(--color-graphite-700)',
                    }}
                  >
                    Телефон
                  </label>
                  <input
                    id="cb-phone"
                    name="phone"
                    type="tel"
                    placeholder="+38 (0__) ___-__-__"
                    value={formState.phone}
                    onChange={handleChange}
                    required
                    style={inputStyle}
                    onFocus={inputFocus}
                    onBlur={inputBlur}
                  />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label
                    htmlFor="cb-message"
                    style={{
                      display: 'block',
                      marginBottom: '0.375rem',
                      fontSize: '0.8125rem',
                      fontWeight: 600,
                      color: 'var(--color-graphite-700)',
                    }}
                  >
                    Повідомлення <span style={{ fontWeight: 400, color: 'var(--color-graphite-400)' }}>(необов'язково)</span>
                  </label>
                  <textarea
                    id="cb-message"
                    name="message"
                    placeholder="Що вас цікавить?"
                    value={formState.message}
                    onChange={handleChange}
                    rows={3}
                    style={{ ...inputStyle, resize: 'vertical', minHeight: '4rem' }}
                    onFocus={inputFocus}
                    onBlur={inputBlur}
                  />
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
                    Дякуємо! Ми передзвонимо вам найближчим часом.
                  </motion.div>
                ) : (
                  <Button type="submit" variant="primary" arrow disabled={loading}>
                    {loading ? 'Відправка...' : 'Надіслати заявку'}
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
