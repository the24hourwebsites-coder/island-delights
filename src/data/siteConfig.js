// ─────────────────────────────────────────────────────────────────────────────
//  EDIT HERE — all business facts live in this one file.
//  Change the name, address, phone, links, socials here and the whole
//  site updates. Anything wrapped in [[ ... ]] still needs to be confirmed.
//
//  NOTE: Opening HOURS live in ./hours.json so the owner can edit them himself
//  via the /admin content manager (Decap CMS) without touching code.
// ─────────────────────────────────────────────────────────────────────────────

import hoursData from './hours.json'

export const siteConfig = {
  name: 'Island Delights Jamaican Cuisine',
  shortName: 'Island Delights',
  tagline: 'Simply irie Jamaican cooking.',
  cuisine: 'Jamaican, Caribbean',
  domain: 'https://www.islanddelights.ca',

  // Real founding details (from the current site's About page).
  founded: 'May 16, 2025',
  owners: 'Albert & Beverly Dawkins',

  // Contact
  phone: '(905) 356-9617',
  phoneHref: 'tel:+19053569617',
  email: 'islanddelights2024@gmail.com',

  // Location
  address: {
    street: "6423 Lundy's Ln",
    city: 'Niagara Falls',
    region: 'ON',
    regionName: 'Ontario',
    postalCode: 'L2G 1T8',
    country: 'Canada',
    countryCode: 'CA',
    // Approx coordinates for 6423 Lundy's Ln — confirm/fine-tune if needed.
    lat: 43.0956,
    lng: -79.1197,
  },
  get addressLine() {
    const a = this.address
    return `${a.street}, ${a.city}, ${a.region} ${a.postalCode}, ${a.country}`
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Island+Delights+Jamaican+Cuisine+6423+Lundy%27s+Ln+Niagara+Falls',
  // Google Maps embed src (place-based). Swap for an API/place-ID embed if desired.
  mapEmbedUrl:
    "https://www.google.com/maps?q=6423+Lundy's+Ln,+Niagara+Falls,+ON+L2G+1T8&output=embed",

  // Hours come from hours.json (owner-editable via /admin). Seeded 11 AM–9 PM
  // daily from the Restaurant Guru listing — owner should confirm each day.
  hoursConfirmed: hoursData.confirmed,
  hours: hoursData.days,

  priceRange: '$$',

  // Ordering & delivery
  ordering: {
    uberEats:
      'https://www.ubereats.com/ca/store/island-delights-jamaican-cuisine/QXFWzMeWVluDW-99c3KUaA',
    // Room to add these later — leave null to hide the button.
    doorDash: null,
    skipTheDishes: null,
  },

  // Social & trust
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61568074940521',
    instagram: null, // No Instagram account. Facebook only.
    tiktok: null,
  },
  trust: {
    restaurantGuru:
      'https://restaurantguru.com/Island-Delights-Jamaican-Cuisine-Niagara-Falls',
    // Direct link to the Google Maps reviews tab for the business.
    googleReviews:
      'https://www.google.com/maps/place/Island+Delights+Jamaican+Cuisine/@43.0964971,-79.2608118,12z/data=!4m12!1m2!2m1!1sisland+delights+jamaican+cuisine+google+businesses!3m8!1s0x89d343f068346931:0x9616e5bce25422dc!8m2!3d43.0896403!4d-79.101753!9m1!1b1',
    restaurantGuruLabel: 'Restaurant Guru "Best in the city" (Takeaway 2025)',
    award: 'Best in the city, Takeaway 2025',
    // Aggregate rating (Google). Shown as "over {count} reviews".
    rating: { value: '4.8', count: 250, source: 'Google' },
  },

  // Amenities (from the Restaurant Guru listing) — used in JSON-LD.
  amenities: {
    delivery: true,
    takeaway: true,
    wheelchairAccessible: true,
    paymentAccepted: 'Cash, Credit Card',
  },

  // Currently being replaced — kept for reference only.
  legacySite: 'https://www.islanddelights.ca',
}

// Brand voice bits reused across pages.
export const brand = {
  irie: 'Our flavours are simply irie.',
  yaadies: 'Prepared by true Yaadies.',
  heroLine: 'Experience the vibrant flavours of Jamaica in the heart of Niagara Falls.',
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'About', to: '/about' },
  { label: 'Catering', to: '/catering' },
  { label: 'Contact', to: '/contact' },
]
