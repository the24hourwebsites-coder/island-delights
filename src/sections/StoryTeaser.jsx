import { ArrowRight } from 'lucide-react'
import Button from '../components/Button.jsx'
import PhotoPlaceholder from '../components/PhotoPlaceholder.jsx'
import Reveal from '../components/Reveal.jsx'

export default function StoryTeaser() {
  return (
    <section className="section-y bg-cream-100">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <p className="eyebrow text-green-700">Our story</p>
          <h2 className="mt-3 text-[clamp(2rem,5vw,3.5rem)] text-green-900">
            Cooked by true{' '}
            <span className="font-script text-[1.15em] normal-case text-scotch-600">
              Yaadies
            </span>
          </h2>
          <div className="flag-rule mt-5" />
          <p className="mt-6 text-lg leading-relaxed text-charcoal-950/80">
            Founded in 2025 by Albert and Beverly Dawkins, Island Delights brings
            the real taste of Jamaica to Lundy's Lane. Recipes carried from yaad,
            cooked fresh every day with scotch bonnet, pimento and plenty of soul.
            No shortcuts, no fuss. Just proper Caribbean cooking made to make you
            feel at home.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-charcoal-950/80">
            From breakfast through to oxtail, curry goat and our famous
            Bar-B-Fried Chicken, every plate is seasoned the way it should be.
            Our flavours are, simply,{' '}
            <span className="font-script text-xl text-green-700">irie</span>.
          </p>
          <div className="mt-8">
            <Button to="/about" variant="outlineDark">
              Read our story <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2">
          <div className="overflow-hidden rounded-card shadow-lift ring-1 ring-charcoal-950/10">
            <PhotoPlaceholder
              src="/images/storefront.avif"
              alt="Island Delights Jamaican Cuisine storefront on Lundy's Lane, Niagara Falls"
              label="Island Delights storefront"
              aspect="aspect-[4/5]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
