import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

function AnimatedNumber({ target, suffix = '', delay = 0 }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const dur = 1600
          const start = performance.now() + delay * 1000
          const step = (now) => {
            const elapsed = now - start
            if (elapsed < 0) { requestAnimationFrame(step); return }
            const progress = Math.min(elapsed / dur, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setVal(Math.round(eased * target))
            if (progress < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target, delay])

  return (
    <span ref={ref}>
      {target >= 1000 ? val.toLocaleString('uk-UA') : val}
      {suffix}
    </span>
  )
}

const icons = {
  custom: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
  ),
  tools: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
  ),
}

export default function TrustBadge({ value, numericTarget, suffix, label, icon, delay = 0, index = 0 }) {
  const isNumeric = !!numericTarget

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{
        flex: '1 1 0',
        minWidth: 0,
        position: 'relative',
        padding: '0 1.75rem',
        borderLeft: index > 0 ? '1px solid rgba(255,255,255,0.1)' : 'none',
        textAlign: 'center',
      }}
      className="trust-badge-item"
    >
      {isNumeric ? (
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: '-0.03em',
            color: 'var(--color-accent)',
            marginBottom: '0.5rem',
            whiteSpace: 'nowrap',
          }}
        >
          <AnimatedNumber target={numericTarget} suffix={suffix} delay={delay + 0.3} />
        </div>
      ) : (
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '0.5rem',
          }}
        >
          <span
            style={{
              width: 48,
              height: 48,
              borderRadius: '14px',
              background: 'linear-gradient(135deg, rgba(184,69,69,0.2) 0%, rgba(184,69,69,0.08) 100%)',
              color: 'var(--color-accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 24px rgba(184,69,69,0.12)',
            }}
          >
            {icons[icon] || icons.custom}
          </span>
        </div>
      )}
      <div
        style={{
          fontSize: '0.875rem',
          fontWeight: 500,
          color: 'rgba(255,255,255,0.6)',
          lineHeight: 1.35,
          letterSpacing: '0.01em',
        }}
      >
        {label}
      </div>
    </motion.div>
  )
}
