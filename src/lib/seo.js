import { useEffect } from 'react'
import { siteConfig } from '../data/siteConfig.js'

// Lightweight per-page SEO — no react-helmet dependency, keeps the bundle lean.
// Sets <title>, description, canonical, and OG/Twitter tags at runtime.
function setMeta(attr, key, content) {
  if (!content) return
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * usePageSeo — call once at the top of each page.
 * @param {{title:string, description:string, path:string, image?:string}} opts
 */
export function usePageSeo({ title, description, path = '/', image = '/images/og-default.jpg' }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${siteConfig.shortName}`
      : `${siteConfig.name} | Niagara Falls`
    const url = `${siteConfig.domain}${path}`

    document.title = fullTitle
    setMeta('name', 'description', description)
    setLink('canonical', url)

    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', `${siteConfig.domain}${image}`)
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', description)
    setMeta('name', 'twitter:image', `${siteConfig.domain}${image}`)
  }, [title, description, path, image])
}

// Convert a display time like "9:00 PM" to schema 24h "21:00". Returns null
// if it can't be parsed (so we simply omit that day rather than emit garbage).
function to24h(t) {
  if (!t) return null
  const m = String(t).trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i)
  if (!m) return null
  let h = parseInt(m[1], 10)
  const min = m[2]
  const ap = m[3].toUpperCase()
  if (ap === 'PM' && h !== 12) h += 12
  if (ap === 'AM' && h === 12) h = 0
  return `${String(h).padStart(2, '0')}:${min}`
}

function buildOpeningHours() {
  return siteConfig.hours
    .map((h) => {
      const opens = to24h(h.open)
      const closes = to24h(h.close)
      if (!opens || !closes) return null // closed / unparseable day → omit
      return {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: `https://schema.org/${h.day}`,
        opens,
        closes,
      }
    })
    .filter(Boolean)
}

// Restaurant JSON-LD for Home/Contact. Injected + cleaned up per page.
export function useRestaurantSchema() {
  useEffect(() => {
    const a = siteConfig.address
    const rating = siteConfig.trust?.rating
    const am = siteConfig.amenities || {}
    const openingHours = siteConfig.hoursConfirmed ? buildOpeningHours() : []

    const data = {
      '@context': 'https://schema.org',
      '@type': 'Restaurant',
      name: siteConfig.name,
      servesCuisine: ['Jamaican', 'Caribbean'],
      priceRange: siteConfig.priceRange,
      telephone: siteConfig.phone,
      email: siteConfig.email,
      url: siteConfig.domain,
      image: `${siteConfig.domain}/images/og-default.jpg`,
      hasMenu: `${siteConfig.domain}/menu`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: a.street,
        addressLocality: a.city,
        addressRegion: a.region,
        postalCode: a.postalCode,
        addressCountry: a.countryCode,
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: a.lat,
        longitude: a.lng,
      },
      ...(openingHours.length ? { openingHoursSpecification: openingHours } : {}),
      ...(am.paymentAccepted ? { paymentAccepted: am.paymentAccepted } : {}),
      ...(rating
        ? {
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: rating.value,
              reviewCount: rating.count,
              bestRating: '5',
            },
          }
        : {}),
      sameAs: [siteConfig.social.facebook, siteConfig.social.instagram].filter(Boolean),
    }

    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.dataset.schema = 'restaurant'
    script.textContent = JSON.stringify(data)
    document.head.appendChild(script)
    return () => {
      script.remove()
    }
  }, [])
}
