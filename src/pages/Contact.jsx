import { MapPin, Phone, Mail, Facebook } from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import ContactForm from '../components/forms/ContactForm.jsx'
import MapEmbed from '../components/MapEmbed.jsx'
import HoursTable from '../components/HoursTable.jsx'
import Reveal from '../components/Reveal.jsx'
import UberEatsBadge from '../components/UberEatsBadge.jsx'
import { siteConfig } from '../data/siteConfig.js'
import { usePageSeo, useRestaurantSchema } from '../lib/seo.js'

export default function Contact() {
  usePageSeo({
    title: 'Contact & hours',
    path: '/contact',
    description:
      "Island Delights Jamaican Cuisine at 6423 Lundy's Ln, Niagara Falls. Call (905) 356-9617, view hours, get directions, or order online.",
  })
  useRestaurantSchema()

  return (
    <>
      <PageHero
        eyebrow="Hours & contact"
        title="Come see us"
        intro="On Lundy's Lane in Niagara Falls. Dine in, take out, or order for delivery."
      />

      <section className="section-y bg-cream-50">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-green-900 text-gold-500">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-body font-bold text-green-900">Address</p>
                  <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-charcoal-950/80 underline-offset-4 hover:text-green-700 hover:underline">
                    {siteConfig.addressLine}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-green-900 text-gold-500">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-body font-bold text-green-900">Phone</p>
                  <a href={siteConfig.phoneHref} className="text-charcoal-950/80 underline-offset-4 hover:text-green-700 hover:underline">
                    {siteConfig.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-green-900 text-gold-500">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-body font-bold text-green-900">Email</p>
                  <a href={`mailto:${siteConfig.email}`} className="break-all text-charcoal-950/80 underline-offset-4 hover:text-green-700 hover:underline">
                    {siteConfig.email}
                  </a>
                </div>
              </li>
            </ul>

            <div className="mt-8 max-w-sm">
              <p className="mb-3 font-body font-bold text-green-900">Opening hours</p>
              <HoursTable />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <UberEatsBadge />
              {siteConfig.social.facebook && (
                <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Island Delights on Facebook" className="grid h-11 w-11 place-items-center rounded-full bg-green-900 text-cream-50 hover:bg-green-700">
                  <Facebook className="h-5 w-5" />
                </a>
              )}
            </div>
          </Reveal>

          <Reveal>
            <MapEmbed className="h-full min-h-[360px]" />
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-cream-100">
        <div className="container-page max-w-2xl">
          <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] text-green-900">Send us a message</h2>
          <div className="flag-rule mt-5" />
          <p className="mt-5 text-charcoal-950/75">
            Questions, feedback or a likkle hello? Drop us a line and we'll reply soon.
          </p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
