import { messengerLinks } from '../../lib/messengers'

export default function SocialIcons({ light = false }) {
  const color = light ? 'var(--color-white)' : 'var(--color-graphite-700)'
  return (
    <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
      {messengerLinks.map((m) => (
        <a
          key={m.name}
          href={m.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={m.name}
          style={{
            width: 40,
            height: 40,
            borderRadius: 'var(--radius-md)',
            background: light ? 'rgba(255,255,255,0.12)' : 'var(--color-offwhite-2)',
            color,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 'var(--text-small)',
            fontWeight: 'var(--weight-600)',
            transition: 'background var(--duration-fast), transform var(--duration-fast)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = light ? 'rgba(255,255,255,0.2)' : 'var(--color-graphite-600)'
            e.currentTarget.style.color = 'var(--color-white)'
            e.currentTarget.style.transform = 'translateY(-2px)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = light ? 'rgba(255,255,255,0.12)' : 'var(--color-offwhite-2)'
            e.currentTarget.style.color = color
            e.currentTarget.style.transform = 'translateY(0)'
          }}
        >
          {m.icon}
        </a>
      ))}
    </div>
  )
}
