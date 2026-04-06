import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { motion } from 'framer-motion'
import { sectionReveal, staggerContainer } from '../../lib/motion'

export default function ScrollReveal({
  children,
  className = '',
  as: Component = motion.div,
  variant = 'section',
  stagger = false,
  once = true,
  amount = 0.15,
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once, amount })

  const initial = variant === 'section' ? sectionReveal.initial : { opacity: 0, y: 32 }
  const animate = inView ? (variant === 'section' ? sectionReveal.animate : { opacity: 1, y: 0 }) : initial
  const transition = stagger
    ? { staggerChildren: 0.1, delayChildren: 0.05 }
    : variant === 'section'
      ? sectionReveal.transition
      : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }

  return (
    <Component
      ref={ref}
      className={className}
      initial={stagger ? false : initial}
      animate={stagger ? (inView ? 'animate' : 'initial') : animate}
      variants={stagger ? staggerContainer : undefined}
      transition={transition}
    >
      {children}
    </Component>
  )
}
