import { useEffect, useRef, useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import Button from '../components/Button.jsx'
import Reveal from '../components/Reveal.jsx'
import { siteConfig } from '../data/siteConfig.js'

/**
 * GrillVideo — showcases the restaurant's own vertical (9:16) clip of jerk
 * chicken on the grill, framed phone-style on a deep-green band. The video is
 * muted + looped and only plays while it's on screen (saves bandwidth). Under
 * prefers-reduced-motion it doesn't autoplay and shows native controls instead.
 */
export default function GrillVideo() {
  const videoRef = useRef(null)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    if (mq.matches) return // let the visitor press play themselves

    const v = videoRef.current
    if (!v || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) v.play().catch(() => {})
          else v.pause()
        })
      },
      { threshold: 0.35 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <section className="section-y bg-green-900">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Phone-framed vertical video */}
        <Reveal className="order-1 mx-auto w-full max-w-[300px] lg:order-2 sm:max-w-[320px]">
          <div className="overflow-hidden rounded-[26px] bg-charcoal-950 shadow-lift ring-1 ring-white/10">
            <video
              ref={videoRef}
              src="/videos/jerk-grill.mp4"
              className="aspect-[9/16] w-full object-cover"
              muted
              loop
              playsInline
              preload="metadata"
              controls={reduced}
              aria-label="Jerk chicken cooking on the grill at Island Delights"
            />
          </div>
        </Reveal>

        {/* Copy */}
        <Reveal className="order-2 lg:order-1">
          <p className="eyebrow text-gold-300">Fresh off the grill</p>
          <h2 className="mt-3 text-[clamp(2rem,5vw,3.5rem)] text-cream-50">
            Watch the jerk sizzle
          </h2>
          <div className="flag-rule mt-5" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream-100/90">
            Real charcoal, real scotch bonnet, real yaad flavour. This is jerk
            chicken done the proper way, smoky and spiced and cooked fresh every
            day.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={siteConfig.ordering.uberEats} variant="gold">
              <ShoppingBag className="h-5 w-5" /> Order on Uber Eats
            </Button>
            <Button to="/menu" variant="outline">
              See the menu
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
