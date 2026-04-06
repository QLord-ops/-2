import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 120 : -120, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? -120 : 120, opacity: 0 }),
}

export default function ReviewsCarousel({ reviews }) {
  const [[page, direction], setPage] = useState([0, 0])
  const index = ((page % reviews.length) + reviews.length) % reviews.length
  const paginate = (dir) => setPage((p) => [p[0] + dir, dir])

  return (
    <div style={{ position: 'relative', overflow: 'hidden', minHeight: 220 }}>
      <AnimatePresence initial={false} mode="wait" custom={direction}>
        <motion.div
          key={page}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background: 'rgba(255,255,255,0.9)',
            backdropFilter: 'blur(12px)',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--space-32)',
            boxShadow: '0 8px 32px rgba(13,14,16,0.08)',
            border: '1px solid var(--color-border)',
          }}
        >
          <span
            style={{
              fontSize: '3rem',
              color: 'var(--color-accent)',
              opacity: 0.4,
              lineHeight: 1,
              display: 'block',
              marginBottom: 'var(--space-16)',
            }}
          >
            “
          </span>
          <p
            style={{
              fontSize: 'var(--text-body)',
              color: 'var(--color-graphite-700)',
              lineHeight: 'var(--leading-relaxed)',
              marginBottom: 'var(--space-24)',
            }}
          >
            «{reviews[index].text}»
          </p>
          <div>
            <strong
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-body)',
                fontWeight: 'var(--weight-semibold)',
                color: 'var(--color-graphite-900)',
              }}
            >
              {reviews[index].author}
            </strong>
            <span
              style={{
                display: 'block',
                fontSize: 'var(--text-small)',
                color: 'var(--color-graphite-500)',
                marginTop: 'var(--space-4)',
              }}
            >
              {reviews[index].role}
            </span>
          </div>
        </motion.div>
      </AnimatePresence>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 'var(--space-12)',
          marginTop: 'var(--space-24)',
        }}
      >
        <button
          type="button"
          onClick={() => paginate(-1)}
          aria-label="Попередній"
          style={{
            width: 44,
            height: 44,
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--color-border)',
            background: 'var(--color-white)',
            color: 'var(--color-graphite-700)',
            fontSize: '1.25rem',
            cursor: 'pointer',
            transition: 'background 0.2s, color 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--color-graphite-900)'
            e.currentTarget.style.color = 'var(--color-white)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'var(--color-white)'
            e.currentTarget.style.color = 'var(--color-graphite-700)'
          }}
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => paginate(1)}
          aria-label="Наступний"
          style={{
            width: 44,
            height: 44,
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--color-border)',
            background: 'var(--color-white)',
            color: 'var(--color-graphite-700)',
            fontSize: '1.25rem',
            cursor: 'pointer',
            transition: 'background 0.2s, color 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--color-graphite-900)'
            e.currentTarget.style.color = 'var(--color-white)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'var(--color-white)'
            e.currentTarget.style.color = 'var(--color-graphite-700)'
          }}
        >
          →
        </button>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-8)', marginTop: 'var(--space-16)' }}>
        {reviews.map((_, i) => (
          <span
            key={i}
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: index === i ? 'var(--color-accent)' : 'var(--color-border)',
              transition: 'background 0.25s',
            }}
          />
        ))}
      </div>
    </div>
  )
}
