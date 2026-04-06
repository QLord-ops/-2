import { motion } from 'framer-motion'
import Container from '../ui/Container'

const steps = [
  {
    number: '01',
    title: 'Заявка',
    text: 'Залишаєте заявку на сайті або телефоном.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
    ),
  },
  {
    number: '02',
    title: 'Консультація',
    text: 'Менеджер уточнює потреби та пропонує варіанти.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
    ),
  },
  {
    number: '03',
    title: 'Замір',
    text: 'Безкоштовний замір на об\'єкті та розрахунок.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2 20h20"/><path d="M5 20V8.5L12 4l7 4.5V20"/><path d="M9 20v-6h6v6"/></svg>
    ),
  },
  {
    number: '04',
    title: 'Виготовлення',
    text: 'Виготовлення виробу в заявлений термін.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
    ),
  },
  {
    number: '05',
    title: 'Монтаж',
    text: 'Доставка та професійний монтаж під ключ.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
    ),
  },
]

export default function HowWeWorkSection() {
  return (
    <section
      className="how-section"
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
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ textAlign: 'center', marginBottom: 'var(--space-80)', maxWidth: '32rem', margin: '0 auto var(--space-80)' }}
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
            Процес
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
            Як ми працюємо
          </h2>
          <p
            style={{
              fontSize: 'var(--text-body)',
              color: 'var(--color-graphite-500)',
              lineHeight: 1.65,
            }}
          >
            Від заявки до здачі об'єкта — прозоро та з гарантією якості.
          </p>
        </motion.div>

        {/* Steps — vertical timeline on left, cards on right */}
        <div style={{ maxWidth: '52rem', margin: '0 auto' }}>
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: 'flex',
                gap: '2rem',
                position: 'relative',
                paddingBottom: i < steps.length - 1 ? '0' : '0',
              }}
              className="step-row"
            >
              {/* Timeline column */}
              <div
                className="step-timeline-col"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  flexShrink: 0,
                  width: '3.5rem',
                }}
              >
                {/* Circle */}
                <div
                  className={`step-marker step-marker-${i}`}
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: '14px',
                    background: 'var(--color-white)',
                    border: '2px solid var(--color-border-strong)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.875rem',
                    fontWeight: 800,
                    color: 'var(--color-accent)',
                    position: 'relative',
                    zIndex: 2,
                    transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                  }}
                >
                  {step.number}
                </div>
                {/* Vertical line */}
                {i < steps.length - 1 && (
                  <div
                    style={{
                      width: '2px',
                      flex: 1,
                      background: 'linear-gradient(to bottom, var(--color-border-strong), var(--color-border))',
                      minHeight: '100%',
                    }}
                  />
                )}
              </div>

              {/* Content card */}
              <div
                style={{
                  flex: 1,
                  paddingBottom: i < steps.length - 1 ? '1.5rem' : '0',
                }}
              >
                <div
                  className="step-card"
                  style={{
                    background: 'var(--color-white)',
                    borderRadius: '16px',
                    padding: '1.5rem 1.75rem',
                    border: '1px solid var(--color-border)',
                    transition: 'box-shadow 0.35s ease, border-color 0.35s ease, transform 0.35s ease',
                    cursor: 'default',
                    overflow: 'hidden',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 12px 36px rgba(13,14,16,0.07), 0 0 0 1px rgba(184,69,69,0.08)'
                    e.currentTarget.style.borderColor = 'rgba(184,69,69,0.12)'
                    e.currentTarget.style.transform = 'translateX(4px)'
                    const icon = e.currentTarget.querySelector('.step-icon')
                    if (icon) {
                      icon.style.background = 'var(--color-accent)'
                      icon.style.color = 'var(--color-white)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none'
                    e.currentTarget.style.borderColor = 'var(--color-border)'
                    e.currentTarget.style.transform = 'translateX(0)'
                    const icon = e.currentTarget.querySelector('.step-icon')
                    if (icon) {
                      icon.style.background = 'rgba(184,69,69,0.07)'
                      icon.style.color = 'var(--color-accent)'
                    }
                  }}
                >
                  <div className="step-card-inner" style={{ display: 'flex', alignItems: 'flex-start', gap: '1.25rem' }}>
                    <span
                      className="step-icon"
                      style={{
                        flexShrink: 0,
                        width: 44,
                        height: 44,
                        borderRadius: '12px',
                        background: 'rgba(184,69,69,0.07)',
                        color: 'var(--color-accent)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'background 0.3s ease, color 0.3s ease',
                      }}
                    >
                      {step.icon}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <h3
                        className="step-title"
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.0625rem',
                          fontWeight: 700,
                          letterSpacing: '-0.01em',
                          color: 'var(--color-graphite-900)',
                          marginBottom: '0.25rem',
                          overflowWrap: 'break-word',
                        }}
                      >
                        {step.title}
                      </h3>
                      <p
                        style={{
                          fontSize: '0.875rem',
                          color: 'var(--color-graphite-500)',
                          lineHeight: 1.6,
                        }}
                      >
                        {step.text}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>

      <style>{`
        @media (max-width: 1024px) {
          .how-section { padding-top: var(--space-96) !important; padding-bottom: var(--space-96) !important; }
        }
        @media (max-width: 640px) {
          .step-row { gap: 0.75rem !important; }
          .how-section { padding-top: var(--space-80) !important; padding-bottom: var(--space-80) !important; }
          .step-card { padding: 1.25rem 1rem !important; }
          .step-card-inner { gap: 0.75rem !important; }
          .step-timeline-col { width: 2.5rem !important; }
          .step-marker { width: 38px !important; height: 38px !important; font-size: 0.75rem !important; border-radius: 10px !important; }
          .step-icon { width: 38px !important; height: 38px !important; border-radius: 10px !important; }
          .step-title { font-size: 0.9375rem !important; }
        }
        @media (max-width: 480px) {
          .how-section { padding-top: var(--space-64) !important; padding-bottom: var(--space-64) !important; }
          .step-card { padding: 1rem 0.875rem !important; }
          .step-card-inner { gap: 0.625rem !important; flex-direction: column !important; }
          .step-icon { width: 36px !important; height: 36px !important; }
        }
      `}</style>
    </section>
  )
}
