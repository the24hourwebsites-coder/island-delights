import { DishTags } from './DishCard.jsx'

/**
 * MenuItem — one dish on the menu: name, price, description and tags in a clean
 * card. Photo-free by default (looks intentional and uniform). If a real,
 * standalone dish photo is later added as `photo` on the item in menu.js, it
 * renders as a rounded thumbnail with no other changes needed.
 */
export default function MenuItem({ name, description, price, priceLg, photo, tags = [] }) {
  return (
    <article className="group flex gap-4 rounded-2xl bg-white p-5 shadow-card ring-1 ring-charcoal-950/5 transition-transform duration-300 hover:-translate-y-1 hover:shadow-lift">
      {photo && (
        <img
          src={photo}
          alt={name}
          loading="lazy"
          decoding="async"
          className="h-20 w-20 shrink-0 rounded-xl object-cover sm:h-24 sm:w-24"
        />
      )}

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-[1.35rem] uppercase leading-tight text-green-900">
            {name}
          </h3>

          {priceLg ? (
            <span className="flex shrink-0 flex-col items-end gap-0.5 text-right font-body text-sm font-bold text-charcoal-950/55">
              <span>
                Med{' '}
                <span className="font-display text-lg text-gold-500">{price}</span>
              </span>
              <span>
                Lrg{' '}
                <span className="font-display text-lg text-gold-500">{priceLg}</span>
              </span>
            </span>
          ) : (
            <span className="shrink-0 whitespace-nowrap font-display text-xl text-gold-500">
              {price}
            </span>
          )}
        </div>

        {description && (
          <p className="mt-2 max-w-prose text-sm leading-relaxed text-charcoal-950/70">
            {description}
          </p>
        )}

        {tags.length > 0 && (
          <div className="mt-3">
            <DishTags tags={tags} />
          </div>
        )}
      </div>
    </article>
  )
}
