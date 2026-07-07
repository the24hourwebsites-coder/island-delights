/**
 * DishImageCard — renders the client's fully-designed menu card (photo + dish
 * name + price are baked into the image). We add descriptive alt text + an
 * sr-only caption so the name/price are available to screen readers and SEO.
 *
 * `aspect` (e.g. '462 / 756') reserves space to avoid layout shift.
 */
export default function DishImageCard({ name, price, priceLg, description, image, aspect, eager = false }) {
  const priceText = priceLg ? `Medium ${price}, Large ${priceLg}` : price
  return (
    <figure className="group m-0 overflow-hidden rounded-2xl bg-white shadow-card ring-1 ring-charcoal-950/5 transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-lift">
      <img
        src={image}
        alt={`${name}. ${priceText}. ${description || ''}`.trim()}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="block w-full"
        style={{ aspectRatio: aspect }}
      />
      <figcaption className="sr-only">
        {name}, {priceText}
      </figcaption>
    </figure>
  )
}
