import { ArrowRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import MenuItem from '../components/MenuItem.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import { popularPlates } from '../data/menu.js'

export default function PopularPlates() {
  return (
    <section className="section-y bg-cream-50" id="popular">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Signature dishes"
            title="The plates people come back for"
            intro="Slow-braised, flame-grilled, seasoned to the bone. Here's where to start."
          />
          <Button to="/menu" variant="link" className="hidden shrink-0 md:inline-flex">
            See the full menu <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popularPlates.map((plate, i) => (
            <Reveal key={plate.name} delay={(i % 3) * 80} className="h-full">
              <MenuItem {...plate} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center md:hidden">
          <Button to="/menu" variant="green">
            See the full menu <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
