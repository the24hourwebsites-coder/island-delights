import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/Reveal.jsx'

// Three real menu sections → bold tiles that jump to the menu anchors.
const CATEGORIES = [
  {
    title: "Yaadie's Main Eats",
    blurb: 'Jerk chicken, oxtail, curry goat & more.',
    to: '/menu#main-eats',
    theme: 'bg-green-900 text-cream-50',
    accent: 'text-gold-300',
  },
  {
    title: 'Side Vibes',
    blurb: 'Rice & peas, plantain, festival & sides.',
    to: '/menu#side-vibes',
    theme: 'bg-gold-500 text-charcoal-950',
    accent: 'text-green-900',
  },
  {
    title: 'Grab-n-Go',
    blurb: 'Patties, coco bread, festival & quick bites.',
    to: '/menu#grab-n-go',
    theme: 'bg-green-700 text-cream-50',
    accent: 'text-gold-300',
  },
]

export default function MenuPreview() {
  return (
    <section className="section-y bg-cream-50">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="The menu"
          title="Find your vibe"
          intro="Three ways to eat with us. Tap through to the full menu."
          className="mx-auto"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CATEGORIES.map((cat, i) => (
            <Reveal key={cat.title} delay={i * 80}>
              <Link
                to={cat.to}
                className={`group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-card p-6 shadow-card transition-transform duration-300 hover:-translate-y-1.5 hover:shadow-lift ${cat.theme}`}
              >
                {/* Flag-diagonal texture accent */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.10]"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(-45deg, currentColor 0 2px, transparent 2px 22px)',
                  }}
                />
                <div className="relative flex items-start justify-between gap-3">
                  <h3 className="max-w-[10ch] text-[clamp(1.5rem,3vw,2rem)] leading-none">
                    {cat.title}
                  </h3>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/15 transition-transform group-hover:rotate-12">
                    <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>
                <p className={`relative mt-6 font-body text-sm ${cat.accent}`}>{cat.blurb}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
