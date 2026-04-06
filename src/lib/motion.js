/**
 * Premium motion variants for Framer Motion
 * Restrained, confident easing and durations
 */

export const easing = [0.22, 1, 0.36, 1] // ease-out expo
export const easingInOut = [0.65, 0, 0.35, 1]

export const fadeUp = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: easing },
}

export const fadeUpSlow = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: easing },
}

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.4, ease: easing },
}

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
}

export const staggerContainerSlow = {
  animate: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
}

export const heroHeadline = {
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: easing },
}

export const heroSubline = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, delay: 0.15, ease: easing },
}

export const heroCta = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay: 0.3, ease: easing },
}

export const heroTrust = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay: 0.5, ease: easing },
}

export const sectionReveal = {
  initial: { opacity: 0, y: 48 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: easing },
}

export const cardHover = {
  rest: { scale: 1, y: 0 },
  hover: { scale: 1.02, y: -4 },
  transition: { duration: 0.35, ease: easing },
}

export const imageZoom = {
  rest: { scale: 1 },
  hover: { scale: 1.06 },
  transition: { duration: 0.5, ease: easing },
}

export const buttonHover = {
  scale: 1.02,
  transition: { duration: 0.25, ease: easing },
}

export const buttonTap = {
  scale: 0.98,
  transition: { duration: 0.15 },
}
