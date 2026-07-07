import { ArrowRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import TestimonialCard from '../components/TestimonialCard.jsx'
import Reveal from '../components/Reveal.jsx'
import { reviews } from '../data/testimonials.js'
import { siteConfig } from '../data/siteConfig.js'

export default function Testimonials() {
  return (
    <section className="section-y bg-cream-100">
      <div className="container-page">
        <SectionHeading
          eyebrow="Reviews"
          title="Big up from our customers"
          intro={`Rated ${siteConfig.trust.rating.value} from over ${siteConfig.trust.rating.count} reviews. Real love from locals and visitors.`}
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={i} delay={(i % 3) * 80} className="h-full">
              <TestimonialCard {...r} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10">
          <a
            href={siteConfig.trust.googleReviews}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body font-bold text-green-700 underline-offset-4 hover:text-green-500 hover:underline"
          >
            See more reviews on Google <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
