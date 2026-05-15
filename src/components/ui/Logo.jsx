import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router-dom'

const assembleVariants = {
  hidden: {
    scale: 0.6,
    opacity: 0,
    clipPath: 'circle(20% at 50% 50%)',
  },
  visible: {
    scale: 1,
    opacity: 1,
    clipPath: 'circle(150% at 50% 50%)',
    transition: {
      duration: 0.8,
      ease: [0.34, 1.56, 0.64, 1],
    },
  },
}

export default function Logo({ className, style, variant = 'header', animateOnView = false }) {
  const location = useLocation()

  const defaultHeight = variant === 'header' ? 90 : 100

  const motionProps = animateOnView
    ? {
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once: true, margin: '-50px' },
      }
    : {
        initial: 'hidden',
        animate: 'visible',
      }

  return (
    <Link
      to="/"
      onClick={(e) => {
        if (location.pathname === '/') {
          e.preventDefault()
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }
      }}
      style={{
        display: 'flex',
        alignItems: 'center',
        flexShrink: 0,
        ...(variant === 'footer' && { display: 'inline-block', marginBottom: '1rem' }),
      }}
    >
      <motion.div
        {...motionProps}
        variants={assembleVariants}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <img
          src="/svitart-logo.png"
          alt="Svitart Deko"
          className={className}
          style={{
            height: defaultHeight,
            width: 'auto',
            maxWidth: '100%',
            objectFit: 'contain',
            display: 'block',
            ...style,
          }}
        />
      </motion.div>
    </Link>
  )
}
