import { motion } from 'framer-motion'
import Container from '../ui/Container'
import { staggerContainer } from '../../lib/motion'

const items = [
  {
    num: '01',
    title: 'Надійний захист',
    description: 'Металеві двері та конструкції підвищеної міцності захищають ваше майно та близьких.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
    ),
  },
  {
    num: '02',
    title: 'Індивідуальне виготовлення',
    description: 'Виготовляємо під ваші розміри та побажання — від стандартних до складних конструкцій.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
    ),
  },
  {
    num: '03',
    title: 'Якісні матеріали',
    description: 'Використовуємо перевірені матеріали та фурнітуру для довготривалої експлуатації.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
    ),
  },
  {
    num: '04',
    title: 'Професійний монтаж',
    description: 'Власні монтажні бригади з досвідом — гарантія якісної установки.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
    ),
  },
]

export default function AdvantagesSection() {
  return (
    <section
      style={{
        paddingTop: 'var(--space-128)',
        paddingBottom: 'var(--space-128)',
        background: 'var(--color-offwhite)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: 'var(--space-64)', maxWidth: '30rem' }}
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
            Переваги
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
            Чому нам довіряють
          </h2>
          <p
            style={{
              fontSize: 'var(--text-body)',
              color: 'var(--color-graphite-500)',
              lineHeight: 1.65,
            }}
          >
            Понад 27 років виробляємо та встановлюємо металеві двері, ворота та конструкції в Харкові.
          </p>
        </motion.div>

        {/* Cards grid — 2x2 */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1.25rem',
          }}
          className="advantages-grid"
        >
          {items.map((item, i) => (
            <motion.div
              key={item.num}
              variants={{ initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                style={{
                  background: 'var(--color-white)',
                  padding: '2.25rem',
                  borderRadius: '18px',
                  height: '100%',
                  position: 'relative',
                  border: '1px solid var(--color-border)',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'box-shadow 0.35s ease, border-color 0.35s ease, transform 0.35s ease',
                  cursor: 'default',
                  overflow: 'hidden',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 20px 48px rgba(13,14,16,0.08), 0 0 0 1px rgba(184,69,69,0.1)'
                  e.currentTarget.style.borderColor = 'rgba(184,69,69,0.12)'
                  e.currentTarget.style.transform = 'translateY(-4px)'
                  e.currentTarget.querySelector('.adv-icon').style.background = 'var(--color-accent)'
                  e.currentTarget.querySelector('.adv-icon').style.color = 'var(--color-white)'
                  e.currentTarget.querySelector('.adv-icon').style.boxShadow = '0 6px 20px rgba(184,69,69,0.25)'
                  e.currentTarget.querySelector('.adv-num').style.color = 'rgba(184,69,69,0.06)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)'
                  e.currentTarget.style.borderColor = 'var(--color-border)'
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.querySelector('.adv-icon').style.background = 'rgba(184,69,69,0.07)'
                  e.currentTarget.querySelector('.adv-icon').style.color = 'var(--color-accent)'
                  e.currentTarget.querySelector('.adv-icon').style.boxShadow = 'none'
                  e.currentTarget.querySelector('.adv-num').style.color = 'rgba(13,14,16,0.03)'
                }}
              >
                {/* Background number */}
                <span
                  className="adv-num"
                  style={{
                    position: 'absolute',
                    top: '0.75rem',
                    right: '1.25rem',
                    fontFamily: 'var(--font-display)',
                    fontSize: '5rem',
                    fontWeight: 800,
                    lineHeight: 1,
                    color: 'rgba(13,14,16,0.03)',
                    letterSpacing: '-0.04em',
                    transition: 'color 0.35s ease',
                    pointerEvents: 'none',
                    userSelect: 'none',
                  }}
                >
                  {item.num}
                </span>

                <div
                  className="adv-icon"
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: '14px',
                    background: 'rgba(184,69,69,0.07)',
                    color: 'var(--color-accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.5rem',
                    transition: 'background 0.35s ease, color 0.35s ease, box-shadow 0.35s ease',
                  }}
                >
                  {item.icon}
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.125rem',
                    fontWeight: 700,
                    letterSpacing: '-0.01em',
                    color: 'var(--color-graphite-900)',
                    marginBottom: '0.625rem',
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.9375rem',
                    color: 'var(--color-graphite-500)',
                    lineHeight: 1.65,
                    maxWidth: '24rem',
                  }}
                >
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>

      <style>{`
        @media (max-width: 768px) {
          .adv-grid { gap: 1.5rem !important; }
        }
        @media (max-width: 640px) {
          .advantages-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
