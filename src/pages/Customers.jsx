import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import SeoHead from '../components/SeoHead'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import ReviewModal from '../components/ui/ReviewModal'
import { fetchReviews } from '../lib/reviewsDb'
import { fadeUp } from '../lib/motion'

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 60 : -60, opacity: 0, scale: 0.98 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (dir) => ({ x: dir > 0 ? -60 : 60, opacity: 0, scale: 0.98 }),
}

function Stars({ count = 5 }) {
  return (
    <div style={{ display: 'flex', gap: '0.2rem' }}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="var(--color-accent)">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export default function Customers() {
  const [reviewModalOpen, setReviewModalOpen] = useState(false)
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [[page, direction], setPage] = useState([0, 0])

  const loadReviews = () => {
    setLoading(true)
    fetchReviews().then((data) => {
      setReviews(data)
      setLoading(false)
    })
  }
  useEffect(() => loadReviews(), [])

  const safeLen = Math.max(1, reviews.length)
  const index = ((page % safeLen) + safeLen) % safeLen
  const currentReview = reviews[index]
  const paginate = (dir) => setPage((p) => [p[0] + dir, dir])

  return (
    <div
      className="page-customers"
      style={{
        paddingTop: 'var(--space-128)',
        paddingBottom: 'var(--space-128)',
        background: 'var(--color-white)',
      }}
    >
      <SeoHead
        title="Відгуки клієнтів Svitart Deko — Металеві двері та ворота"
        description="Що кажуть наші клієнти про Svitart Deko. Відгуки про встановлення дверей, воріт та виготовлення металоконструкцій у Харкові."
        canonicalPath="/customers"
      />
      <Container>
        {/* Hero */}
        <motion.div
          initial={fadeUp.initial}
          animate={fadeUp.animate}
          transition={fadeUp.transition}
          style={{ marginBottom: 'var(--space-64)' }}
        >
          <nav
            style={{
              fontSize: '0.8125rem',
              color: 'var(--color-graphite-500)',
              marginBottom: '1.5rem',
            }}
          >
            <Link to="/" style={{ color: 'var(--color-accent)', fontWeight: 500 }}>Головна</Link>
            <span style={{ margin: '0 0.5rem', opacity: 0.5 }}>/</span>
            <span>Відгуки</span>
          </nav>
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
            Клієнти
          </span>
          <h1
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
          </h1>
          <p
            style={{
              fontSize: 'var(--text-body)',
              color: 'var(--color-graphite-500)',
              lineHeight: 1.65,
              maxWidth: '32rem',
              marginBottom: '1.5rem',
            }}
          >
            Власники квартир, будинків та бізнесу довіряють нам вже понад 27 років.
          </p>
          <Button variant="outline" onClick={() => setReviewModalOpen(true)}>
            Додати відгук
          </Button>
        </motion.div>

        {/* Main — two columns: nav + carousel */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.6fr',
            gap: 'var(--space-80)',
            alignItems: 'start',
            marginBottom: 'var(--space-80)',
          }}
          className="customers-main"
        >
          {/* Left — controls + thumbnails */}
          <motion.div
            initial={fadeUp.initial}
            animate={fadeUp.animate}
            transition={{ ...fadeUp.transition, delay: 0.08 }}
            className="customers-sidebar"
          >
            <div className="customers-controls" style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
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
                  transition: 'background 0.25s, color 0.25s, border-color 0.25s',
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
                  transition: 'background 0.25s, color 0.25s, border-color 0.25s',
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
              <span
                style={{
                  fontSize: '0.875rem',
                  color: 'var(--color-graphite-400)',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                }}
              >
                {String(index + 1).padStart(2, '0')} / {String(reviews.length || 0).padStart(2, '0')}
              </span>
            </div>

            {/* Thumbnail list */}
            <div className="customers-thumbnails" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {reviews.map((r, i) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setPage([i, i > index ? 1 : -1])}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.75rem 1rem',
                    borderRadius: '12px',
                    border: 'none',
                    background: index === i ? 'rgba(184,69,69,0.06)' : 'transparent',
                    borderLeft: index === i ? '3px solid var(--color-accent)' : '3px solid transparent',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'background 0.2s, border-color 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    if (index !== i) e.currentTarget.style.background = 'var(--color-offwhite)'
                  }}
                  onMouseLeave={(e) => {
                    if (index !== i) e.currentTarget.style.background = 'transparent'
                  }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: '8px',
                      background: index === i ? 'var(--color-accent)' : 'var(--color-offwhite)',
                      color: index === i ? 'white' : 'var(--color-graphite-600)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.6875rem',
                      fontWeight: 700,
                      fontFamily: 'var(--font-display)',
                    }}
                  >
                    {r.author.split(' ').map((w) => w[0]).join('')}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--color-graphite-900)' }}>
                      {r.author}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-graphite-500)' }}>{r.role}</div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right — carousel card */}
          <div style={{ position: 'relative', minHeight: '18rem' }}>
            {loading ? (
              <div
                style={{
                  background: 'var(--color-offwhite)',
                  borderRadius: '20px',
                  padding: '2.5rem',
                  minHeight: '18rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-graphite-400)',
                  fontSize: '0.9375rem',
                }}
              >
                Завантаження відгуків...
              </div>
            ) : !currentReview ? (
              <div
                style={{
                  background: 'var(--color-offwhite)',
                  borderRadius: '20px',
                  padding: '2.5rem',
                  minHeight: '18rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-graphite-500)',
                  fontSize: '0.9375rem',
                  textAlign: 'center',
                }}
              >
                Поки що немає відгуків. Станьте першим!
              </div>
            ) : (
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
                <Stars count={currentReview.rating} />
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
                  «{currentReview.text}»
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem', paddingTop: '1.25rem', borderTop: '1px solid var(--color-border)' }}>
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
                    {currentReview.author.split(' ').map((w) => w[0]).join('')}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.9375rem', fontWeight: 700, color: 'var(--color-graphite-900)' }}>
                      {currentReview.author}
                    </div>
                    <div style={{ fontSize: '0.8125rem', color: 'var(--color-graphite-500)', marginTop: '0.125rem' }}>
                      {currentReview.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
            )}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={fadeUp.initial}
          whileInView={fadeUp.animate}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{
            textAlign: 'center',
            paddingTop: 'var(--space-48)',
            borderTop: '1px solid var(--color-border)',
          }}
        >
          <p style={{ fontSize: 'var(--text-body)', color: 'var(--color-graphite-500)', marginBottom: '1.25rem', lineHeight: 1.65 }}>
            Залиште заявку — розрахуємо вартість та відповімо на всі питання.
          </p>
          <Button to="/contacts" variant="primary" arrow>
            Залишити заявку
          </Button>
        </motion.div>
      </Container>

      <ReviewModal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        onSuccess={loadReviews}
      />

      <style>{`
        @media (max-width: 1024px) {
          .customers-main {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
        @media (max-width: 768px) {
          .page-customers { padding-top: var(--space-96) !important; padding-bottom: var(--space-96) !important; }
        }
        @media (max-width: 640px) {
          .customers-main { gap: 1.5rem !important; margin-bottom: 2rem !important; }
          .customers-thumbnails {
            flex-direction: row !important;
            overflow-x: auto;
            gap: 0.75rem !important;
            padding-bottom: 0.5rem;
            -webkit-overflow-scrolling: touch;
          }
          .customers-thumbnails button { flex: 0 0 auto; min-width: 12rem; }
        }
        @media (max-width: 480px) {
          .page-customers { padding-top: var(--space-80) !important; padding-bottom: var(--space-80) !important; }
        }
      `}</style>
    </div>
  )
}
