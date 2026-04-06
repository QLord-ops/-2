import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Container from '../ui/Container'
import Button from '../ui/Button'

export default function CtaSection() {
  return (
    <section
      className="cta-section"
      style={{
        padding: 'var(--space-160) 0',
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--color-graphite-950)',
      }}
    >
      {/* Layered background glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 80% 70% at 50% 110%, rgba(184,69,69,0.18) 0%, transparent 60%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(184,69,69,0.05) 0%, transparent 80%)',
          pointerEvents: 'none',
        }}
      />
      {/* Grid pattern overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.03,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          pointerEvents: 'none',
        }}
      />
      {/* Accent line top */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '120px',
          height: '2px',
          background: 'linear-gradient(90deg, transparent, var(--color-accent), transparent)',
        }}
      />

      <Container>
        <div
          style={{
            position: 'relative',
            zIndex: 1,
            textAlign: 'center',
            maxWidth: '38rem',
            margin: '0 auto',
          }}
        >
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{
              display: 'inline-block',
              fontFamily: 'var(--font-display)',
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.14em',
              color: 'var(--color-accent)',
              marginBottom: '1.5rem',
            }}
          >
            Почніть сьогодні
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-display)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              color: 'var(--color-white)',
              marginBottom: '1.5rem',
            }}
          >
            Готові обговорити
            <br />
            <span style={{ color: 'var(--color-accent)' }}>ваш проєкт?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: 'var(--text-body)',
              color: 'rgba(255,255,255,0.5)',
              lineHeight: 1.7,
              marginBottom: '2.75rem',
            }}
          >
            Залиште заявку — передзвонимо та підберемо оптимальне рішення
            <br className="hide-mobile" />
            під ваш бюджет і терміни.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {/* Primary CTA */}
            <motion.div
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <Button
                openCallback
                variant="primary"
                arrow
                className="cta-btn-primary"
                style={{
                  padding: '1rem 2.25rem',
                  fontSize: '0.9375rem',
                  fontWeight: 700,
                }}
              >
                Отримати консультацію
              </Button>
            </motion.div>

            {/* Phone */}
            <motion.a
              href="tel:+380677527969"
              whileHover={{ y: -2 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.625rem',
                padding: '1rem 2rem',
                borderRadius: '12px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.1)',
                backdropFilter: 'blur(8px)',
                color: 'var(--color-white)',
                fontSize: '0.9375rem',
                fontWeight: 600,
                fontFamily: 'var(--font-display)',
                transition: 'border-color 0.3s ease, background 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'
                e.currentTarget.style.background = 'rgba(255,255,255,0.07)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              +38 (067) 752-79-69
            </motion.a>
          </motion.div>

          {/* Trust line */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.35 }}
            style={{
              marginTop: '2.5rem',
              fontSize: '0.8125rem',
              color: 'rgba(255,255,255,0.3)',
              letterSpacing: '0.02em',
            }}
          >
            Безкоштовна консультація · Замір за 24 години · Гарантія на монтаж
          </motion.p>
        </div>
      </Container>

      <style>{`
        .cta-section .cta-btn-primary {
          background: linear-gradient(135deg, #c24b4b 0%, #b84545 50%, #a63e3e 100%) !important;
          color: #ffffff !important;
          box-shadow: 0 4px 16px rgba(184, 69, 69, 0.3), 0 2px 4px rgba(184, 69, 69, 0.2) !important;
        }
        .cta-section .cta-btn-primary:hover {
          background: linear-gradient(135deg, #cf5252 0%, #c24b4b 50%, #b84545 100%) !important;
          box-shadow: 0 8px 28px rgba(184, 69, 69, 0.4), 0 4px 8px rgba(184, 69, 69, 0.2) !important;
        }
        @media (max-width: 1024px) {
          .cta-section { padding: var(--space-96) 0 !important; }
        }
        @media (max-width: 640px) {
          .cta-section { padding: var(--space-80) 0 !important; }
        }
        @media (max-width: 480px) {
          .cta-section { padding: var(--space-64) 0 !important; }
        }
      `}</style>
    </section>
  )
}
