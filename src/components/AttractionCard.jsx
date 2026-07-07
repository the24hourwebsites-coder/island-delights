import { MapPin, Clock } from 'lucide-react'

/**
 * AttractionCard — a Niagara attraction with its drive time from the restaurant.
 * Shows a subtle [[CONFIRM]] cue on drive times that haven't been verified.
 */
export default function AttractionCard({ name, minutes, blurb, confirmed }) {
  return (
    <article className="flex items-start gap-4 rounded-card bg-white p-5 shadow-card ring-1 ring-charcoal-950/5 transition-transform duration-300 hover:-translate-y-1">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-green-900 text-gold-500">
        <MapPin className="h-5 w-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <h3 className="text-[clamp(1.05rem,2vw,1.3rem)] text-green-900">{name}</h3>
        <p className="mt-1 inline-flex items-center gap-1.5 font-body text-sm font-bold text-green-700">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />~{minutes} min drive
          {!confirmed && (
            <span className="font-normal text-scotch-600/80" title="Confirm drive time">
              [[CONFIRM]]
            </span>
          )}
        </p>
        {blurb && <p className="mt-1.5 text-sm text-charcoal-950/70">{blurb}</p>}
      </div>
    </article>
  )
}
