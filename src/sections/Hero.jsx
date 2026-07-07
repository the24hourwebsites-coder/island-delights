import { ShoppingBag, Star, UtensilsCrossed } from 'lucide-react'
import Button from '../components/Button.jsx'
import { siteConfig } from '../data/siteConfig.js'

/**
 * Hero — full-bleed, appetite-first.
 * [[PHOTO: signature jerk chicken / oxtail plate, dark & moody, full-bleed]]
 * Drop the shot into /public/images/hero.webp and set HERO_IMAGE below.
 */
const HERO_IMAGE = null // e.g. '/images/hero.webp'

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[92svh] items-center overflow-hidden">
      {/* Background layer */}
      <div className="absolute inset-0 -z-10">
        {HERO_IMAGE ? (
          <img
            src={HERO_IMAGE}
            alt="Signature Jamaican plate at Island Delights, Niagara Falls"
            className="h-full w-full object-cover"
            fetchpriority="high"
          />
        ) : (
          // Branded placeholder background until the real hero shot lands.
          <div className="h-full w-full bg-green-900">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.16]"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(-45deg, #F2B705 0 3px, transparent 3px 28px)',
              }}
            />
            <span className="absolute right-4 top-24 z-10 rounded-md bg-charcoal-950/60 px-3 py-1.5 font-body text-[0.7rem] font-bold uppercase tracking-[0.14em] text-gold-300 sm:right-8">
              [[PHOTO: hero, jerk chicken / oxtail plate]]
            </span>
          </div>
        )}
        <div className="hero-overlay absolute inset-0" />
      </div>

      <div className="container-page w-full pb-20 pt-[calc(var(--header-h)+2rem)]">
        <div className="max-w-2xl">
          <p className="eyebrow text-gold-300">
            Niagara Falls · Jamaican Cuisine
          </p>

          <h1 className="mt-4 text-[clamp(2.75rem,8vw,6rem)] text-cream-50 text-balance">
            Real yaad food.
            <br />
            Right by the{' '}
            <span className="relative whitespace-nowrap text-gold-500">
              Falls
              <svg
                aria-hidden="true"
                viewBox="0 0 200 12"
                className="absolute -bottom-1 left-0 h-2.5 w-full text-gold-500"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 9 C 50 2, 150 2, 198 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-10 max-w-xl text-lg leading-relaxed text-cream-100/90 sm:text-xl">
            Authentic Jamaican flavours like jerk chicken, oxtail and curry
            goat, made fresh daily by true Yaadies in the heart of Niagara
            Falls.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={siteConfig.ordering.uberEats} variant="gold" className="text-lg">
              <ShoppingBag className="h-5 w-5" /> Order on Uber Eats
            </Button>
            <Button to="/menu" variant="outline" className="text-lg">
              <UtensilsCrossed className="h-5 w-5" /> See the menu
            </Button>
          </div>

          {/* Trust chip */}
          <a
            href={siteConfig.trust.restaurantGuru}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-charcoal-950/40 px-4 py-2 text-sm text-cream-50 ring-1 ring-white/15 backdrop-blur transition-colors hover:bg-charcoal-950/60"
          >
            <span className="flex items-center gap-0.5" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-gold-500 text-gold-500" />
              ))}
            </span>
            <span>
              <strong className="font-bold text-gold-300">
                {siteConfig.trust.rating.value}
              </strong>{' '}
              from over {siteConfig.trust.rating.count} reviews · Best in the city 2025
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
