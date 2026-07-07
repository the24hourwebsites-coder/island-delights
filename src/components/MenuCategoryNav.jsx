import { useEffect, useState } from 'react'
import { menu } from '../data/menu.js'

/**
 * MenuCategoryNav — sticky chips that jump to each menu section and highlight
 * the one in view. Scrolls horizontally on mobile.
 */
export default function MenuCategoryNav() {
  const [active, setActive] = useState(menu[0]?.id)

  useEffect(() => {
    const sections = menu
      .map((s) => document.getElementById(s.id))
      .filter(Boolean)
    if (!sections.length) return

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  return (
    <div className="sticky top-[var(--header-h)] z-30 border-b border-charcoal-950/10 bg-cream-50/95 backdrop-blur">
      <nav
        aria-label="Menu categories"
        className="container-page flex gap-2 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {menu.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-current={active === s.id ? 'true' : undefined}
            className={`whitespace-nowrap rounded-full border-2 px-4 py-2 font-body text-sm font-bold transition-colors ${
              active === s.id
                ? 'border-green-700 bg-green-700 text-cream-50'
                : 'border-charcoal-950/15 text-charcoal-950/70 hover:border-green-700 hover:text-green-700'
            }`}
          >
            {s.title}
          </a>
        ))}
      </nav>
    </div>
  )
}
