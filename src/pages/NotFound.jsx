import { Home, UtensilsCrossed } from 'lucide-react'
import Button from '../components/Button.jsx'
import { usePageSeo } from '../lib/seo.js'

export default function NotFound() {
  usePageSeo({
    title: 'Page not found',
    path: '/404',
    description: 'That page could not be found.',
  })

  return (
    <section className="grid min-h-[70vh] place-items-center bg-green-900 px-6 pt-[var(--header-h)] text-center">
      <div>
        <p className="font-display text-[clamp(4rem,18vw,10rem)] leading-none text-gold-500">
          404
        </p>
        <h1 className="mt-2 text-[clamp(1.5rem,5vw,2.5rem)] text-cream-50">
          Lost the scent of the jerk
        </h1>
        <p className="mx-auto mt-3 max-w-md text-cream-100/80">
          This page took a wrong turn on Lundy's Lane. Let's get you back to the
          good food.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button to="/" variant="gold">
            <Home className="h-5 w-5" /> Back home
          </Button>
          <Button to="/menu" variant="outline">
            <UtensilsCrossed className="h-5 w-5" /> See the menu
          </Button>
        </div>
      </div>
    </section>
  )
}
