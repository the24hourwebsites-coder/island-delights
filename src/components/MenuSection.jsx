import MenuItem from './MenuItem.jsx'

/**
 * MenuSection — one menu category (e.g. "Yaadie's Main Eats") rendered as a
 * two-column grid of dish rows. The id lets the sticky nav jump here.
 */
export default function MenuSection({ id, title, blurb, note, items = [] }) {
  return (
    <section id={id} className="scroll-mt-32 py-10">
      <div className="border-b-2 border-green-900/15 pb-4">
        <h2 className="text-[clamp(1.75rem,4vw,2.75rem)] text-green-900">{title}</h2>
        {blurb && <p className="mt-2 max-w-2xl text-charcoal-950/70">{blurb}</p>}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {items.map((item) => (
          <MenuItem key={item.name} {...item} />
        ))}
      </div>

      {note && (
        <p className="mt-6 rounded-md bg-cream-100 px-4 py-3 text-sm text-charcoal-950/70">
          {note}
        </p>
      )}
    </section>
  )
}
