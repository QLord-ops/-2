export default function Container({ children, className = '', size = 'default' }) {
  const maxWidth = size === 'narrow' ? '48rem' : size === 'wide' ? '80rem' : '72rem'
  return (
    <div
      className={`container ${className}`.trim()}
      style={{
        maxWidth,
        marginLeft: 'auto',
        marginRight: 'auto',
        paddingLeft: 'var(--space-24)',
        paddingRight: 'var(--space-24)',
        boxSizing: 'border-box',
        width: '100%',
      }}
    >
      {children}
      <style>{`
        @media (max-width: 1024px) {
          .container { padding-left: var(--space-20) !important; padding-right: var(--space-20) !important; }
        }
        @media (max-width: 768px) {
          .container { padding-left: var(--space-16) !important; padding-right: var(--space-16) !important; }
        }
        @media (max-width: 480px) {
          .container { padding-left: var(--space-12) !important; padding-right: var(--space-12) !important; }
        }
      `}</style>
    </div>
  )
}
