import { MapPin, Phone, Mail } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import MapEmbed from '../components/MapEmbed.jsx'
import HoursTable from '../components/HoursTable.jsx'
import Button from '../components/Button.jsx'
import UberEatsBadge from '../components/UberEatsBadge.jsx'
import { siteConfig } from '../data/siteConfig.js'

export default function LocationBlock() {
  return (
    <section className="section-y bg-cream-100" id="find-us">
      <div className="container-page grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <SectionHeading
            eyebrow="Visit us"
            title="Find Island Delights"
            intro="Dine in, take out, or order for delivery. We're on Lundy's Lane in Niagara Falls."
          />

          <ul className="mt-8 space-y-5">
            <li className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-green-900 text-gold-500">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-body font-bold text-green-900">Address</p>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-charcoal-950/80 underline-offset-4 hover:text-green-700 hover:underline"
                >
                  {siteConfig.addressLine}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-green-900 text-gold-500">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-body font-bold text-green-900">Call to order</p>
                <a
                  href={siteConfig.phoneHref}
                  className="text-charcoal-950/80 underline-offset-4 hover:text-green-700 hover:underline"
                >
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
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all text-charcoal-950/80 underline-offset-4 hover:text-green-700 hover:underline"
                >
                  {siteConfig.email}
                </a>
              </div>
            </li>
          </ul>

          <div className="mt-8 max-w-sm">
            <p className="mb-3 font-body font-bold text-green-900">Opening hours</p>
            <HoursTable />
          </div>

          <div className="mt-8">
            <p className="eyebrow mb-3 text-green-700">We deliver</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <UberEatsBadge />
              <Button href={siteConfig.phoneHref} variant="outlineDark">
                <Phone className="h-5 w-5" /> Call to order
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:sticky lg:top-28">
          <MapEmbed className="h-full min-h-[420px]" />
        </div>
      </div>
    </section>
  )
}
