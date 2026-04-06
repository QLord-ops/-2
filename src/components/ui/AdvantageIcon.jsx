const icons = {
  shield: (
    <path fill="currentColor" fillRule="evenodd" d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3zm0 2.18l6 2.25v4.66c0 3.67-2.5 7.1-6 8.06-3.5-.96-6-4.39-6-8.06V6.43l6-2.25z" clipRule="evenodd" />
  ),
  custom: (
    <path fill="currentColor" fillRule="evenodd" d="M4 4h16v3h-2V6H6v12h4v2H4V4zm12 8h2v2h-2v-2zm-4 0h2v2h-2v-2zm4 4h2v2h-2v-2zm-4 0h2v2h-2v-2z" clipRule="evenodd" />
  ),
  material: (
    <path fill="currentColor" d="M12 2L2 7v2h20V7L12 2zm0 2.18L18.5 7H5.5L12 4.18zM2 11v9h20v-9H2zm2 2h16v5H4v-5z" />
  ),
  tools: (
    <path fill="currentColor" d="M14.5 2.5L16 4l-2 2 2 2-1.5 1.5L12 8l-2 2 2 2-2 2 1.5 1.5L14 14l2-2 2 2 1.5-1.5L16 12l2-2-2-2 1.5-1.5L18 8l-4-4-2 2 2.5 2.5zM8 16l-2 2 2 2 2-2-2-2zM4 12l-2 2 2 2 2-2-2-2z" />
  ),
}

export default function AdvantageIcon({ name }) {
  const path = icons[name] || icons.shield
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      {path}
    </svg>
  )
}
