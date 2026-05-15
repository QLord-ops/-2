import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import SeoHead from '../components/SeoHead'
import { categories } from '../data/categories'
import { allProducts } from '../data/products'
import { fadeUp } from '../lib/motion'

export default function ProductDetails() {
  const { slug, id } = useParams()
  const category = categories.find((c) => c.id === slug)
  const product = allProducts.find((p) => p.slug === id || p.id === id)

  if (!product) {
    return (
      <div style={{ padding: 'var(--space-96)', background: 'var(--color-white)' }}>
        <Container>
          <p>Продукт не знайдено.</p>
          <Link to="/products">← До каталогу</Link>
        </Container>
      </div>
    )
  }

  const cat = category || categories.find((c) => c.id === product.categoryId)
  const canonicalPath = `/products/${slug}/${product.slug || product.id}`

  return (
    <div
      className="page-product-details"
      style={{
        paddingTop: 'var(--space-128)',
        paddingBottom: 'var(--space-96)',
        background: 'var(--color-white)',
      }}
    >
      <SeoHead
        title={`${product.title} — ${cat?.title || 'Продукція'} | Svitart Deko Харків`}
        description={product.shortDescription}
        canonicalPath={canonicalPath}
        ogImage={product.image}
      />
      <Container>
        <motion.nav
          {...fadeUp}
          className="product-breadcrumb"
          style={{
            fontSize: '0.8125rem',
            fontWeight: 500,
            color: 'var(--color-graphite-500)',
            marginBottom: 'var(--space-24)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '0.25rem',
          }}
        >
          <Link to="/" style={{ color: 'var(--color-accent)' }}>Головна</Link>
          <span style={{ margin: '0 var(--space-8)', opacity: 0.5 }}>/</span>
          <Link to="/products" style={{ color: 'var(--color-accent)' }}>Продукція</Link>
          {cat && (
            <>
              <span style={{ margin: '0 var(--space-8)', opacity: 0.5 }}>/</span>
              <Link to={`/products/${cat.id}`} style={{ color: 'var(--color-accent)' }}>{cat.title}</Link>
            </>
          )}
          <span style={{ margin: '0 var(--space-8)', opacity: 0.5 }}>/</span>
          <span>{product.title}</span>
        </motion.nav>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'var(--space-48)',
            marginBottom: 'var(--space-48)',
          }}
          className="product-layout"
        >
          <motion.div
            {...fadeUp}
            style={{
              aspectRatio: '4/3',
              borderRadius: '16px',
              overflow: 'hidden',
              background: 'var(--color-graphite-700)',
              border: '1px solid var(--color-border)',
              transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
            }}
            className="product-detail-image"
          >
            <img
              src={product.image}
              alt={product.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="product-detail-img"
            />
          </motion.div>
          <motion.div {...fadeUp}>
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
              {product.title}
            </h1>
            <p
              style={{
                fontSize: 'var(--text-body)',
                color: 'var(--color-graphite-500)',
                lineHeight: 1.65,
                marginBottom: 'var(--space-32)',
              }}
            >
              {product.shortDescription}
            </p>
            <p
              style={{
                fontSize: 'var(--text-body)',
                color: 'var(--color-graphite-500)',
                lineHeight: 1.65,
                marginBottom: 'var(--space-32)',
              }}
            >
              Детальний опис, характеристики та варіанти комплектації можна обговорити під час консультації та заміру. Залиште заявку — передзвонимо та підберемо оптимальне рішення.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-16)' }}>
              <Button to="/contacts" variant="primary">
                Замовити / отримати розрахунок
              </Button>
              <Button to="/contacts" variant="outline">
                Консультація
              </Button>
            </div>
          </motion.div>
        </div>
      </Container>
      <style>{`
        @media (max-width: 1024px) {
          .product-layout { grid-template-columns: 1fr !important; gap: 1.5rem !important; }
        }
        @media (max-width: 640px) {
          .product-layout { gap: 1rem !important; margin-bottom: 2rem !important; }
        }
        @media (max-width: 480px) {
          .product-detail-image { aspect-ratio: 4/3 !important; }
        }
        @media (max-width: 768px) {
          .product-layout nav { font-size: 0.75rem !important; }
          .page-product-details { padding-top: var(--space-96) !important; padding-bottom: var(--space-64) !important; }
        }
        @media (max-width: 480px) {
          .page-product-details { padding-top: var(--space-80) !important; padding-bottom: var(--space-48) !important; }
        }
        .product-detail-image:hover {
          border-color: var(--color-accent);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
        }
        .product-detail-image:hover .product-detail-img {
          transform: scale(1.06);
        }
      `}</style>
    </div>
  )
}
