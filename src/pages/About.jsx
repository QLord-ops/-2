import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SeoHead from '../components/SeoHead'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import { aboutImage } from '../data/images'
import { fadeUp, staggerContainer } from '../lib/motion'

const values = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
    ),
    title: 'Надійність',
    text: 'Використовуємо перевірені матеріали та контролюємо якість на кожному етапі виробництва.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
    ),
    title: 'Індивідуальність',
    text: 'Виготовляємо під ваші розміри, дизайн та побажання — від стандартних до складних рішень.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
    ),
    title: 'Дотримання термінів',
    text: 'Власне виробництво дозволяє контролювати терміни та реагувати на зміни вчасно.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
    ),
    title: 'Гарантія якості',
    text: 'Офіційна гарантія на всі вироби та монтажні роботи.',
  },
]

const stats = [
  { value: '27+', label: 'років на ринку' },
  { value: '10 000+', label: 'клієнтів' },
  { value: 'Власне', label: 'виробництво' },
  { value: 'Гарантія', label: 'на вироби та монтаж' },
]

export default function About() {
  return (
    <div className="page-about" style={{ paddingTop: 'var(--space-128)' }}>
      <SeoHead
        title="Про компанію Svitart Deko — Виробництво металевих конструкцій у Харкові"
        description="Понад 27 років досвіду у виробництві металевих дверей, воріт та конструкцій. Дізнайтесь більше про Svitart Deko."
        canonicalPath="/about"
      />
      {/* Hero */}
      <section style={{ marginBottom: 'var(--space-96)' }}>
        <Container>
          <motion.nav
            initial={fadeUp.initial}
            animate={fadeUp.animate}
            transition={fadeUp.transition}
            style={{
              fontSize: '0.8125rem',
              color: 'var(--color-graphite-500)',
              marginBottom: '1.5rem',
            }}
          >
            <Link to="/" style={{ color: 'var(--color-accent)', fontWeight: 500 }}>Головна</Link>
            <span style={{ margin: '0 0.5rem', opacity: 0.5 }}>/</span>
            <span>Про нас</span>
          </motion.nav>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 'var(--space-64)',
              alignItems: 'center',
            }}
            className="about-hero"
          >
            <motion.div
              initial={fadeUp.initial}
              animate={fadeUp.animate}
              transition={fadeUp.transition}
              style={{ maxWidth: '32rem' }}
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
                Компанія
              </span>
              <h1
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
                Про Svitart Deko
              </h1>
              <p
                style={{
                  fontSize: 'var(--text-body)',
                  color: 'var(--color-graphite-500)',
                  lineHeight: 1.7,
                  marginBottom: '1.5rem',
                }}
              >
                Понад 27 років ми виробляємо та встановлюємо металеві двері, ворота, решітки, козирки та інші конструкції в Харкові та області.
              </p>
              <p
                style={{
                  fontSize: 'var(--text-body)',
                  color: 'var(--color-graphite-500)',
                  lineHeight: 1.7,
                }}
              >
                Працюємо з квартирами, приватними будинками та комерційними об'єктами. Наша мета — надійний захист та довговічність ваших об'єктів.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{
                borderRadius: '20px',
                overflow: 'hidden',
                aspectRatio: '4/3',
                boxShadow: '0 24px 56px rgba(13,14,16,0.1)',
              }}
            >
              <img
                src={aboutImage}
                alt="Svitart Deko — виробництво металевих дверей та конструкцій"
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Stats — light cards */}
      <section
        style={{
          background: 'var(--color-offwhite)',
          padding: 'var(--space-80) 0 var(--space-48) 0',
        }}
      >
        <Container>
          <motion.div
            initial="initial"
            animate="animate"
            variants={{ initial: {}, animate: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } } }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '1.25rem',
            }}
            className="about-stats"
          >
            {stats.map((item, i) => (
              <motion.div
                key={item.label}
                variants={{ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  style={{
                    background: 'var(--color-white)',
                    borderRadius: '16px',
                    padding: '1.5rem 1.25rem',
                    textAlign: 'center',
                    border: '1px solid var(--color-border)',
                    boxShadow: 'var(--shadow-sm)',
                    transition: 'box-shadow 0.3s ease, border-color 0.3s ease, transform 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 12px 32px rgba(13,14,16,0.08), 0 0 0 1px rgba(184,69,69,0.08)'
                    e.currentTarget.style.borderColor = 'rgba(184,69,69,0.12)'
                    e.currentTarget.style.transform = 'translateY(-3px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)'
                    e.currentTarget.style.borderColor = 'var(--color-border)'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.625rem',
                      fontWeight: 800,
                      letterSpacing: '-0.02em',
                      color: 'var(--color-accent)',
                      marginBottom: '0.25rem',
                    }}
                  >
                    {item.value}
                  </div>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--color-graphite-500)', fontWeight: 500, lineHeight: 1.35 }}>
                    {item.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* Values */}
      <section style={{ background: 'var(--color-offwhite)', padding: 'var(--space-64) 0 var(--space-112) 0' }}>
        <Container>
          <motion.div
            initial={fadeUp.initial}
            whileInView={fadeUp.animate}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ marginBottom: 'var(--space-56)', maxWidth: '28rem' }}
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
              Цінності
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-h2)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
                color: 'var(--color-graphite-900)',
              }}
            >
              Чому нам довіряють
            </h2>
          </motion.div>
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '1.5rem',
            }}
            className="about-values"
          >
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                variants={{ initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  style={{
                    background: 'var(--color-white)',
                    borderRadius: '16px',
                    padding: '1.75rem',
                    height: '100%',
                    border: '1px solid var(--color-border)',
                    boxShadow: 'var(--shadow-sm)',
                    transition: 'box-shadow 0.35s ease, border-color 0.35s ease, transform 0.35s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 16px 40px rgba(13,14,16,0.08), 0 0 0 1px rgba(184,69,69,0.08)'
                    e.currentTarget.style.borderColor = 'rgba(184,69,69,0.12)'
                    e.currentTarget.style.transform = 'translateY(-4px)'
                    e.currentTarget.querySelector('.val-icon').style.background = 'var(--color-accent)'
                    e.currentTarget.querySelector('.val-icon').style.color = 'var(--color-white)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)'
                    e.currentTarget.style.borderColor = 'var(--color-border)'
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.querySelector('.val-icon').style.background = 'rgba(184,69,69,0.07)'
                    e.currentTarget.querySelector('.val-icon').style.color = 'var(--color-accent)'
                  }}
                >
                  <div
                    className="val-icon"
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: '12px',
                      background: 'rgba(184,69,69,0.07)',
                      color: 'var(--color-accent)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1.25rem',
                      transition: 'background 0.35s ease, color 0.35s ease',
                    }}
                  >
                    {v.icon}
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1rem',
                      fontWeight: 700,
                      color: 'var(--color-graphite-900)',
                      marginBottom: '0.5rem',
                    }}
                  >
                    {v.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.875rem',
                      color: 'var(--color-graphite-500)',
                      lineHeight: 1.6,
                    }}
                  >
                    {v.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--color-white)', padding: 'var(--space-80) 0' }}>
        <Container>
          <motion.div
            initial={fadeUp.initial}
            whileInView={fadeUp.animate}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              maxWidth: '28rem',
              margin: '0 auto',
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
              Зв'язок
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-h2)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
                color: 'var(--color-graphite-900)',
                marginBottom: '0.75rem',
              }}
            >
              Готові до співпраці?
            </h2>
            <p
              style={{
                fontSize: 'var(--text-body)',
                color: 'var(--color-graphite-500)',
                lineHeight: 1.65,
                marginBottom: '1.5rem',
              }}
            >
              Залиште заявку — передзвонимо та обговоримо ваш проєкт.
            </p>
            <Button to="/contacts" variant="primary" arrow>
              Перейти до контактів
            </Button>
          </motion.div>
        </Container>
      </section>

      <style>{`
        @media (max-width: 1024px) {
          .about-hero { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .about-values { grid-template-columns: repeat(2, 1fr) !important; }
          .about-stats { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 768px) {
          .page-about { padding-top: var(--space-96) !important; }
          .about-hero { margin-bottom: var(--space-64) !important; }
        }
        @media (max-width: 640px) {
          .about-values { gap: 1.25rem !important; }
          .about-stats { gap: 1rem !important; }
        }
        @media (max-width: 480px) {
          .page-about { padding-top: var(--space-80) !important; }
          .about-stats { grid-template-columns: 1fr !important; }
          .about-values { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  )
}
