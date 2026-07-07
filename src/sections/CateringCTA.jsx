import { ArrowRight, PartyPopper } from 'lucide-react'
import Button from '../components/Button.jsx'
import Reveal from '../components/Reveal.jsx'

export default function CateringCTA() {
  return (
    <section className="section-y bg-cream-50">
      <div className="container-page">
        <Reveal className="relative overflow-hidden rounded-[24px] bg-green-700 px-6 py-12 shadow-lift sm:px-12 sm:py-16">
          {/* Flag-diagonal texture accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(-45deg, #F2B705 0 3px, transparent 3px 26px)',
            }}
          />
          <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-3 py-1 font-body text-xs font-bold uppercase tracking-[0.12em] text-charcoal-950">
                <PartyPopper className="h-4 w-4" aria-hidden="true" /> Catering
              </span>
              <h2 className="mt-4 text-[clamp(2rem,5vw,3.25rem)] text-cream-50">
                Feeding a crew? We cater.
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-cream-100/90">
                Parties, offices and gatherings. Bring the yaad to your event
                with big trays of jerk chicken, oxtail, rice & peas and more.
              </p>
            </div>
            <div className="shrink-0">
              <Button to="/catering" variant="gold" className="text-lg">
                Enquire about catering <ArrowRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
