import { Phone, ShoppingBag } from 'lucide-react'
import { siteConfig } from '../data/siteConfig.js'

/**
 * MobileOrderBar — persistent bottom bar on phones so "Order Online" and
 * "Call to order" are reachable from every page. Hidden on lg+.
 */
export default function MobileOrderBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-cream-50/95 backdrop-blur sm:hidden">
      <div className="grid grid-cols-2 gap-2 px-3 py-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))]">
        <a
          href={siteConfig.ordering.uberEats}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-card bg-gold-500 font-body text-sm font-bold text-charcoal-950"
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" /> Order Online
        </a>
        <a
          href={siteConfig.phoneHref}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-card bg-green-700 font-body text-sm font-bold text-cream-50"
        >
          <Phone className="h-4 w-4" aria-hidden="true" /> Call to order
        </a>
      </div>
    </div>
  )
}
