import { Link } from 'react-router-dom'
import { siteConfig } from '../data/siteConfig.js'

/**
 * Logo — the real Island Delights logo art (public/images/logo.avif).
 * The logo already reads well on both light and dark backgrounds (yellow + green
 * on a dark outline), so the same asset is used for both tones.
 */
export default function Logo({ tone = 'dark', className = '' }) {
  return (
    <Link
      to="/"
      aria-label={`${siteConfig.name}, home`}
      className={`inline-flex items-center ${className}`}
    >
      <img
        src="/images/logo.avif"
        alt={siteConfig.name}
        width="225"
        height="108"
        className="h-11 w-auto sm:h-12"
        // eslint-disable-next-line
        style={tone === 'light' ? { filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.4))' } : undefined}
      />
    </Link>
  )
}
