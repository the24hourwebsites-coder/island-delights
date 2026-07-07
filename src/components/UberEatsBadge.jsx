import { siteConfig } from '../data/siteConfig.js'

/**
 * UberEatsBadge — a recognizable "Order on Uber Eats" badge that links to the
 * restaurant's Uber Eats store. Styled to evoke the Uber Eats wordmark (dark
 * pill, "Eats" in Uber green) without reproducing their proprietary logo art.
 * Returns null if no Uber Eats link is configured.
 *
 * size: 'md' (default) | 'sm'
 */
export default function UberEatsBadge({ className = '', size = 'md' }) {
  const url = siteConfig.ordering.uberEats
  if (!url) return null

  const pad = size === 'sm' ? 'px-4 py-2.5 text-sm' : 'px-5 py-3 text-base'

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Order ${siteConfig.shortName} on Uber Eats`}
      className={`group inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-charcoal-950 font-body font-bold text-white shadow-card ring-1 ring-white/10 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lift ${pad} ${className}`}
    >
      <span className="text-white/65">Order on</span>
      <span className="tracking-tight">
        Uber <span className="text-[#06C167]">Eats</span>
      </span>
    </a>
  )
}
