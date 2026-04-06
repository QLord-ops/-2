import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Container from '../ui/Container'
import { popularProducts } from '../../data/products'

export default function PopularSolutionsSection() {
  return (
    <section
      className="popular-section"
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
          <div style={{ maxWidth: '30rem' }}>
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
              Хіти продажу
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
              Популярні рішення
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
            Уся продукція
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </Link>
        </motion.div>

        {/* Products — horizontal scroll on mobile, grid on desktop */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '1.25rem',
          }}
          className="popular-grid"
        >
          {popularProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to={`/products/${product.categoryId}/${product.slug}`}
                style={{ display: 'block', textDecoration: 'none', height: '100%' }}
              >
                <div
                  style={{
                    background: 'var(--color-white)',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    border: '1px solid var(--color-border)',
                    transition: 'box-shadow 0.35s ease, border-color 0.35s ease, transform 0.35s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 20px 48px rgba(13,14,16,0.1), 0 0 0 1px rgba(184,69,69,0.1)'
                    e.currentTarget.style.borderColor = 'rgba(184,69,69,0.12)'
                    e.currentTarget.style.transform = 'translateY(-6px)'
                    const img = e.currentTarget.querySelector('.pop-img')
                    if (img) img.style.transform = 'scale(1.06)'
                    const arrow = e.currentTarget.querySelector('.pop-arrow')
                    if (arrow) {
                      arrow.style.background = 'var(--color-accent)'
                      arrow.style.color = 'var(--color-white)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none'
                    e.currentTarget.style.borderColor = 'var(--color-border)'
                    e.currentTarget.style.transform = 'translateY(0)'
                    const img = e.currentTarget.querySelector('.pop-img')
                    if (img) img.style.transform = 'scale(1)'
                    const arrow = e.currentTarget.querySelector('.pop-arrow')
                    if (arrow) {
                      arrow.style.background = 'var(--color-offwhite)'
                      arrow.style.color = 'var(--color-graphite-500)'
                    }
                  }}
                >
                  {/* Image */}
                  <div style={{ position: 'relative', aspectRatio: '4/5', overflow: 'hidden' }}>
                    <img
                      className="pop-img"
                      src={product.image}
                      loading="lazy"
                      alt={product.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                    />
                    {/* Category tag */}
                    <span
                      style={{
                        position: 'absolute',
                        top: '0.875rem',
                        left: '0.875rem',
                        padding: '0.3rem 0.7rem',
                        borderRadius: '6px',
                        background: 'rgba(13,14,16,0.6)',
                        backdropFilter: 'blur(8px)',
                        fontSize: '0.6875rem',
                        fontWeight: 600,
                        color: 'var(--color-white)',
                        letterSpacing: '0.02em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {product.categoryId === 'metalevi-dveri' ? 'Двері' :
                       product.categoryId === 'vorota' ? 'Ворота' :
                       product.categoryId === 'reshitki-na-vikna' ? 'Решітки' :
                       product.categoryId === 'kozirki-ta-konstruktsiyi' ? 'Козирки' :
                       product.categoryId === 'metalevi-ogorozhi' ? 'Огорожі' :
                       product.categoryId === 'kovani-virobi' ? 'Ковка' :
                       product.categoryId === 'mdf-fasadi' ? 'МДФ' :
                       product.categoryId === 'metaloplastikovi-vikna' ? 'Вікна' :
                       product.categoryId === 'parkovi-navisy' ? 'Паркові навіси' : 'Інше'}
                    </span>
                  </div>

                  {/* Info */}
                  <div
                    style={{
                      padding: '1.25rem',
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1rem',
                        fontWeight: 700,
                        letterSpacing: '-0.01em',
                        color: 'var(--color-graphite-900)',
                        marginBottom: '0.375rem',
                        lineHeight: 1.35,
                      }}
                    >
                      {product.title}
                    </h3>
                    <p
                      style={{
                        fontSize: '0.8125rem',
                        color: 'var(--color-graphite-500)',
                        lineHeight: 1.55,
                        flex: 1,
                      }}
                    >
                      {product.shortDescription}
                    </p>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginTop: '1rem',
                        paddingTop: '0.875rem',
                        borderTop: '1px solid var(--color-border)',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.8125rem',
                          fontWeight: 600,
                          color: 'var(--color-accent)',
                        }}
                      >
                        Детальніше
                      </span>
                      <span
                        className="pop-arrow"
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: '8px',
                          background: 'var(--color-offwhite)',
                          color: 'var(--color-graphite-500)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'background 0.3s ease, color 0.3s ease',
                        }}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>

      <style>{`
        @media (max-width: 1024px) {
          .popular-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 1.25rem !important; }
        }
        @media (max-width: 768px) {
          .popular-section { padding-top: var(--space-96) !important; padding-bottom: var(--space-96) !important; }
        }
        @media (max-width: 640px) {
          .popular-grid { grid-template-columns: 1fr !important; max-width: 24rem; margin: 0 auto; gap: 1rem !important; }
        }
        @media (max-width: 480px) {
          .popular-section { padding-top: var(--space-80) !important; padding-bottom: var(--space-80) !important; }
          .popular-grid { max-width: 100% !important; }
        }
      `}</style>
    </section>
  )
}
