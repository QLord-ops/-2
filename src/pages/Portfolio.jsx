import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SeoHead from '../components/SeoHead'
import Container from '../components/ui/Container'
import { portfolioItems } from '../data/portfolio'
import { staggerContainer } from '../lib/motion'

const gridSpans = [
  { col: 'span 2', row: 'span 2' },
  { col: 'span 1', row: 'span 1' },
  { col: 'span 1', row: 'span 1' },
  { col: 'span 1', row: 'span 2' },
  { col: 'span 1', row: 'span 1' },
  { col: 'span 1', row: 'span 1' },
]

export default function Portfolio() {
  return (
    <div className="page-portfolio" style={{ background: 'var(--color-offwhite)', paddingTop: 'var(--space-128)', paddingBottom: 'var(--space-128)' }}>
      <SeoHead
        title="Портфоліо Svitart Deko — Наші роботи в Харкові"
        description="Перегляньте фото виконаних проєктів Svitart Deko: вхідні двері, ворота, решітки та металоконструкції на реальних об'єктах."
        canonicalPath="/portfolio"
      />
      <Container>
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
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
            <span>Портфоліо</span>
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
            Проєкти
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
            Виконані проєкти
          </h1>
          <p
            style={{
              fontSize: 'var(--text-body)',
              color: 'var(--color-graphite-500)',
              lineHeight: 1.65,
              maxWidth: '32rem',
            }}
          >
            Квартири, будинки та комерційні об'єкти в Харкові та області.
          </p>
        </motion.div>

        {/* Masonry grid */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gridAutoRows: '14rem',
            gap: '1rem',
          }}
          className="port-grid"
        >
          {portfolioItems.map((item, i) => {
            const span = gridSpans[i] || { col: 'span 1', row: 'span 1' }
            const isLarge = span.row === 'span 2'
            return (
              <motion.div
                key={item.id}
                variants={{ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  gridColumn: span.col,
                  gridRow: span.row,
                }}
                className="port-item"
              >
                <div
                  style={{
                    position: 'relative',
                    height: '100%',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    const img = e.currentTarget.querySelector('.port-img')
                    if (img) img.style.transform = 'scale(1.06)'
                    const overlay = e.currentTarget.querySelector('.port-overlay')
                    if (overlay) overlay.style.opacity = '1'
                  }}
                  onMouseLeave={(e) => {
                    const img = e.currentTarget.querySelector('.port-img')
                    if (img) img.style.transform = 'scale(1)'
                    const overlay = e.currentTarget.querySelector('.port-overlay')
                    if (overlay) overlay.style.opacity = '0.6'
                  }}
                >
                  <img
                    className="port-img"
                    src={item.image}
                    loading="lazy"
                    alt={item.title}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  />
                  <div
                    className="port-overlay"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(to top, rgba(13,14,16,0.85) 0%, rgba(13,14,16,0.2) 50%, rgba(13,14,16,0.05) 100%)',
                      opacity: 0.6,
                      transition: 'opacity 0.35s ease',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      padding: '1.25rem',
                      zIndex: 2,
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '0.2rem 0.5rem',
                        borderRadius: '6px',
                        background: 'rgba(184,69,69,0.9)',
                        fontSize: '0.625rem',
                        fontWeight: 700,
                        color: 'var(--color-white)',
                        letterSpacing: '0.05em',
                        textTransform: 'uppercase',
                        marginBottom: '0.5rem',
                      }}
                    >
                      {item.category}
                    </span>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: isLarge ? '1.125rem' : '0.9375rem',
                        fontWeight: 700,
                        color: 'var(--color-white)',
                        lineHeight: 1.3,
                        marginBottom: '0.25rem',
                      }}
                    >
                      {item.title}
                    </h3>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        color: 'rgba(255,255,255,0.6)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                      }}
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
                      {item.location}
                    </span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </Container>

      <style>{`
        @media (max-width: 1024px) {
          .port-grid {
            grid-template-columns: 1fr 1fr !important;
            grid-auto-rows: 15rem !important;
            gap: 1rem !important;
          }
          .port-item {
            grid-column: span 1 !important;
            grid-row: span 1 !important;
          }
        }
        @media (max-width: 768px) {
          .page-portfolio { padding-top: var(--space-96) !important; padding-bottom: var(--space-96) !important; }
        }
        @media (max-width: 640px) {
          .port-grid {
            grid-template-columns: 1fr !important;
            grid-auto-rows: 18rem !important;
          }
        }
        @media (max-width: 480px) {
          .port-grid { grid-auto-rows: 15rem !important; }
          .page-portfolio { padding-top: var(--space-80) !important; padding-bottom: var(--space-80) !important; }
        }
      `}</style>
    </div>
  )
}
