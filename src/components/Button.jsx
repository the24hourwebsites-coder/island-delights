import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center gap-2 rounded-card font-body font-bold ' +
  'min-h-[44px] px-6 py-3 text-base transition-all duration-200 ' +
  'focus-visible:outline-gold-500 disabled:opacity-60 disabled:pointer-events-none'

const variants = {
  gold: 'bg-gold-500 text-charcoal-950 shadow-card hover:bg-gold-300 hover:-translate-y-0.5 active:translate-y-0',
  outline:
    'border-2 border-current text-cream-50 hover:bg-cream-50 hover:text-green-900',
  outlineDark:
    'border-2 border-green-700 text-green-900 hover:bg-green-900 hover:text-cream-50 hover:border-green-900',
  green:
    'bg-green-700 text-cream-50 shadow-card hover:bg-green-500 hover:-translate-y-0.5 active:translate-y-0',
  link: 'text-green-700 underline-offset-4 hover:underline hover:text-green-500 px-0 py-0 min-h-0',
}

/**
 * Button — renders an <a> (external), <Link> (internal path), or <button>.
 * variant: 'gold' | 'outline' | 'outlineDark' | 'green' | 'link'
 */
export default function Button({
  variant = 'gold',
  to,
  href,
  children,
  className = '',
  ...props
}) {
  const cls = `${base} ${variants[variant] || variants.gold} ${className}`

  if (to) {
    return (
      <Link to={to} className={cls} {...props}>
        {children}
      </Link>
    )
  }
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {children}
      </a>
    )
  }
  return (
    <button className={cls} {...props}>
      {children}
    </button>
  )
}
