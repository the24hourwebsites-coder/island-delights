import { Link } from 'react-router-dom'
import { Facebook, MapPin, Phone, Mail } from 'lucide-react'
import { nav, siteConfig } from '../data/siteConfig.js'
import Logo from './Logo.jsx'
import UberEatsBadge from './UberEatsBadge.jsx'

export default function Footer() {
  const year = new Date().getFullYear()
  const { social } = siteConfig

  return (
    <footer className="flag-cut-top -mt-[3.5vw] bg-green-900 pt-[calc(3.5vw+3rem)] text-cream-100">
      <div className="container-page grid gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo tone="light" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream-100/80">
            Real yaad food, cooked by true Yaadies in the heart of Niagara Falls.
            Simply irie.
          </p>
          <div className="mt-4 flex items-center gap-3">
            {social.facebook && (
              <a
                href={social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Island Delights on Facebook"
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-gold-500 hover:text-charcoal-950"
              >
                <Facebook className="h-5 w-5" />
              </a>
            )}
          </div>
        </div>

        {/* Quick links */}
        <nav aria-label="Footer">
          <h2 className="font-display text-lg text-gold-300">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-cream-100/85 transition-colors hover:text-gold-300"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Find us */}
        <div>
          <h2 className="font-display text-lg text-gold-300">Find us</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 text-cream-100/85 hover:text-gold-300"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.city}, {siteConfig.address.region}{' '}
                  {siteConfig.address.postalCode}
                </span>
              </a>
            </li>
            <li>
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-2 text-cream-100/85 hover:text-gold-300"
              >
                <Phone className="h-4 w-4 shrink-0" />
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 break-all text-cream-100/85 hover:text-gold-300"
              >
                <Mail className="h-4 w-4 shrink-0" />
                {siteConfig.email}
              </a>
            </li>
            <li className="pt-1">
              <UberEatsBadge size="sm" />
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <h2 className="font-display text-lg text-gold-300">Hours</h2>
          <div className="mt-4">
            <HoursCompact />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-center text-xs text-cream-100/60 sm:flex-row sm:text-left">
          <p>© {year} Island Delights Jamaican Cuisine. All rights reserved.</p>
          <p>Made with soul in Niagara Falls 🇯🇲</p>
        </div>
      </div>
    </footer>
  )
}

// Small inline compact hours to keep the footer self-contained.
function HoursCompact() {
  return (
    <table className="w-full text-sm">
      <caption className="sr-only">Opening hours</caption>
      <tbody>
        {siteConfig.hours.map((h) => (
          <tr key={h.day}>
            <th scope="row" className="py-1 pr-3 text-left font-semibold text-cream-50">
              {h.day.slice(0, 3)}
            </th>
            <td className="py-1 text-right text-cream-100/80">
              {h.open ? `${h.open}${h.close ? ` to ${h.close}` : ''}` : 'Closed'}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
