import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Container from '../components/ui/Container'
import SeoHead from '../components/SeoHead'

export default function NotFound() {
  return (
    <div
      style={{
        paddingTop: 'var(--space-128)',
        paddingBottom: 'var(--space-128)',
        background: 'var(--color-white)',
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <SeoHead
        title="Сторінку не знайдено — Svitart Deko Харків"
        description="Запитана сторінка не існує. Поверніться на головну або перейдіть до каталогу продукції."
      />
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{ textAlign: 'center', maxWidth: '28rem', margin: '0 auto' }}
        >
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-h1)',
              fontWeight: 800,
              color: 'var(--color-graphite-900)',
              marginBottom: '1rem',
            }}
          >
            404
          </h1>
          <p
            style={{
              fontSize: 'var(--text-body)',
              color: 'var(--color-graphite-500)',
              lineHeight: 1.65,
              marginBottom: '2rem',
            }}
          >
            Сторінку не знайдено. Можливо, вона була переміщена або видалена.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
            <Link
              to="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '0.85rem 1.75rem',
                fontSize: '0.9375rem',
                fontWeight: 600,
                borderRadius: '10px',
                background: 'var(--color-accent)',
                color: '#fff',
                textDecoration: 'none',
                boxShadow: '0 4px 16px rgba(184,69,69,0.3)',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)'
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(184,69,69,0.35)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(184,69,69,0.3)'
              }}
            >
              На головну
            </Link>
            <Link
              to="/products"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '0.85rem 1.75rem',
                fontSize: '0.9375rem',
                fontWeight: 600,
                borderRadius: '10px',
                border: '1.5px solid var(--color-border-strong)',
                background: 'var(--color-white)',
                color: 'var(--color-graphite-800)',
                textDecoration: 'none',
                transition: 'background 0.2s ease, border-color 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--color-offwhite)'
                e.currentTarget.style.borderColor = 'var(--color-accent)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--color-white)'
                e.currentTarget.style.borderColor = 'var(--color-border-strong)'
              }}
            >
              Каталог продукції
            </Link>
          </div>
        </motion.div>
      </Container>
    </div>
  )
}
