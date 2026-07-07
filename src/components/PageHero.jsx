/**
 * PageHero — compact branded banner for interior pages.
 * Deep-green band with the flag-cut bottom edge and optional eyebrow.
 */
export default function PageHero({ eyebrow, title, intro, children }) {
  return (
    <section className="relative overflow-hidden bg-green-900 pb-[calc(3.5vw+3rem)] pt-[calc(var(--header-h)+3rem)] flag-cut-bottom">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(-45deg, #F2B705 0 3px, transparent 3px 28px)',
        }}
      />
      <div className="container-page relative">
        {eyebrow && <p className="eyebrow text-gold-300">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-[clamp(2.5rem,7vw,4.5rem)] text-cream-50 text-balance">
          {title}
        </h1>
        <div className="flag-rule mt-6" />
        {intro && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-cream-100/90">
            {intro}
          </p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  )
}
