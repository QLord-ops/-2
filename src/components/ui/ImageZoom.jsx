import { motion } from 'framer-motion'

export default function ImageZoom({ src, alt = '', aspectRatio = '16/10', style = {} }) {
  return (
    <div
      style={{
        aspectRatio,
        overflow: 'hidden',
        background: 'var(--color-graphite-800)',
        ...style,
      }}
    >
      <motion.img
        src={src}
        alt={alt}
        initial="rest"
        whileHover="hover"
        variants={{
          rest: { scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
          hover: { scale: 1.06, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
        }}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
    </div>
  )
}
