import { UtensilsCrossed, ShoppingBag, Flame, HeartHandshake, Award } from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import PhotoPlaceholder from '../components/PhotoPlaceholder.jsx'
import Button from '../components/Button.jsx'
import Reveal from '../components/Reveal.jsx'
import { siteConfig } from '../data/siteConfig.js'
import { usePageSeo } from '../lib/seo.js'

const VALUES = [
  {
    icon: Flame,
    title: 'Fresh daily',
    text: 'Cooked from scratch every day. Jerk marinated in scotch bonnet and pimento, oxtail braised low and slow.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Traditional recipes',
    text: 'Real yaad recipes carried from Jamaica, seasoned the way they should be. No shortcuts.',
  },
  {
    icon: HeartHandshake,
    title: 'Jamaican hospitality',
    text: 'Warm welcome, generous plates, and a little irie in every visit, for locals and visitors alike.',
  },
]

export default function About() {
  usePageSeo({
    title: 'Our story',
    path: '/about',
    description:
      "Island Delights brings authentic Jamaican cooking to Niagara Falls, cooked by true Yaadies with fresh ingredients and traditional recipes on Lundy's Lane.",
  })

  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="Cooked by true Yaadies"
        intro="Authentic Jamaican cooking brought to the heart of Niagara Falls. Family, spice and soul on every plate."
      />

      <section className="section-y bg-cream-50">
        <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="text-lg leading-relaxed text-charcoal-950/80">
              Island Delights Jamaican Cuisine was founded on{' '}
              <strong className="text-green-900">May 16, 2025</strong>, by owners{' '}
              <strong className="text-green-900">Albert and Beverly Dawkins</strong>,
              with a passion for sharing the rich and vibrant flavours of Jamaica.
              Our mission is simple: to serve authentic Jamaican food made with
              fresh ingredients, traditional recipes, and lots of love.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-charcoal-950/80">
              From our jerk chicken to our oxtail and curry goat, every dish tells
              a story of Jamaica's culture, spirit and warmth. We invite you to
              experience the taste of the islands right here in Niagara Falls. Our
              flavours are, simply,{' '}
              <span className="font-script text-xl text-green-700">irie</span>.
            </p>
          </Reveal>
          <Reveal>
            <div className="overflow-hidden rounded-card shadow-lift ring-1 ring-charcoal-950/10">
              <PhotoPlaceholder
                src="/images/storefront.avif"
                alt="Island Delights Jamaican Cuisine on Lundy's Lane, Niagara Falls"
                label="Island Delights storefront"
                aspect="aspect-[4/5]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-cream-100">
        <div className="container-page">
          <div className="grid gap-6 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 80}>
                <div className="h-full rounded-card bg-white p-6 shadow-card ring-1 ring-charcoal-950/5">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-green-900 text-gold-500">
                    <v.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-xl text-green-900">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-950/70">
                    {v.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Award */}
          <Reveal className="mt-10">
            <a
              href={siteConfig.trust.restaurantGuru}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-card bg-white p-6 shadow-card ring-1 ring-charcoal-950/5 transition-transform hover:-translate-y-1"
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gold-500 text-charcoal-950">
                <Award className="h-7 w-7" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-xl text-green-900">
                  Restaurant Guru award recipient
                </p>
                <p className="text-sm text-charcoal-950/70">
                  Recognised for authentic Jamaican cuisine in Niagara Falls.
                </p>
              </div>
            </a>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-cream-50">
        <div className="container-page flex flex-col items-center gap-4 text-center">
          <h2 className="text-[clamp(1.75rem,4vw,2.5rem)] text-green-900">
            Come taste the difference
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button to="/menu" variant="green">
              <UtensilsCrossed className="h-5 w-5" /> See the menu
            </Button>
            <Button href={siteConfig.ordering.uberEats} variant="gold">
              <ShoppingBag className="h-5 w-5" /> Order online
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
