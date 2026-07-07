import { Star } from 'lucide-react'

/**
 * TestimonialCard — star rating, quote, attribution. Text only, no avatar.
 */
export default function TestimonialCard({ quote, name, source, rating = 5 }) {
  return (
    <figure className="flex h-full flex-col rounded-card bg-white p-6 shadow-card ring-1 ring-charcoal-950/5">
      <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${i < rating ? 'fill-gold-500 text-gold-500' : 'text-charcoal-950/20'}`}
            aria-hidden="true"
          />
        ))}
      </div>
      <blockquote className="mt-4 flex-1 text-[1.05rem] leading-relaxed text-charcoal-950/85">
        “{quote}”
      </blockquote>
      <figcaption className="mt-5 border-t border-charcoal-950/10 pt-4 leading-tight">
        <span className="block font-body font-bold text-green-900">{name}</span>
        {source && (
          <span className="mt-0.5 block text-xs text-charcoal-950/60">via {source}</span>
        )}
      </figcaption>
    </figure>
  )
}
