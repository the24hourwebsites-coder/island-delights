import Hero from '../sections/Hero.jsx'
import ValueMarquee from '../sections/ValueMarquee.jsx'
import PopularPlates from '../sections/PopularPlates.jsx'
import GrillVideo from '../sections/GrillVideo.jsx'
import StoryTeaser from '../sections/StoryTeaser.jsx'
import TourismSection from '../sections/TourismSection.jsx'
import MenuPreview from '../sections/MenuPreview.jsx'
import Testimonials from '../sections/Testimonials.jsx'
import CateringCTA from '../sections/CateringCTA.jsx'
import LocationBlock from '../sections/LocationBlock.jsx'
import { usePageSeo, useRestaurantSchema } from '../lib/seo.js'

export default function Home() {
  usePageSeo({
    title: '',
    path: '/',
    description:
      "Authentic Jamaican food in Niagara Falls: jerk chicken, oxtail, curry goat and more, cooked by true Yaadies on Lundy's Lane. Order online or call to order.",
  })
  useRestaurantSchema()

  return (
    <>
      <Hero />
      <ValueMarquee />
      <PopularPlates />
      <GrillVideo />
      <StoryTeaser />
      <TourismSection />
      <MenuPreview />
      <Testimonials />
      <CateringCTA />
      <LocationBlock />
    </>
  )
}
