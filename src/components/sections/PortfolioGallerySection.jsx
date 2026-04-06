import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Container from '../ui/Container'
import { portfolioItems } from '../../data/portfolio'

const gridSpans = [
  { col: 'span 2', row: 'span 2' },
  { col: 'span 1', row: 'span 1' },
  { col: 'span 1', row: 'span 1' },
  { col: 'span 1', row: 'span 2' },
  { col: 'span 1', row: 'span 1' },
  { col: 'span 1', row: 'span 1' },
]

export default function PortfolioGallerySection() {
  return (
    <section
      style={{
        paddingTop: 'var(--space-128)',
        paddingBottom: 'var(--space-128)',
        background: 'var(--color-offwhite)',
      }}
    >
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: 'var(--space-56)',
            flexWrap: 'wrap',
            gap: '1.5rem',
          }}
        >
          <div style={{ maxWidth: '32rem' }}>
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
              Портфоліо
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-h1)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
                color: 'var(--color-graphite-900)',
              }}
            >
              Виконані проєкти
            </h2>
          </div>
          <Link
            to="/portfolio"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.9375rem',
              fontWeight: 600,
              color: 'var(--color-accent)',
              transition: 'gap 0.3s ease',
              flexShrink: 0,
            }}
            onMouseEnter={(e) => { e.currentTarget.style.gap = '0.75rem' }}
            onMouseLeave={(e) => { e.currentTarget.style.gap = '0.5rem' }}
          >
            Усі проєкти
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </Link>
        </motion.div>

        {/* Masonry grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gridAutoRows: '13rem',
            gap: '0.875rem',
          }}
          className="port-grid"
        >
          {portfolioItems.map((item, i) => {
            const span = gridSpans[i] || { col: 'span 1', row: 'span 1' }
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  gridColumn: span.col,
                  gridRow: span.row,
                }}
                className="port-item"
              >
                <Link
                  to="/portfolio"
                  style={{ display: 'block', height: '100%', textDecoration: 'none' }}
                >
                  <div
                    style={{
                      position: 'relative',
                      height: '100%',
                      borderRadius: '14px',
                      overflow: 'hidden',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => {
                      const img = e.currentTarget.querySelector('.port-img')
                      if (img) img.style.transform = 'scale(1.06)'
                      const overlay = e.currentTarget.querySelector('.port-overlay')
                      if (overlay) overlay.style.opacity = '1'
                      const info = e.currentTarget.querySelector('.port-info')
                      if (info) {
                        info.style.opacity = '1'
                        info.style.transform = 'translateY(0)'
                      }
                    }}
                    onMouseLeave={(e) => {
                      const img = e.currentTarget.querySelector('.port-img')
                      if (img) img.style.transform = 'scale(1)'
                      const overlay = e.currentTarget.querySelector('.port-overlay')
                      if (overlay) overlay.style.opacity = '0.6'
                      const info = e.currentTarget.querySelector('.port-info')
                      if (info) {
                        info.style.opacity = '0.9'
                        info.style.transform = 'translateY(0)'
                      }
                    }}
                  >
                    {/* Image */}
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

                    {/* Gradient overlay */}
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

                    {/* Info */}
                    <div
                      className="port-info"
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        padding: '1.25rem',
                        opacity: 0.9,
                        transition: 'opacity 0.35s ease, transform 0.35s ease',
                      }}
                    >
                      <span
                        style={{
                          display: 'inline-block',
                          padding: '0.2rem 0.5rem',
                          borderRadius: '4px',
                          background: 'rgba(184,69,69,0.85)',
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
                          fontSize: span.row === 'span 2' ? '1.125rem' : '0.9375rem',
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
                          gap: '0.3rem',
                        }}
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>
                        {item.location}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </Container>

      <style>{`
        @media (max-width: 1024px) {
          .port-grid {
            grid-template-columns: 1fr 1fr !important;
            grid-auto-rows: 14rem !important;
            gap: 1rem !important;
          }
          .port-item {
            grid-column: span 1 !important;
            grid-row: span 1 !important;
          }
        }
        @media (max-width: 640px) {
          .port-grid {
            grid-template-columns: 1fr !important;
            grid-auto-rows: 16rem !important;
          }
        }
        @media (max-width: 480px) {
          .port-grid { grid-auto-rows: 14rem !important; }
        }
      `}</style>
    </section>
  )
}
