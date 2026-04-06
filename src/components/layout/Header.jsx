import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Logo from '../ui/Logo'
import { useCallbackModal } from '../../context/CallbackContext'

const navItems = [
  { to: '/', label: 'Головна' },
  { to: '/products', label: 'Продукція' },
  { to: '/about', label: 'Про нас' },
  { to: '/portfolio', label: 'Портфоліо' },
  { to: '/customers', label: 'Відгуки' },
  { to: '/contacts', label: 'Контакти' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { openCallbackModal } = useCallbackModal()
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const isHome = location.pathname === '/'
  const isLight = scrolled || !isHome
  const textColor = isLight ? 'var(--color-graphite-900)' : '#fff'
  const textMuted = isLight ? 'var(--color-graphite-600)' : 'rgba(255,255,255,0.75)'

  return (
    <>
      <motion.header
        animate={{
          backgroundColor: isLight ? 'rgba(255, 255, 255, 0.95)' : 'rgba(0,0,0,0)',
          backdropFilter: isLight ? 'saturate(180%) blur(16px)' : 'blur(0px)',
          borderBottomColor: isLight ? 'rgba(0,0,0,0.06)' : 'rgba(0,0,0,0)',
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 200,
          borderBottom: '1px solid transparent',
        }}
      >
        <div
          className="header-inner"
          style={{
            maxWidth: '80rem',
            margin: '0 auto',
            padding: '0 2rem',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              height: isLight ? 100 : 108,
              transition: 'height 0.35s ease',
            }}
          >
            {/* Logo */}
            <Logo className="hdr-logo" variant="header" />

            {/* Desktop nav */}
            <nav className="hdr-nav" style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
              {navItems.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === '/'}
                  style={({ isActive }) => ({
                    position: 'relative',
                    fontSize: '0.8125rem',
                    fontWeight: isActive ? 600 : 500,
                    letterSpacing: '0.02em',
                    color: isActive ? 'var(--color-accent)' : textMuted,
                    padding: '0.5rem 0.85rem',
                    whiteSpace: 'nowrap',
                    transition: 'color 0.25s ease',
                  })}
                  onMouseEnter={(e) => {
                    if (!e.currentTarget.classList.contains('active')) {
                      e.currentTarget.style.color = textColor
                    }
                  }}
                  onMouseLeave={(e) => {
                    const isActive = e.currentTarget.getAttribute('aria-current') === 'page'
                    if (!isActive) {
                      e.currentTarget.style.color = textMuted
                    }
                  }}
                >
                  {label}
                </NavLink>
              ))}
            </nav>

            {/* Right side: phones + CTA */}
            <div className="hdr-actions" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexShrink: 0 }}>
              <div
                className="hdr-phones"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  flexDirection: 'row',
                }}
              >
                <span
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 32,
                    height: 32,
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.08)',
                    color: textMuted,
                    flexShrink: 0,
                  }}
                  aria-hidden
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', lineHeight: 1.3 }} className="hdr-phones-list">
                  <a
                    href="tel:+380677527969"
                    className="hdr-phone"
                    style={{
                      fontSize: '0.8125rem',
                      fontWeight: 600,
                      letterSpacing: '0.03em',
                      color: textMuted,
                      whiteSpace: 'nowrap',
                      transition: 'color 0.25s ease',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = textColor }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = textMuted }}
                  >
                    067 752-79-69
                  </a>
                  <a
                    href="tel:+380953229283"
                    className="hdr-phone"
                    style={{
                      fontSize: '0.8125rem',
                      fontWeight: 600,
                      letterSpacing: '0.03em',
                      color: textMuted,
                      whiteSpace: 'nowrap',
                      transition: 'color 0.25s ease',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = textColor }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = textMuted }}
                  >
                    095 322-92-83
                  </a>
                </span>
              </div>
              <button
                type="button"
                onClick={openCallbackModal}
                className="hdr-cta"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.375rem',
                  padding: '0.5rem 1.1rem',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  letterSpacing: '0.02em',
                  whiteSpace: 'nowrap',
                  borderRadius: '8px',
                  background: 'var(--color-accent)',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.12)',
                  boxShadow: '0 2px 10px rgba(184,69,69,0.3), inset 0 1px 0 rgba(255,255,255,0.12)',
                  transition: 'transform 0.25s ease, box-shadow 0.25s ease, background 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-1px)'
                  e.currentTarget.style.boxShadow = '0 6px 20px rgba(184,69,69,0.35), inset 0 1px 0 rgba(255,255,255,0.15)'
                  e.currentTarget.style.background = '#c24b4b'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = '0 2px 10px rgba(184,69,69,0.3), inset 0 1px 0 rgba(255,255,255,0.12)'
                  e.currentTarget.style.background = 'var(--color-accent)'
                }}
              >
                Замовити дзвінок
                <svg width="12" height="12" viewBox="0 0 15 15" fill="none">
                  <path d="M4.5 3L9.5 7.5L4.5 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            {/* Burger */}
            <button
              type="button"
              aria-label={menuOpen ? 'Закрити меню' : 'Відкрити меню'}
              onClick={() => setMenuOpen((v) => !v)}
              className="hdr-burger"
              style={{
                display: 'none',
                minWidth: 44,
                minHeight: 44,
                width: 44,
                height: 44,
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                color: textColor,
                transition: 'color 0.25s ease',
              }}
            >
              <div style={{ width: 20, height: 14, position: 'relative' }}>
                <span
                  style={{
                    position: 'absolute',
                    left: 0,
                    width: 20,
                    height: 2,
                    borderRadius: 1,
                    background: 'currentColor',
                    top: menuOpen ? 6 : 0,
                    transform: menuOpen ? 'rotate(45deg)' : 'rotate(0)',
                    transition: 'top 0.2s ease, transform 0.2s ease',
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: 6,
                    width: 20,
                    height: 2,
                    borderRadius: 1,
                    background: 'currentColor',
                    opacity: menuOpen ? 0 : 1,
                    transition: 'opacity 0.15s ease',
                  }}
                />
                <span
                  style={{
                    position: 'absolute',
                    left: 0,
                    width: 20,
                    height: 2,
                    borderRadius: 1,
                    background: 'currentColor',
                    top: menuOpen ? 6 : 12,
                    transform: menuOpen ? 'rotate(-45deg)' : 'rotate(0)',
                    transition: 'top 0.2s ease, transform 0.2s ease',
                  }}
                />
              </div>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 190,
              background: 'rgba(13,14,16,0.6)',
              backdropFilter: 'blur(4px)',
            }}
            onClick={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              zIndex: 195,
              width: '80%',
              maxWidth: 340,
              background: 'var(--color-offwhite)',
              boxShadow: '-8px 0 32px rgba(13,14,16,0.12)',
              display: 'flex',
              flexDirection: 'column',
              padding: '6rem 2rem 2rem',
            }}
          >
            {navItems.map(({ to, label }, i) => (
              <motion.div
                key={to}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.06 * i, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <NavLink
                  to={to}
                  end={to === '/'}
                  onClick={() => setMenuOpen(false)}
                  style={({ isActive }) => ({
                    display: 'block',
                    fontSize: '1.125rem',
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? 'var(--color-accent)' : 'var(--color-graphite-800)',
                    padding: '0.85rem 0',
                    borderBottom: '1px solid var(--color-border)',
                    transition: 'color 0.2s ease',
                  })}
                >
                  {label}
                </NavLink>
              </motion.div>
            ))}

            <div style={{ marginTop: 'auto', paddingTop: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <a
                href="tel:+380677527969"
                style={{
                  fontSize: '0.9375rem',
                  fontWeight: 600,
                  color: 'var(--color-graphite-800)',
                }}
              >
                +38 (067) 752-79-69
              </a>
              <a
                href="tel:+380953229283"
                style={{
                  fontSize: '0.9375rem',
                  fontWeight: 600,
                  color: 'var(--color-graphite-800)',
                }}
              >
                +38 (095) 322-92-83
              </a>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  openCallbackModal()
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%',
                  marginTop: '0.5rem',
                  padding: '0.75rem 1.25rem',
                  fontSize: '0.9375rem',
                  fontWeight: 600,
                  borderRadius: '10px',
                  background: 'var(--color-accent)',
                  color: '#fff',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(184,69,69,0.3)',
                  whiteSpace: 'normal',
                  textAlign: 'center',
                  minHeight: 44,
                }}
              >
                Замовити дзвінок
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <style>{`
        .hdr-nav { display: flex; }
        .hdr-actions { display: flex; }
        .hdr-burger { display: none; }
        .hdr-logo { height: 90px !important; }

        @media (max-width: 768px) {
          .hdr-logo { height: 78px !important; }
        }
        @media (max-width: 480px) {
          .hdr-logo { height: 68px !important; }
        }
        @media (max-width: 360px) {
          .hdr-logo { height: 60px !important; }
        }

        @media (max-width: 1024px) {
          .header-inner { padding-left: 1.5rem !important; padding-right: 1.5rem !important; }
        }
        @media (max-width: 768px) {
          .header-inner { padding-left: 1.25rem !important; padding-right: 1.25rem !important; }
        }
        @media (max-width: 480px) {
          .header-inner { padding-left: 1rem !important; padding-right: 1rem !important; }
        }
        @media (max-width: 960px) {
          .hdr-nav { display: none !important; }
          .hdr-actions { display: none !important; }
          .hdr-burger { display: flex !important; }
        }
      `}</style>
    </>
  )
}
