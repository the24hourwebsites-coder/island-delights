import { siteConfig } from '../data/siteConfig.js'

/**
 * MapEmbed — lazy Google Maps iframe for the restaurant address.
 * Explicit title + aspect wrapper avoids layout shift.
 */
export default function MapEmbed({ className = '' }) {
  return (
    <div
      className={`overflow-hidden rounded-card shadow-card ring-1 ring-charcoal-950/10 ${className}`}
    >
      <iframe
        title={`Map to ${siteConfig.name}, ${siteConfig.addressLine}`}
        src={siteConfig.mapEmbedUrl}
        className="h-full min-h-[300px] w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  )
}
