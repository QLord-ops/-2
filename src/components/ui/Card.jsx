import { motion } from 'framer-motion'

export default function Card({ children, className = '', style = {}, as: Component = 'div' }) {
  return (
    <motion.div
      as={Component}
      className={className}
      initial="rest"
      whileHover="hover"
      variants={{
        rest: { y: 0, scale: 1, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
        hover: {
          y: -6,
          scale: 1.01,
          transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      style={{
        background: 'var(--color-white)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-sm)',
        overflow: 'hidden',
        border: '1px solid var(--color-border)',
        transition: 'box-shadow 0.35s ease, border-color 0.35s ease',
        ...style,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)'
        e.currentTarget.style.borderColor = 'rgba(184, 69, 69, 0.2)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = 'var(--shadow-sm)'
        e.currentTarget.style.borderColor = 'var(--color-border)'
      }}
    >
      {children}
    </motion.div>
  )
}
