import SectionHeading from '../components/SectionHeading.jsx'
import AttractionCard from '../components/AttractionCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { attractions } from '../data/attractions.js'
import { siteConfig } from '../data/siteConfig.js'

/**
 * TourismSection — the competitive "steal" from Spicy Cocina.
 * Proximity-to-attractions: a UX win for hungry tourists and a local-SEO win.
 * Uses the signature flag-cut on both edges since it sits on deep green.
 */
export default function TourismSection() {
  return (
    <section className="flag-cut-both -my-[3.5vw] bg-green-900 py-[calc(3.5vw+4rem)] lg:py-[calc(3.5vw+6rem)]">
      <div className="container-page">
        <SectionHeading
          tone="dark"
          align="center"
          eyebrow="Exploring Niagara?"
          title="Right on Lundy's Lane, minutes from the Falls"
          intro="Fuel up on real Jamaican cooking before or after the sights. We're a short drive from all the big attractions."
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {attractions.map((a, i) => (
            <Reveal key={a.name} delay={(i % 3) * 80}>
              <AttractionCard {...a} />
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-cream-100/70">
          Find us at{' '}
          <a
            href={siteConfig.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-gold-300 underline-offset-4 hover:underline"
          >
            {siteConfig.address.street}, {siteConfig.address.city}
          </a>
          . Drive times are approximate.
        </p>
      </div>
    </section>
  )
}
