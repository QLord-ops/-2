import { Link } from 'react-router-dom'
import Container from '../ui/Container'
import Logo from '../ui/Logo'

const navLinks = [
  { to: '/products', label: 'Продукція' },
  { to: '/about', label: 'Про нас' },
  { to: '/portfolio', label: 'Портфоліо' },
  { to: '/customers', label: 'Відгуки' },
  { to: '/contacts', label: 'Контакти' },
]

import { messengerLinks } from '../../lib/messengers'

export default function Footer() {
  return (
    <footer
      style={{
        background: 'var(--color-graphite-950)',
        color: 'var(--color-offwhite)',
      }}
    >
      {/* Main footer */}
      <Container>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.6fr 1fr 1fr 1fr',
            gap: '3rem',
            paddingTop: '4.5rem',
            paddingBottom: '3.5rem',
          }}
          className="footer-grid"
        >
          {/* Brand column */}
          <div>
            <Logo className="footer-logo" variant="footer" animateOnView />
            <p
              style={{
                fontSize: '0.875rem',
                color: 'rgba(255,255,255,0.4)',
                lineHeight: 1.65,
                maxWidth: '18rem',
                marginBottom: '1.5rem',
              }}
            >
              Металеві двері, ворота та конструкції у Харкові з 1997 року. Виробництво, замір, монтаж.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {messengerLinks.map((m) => (
                <a
                  key={m.name}
                  href={m.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={m.name}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '8px',
                    background: 'rgba(255,255,255,0.05)',
                    color: 'rgba(255,255,255,0.4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.6875rem',
                    fontWeight: 700,
                    fontFamily: 'var(--font-display)',
                    letterSpacing: '0.02em',
                    transition: 'background 0.25s ease, color 0.25s ease, transform 0.25s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--color-accent)'
                    e.currentTarget.style.color = 'var(--color-white)'
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                    e.currentTarget.style.color = 'rgba(255,255,255,0.4)'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  {m.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.6875rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: 'rgba(255,255,255,0.3)',
                marginBottom: '1.25rem',
              }}
            >
              Навігація
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {navLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    style={{
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      color: 'rgba(255,255,255,0.55)',
                      transition: 'color 0.25s ease',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--color-white)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.55)' }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.6875rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: 'rgba(255,255,255,0.3)',
                marginBottom: '1.25rem',
              }}
            >
              Контакти
            </h4>
            <address style={{ fontStyle: 'normal', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <a
                href="https://www.google.com/maps/search/?api=1&query=50.0003456,36.2442414"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: '0.875rem',
                  color: 'rgba(255,255,255,0.55)',
                  transition: 'color 0.25s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--color-white)' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.55)' }}
              >
                Харків, вул. Григорія Сковороди 56/1
              </a>
              <a
                href="tel:+380677527969"
                style={{
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  color: 'rgba(255,255,255,0.7)',
                  transition: 'color 0.25s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--color-white)' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.7)' }}
              >
                +38 (067) 752-79-69
              </a>
              <a
                href="tel:+380953229283"
                style={{
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  color: 'rgba(255,255,255,0.7)',
                  transition: 'color 0.25s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--color-white)' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.7)' }}
              >
                +38 (095) 322-92-83
              </a>
              <a
                href="mailto:info@svitart-deko.com.ua"
                style={{
                  fontSize: '0.875rem',
                  color: 'rgba(255,255,255,0.55)',
                  transition: 'color 0.25s ease',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--color-white)' }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.55)' }}
              >
                info@svitart-deko.com.ua
              </a>
            </address>
          </div>

          {/* Schedule */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.6875rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: 'rgba(255,255,255,0.3)',
                marginBottom: '1.25rem',
              }}
            >
              Графік роботи
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                <span style={{ color: 'rgba(255,255,255,0.55)' }}>Пн – Пт</span>
                <span style={{ color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>9:00 – 18:00</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                <span style={{ color: 'rgba(255,255,255,0.55)' }}>Сб</span>
                <span style={{ color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>за домовленістю</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                <span style={{ color: 'rgba(255,255,255,0.55)' }}>Нд</span>
                <span style={{ color: 'rgba(255,255,255,0.4)' }}>вихідний</span>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <Container>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1.25rem 0',
              flexWrap: 'wrap',
              gap: '0.75rem',
            }}
            className="footer-bottom"
          >
            <span
              style={{
                fontSize: '0.75rem',
                color: 'rgba(255,255,255,0.25)',
              }}
            >
              © {new Date().getFullYear()} Svitart Deko. Усі права захищені.
            </span>
            <span
              style={{
                fontSize: '0.75rem',
                color: 'rgba(255,255,255,0.2)',
              }}
            >
              Харків, Україна
            </span>
            <span
              style={{
                fontSize: '0.6875rem',
                color: 'rgba(255,255,255,0.22)',
                letterSpacing: '0.01em',
              }}
            >
              Розробка — Aionex Digital & Automation
            </span>
          </div>
        </Container>
      </div>

      <style>{`
        .footer-logo { height: 100px !important; }
        @media (max-width: 768px) {
          .footer-logo { height: 84px !important; }
        }
        @media (max-width: 480px) {
          .footer-logo { height: 74px !important; }
        }
        @media (max-width: 360px) {
          .footer-logo { height: 66px !important; }
        }

        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 2.5rem !important;
            padding-top: 3.5rem !important;
            padding-bottom: 2.5rem !important;
          }
        }
        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
            padding-top: 2.5rem !important;
            padding-bottom: 2rem !important;
          }
        }
        @media (max-width: 480px) {
          .footer-grid {
            gap: 1.5rem !important;
          }
        }
        @media (max-width: 480px) {
          .footer-bottom {
            flex-direction: column !important;
            text-align: center !important;
            padding: 1rem 0 !important;
          }
        }
      `}</style>
    </footer>
  )
}
