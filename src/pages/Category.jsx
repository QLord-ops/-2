import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import SeoHead from '../components/SeoHead'
import { categories } from '../data/categories'
import { allProducts } from '../data/products'
import { fadeUp } from '../lib/motion'

export default function Category() {
  const { slug } = useParams()
  const category = categories.find((c) => c.id === slug)
  const products = allProducts.filter((p) => p.categoryId === slug)

  if (!category) {
    return (
      <div style={{ padding: 'var(--space-96)', background: 'var(--color-white)' }}>
        <Container>
          <p>Категорію не знайдено.</p>
          <Link to="/products">← До каталогу</Link>
        </Container>
      </div>
    )
  }

  const canonicalPath = `/products/${slug}`

  return (
    <div
      className="page-category"
      style={{
        paddingTop: 'var(--space-128)',
        paddingBottom: 'var(--space-96)',
        background: 'var(--color-white)',
      }}
    >
      <SeoHead
        title={`${category.title} — Svitart Deko Харків`}
        description={`${category.shortDescription} Замовити ${category.title.toLowerCase()} в Харкові.`}
        canonicalPath={canonicalPath}
        ogImage={category.image}
      />
      <Container>
        <motion.nav
          {...fadeUp}
          style={{
            fontSize: '0.8125rem',
            fontWeight: 500,
            color: 'var(--color-graphite-500)',
            marginBottom: 'var(--space-24)',
          }}
        >
          <Link to="/" style={{ color: 'var(--color-accent)' }}>Головна</Link>
          <span style={{ margin: '0 var(--space-8)', opacity: 0.5 }}>/</span>
          <Link to="/products" style={{ color: 'var(--color-accent)' }}>Продукція</Link>
          <span style={{ margin: '0 var(--space-8)', opacity: 0.5 }}>/</span>
          <span>{category.title}</span>
        </motion.nav>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'var(--space-48)',
            alignItems: 'center',
            marginBottom: 'var(--space-64)',
          }}
          className="category-hero"
        >
          <motion.div {...fadeUp} className="category-hero-text">
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
                fontSize: 'var(--text-h1)',
                color: 'var(--color-graphite-900)',
                marginBottom: 'var(--space-16)',
              }}
            >
              {category.title}
            </h1>
            <p
              style={{
                fontSize: 'var(--text-body)',
                color: 'var(--color-graphite-500)',
                lineHeight: 1.65,
                marginBottom: 'var(--space-24)',
              }}
            >
              {category.shortDescription}
            </p>
            <Button to="/contacts" variant="primary">
              Отримати розрахунок
            </Button>
          </motion.div>
          <motion.div
            {...fadeUp}
            className="category-hero-image"
            style={{
              aspectRatio: '16/10',
              borderRadius: '16px',
              overflow: 'hidden',
              background: 'var(--color-graphite-700)',
              border: '1px solid var(--color-border)',
              transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
            }}
          >
            <img
              src={category.image}
              alt={category.title}
              loading="lazy"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="category-hero-img"
            />
          </motion.div>
        </div>

        <motion.div {...fadeUp}>
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: 'var(--color-accent)',
              marginBottom: 'var(--space-8)',
            }}
          >
            Каталог
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              lineHeight: 1.15,
              fontSize: 'var(--text-h1)',
              color: 'var(--color-graphite-900)',
              marginBottom: 'var(--space-32)',
            }}
          >
            Варіанти у цій категорії
          </h2>
        </motion.div>

        <motion.div
          {...fadeUp}
          className="category-products"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 'var(--space-24)',
          }}
        >
          {products.length > 0
            ? products.map((p) => (
                <Link
                  key={p.id}
                  to={`/products/${slug}/${p.slug}`}
                  style={{
                    display: 'block',
                    background: 'var(--color-white)',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: '1px solid var(--color-border)',
                    transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                  }}
                  className="product-card-link"
                >
                  <div
                    style={{
                      aspectRatio: '4/3',
                      background: 'var(--color-graphite-700)',
                      overflow: 'hidden',
                    }}
                    className="product-card-image"
                  >
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                      className="product-card-img"
                    />
                  </div>
                  <div style={{ padding: 'var(--space-24)' }}>
                    <h3
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: 'var(--text-h4)',
                        fontWeight: 'var(--weight-bold)',
                        color: 'var(--color-graphite-900)',
                      }}
                    >
                      {p.title}
                    </h3>
                    <p
                      style={{
                        fontSize: '0.9375rem',
                        color: 'var(--color-graphite-500)',
                        marginTop: 'var(--space-8)',
                        lineHeight: 1.65,
                      }}
                    >
                      {p.shortDescription}
                    </p>
                  </div>
                </Link>
              ))
            : (
              <p
                style={{
                  fontSize: 'var(--text-body)',
                  color: 'var(--color-graphite-500)',
                  lineHeight: 1.65,
                }}
              >
                Підкатегорії та варіанти додаються. Зв'яжіться з нами для підбору рішення.
              </p>
            )}
        </motion.div>
      </Container>
      <style>{`
        @media (max-width: 1024px) {
          .category-hero { grid-template-columns: 1fr !important; gap: 1.5rem !important; }
        }
        @media (max-width: 768px) {
          .category-hero { gap: 1rem !important; margin-bottom: 2rem !important; }
          .category-hero-text { order: 2; }
          .category-hero-image { order: 1; }
          .category-products { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .category-hero { gap: 1rem !important; }
        }
        @media (max-width: 480px) {
          .category-hero-image { aspect-ratio: 4/3 !important; }
          .page-category { padding-top: var(--space-80) !important; padding-bottom: var(--space-64) !important; }
        }
        .category-hero-image:hover {
          border-color: var(--color-accent);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
        }
        .category-hero-image:hover .category-hero-img {
          transform: scale(1.06);
        }
        .product-card-link:hover {
          border-color: var(--color-accent);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
        }
        .product-card-link:hover .product-card-img {
          transform: scale(1.06);
        }
      `}</style>
    </div>
  )
}
