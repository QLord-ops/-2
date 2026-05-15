import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SeoHead from '../components/SeoHead'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import { fadeUp, staggerContainer } from '../lib/motion'
import { submitCallbackForm } from '../lib/formsubmit'

const contactInfo = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" fill="currentColor"/></svg>
    ),
    label: 'Адреса',
    value: 'Харків, вул. Григорія Сковороди 56/1',
    href: 'https://www.google.com/maps/search/?api=1&query=50.0003456,36.2442414',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z" fill="currentColor"/></svg>
    ),
    label: 'Телефони',
    value: '+38 (067) 752-79-69',
    value2: '+38 (095) 322-92-83',
    href: 'tel:+380677527969',
    href2: 'tel:+380953229283',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z" fill="currentColor"/></svg>
    ),
    label: 'Email',
    value: 'info@svitart-deko.com.ua',
    href: 'mailto:info@svitart-deko.com.ua',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z" fill="currentColor"/></svg>
    ),
    label: 'Години роботи',
    value: 'Пн–Пт: 9:00 – 18:00',
    value2: 'Сб: за домовленістю',
    href: null,
  },
]

import { messengerLinks } from '../lib/messengers'

export default function Contacts() {
  const [formState, setFormState] = useState({ name: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const ok = await submitCallbackForm(formState)
      if (!ok) throw new Error('Помилка відправки')
      setSubmitted(true)
      setFormState({ name: '', phone: '', message: '' })
      setTimeout(() => setSubmitted(false), 4000)
    } catch (err) {
      setError('Не вдалося надіслати. Спробуйте зателефонувати.')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const inputStyle = {
    width: '100%',
    padding: '0.85rem 1rem',
    fontSize: '0.9375rem',
    fontFamily: 'var(--font-body)',
    borderRadius: '10px',
    border: '1.5px solid var(--color-border)',
    background: 'var(--color-offwhite)',
    color: 'var(--color-graphite-900)',
    outline: 'none',
    transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
  }

  const inputFocus = (e) => {
    e.currentTarget.style.borderColor = 'var(--color-accent)'
    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(184, 69, 69, 0.1)'
  }
  const inputBlur = (e) => {
    e.currentTarget.style.borderColor = 'var(--color-border)'
    e.currentTarget.style.boxShadow = 'none'
  }

  return (
    <div className="contacts-page" style={{ paddingTop: 'var(--space-128)', paddingBottom: 'var(--space-112)' }}>
      <SeoHead
        title="Контакти Svitart Deko — Металеві двері та ворота в Харкові"
        description="Зв'яжіться зі Svitart Deko для замовлення металевих дверей, воріт та конструкцій. Адреса, телефони, форма зворотного зв'язку."
        canonicalPath="/contacts"
      />
      {/* Page header */}
      <Container>
        <motion.nav
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          style={{
            fontSize: '0.8125rem',
            color: 'var(--color-graphite-500)',
            marginBottom: 'var(--space-20)',
          }}
        >
          <Link to="/" style={{ color: 'var(--color-accent)', fontWeight: 500 }}>Головна</Link>
          <span style={{ margin: '0 0.5rem', opacity: 0.5 }}>/</span>
          <span>Контакти</span>
        </motion.nav>

        <motion.div
          initial={fadeUp.initial}
          animate={fadeUp.animate}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: 'var(--space-56)', maxWidth: '32rem' }}
        >
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-h1)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              lineHeight: 1.15,
              color: 'var(--color-graphite-900)',
              marginBottom: 'var(--space-16)',
            }}
          >
            Зв'яжіться з нами
          </h1>
          <p
            style={{
              fontSize: 'var(--text-body)',
              color: 'var(--color-graphite-500)',
              lineHeight: 1.65,
            }}
          >
            Консультація, замір та розрахунок вартості — безкоштовно. Залиште заявку або зателефонуйте.
          </p>
        </motion.div>
      </Container>

      {/* Contact cards */}
      <Container>
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 'var(--space-20)',
            marginBottom: 'var(--space-80)',
          }}
          className="contacts-cards"
        >
          {contactInfo.map((item) => (
            <motion.div
              key={item.label}
              variants={{ initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 } }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  background: 'var(--color-white)',
                  padding: '1.5rem',
                  borderRadius: '14px',
                  border: '1px solid var(--color-border)',
                  boxShadow: 'var(--shadow-sm)',
                  height: '100%',
                  transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)'
                  e.currentTarget.style.borderColor = 'rgba(184,69,69,0.15)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)'
                  e.currentTarget.style.borderColor = 'var(--color-border)'
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '10px',
                    background: 'rgba(184, 69, 69, 0.08)',
                    color: 'var(--color-accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1rem',
                  }}
                >
                  {item.icon}
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: 'var(--color-graphite-400)',
                    marginBottom: '0.5rem',
                  }}
                >
                  {item.label}
                </h3>
                {item.href ? (
                  <>
                    <a
                      href={item.href}
                      {...(item.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                      style={{
                        display: 'block',
                        fontSize: '0.9375rem',
                        fontWeight: 600,
                        color: 'var(--color-graphite-900)',
                        lineHeight: 1.5,
                      }}
                    >
                      {item.value}
                    </a>
                    {item.value2 && (
                      <a
                        href={item.href2 || item.href}
                        style={{
                          display: 'block',
                          fontSize: '0.9375rem',
                          fontWeight: 600,
                          color: 'var(--color-graphite-900)',
                          lineHeight: 1.5,
                          marginTop: '0.25rem',
                        }}
                      >
                        {item.value2}
                      </a>
                    )}
                  </>
                ) : (
                  <>
                    <p
                      style={{
                        fontSize: '0.9375rem',
                        fontWeight: 500,
                        color: 'var(--color-graphite-800)',
                        lineHeight: 1.5,
                      }}
                    >
                      {item.value}
                    </p>
                    {item.value2 && (
                      <p
                        style={{
                          fontSize: '0.9375rem',
                          fontWeight: 500,
                          color: 'var(--color-graphite-800)',
                          lineHeight: 1.5,
                          marginTop: '0.25rem',
                        }}
                      >
                        {item.value2}
                      </p>
                    )}
                  </>
                )}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </Container>

      {/* Form + Map + Messengers */}
      <Container>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'var(--space-48)',
            alignItems: 'start',
          }}
          className="contacts-main"
        >
          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={fadeUp.initial}
            whileInView={fadeUp.animate}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="contacts-form"
            style={{
              background: 'var(--color-white)',
              padding: '2rem',
              borderRadius: '16px',
              boxShadow: '0 8px 32px rgba(13,14,16,0.06), 0 2px 8px rgba(13,14,16,0.03)',
              border: '1px solid var(--color-border)',
            }}
          >
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-h3)',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                color: 'var(--color-graphite-900)',
                marginBottom: '0.5rem',
              }}
            >
              Замовити дзвінок
            </h2>
            <p
              style={{
                fontSize: '0.9375rem',
                color: 'var(--color-graphite-500)',
                marginBottom: '1.75rem',
                lineHeight: 1.6,
              }}
            >
              Залиште контакт — ми передзвонимо протягом 15 хвилин у робочий час.
            </p>

            <div style={{ marginBottom: '1rem' }}>
              <label
                htmlFor="name"
                style={{
                  display: 'block',
                  marginBottom: '0.375rem',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  color: 'var(--color-graphite-700)',
                }}
              >
                Ваше ім'я
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Олександр"
                value={formState.name}
                onChange={handleChange}
                required
                style={inputStyle}
                onFocus={inputFocus}
                onBlur={inputBlur}
              />
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <label
                htmlFor="phone"
                style={{
                  display: 'block',
                  marginBottom: '0.375rem',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  color: 'var(--color-graphite-700)',
                }}
              >
                Телефон
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="+38 (0__) ___-__-__"
                value={formState.phone}
                onChange={handleChange}
                required
                style={inputStyle}
                onFocus={inputFocus}
                onBlur={inputBlur}
              />
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label
                htmlFor="message"
                style={{
                  display: 'block',
                  marginBottom: '0.375rem',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  color: 'var(--color-graphite-700)',
                }}
              >
                Повідомлення <span style={{ fontWeight: 400, color: 'var(--color-graphite-400)' }}>(необов'язково)</span>
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Що вас цікавить?"
                value={formState.message}
                onChange={handleChange}
                rows={4}
                style={{ ...inputStyle, resize: 'vertical', minHeight: '5.5rem' }}
                onFocus={inputFocus}
                onBlur={inputBlur}
              />
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  marginBottom: '1rem',
                  padding: '0.85rem 1.25rem',
                  borderRadius: '10px',
                  background: 'rgba(220, 53, 69, 0.08)',
                  border: '1px solid rgba(220, 53, 69, 0.2)',
                  color: '#b02a37',
                  fontSize: '0.9375rem',
                  fontWeight: 600,
                }}
              >
                {error}
              </motion.div>
            )}
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  padding: '0.85rem 1.25rem',
                  borderRadius: '10px',
                  background: 'rgba(40, 167, 69, 0.08)',
                  border: '1px solid rgba(40, 167, 69, 0.2)',
                  color: '#1a7a38',
                  fontSize: '0.9375rem',
                  fontWeight: 600,
                }}
              >
                Дякуємо! Ми передзвонимо вам найближчим часом.
              </motion.div>
            ) : (
              <Button type="submit" variant="primary" arrow disabled={loading}>
                {loading ? 'Відправка...' : 'Надіслати заявку'}
              </Button>
            )}
          </motion.form>

          {/* Right column: map + messengers */}
          <motion.div
            initial={fadeUp.initial}
            whileInView={fadeUp.animate}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }}
          >
            {/* Google Maps */}
            <div
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                aspectRatio: '16/10',
                boxShadow: 'var(--shadow-md)',
                position: 'relative',
              }}
            >
              <iframe
                src="https://www.google.com/maps?q=Світарт Деко,+вулиця+Григорія+Сковороди+56/1,+Харків&z=16&hl=uk&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, display: 'block', borderRadius: '16px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Svitart Deko — Харків, вул. Григорія Сковороди 56/1"
              />
            </div>

            {/* Messengers */}
            <div
              style={{
                background: 'var(--color-white)',
                borderRadius: '14px',
                padding: '1.5rem',
                border: '1px solid var(--color-border)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color: 'var(--color-graphite-400)',
                  marginBottom: '1rem',
                }}
              >
                Написати в месенджер
              </h3>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                {messengerLinks.map((m) => (
                  <a
                    key={m.name}
                    href={m.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={m.name}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 48,
                      height: 48,
                      borderRadius: '12px',
                      color: m.color,
                      background: `${m.color}12`,
                      transition: 'transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-3px)'
                      e.currentTarget.style.boxShadow = `0 6px 20px ${m.color}25`
                      e.currentTarget.style.background = `${m.color}20`
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)'
                      e.currentTarget.style.boxShadow = 'none'
                      e.currentTarget.style.background = `${m.color}12`
                    }}
                  >
                    {m.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>

      <style>{`
        @media (max-width: 1024px) {
          .contacts-cards {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1.25rem !important;
            margin-bottom: 3rem !important;
          }
          .contacts-main {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
        @media (max-width: 640px) {
          .contacts-cards {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
            margin-bottom: 2.5rem !important;
          }
        }
        @media (max-width: 480px) {
          .contacts-cards {
            gap: 0.875rem !important;
            margin-bottom: 2rem !important;
          }
          .contacts-main {
            gap: 1.5rem !important;
          }
        }
        @media (max-width: 768px) {
          .contacts-page { padding-top: var(--space-96) !important; padding-bottom: var(--space-80) !important; }
        }
        @media (max-width: 480px) {
          .contacts-page { padding-top: var(--space-80) !important; padding-bottom: var(--space-64) !important; }
          .contacts-form { padding: 1.25rem !important; }
        }
      `}</style>
    </div>
  )
}
