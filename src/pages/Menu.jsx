import { ShoppingBag, Phone, Leaf } from 'lucide-react'
import PageHero from '../components/PageHero.jsx'
import MenuCategoryNav from '../components/MenuCategoryNav.jsx'
import MenuSection from '../components/MenuSection.jsx'
import Button from '../components/Button.jsx'
import Reveal from '../components/Reveal.jsx'
import { menu, dietaryNote } from '../data/menu.js'
import { siteConfig } from '../data/siteConfig.js'
import { usePageSeo } from '../lib/seo.js'

export default function Menu() {
  usePageSeo({
    title: 'Menu',
    path: '/menu',
    description:
      "Island Delights menu: jerk chicken, oxtail, curry goat, patties, festival, rice & peas and more on Lundy's Lane, Niagara Falls.",
  })

  return (
    <>
      <PageHero
        eyebrow="Yaadie's kitchen"
        title="Our menu"
        intro="Real Jamaican cooking, made fresh daily. Order on Uber Eats or call us for pickup."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href={siteConfig.ordering.uberEats} variant="gold">
            <ShoppingBag className="h-5 w-5" /> Order on Uber Eats
          </Button>
          <Button href={siteConfig.phoneHref} variant="outline">
            <Phone className="h-5 w-5" /> Call to order
          </Button>
        </div>
      </PageHero>

      <MenuCategoryNav />

      <div className="bg-cream-50">
        <div className="container-page">
          {/* Dietary note */}
          <div className="mt-8 flex items-start gap-3 rounded-card bg-green-500/10 p-4">
            <Leaf className="mt-0.5 h-5 w-5 shrink-0 text-green-700" aria-hidden="true" />
            <p className="text-sm text-charcoal-950/80">{dietaryNote}</p>
          </div>

          {menu.map((section) => (
            <Reveal key={section.id}>
              <MenuSection {...section} />
            </Reveal>
          ))}

          {/* Delivery block */}
          <div className="my-12 rounded-card bg-green-900 p-8 text-center">
            <h2 className="text-[clamp(1.5rem,4vw,2.25rem)] text-cream-50">
              Ready to eat?
            </h2>
            <p className="mx-auto mt-2 max-w-md text-cream-100/85">
              Order for delivery on Uber Eats, or call us to arrange pickup.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Button href={siteConfig.ordering.uberEats} variant="gold">
                <ShoppingBag className="h-5 w-5" /> Order on Uber Eats
              </Button>
              <Button href={siteConfig.phoneHref} variant="outline">
                <Phone className="h-5 w-5" /> {siteConfig.phone}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
