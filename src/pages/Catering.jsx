import { Users, Building2, PartyPopper, Phone, Mail } from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import Button from '../components/Button.jsx'
import Reveal from '../components/Reveal.jsx'
import { siteConfig } from '../data/siteConfig.js'
import { usePageSeo } from '../lib/seo.js'

const OFFERINGS = [
  { icon: PartyPopper, title: 'Parties & celebrations', text: 'Birthdays, weddings and family gatherings, with big trays of the good stuff.' },
  { icon: Building2, title: 'Offices & corporate', text: 'Lunch drops and catered meetings that will have the whole office talking.' },
  { icon: Users, title: 'Any size crew', text: 'From a small get-together to a big lime, we scale the yaad to your event.' },
]

export default function Catering() {
  usePageSeo({
    title: 'Catering',
    path: '/catering',
    description:
      'Jamaican catering in Niagara Falls: jerk chicken, oxtail, curry goat, rice & peas and more for parties, offices and events. Call Island Delights to arrange.',
  })

  return (
    <>
      <PageHero
        eyebrow="Catering & large orders"
        title="Bring the yaad to your event"
        intro="Real Jamaican food for parties, offices and gatherings across Niagara. Give us a call and we'll sort out the rest."
      />

      <section className="section-y bg-cream-50">
        <div className="container-page">
          <div className="grid gap-6 md:grid-cols-3">
            {OFFERINGS.map((o, i) => (
              <Reveal key={o.title} delay={i * 80}>
                <div className="h-full rounded-card bg-white p-6 shadow-card ring-1 ring-charcoal-950/5">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-green-900 text-gold-500">
                    <o.icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-xl text-green-900">{o.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-950/70">{o.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Call to arrange catering */}
          <Reveal className="mt-10">
            <div className="relative overflow-hidden rounded-[24px] bg-green-900 px-6 py-12 text-center shadow-lift sm:px-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.10]"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(-45deg, #F2B705 0 3px, transparent 3px 26px)',
                }}
              />
              <div className="relative">
                <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] text-cream-50">
                  Feeding a group? Give us a call.
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-cream-100/85">
                  Tell us your date, how many you're feeding and what you're
                  after, and we'll put the trays together. It's easiest to sort
                  over the phone.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Button href={siteConfig.phoneHref} variant="gold" className="text-lg">
                    <Phone className="h-5 w-5" /> Call {siteConfig.phone}
                  </Button>
                  <Button href={`mailto:${siteConfig.email}`} variant="outline">
                    <Mail className="h-5 w-5" /> Email us
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
