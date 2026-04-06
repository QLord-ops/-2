import { motion } from 'framer-motion'
import { fadeUp } from '../../lib/motion'

export default function SectionTitle({ title, subtitle, light = false, className = '' }) {
  const titleColor = light ? 'var(--color-white)' : 'var(--color-graphite-900)'
  const subtitleColor = light ? 'rgba(255,255,255,0.7)' : 'var(--color-graphite-500)'

  return (
    <motion.div
      className={className}
      initial={fadeUp.initial}
      whileInView={fadeUp.animate}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{
        marginBottom: 'var(--space-56)',
        maxWidth: '36rem',
      }}
    >
      <h2
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'var(--text-h2)',
          fontWeight: 'var(--weight-bold)',
          lineHeight: 'var(--leading-tight)',
          letterSpacing: 'var(--tracking-tight)',
          color: titleColor,
          marginBottom: subtitle ? 'var(--space-16)' : 0,
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            fontSize: 'var(--text-body)',
            lineHeight: 'var(--leading-relaxed)',
            color: subtitleColor,
          }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
