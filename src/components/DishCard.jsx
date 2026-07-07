import PhotoPlaceholder from './PhotoPlaceholder.jsx'

// Tag → small badge. 'spicy' 🌶 · 'vegan' 🌱 · 'popular' ⭐
const TAGS = {
  spicy: { label: 'Spicy', emoji: '🌶', className: 'bg-scotch-600/12 text-scotch-600' },
  vegan: { label: 'Vegan on request', emoji: '🌱', className: 'bg-green-500/12 text-green-700' },
  popular: { label: 'Popular', emoji: '⭐', className: 'bg-gold-500/18 text-green-900' },
}

export function DishTags({ tags = [] }) {
  if (!tags.length) return null
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((t) =>
        TAGS[t] ? (
          <span
            key={t}
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.7rem] font-bold ${TAGS[t].className}`}
          >
            <span aria-hidden="true">{TAGS[t].emoji}</span>
            {TAGS[t].label}
          </span>
        ) : null,
      )}
    </div>
  )
}

/**
 * DishCard — photo + name + one-line description + price + tags.
 * Used in the Home "popular plates" grid.
 */
export default function DishCard({ name, description, price, priceLg, image, tags = [] }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-card bg-white shadow-card ring-1 ring-charcoal-950/5 transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-lift">
      <div className="relative overflow-hidden">
        <div className="transition-transform duration-500 group-hover:scale-105">
          <PhotoPlaceholder
            src={image}
            alt={`${name}, Island Delights, Niagara Falls`}
            label={`${name} plate`}
            aspect="aspect-[4/3]"
          />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[clamp(1.15rem,2.5vw,1.5rem)] text-green-900">{name}</h3>
          <span className="flex shrink-0 flex-col items-end pt-1 font-display leading-none text-gold-500">
            <span className="text-lg">{price}</span>
            {priceLg && (
              <span className="mt-0.5 font-body text-xs font-bold text-charcoal-950/50">
                Lrg {priceLg}
              </span>
            )}
          </span>
        </div>
        {description && (
          <p className="text-sm leading-relaxed text-charcoal-950/70">{description}</p>
        )}
        <div className="mt-auto pt-2">
          <DishTags tags={tags} />
        </div>
      </div>
    </article>
  )
}
