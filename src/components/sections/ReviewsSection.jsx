import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Container from '../ui/Container'
import { reviews } from '../../data/reviews'

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 80 : -80, opacity: 0, scale: 0.97 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (dir) => ({ x: dir > 0 ? -80 : 80, opacity: 0, scale: 0.97 }),
}

function Stars({ count = 5 }) {
  return (
    <div style={{ display: 'flex', gap: '0.2rem' }}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="var(--color-accent)">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export default function ReviewsSection() {
  const [[page, direction], setPage] = useState([0, 0])
  const index = ((page % reviews.length) + reviews.length) % reviews.length
  const paginate = (dir) => setPage((p) => [p[0] + dir, dir])

  return (
    <section
      style={{
        paddingTop: 'var(--space-128)',
        paddingBottom: 'var(--space-128)',
        background: 'var(--color-white)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.5fr',
            gap: 'var(--space-80)',
            alignItems: 'center',
          }}
          className="reviews-grid"
        >
          {/* Left — heading + controls */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span
              style={{
                display: 'inline-block',
                fontFamily: 'var(--font-display)',
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: 'var(--color-accent)',
                marginBottom: '1rem',
              }}
            >
              Відгуки
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-h1)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
                color: 'var(--color-graphite-900)',
                marginBottom: '1rem',
              }}
            >
              Що кажуть наші клієнти
            </h2>
            <p
              style={{
                fontSize: 'var(--text-body)',
                color: 'var(--color-graphite-500)',
                lineHeight: 1.65,
                marginBottom: '2rem',
                maxWidth: '22rem',
              }}
            >
              Власники квартир, будинків та бізнесу довіряють нам вже понад 27 років.
            </p>

            {/* Navigation */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button
                type="button"
                onClick={() => paginate(-1)}
                aria-label="Попередній"
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '12px',
                  border: '1px solid var(--color-border-strong)',
                  background: 'var(--color-white)',
                  color: 'var(--color-graphite-700)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background 0.25s ease, color 0.25s ease, border-color 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--color-graphite-900)'
                  e.currentTarget.style.color = 'var(--color-white)'
                  e.currentTarget.style.borderColor = 'var(--color-graphite-900)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'var(--color-white)'
                  e.currentTarget.style.color = 'var(--color-graphite-700)'
                  e.currentTarget.style.borderColor = 'var(--color-border-strong)'
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
              </button>
              <button
                type="button"
                onClick={() => paginate(1)}
                aria-label="Наступний"
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '12px',
                  border: '1px solid var(--color-border-strong)',
                  background: 'var(--color-white)',
                  color: 'var(--color-graphite-700)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background 0.25s ease, color 0.25s ease, border-color 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--color-graphite-900)'
                  e.currentTarget.style.color = 'var(--color-white)'
                  e.currentTarget.style.borderColor = 'var(--color-graphite-900)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'var(--color-white)'
                  e.currentTarget.style.color = 'var(--color-graphite-700)'
                  e.currentTarget.style.borderColor = 'var(--color-border-strong)'
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </button>

              {/* Counter */}
              <span
                style={{
                  fontSize: '0.8125rem',
                  color: 'var(--color-graphite-400)',
                  fontWeight: 500,
                  fontFamily: 'var(--font-display)',
                }}
              >
                <span style={{ color: 'var(--color-graphite-900)', fontWeight: 700 }}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                {' '}/{' '}
                {String(reviews.length).padStart(2, '0')}
              </span>
            </div>
          </motion.div>

          {/* Right — review card */}
          <div style={{ position: 'relative', minHeight: '16rem' }}>
            <AnimatePresence initial={false} mode="wait" custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  background: 'var(--color-offwhite)',
                  borderRadius: '20px',
                  padding: '2.5rem',
                  position: 'relative',
                }}
              >
                {/* Large quote mark */}
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 48 48"
                  fill="none"
                  style={{
                    position: 'absolute',
                    top: '1.5rem',
                    right: '2rem',
                    opacity: 0.06,
                  }}
                >
                  <path d="M14 28c-3.3 0-6-2.7-6-6s2.7-6 6-6c.6 0 1.1.1 1.6.2C14.3 12.5 11.4 10 8 10V6c6.6 0 12 5.4 12 12v2c0 4.4-2.7 8-6 8zm20 0c-3.3 0-6-2.7-6-6s2.7-6 6-6c.6 0 1.1.1 1.6.2C34.3 12.5 31.4 10 28 10V6c6.6 0 12 5.4 12 12v2c0 4.4-2.7 8-6 8z" fill="var(--color-graphite-900)" />
                </svg>

                <Stars count={reviews[index].rating} />

                <p
                  style={{
                    fontSize: '1.0625rem',
                    color: 'var(--color-graphite-800)',
                    lineHeight: 1.7,
                    marginTop: '1.25rem',
                    marginBottom: '1.75rem',
                    fontStyle: 'italic',
                  }}
                >
                  «{reviews[index].text}»
                </p>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.875rem',
                    paddingTop: '1.25rem',
                    borderTop: '1px solid var(--color-border)',
                  }}
                >
                  {/* Avatar placeholder */}
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: '12px',
                      background: 'linear-gradient(135deg, var(--color-accent) 0%, rgba(184,69,69,0.7) 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-white)',
                      fontFamily: 'var(--font-display)',
                      fontSize: '0.875rem',
                      fontWeight: 700,
                    }}
                  >
                    {reviews[index].author.split(' ').map(w => w[0]).join('')}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.9375rem',
                        fontWeight: 700,
                        color: 'var(--color-graphite-900)',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {reviews[index].author}
                    </div>
                    <div
                      style={{
                        fontSize: '0.8125rem',
                        color: 'var(--color-graphite-500)',
                        marginTop: '0.125rem',
                      }}
                    >
                      {reviews[index].role}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>

      <style>{`
        @media (max-width: 1024px) {
          .reviews-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
        @media (max-width: 640px) {
          .reviews-grid { gap: 2rem !important; }
        }
      `}</style>
    </section>
  )
}
