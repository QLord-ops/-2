import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Accordion({ items, dark = false }) {
  const [openId, setOpenId] = useState(null)

  const bg = dark ? 'rgba(255,255,255,0.04)' : 'var(--color-white)'
  const bgOpen = dark ? 'rgba(255,255,255,0.07)' : 'var(--color-white)'
  const border = dark ? 'rgba(255,255,255,0.06)' : 'var(--color-border)'
  const borderOpen = dark ? 'rgba(184,69,69,0.2)' : 'rgba(184,69,69,0.25)'
  const textColor = dark ? 'var(--color-white)' : 'var(--color-graphite-900)'
  const answerColor = dark ? 'rgba(255,255,255,0.6)' : 'var(--color-graphite-500)'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
      {items.map(({ id, question, answer }, index) => {
        const isOpen = openId === id
        return (
          <motion.div
            key={id}
            variants={{
              initial: { opacity: 0, y: 24 },
              animate: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              initial={false}
              animate={{
                borderColor: isOpen ? borderOpen : border,
                background: isOpen ? bgOpen : bg,
              }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{
                borderRadius: '14px',
                overflow: 'hidden',
                border: `1px solid ${border}`,
                backdropFilter: dark ? 'blur(8px)' : 'none',
                boxShadow: isOpen
                  ? dark
                    ? '0 8px 32px rgba(0,0,0,0.2)'
                    : 'var(--shadow-md)'
                  : 'none',
                transition: 'box-shadow 0.3s ease',
              }}
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : id)}
                style={{
                  width: '100%',
                  padding: '1.25rem 1.5rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '1.25rem',
                  textAlign: 'left',
                  fontFamily: 'var(--font-display)',
                  fontSize: '1rem',
                  fontWeight: 600,
                  letterSpacing: '-0.01em',
                  color: textColor,
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>
                  <span
                    style={{
                      flexShrink: 0,
                      width: 28,
                      height: 28,
                      borderRadius: '8px',
                      background: isOpen
                        ? 'var(--color-accent)'
                        : dark
                          ? 'rgba(255,255,255,0.06)'
                          : 'var(--color-offwhite)',
                      color: isOpen
                        ? 'var(--color-white)'
                        : dark
                          ? 'rgba(255,255,255,0.3)'
                          : 'var(--color-graphite-400)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      fontFamily: 'var(--font-display)',
                      transition: 'background 0.3s ease, color 0.3s ease',
                    }}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {question}
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    flexShrink: 0,
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    background: isOpen
                      ? 'rgba(184,69,69,0.12)'
                      : dark
                        ? 'rgba(255,255,255,0.05)'
                        : 'var(--color-offwhite)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'background 0.3s ease',
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    stroke={isOpen ? 'var(--color-accent)' : (dark ? 'rgba(255,255,255,0.4)' : 'var(--color-graphite-400)')}
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M7 1v12" />
                    <path d="M1 7h12" />
                  </svg>
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div
                      style={{
                        padding: '0 1.5rem 1.5rem 4.125rem',
                        fontSize: '0.9375rem',
                        color: answerColor,
                        lineHeight: 1.7,
                      }}
                    >
                      {answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )
      })}
    </div>
  )
}
