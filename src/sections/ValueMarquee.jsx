// Value props that slide across the green band.
const ITEMS = [
  'Jerk Chicken',
  'Oxtail',
  'Curry Goat',
  'Bar-B-Fried Chicken',
  'Festival',
  'Rice & Peas',
  'Made Fresh Daily',
  'Cooked by True Yaadies',
  '⭐ Restaurant Guru',
]

/**
 * ValueMarquee — a continuously sliding carousel. The items scroll horizontally
 * across the green band (left → right), looping seamlessly. Pauses on
 * hover/focus; under reduced-motion it wraps to a static, readable row. The
 * visible track is duplicated for the seamless loop and hidden from screen
 * readers, which instead read the single sr-only list.
 */
export default function ValueMarquee() {
  // Rendered twice so the loop is seamless (see value-slide keyframes in CSS).
  const strip = [...ITEMS, ...ITEMS]

  return (
    <div
      className="value-marquee group relative flex overflow-hidden border-y-2 border-gold-500/30 bg-green-700 py-4"
      aria-label="What we're known for"
    >
      <ul
        aria-hidden="true"
        className="value-track m-0 flex list-none items-center gap-8 pr-8"
      >
        {strip.map((item, i) => (
          <li key={i} className="flex items-center gap-8 whitespace-nowrap">
            <span className="font-display text-lg tracking-wide text-cream-50">
              {item}
            </span>
            <span className="text-gold-500">●</span>
          </li>
        ))}
      </ul>

      {/* Accessible list (not animated) */}
      <ul className="sr-only">
        {ITEMS.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {/* Soft fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-green-700 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-green-700 to-transparent" />
    </div>
  )
}
