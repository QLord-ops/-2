import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SeoHead from '../components/SeoHead'
import Container from '../components/ui/Container'
import { categories } from '../data/categories'
import { staggerContainer } from '../lib/motion'

const featured = categories.slice(0, 2)
const rest = categories.slice(2)

export default function Products() {
  return (
    <div className="page-products" style={{ background: 'var(--color-white)', paddingTop: 'var(--space-128)', paddingBottom: 'var(--space-128)' }}>
      <SeoHead
        title="Каталог продукції Svitart Deko — Металеві двері, ворота, конструкції"
        description="Перегляньте повний каталог продукції Svitart Deko: вхідні двері, в'їзні ворота, віконні решітки та інші вироби з металу в Харкові."
        canonicalPath="/products"
      />
      <Container>
        {/* Page hero */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{
            marginBottom: 'var(--space-64)',
            maxWidth: '36rem',
          }}
        >
          <nav
            style={{
              fontSize: '0.8125rem',
              color: 'var(--color-graphite-500)',
              marginBottom: '1.5rem',
            }}
          >
            <Link to="/" style={{ color: 'var(--color-accent)', fontWeight: 500 }}>Головна</Link>
            <span style={{ margin: '0 0.5rem', opacity: 0.5 }}>/</span>
            <span>Продукція</span>
          </nav>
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
            Каталог
          </span>
          <h1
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
            Каталог продукції
          </h1>
          <p
            style={{
              fontSize: 'var(--text-body)',
              color: 'var(--color-graphite-500)',
              lineHeight: 1.65,
            }}
          >
            Металеві двері, ворота, решітки, козирки, огорожі, ковані вироби, МДФ фасади та металопластикові вікна.
          </p>
        </motion.div>

        {/* Featured categories — 2 large */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1.25rem',
            marginBottom: '1.25rem',
          }}
          className="products-featured"
        >
          {featured.map((cat, i) => (
            <CategoryCard key={cat.id} cat={cat} large delay={i * 0.06} />
          ))}
        </div>

        {/* Rest — grid */}
        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerContainer}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.25rem',
          }}
          className="products-grid"
        >
          {rest.map((cat, i) => (
            <CategoryCard key={cat.id} cat={cat} delay={0.12 + i * 0.05} />
          ))}
        </motion.div>
      </Container>

      <style>{`
        @media (max-width: 1024px) {
          .products-featured { grid-template-columns: 1fr !important; }
          .products-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 1.25rem !important; }
        }
        @media (max-width: 768px) {
          .page-products { padding-top: var(--space-96) !important; padding-bottom: var(--space-96) !important; }
        }
        @media (max-width: 640px) {
          .products-grid { grid-template-columns: 1fr !important; gap: 1rem !important; }
        }
        @media (max-width: 480px) {
          .page-products { padding-top: var(--space-80) !important; padding-bottom: var(--space-80) !important; }
        }
      `}</style>
    </div>
  )
}

function CategoryCard({ cat, large = false, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to={`/products/${cat.id}`}
        style={{ display: 'block', textDecoration: 'none' }}
      >
        <motion.div
          initial="rest"
          whileHover="hover"
          style={{
            position: 'relative',
            borderRadius: '16px',
            overflow: 'hidden',
            aspectRatio: large ? '16/9' : '3/4',
            cursor: 'pointer',
          }}
        >
          <motion.div
            variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: 'absolute', inset: 0 }}
          >
            <img
              src={cat.image}
              alt={cat.title}
              loading="lazy"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </motion.div>

          <motion.div
            variants={{ rest: { opacity: 0.7 }, hover: { opacity: 0.9 } }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'absolute',
              inset: 0,
              background: large
                ? 'linear-gradient(to top, rgba(13,14,16,0.9) 0%, rgba(13,14,16,0.4) 50%, rgba(13,14,16,0.15) 100%)'
                : 'linear-gradient(to top, rgba(13,14,16,0.92) 0%, rgba(13,14,16,0.3) 60%, rgba(13,14,16,0.1) 100%)',
            }}
          />

          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: large ? '2rem' : '1.25rem',
            }}
          >
            {large && (
              <p
                style={{
                  fontSize: '0.8125rem',
                  color: 'rgba(255,255,255,0.55)',
                  lineHeight: 1.5,
                  marginBottom: '0.5rem',
                  maxWidth: '28rem',
                }}
              >
                {cat.shortDescription}
              </p>
            )}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.75rem',
              }}
            >
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: large ? '1.375rem' : '1rem',
                  fontWeight: 700,
                  letterSpacing: '-0.01em',
                  color: 'var(--color-white)',
                }}
              >
                {cat.title}
              </h2>
              <motion.span
                variants={{ rest: { x: 0, opacity: 0.5 }, hover: { x: 4, opacity: 1 } }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  flexShrink: 0,
                  width: 32,
                  height: 32,
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-white)',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </motion.span>
            </div>
          </div>

          <motion.div
            variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '16px',
              border: '2px solid rgba(184,69,69,0.4)',
              pointerEvents: 'none',
            }}
          />
        </motion.div>
      </Link>
    </motion.div>
  )
}
