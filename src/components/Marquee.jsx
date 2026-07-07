/**
 * Marquee — accessible auto-scrolling value-prop strip.
 * Pauses on hover/focus; CSS collapses it to a static wrap under
 * prefers-reduced-motion. The track is duplicated for a seamless loop and the
 * duplicate is aria-hidden so screen readers hear the list once.
 */
export default function Marquee({ items = [] }) {
  const Row = ({ hidden }) => (
    <ul
      className="marquee-track m-0 flex list-none items-center gap-8 pr-8"
      aria-hidden={hidden || undefined}
    >
      {items.map((item, i) => (
        <li key={i} className="flex items-center gap-8 whitespace-nowrap">
          <span className="font-display text-lg tracking-wide text-cream-50">
            {item}
          </span>
          <span aria-hidden="true" className="text-gold-500">
            ●
          </span>
        </li>
      ))}
    </ul>
  )

  return (
    <div
      className="marquee group relative flex overflow-hidden border-y-2 border-gold-500/30 bg-green-700 py-4"
      role="marquee"
      aria-label="What we're known for"
    >
      <Row />
      <Row hidden />
      {/* Soft fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-green-700 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-green-700 to-transparent" />
    </div>
  )
}
