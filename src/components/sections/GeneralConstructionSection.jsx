import { motion } from 'framer-motion'
import Container from '../ui/Container'
import { generalConstructionImages } from '../../data/generalConstruction'

export default function GeneralConstructionSection() {
  return (
    <section
      className="gencon-section"
      style={{
        paddingTop: 'var(--space-128)',
        paddingBottom: 'var(--space-128)',
        background: 'var(--color-white)',
      }}
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{
            marginBottom: 'var(--space-56)',
            maxWidth: '36rem',
          }}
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
            Послуги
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
              overflowWrap: 'break-word',
              hyphens: 'auto',
            }}
          >
            Загальнобудівельні роботи
          </h2>
          <p
            style={{
              fontSize: 'var(--text-body)',
              color: 'var(--color-graphite-500)',
              lineHeight: 1.65,
            }}
          >
            Фундаменти, бетонні роботи, кладка, штукатурка, покрівля та інші етапи будівництва. Виконуємо повний цикл або окремі види робіт під ключ.
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1rem',
            gridAutoRows: '14rem',
          }}
          className="gencon-grid"
        >
          {generalConstructionImages.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'relative',
                borderRadius: '14px',
                overflow: 'hidden',
                gridColumn: i === 0 ? 'span 2' : undefined,
                gridRow: i === 0 ? 'span 2' : undefined,
              }}
              className="gencon-item"
              onMouseEnter={(e) => {
                const img = e.currentTarget.querySelector('.gencon-img')
                if (img) img.style.transform = 'scale(1.05)'
                const cap = e.currentTarget.querySelector('.gencon-caption')
                if (cap) cap.style.opacity = '1'
              }}
              onMouseLeave={(e) => {
                const img = e.currentTarget.querySelector('.gencon-img')
                if (img) img.style.transform = 'scale(1)'
                const cap = e.currentTarget.querySelector('.gencon-caption')
                if (cap) cap.style.opacity = '0'
              }}
            >
              <img
                className="gencon-img"
                src={item.image}
                loading="lazy"
                alt={item.caption}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(13,14,16,0.75) 0%, transparent 50%)',
                  pointerEvents: 'none',
                }}
              />
              <div
                className="gencon-caption"
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: '1rem 1.25rem',
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                }}
              >
                <span
                  style={{
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    color: 'var(--color-white)',
                    lineHeight: 1.3,
                  }}
                >
                  {item.caption}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>

      <style>{`
        @media (max-width: 1024px) {
          .gencon-grid {
            grid-template-columns: 1fr 1fr !important;
            grid-auto-rows: 12rem !important;
          }
          .gencon-item {
            grid-column: span 1 !important;
            grid-row: span 1 !important;
          }
        }
        @media (max-width: 768px) {
          .gencon-section { padding-top: var(--space-96) !important; padding-bottom: var(--space-96) !important; }
          .gencon-caption { opacity: 1 !important; }
        }
        @media (max-width: 640px) {
          .gencon-grid {
            grid-template-columns: 1fr !important;
            grid-auto-rows: 14rem !important;
          }
        }
        @media (max-width: 480px) {
          .gencon-section { padding-top: var(--space-80) !important; padding-bottom: var(--space-80) !important; }
        }
      `}</style>
    </section>
  )
}
