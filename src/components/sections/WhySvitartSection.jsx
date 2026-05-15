import { motion } from 'framer-motion'
import Container from '../ui/Container'
import { staggerContainer } from '../../lib/motion'

const points = [
  {
    title: '27+ років досвіду',
    text: 'Стабільна компанія на ринку Харкова з 1997 року.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
    ),
  },
  {
    title: 'Власне виробництво',
    text: 'Повний контроль якості та термінів на кожному етапі.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2 20h20"/><path d="M5 20V8.5L12 4l7 4.5V20"/><path d="M9 20v-6h6v6"/></svg>
    ),
  },
  {
    title: 'Безкоштовний замір',
    text: 'Виїзд майстра по Харкову та області — безкоштовно.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
    ),
  },
  {
    title: 'Індивідуальний підхід',
    text: 'Виготовлення під ваші розміри, дизайн та побажання.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
    ),
  },
  {
    title: 'Гарантія якості',
    text: 'Офіційна гарантія на всі вироби та монтажні роботи.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
    ),
  },
]

export default function WhySvitartSection() {
  return (
    <section
      className="why-svitart-section"
      style={{
        paddingTop: 'var(--space-128)',
        paddingBottom: 'var(--space-128)',
        background: 'var(--color-graphite-900)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative elements */}
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          right: '-5%',
          width: '35rem',
          height: '35rem',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(184,69,69,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.015,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          pointerEvents: 'none',
        }}
      />

      <Container>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'var(--space-80)',
            alignItems: 'center',
          }}
          className="why-grid"
        >
          {/* Left — heading + large number */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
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
              Про компанію
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-h1)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
                color: 'var(--color-white)',
                marginBottom: '1.25rem',
              }}
            >
              Чому обирають
              <br />
              <span style={{ color: 'var(--color-accent)' }}>Svitart Deko</span>
            </h2>
            <p
              style={{
                fontSize: 'var(--text-body)',
                color: 'rgba(255,255,255,0.45)',
                lineHeight: 1.65,
                marginBottom: '2.5rem',
                maxWidth: '26rem',
              }}
            >
              Ми не просто продаємо двері та ворота — ми даємо надійність та спокій на роки.
            </p>

            {/* Stats row */}
            <div className="why-stats-row" style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap' }}>
              <div className="why-stat-item">
                <div
                  className="why-stat-value"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2.5rem',
                    fontWeight: 800,
                    lineHeight: 1,
                    letterSpacing: '-0.03em',
                    color: 'var(--color-accent)',
                    marginBottom: '0.375rem',
                  }}
                >
                  27+
                </div>
                <div style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.4)', fontWeight: 500 }}>
                  років досвіду
                </div>
              </div>
              <div className="why-stat-divider" style={{ width: '1px', background: 'rgba(255,255,255,0.08)' }} />
              <div className="why-stat-item">
                <div
                  className="why-stat-value"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2.5rem',
                    fontWeight: 800,
                    lineHeight: 1,
                    letterSpacing: '-0.03em',
                    color: 'var(--color-accent)',
                    marginBottom: '0.375rem',
                  }}
                >
                  10K+
                </div>
                <div style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.4)', fontWeight: 500 }}>
                  клієнтів
                </div>
              </div>
              <div className="why-stat-divider" style={{ width: '1px', background: 'rgba(255,255,255,0.08)' }} />
              <div className="why-stat-item">
                <div
                  className="why-stat-value"
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2.5rem',
                    fontWeight: 800,
                    lineHeight: 1,
                    letterSpacing: '-0.03em',
                    color: 'var(--color-accent)',
                    marginBottom: '0.375rem',
                  }}
                >
                  100%
                </div>
                <div style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.4)', fontWeight: 500 }}>
                  гарантія
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — feature cards */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
            style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
          >
            {points.map((point, i) => (
              <motion.div
                key={i}
                variants={{ initial: { opacity: 0, x: 24 }, animate: { opacity: 1, x: 0 } }}
                transition={{ duration: 0.45, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '1rem',
                    padding: '1.125rem 1.25rem',
                    borderRadius: '14px',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    transition: 'background 0.3s ease, border-color 0.3s ease',
                    cursor: 'default',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
                    e.currentTarget.style.borderColor = 'rgba(184,69,69,0.15)'
                    const ic = e.currentTarget.querySelector('.why-icon')
                    if (ic) {
                      ic.style.background = 'var(--color-accent)'
                      ic.style.color = 'var(--color-white)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'
                    const ic = e.currentTarget.querySelector('.why-icon')
                    if (ic) {
                      ic.style.background = 'rgba(184,69,69,0.1)'
                      ic.style.color = 'var(--color-accent)'
                    }
                  }}
                >
                  <span
                    className="why-icon"
                    style={{
                      flexShrink: 0,
                      width: 42,
                      height: 42,
                      borderRadius: '11px',
                      background: 'rgba(184,69,69,0.1)',
                      color: 'var(--color-accent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'background 0.3s ease, color 0.3s ease',
                    }}
                  >
                    {point.icon}
                  </span>
                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.9375rem',
                        fontWeight: 700,
                        color: 'var(--color-white)',
                        marginBottom: '0.2rem',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {point.title}
                    </h3>
                    <p
                      style={{
                        fontSize: '0.8125rem',
                        color: 'rgba(255,255,255,0.45)',
                        lineHeight: 1.55,
                      }}
                    >
                      {point.text}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>

      <style>{`
        @media (max-width: 1024px) {
          .why-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
        }
        @media (max-width: 768px) {
          .why-svitart-section { padding-top: var(--space-96) !important; padding-bottom: var(--space-96) !important; }
        }
        @media (max-width: 640px) {
          .why-grid { gap: 2rem !important; }
          .why-stats-row { gap: 1.5rem !important; }
          .why-stat-item { min-width: 0; }
          .why-stat-divider { display: none !important; }
        }
        @media (max-width: 480px) {
          .why-svitart-section { padding-top: var(--space-80) !important; padding-bottom: var(--space-80) !important; }
          .why-grid { gap: 1.5rem !important; }
          .why-stats-row { flex-direction: column !important; gap: 1rem !important; align-items: flex-start; }
          .why-stat-item .why-stat-value { font-size: 2rem !important; }
        }
      `}</style>
    </section>
  )
}
