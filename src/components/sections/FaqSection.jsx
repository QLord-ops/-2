import { motion } from 'framer-motion'
import Container from '../ui/Container'
import Accordion from '../ui/Accordion'
import { faqItems } from '../../data/faq'
import { staggerContainer } from '../../lib/motion'

export default function FaqSection() {
  return (
    <section
      className="faq-section"
      style={{
        paddingTop: 'var(--space-128)',
        paddingBottom: 'var(--space-128)',
        background: 'var(--color-offwhite)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.4fr',
            gap: 'var(--space-80)',
            alignItems: 'start',
          }}
          className="faq-grid"
        >
          {/* Left — heading */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'sticky', top: '8rem' }}
            className="faq-heading"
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
              FAQ
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-h1)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
                color: 'var(--color-graphite-900)',
                marginBottom: '1.25rem',
              }}
            >
              Часті питання
            </h2>
            <p
              style={{
                fontSize: 'var(--text-body)',
                color: 'var(--color-graphite-500)',
                lineHeight: 1.65,
                maxWidth: '22rem',
              }}
            >
              Відповіді на популярні питання про замовлення, замір та монтаж. Не знайшли відповідь?
            </p>
            <a
              href="/contacts"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginTop: '1.5rem',
                fontSize: '0.9375rem',
                fontWeight: 600,
                color: 'var(--color-accent)',
                transition: 'gap 0.3s ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.gap = '0.75rem' }}
              onMouseLeave={(e) => { e.currentTarget.style.gap = '0.5rem' }}
            >
              Зв'яжіться з нами
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
          </motion.div>

          {/* Right — accordion */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            <Accordion items={faqItems} />
          </motion.div>
        </div>
      </Container>

      <style>{`
        @media (max-width: 1024px) {
          .faq-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .faq-heading { position: static !important; }
        }
        @media (max-width: 640px) {
          .faq-grid { gap: 2rem !important; }
        }
        @media (max-width: 480px) {
          .faq-section { padding-top: var(--space-96) !important; padding-bottom: var(--space-96) !important; }
        }
      `}</style>
    </section>
  )
}
