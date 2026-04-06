import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useCallbackModal } from '../../context/CallbackContext'

const ease = [0.22, 1, 0.36, 1]

const styleMap = {
  primary: {
    '--btn-bg': 'linear-gradient(135deg, #c24b4b 0%, #b84545 50%, #a63e3e 100%)',
    '--btn-bg-hover': 'linear-gradient(135deg, #cf5252 0%, #c24b4b 50%, #b84545 100%)',
    '--btn-color': '#ffffff',
    '--btn-border': '1px solid rgba(255,255,255,0.12)',
    '--btn-shadow': '0 4px 16px rgba(184, 69, 69, 0.3), 0 2px 4px rgba(184, 69, 69, 0.2)',
    '--btn-shadow-hover': '0 8px 28px rgba(184, 69, 69, 0.4), 0 4px 8px rgba(184, 69, 69, 0.2)',
    '--btn-highlight': 'inset 0 1px 0 rgba(255,255,255,0.18)',
  },
  secondary: {
    '--btn-bg': 'linear-gradient(135deg, #1c1f24 0%, #141619 100%)',
    '--btn-bg-hover': 'linear-gradient(135deg, #252a30 0%, #1c1f24 100%)',
    '--btn-color': '#ffffff',
    '--btn-border': '1px solid rgba(255,255,255,0.06)',
    '--btn-shadow': '0 4px 14px rgba(13, 14, 16, 0.3), 0 2px 4px rgba(13, 14, 16, 0.15)',
    '--btn-shadow-hover': '0 8px 24px rgba(13, 14, 16, 0.4)',
    '--btn-highlight': 'inset 0 1px 0 rgba(255,255,255,0.06)',
  },
  outline: {
    '--btn-bg': 'transparent',
    '--btn-bg-hover': 'rgba(20, 22, 25, 0.04)',
    '--btn-color': '#1c1f24',
    '--btn-border': '1.5px solid rgba(28, 31, 36, 0.2)',
    '--btn-shadow': 'none',
    '--btn-shadow-hover': '0 4px 16px rgba(13, 14, 16, 0.08)',
    '--btn-highlight': 'none',
  },
  outlineLight: {
    '--btn-bg': 'rgba(255,255,255,0.06)',
    '--btn-bg-hover': 'rgba(255,255,255,0.14)',
    '--btn-color': '#ffffff',
    '--btn-border': '1.5px solid rgba(255,255,255,0.25)',
    '--btn-shadow': 'none',
    '--btn-shadow-hover': '0 4px 20px rgba(255,255,255,0.08)',
    '--btn-highlight': 'inset 0 1px 0 rgba(255,255,255,0.06)',
  },
}

function getStyle(variant, size) {
  const v = styleMap[variant] || styleMap.primary
  return {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    padding: size === 'small' ? '0.625rem 1.25rem' : '0.85rem 1.75rem',
    minHeight: size === 'small' ? undefined : 44,
    fontSize: size === 'small' ? '0.875rem' : '0.9375rem',
    fontWeight: 600,
    fontFamily: 'var(--font-body)',
    letterSpacing: '0.025em',
    lineHeight: 1,
    color: v['--btn-color'],
    background: v['--btn-bg'],
    border: v['--btn-border'],
    borderRadius: size === 'small' ? '8px' : '10px',
    boxShadow: `${v['--btn-shadow']}, ${v['--btn-highlight']}`,
    cursor: 'pointer',
    position: 'relative',
    overflow: 'hidden',
    textDecoration: 'none',
    whiteSpace: 'normal',
    wordBreak: 'keep-all',
    isolation: 'isolate',
  }
}

function Arrow() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" style={{ marginLeft: '0.125rem' }}>
      <path d="M4.5 3L9.5 7.5L4.5 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'default',
  type = 'button',
  onClick,
  arrow = false,
  className = '',
  openCallback = false,
  ...props
}) {
  const { openCallbackModal } = useCallbackModal()
  const v = styleMap[variant] || styleMap.primary
  const baseStyle = getStyle(variant, size)

  const hoverShadow = `${v['--btn-shadow-hover']}, ${v['--btn-highlight']}`
  const restShadow = baseStyle.boxShadow

  const onEnter = (e) => {
    e.currentTarget.style.boxShadow = hoverShadow
    e.currentTarget.style.background = v['--btn-bg-hover']
    if (variant === 'outline') {
      e.currentTarget.style.borderColor = 'rgba(28, 31, 36, 0.35)'
    }
    if (variant === 'outlineLight') {
      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.45)'
    }
  }
  const onLeave = (e) => {
    e.currentTarget.style.boxShadow = restShadow
    e.currentTarget.style.background = v['--btn-bg']
    if (variant === 'outline') {
      e.currentTarget.style.borderColor = 'rgba(28, 31, 36, 0.2)'
    }
    if (variant === 'outlineLight') {
      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'
    }
  }

  const content = (
    <>
      <span style={{ position: 'relative', zIndex: 1, display: 'inline-flex', alignItems: 'center', gap: '0.375rem' }}>
        {children}
        {arrow && <Arrow />}
      </span>
    </>
  )

  const motionConfig = {
    whileHover: { y: -1, transition: { duration: 0.25, ease } },
    whileTap: { y: 0, scale: 0.97, transition: { duration: 0.12 } },
  }

  if (openCallback) {
    return (
      <motion.button
        type="button"
        onClick={() => { onClick?.(); openCallbackModal() }}
        style={{ ...baseStyle, transition: 'box-shadow 0.3s ease, background 0.3s ease, border-color 0.3s ease' }}
        className={className}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        {...motionConfig}
        {...props}
      >
        {content}
      </motion.button>
    )
  }

  if (to) {
    return (
      <motion.div
        style={{ display: 'inline-flex' }}
        {...motionConfig}
      >
        <Link
          to={to}
          style={{ ...baseStyle, transition: 'box-shadow 0.3s ease, background 0.3s ease, border-color 0.3s ease' }}
          className={className}
          onMouseEnter={onEnter}
          onMouseLeave={onLeave}
          {...props}
        >
          {content}
        </Link>
      </motion.div>
    )
  }

  if (href) {
    return (
      <motion.a
        href={href}
        style={{ ...baseStyle, transition: 'box-shadow 0.3s ease, background 0.3s ease, border-color 0.3s ease' }}
        className={className}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        {...motionConfig}
        {...props}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      style={{ ...baseStyle, transition: 'box-shadow 0.3s ease, background 0.3s ease, border-color 0.3s ease' }}
      className={className}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      {...motionConfig}
      {...props}
    >
      {content}
    </motion.button>
  )
}
