import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Container from '../ui/Container'
import { categories } from '../../data/categories'

const featured = categories.slice(0, 2)
const rest = categories.slice(2)

export default function CategoriesSection() {
  return (
    <section
      className="categories-section"
      style={{
        paddingTop: 'var(--space-128)',
        paddingBottom: 'var(--space-128)',
        background: 'var(--color-white)',
      }}
    >
      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: 'var(--space-56)',
            flexWrap: 'wrap',
            gap: '1.5rem',
          }}
        >
          <div style={{ maxWidth: '32rem' }}>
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
              Продукція
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-h1)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
                color: 'var(--color-graphite-900)',
              }}
            >
              Категорії продукції
            </h2>
          </div>
          <Link
            to="/products"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.9375rem',
              fontWeight: 600,
              color: 'var(--color-accent)',
              transition: 'gap 0.3s ease',
              flexShrink: 0,
            }}
            onMouseEnter={(e) => { e.currentTarget.style.gap = '0.75rem' }}
            onMouseLeave={(e) => { e.currentTarget.style.gap = '0.5rem' }}
          >
            Усі категорії
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </Link>
        </motion.div>

        {/* Featured — 2 large cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1.25rem',
            marginBottom: '1.25rem',
          }}
          className="cat-featured"
        >
          {featured.map((cat, i) => (
            <CategoryCard key={cat.id} cat={cat} large delay={i * 0.08} />
          ))}
        </div>

        {/* Rest — 4-column grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.25rem',
          }}
          className="cat-grid"
        >
          {rest.map((cat, i) => (
            <CategoryCard key={cat.id} cat={cat} delay={0.16 + i * 0.05} />
          ))}
        </div>
      </Container>

      <style>{`
        @media (max-width: 1024px) {
          .cat-featured { grid-template-columns: 1fr !important; margin-bottom: 1rem !important; }
          .cat-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          .cat-grid { grid-template-columns: 1fr !important; gap: 1rem !important; }
        }
        @media (max-width: 480px) {
          .cat-featured { gap: 1rem !important; }
        }
        @media (max-width: 768px) {
          .categories-section { padding-top: var(--space-96) !important; padding-bottom: var(--space-96) !important; }
        }
        @media (max-width: 480px) {
          .categories-section { padding-top: var(--space-80) !important; padding-bottom: var(--space-80) !important; }
        }
      `}</style>
    </section>
  )
}

function CategoryCard({ cat, large = false, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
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
          {/* Image */}
          <motion.div
            variants={{
              rest: { scale: 1 },
              hover: { scale: 1.06 },
            }}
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

          {/* Gradient overlay */}
          <motion.div
            variants={{
              rest: { opacity: 0.7 },
              hover: { opacity: 0.9 },
            }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'absolute',
              inset: 0,
              background: large
                ? 'linear-gradient(to top, rgba(13,14,16,0.9) 0%, rgba(13,14,16,0.4) 50%, rgba(13,14,16,0.15) 100%)'
                : 'linear-gradient(to top, rgba(13,14,16,0.92) 0%, rgba(13,14,16,0.3) 60%, rgba(13,14,16,0.1) 100%)',
            }}
          />

          {/* Content */}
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
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: large ? '1.375rem' : '1rem',
                  fontWeight: 700,
                  letterSpacing: '-0.01em',
                  color: 'var(--color-white)',
                }}
              >
                {cat.title}
              </h3>
              <motion.span
                variants={{
                  rest: { x: 0, opacity: 0.5 },
                  hover: { x: 4, opacity: 1 },
                }}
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

          {/* Accent border on hover */}
          <motion.div
            variants={{
              rest: { opacity: 0 },
              hover: { opacity: 1 },
            }}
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
