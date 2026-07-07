import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Menu as MenuIcon, X, Phone } from 'lucide-react'
import { nav, siteConfig } from '../data/siteConfig.js'
import Logo from './Logo.jsx'
import Button from './Button.jsx'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  // On the home page the header sits transparent over the hero until scroll.
  const overHero = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the drawer on route change + lock body scroll while open.
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const solid = scrolled || !overHero
  const tone = solid ? 'dark' : 'light'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid
          ? 'border-b border-charcoal-950/10 bg-cream-50/95 backdrop-blur'
          : 'bg-gradient-to-b from-black/40 to-transparent'
      }`}
      style={{ minHeight: 'var(--header-h)' }}
    >
      <div className="container-page flex h-[var(--header-h)] items-center justify-between gap-4">
        <Logo tone={tone} />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 font-body text-sm font-semibold transition-colors ${
                  solid
                    ? isActive
                      ? 'text-green-700'
                      : 'text-charcoal-950/80 hover:text-green-700'
                    : isActive
                      ? 'text-gold-300'
                      : 'text-cream-50 hover:text-gold-300'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={siteConfig.phoneHref}
            className={`hidden items-center gap-2 rounded-md px-3 py-2 font-body text-sm font-semibold sm:inline-flex ${
              solid ? 'text-green-700 hover:text-green-500' : 'text-cream-50 hover:text-gold-300'
            }`}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="hidden xl:inline">{siteConfig.phone}</span>
          </a>

          <Button
            href={siteConfig.ordering.uberEats}
            variant="gold"
            className="hidden px-4 py-2.5 text-sm sm:inline-flex"
          >
            Order Online
          </Button>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`grid h-11 w-11 place-items-center rounded-md lg:hidden ${
              solid ? 'text-green-900' : 'text-cream-50'
            }`}
          >
            {open ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div
          className={`fixed inset-0 top-[var(--header-h)] bg-charcoal-950/50 transition-opacity ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setOpen(false)}
        />
        <nav
          aria-label="Mobile"
          className={`fixed inset-x-0 top-[var(--header-h)] origin-top border-b border-charcoal-950/10 bg-cream-50 shadow-lift transition-all duration-300 ${
            open ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0'
          }`}
        >
          <div className="container-page flex flex-col gap-1 py-4">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-md px-3 py-3 font-body text-lg font-semibold ${
                    isActive ? 'bg-green-900/5 text-green-700' : 'text-charcoal-950'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <Button href={siteConfig.ordering.uberEats} variant="gold">
                Order on Uber Eats
              </Button>
              <Button href={siteConfig.phoneHref} variant="outlineDark">
                <Phone className="h-4 w-4" /> Call to order
              </Button>
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}
