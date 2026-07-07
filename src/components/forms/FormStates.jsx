import { CheckCircle2, AlertTriangle, Phone } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig.js'

export function SuccessState({ title, children }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-card border-2 border-green-500 bg-green-500/10 p-6"
    >
      <div className="flex items-start gap-3">
        <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-green-700" aria-hidden="true" />
        <div>
          <h3 className="font-display text-xl text-green-900">{title}</h3>
          <p className="mt-1 text-charcoal-950/80">{children}</p>
        </div>
      </div>
    </div>
  )
}

export function ErrorBanner() {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-card border-2 border-scotch-600 bg-scotch-600/10 p-4"
    >
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-scotch-600" aria-hidden="true" />
      <p className="text-sm text-charcoal-950/85">
        Sorry, we couldn't send that just now. Please try again, or reach us
        directly at{' '}
        <a href={siteConfig.phoneHref} className="font-bold text-scotch-600 underline">
          {siteConfig.phone}
        </a>
        .
      </p>
    </div>
  )
}

export function PhoneFallback() {
  return (
    <p className="mt-4 flex items-center gap-2 text-sm text-charcoal-950/70">
      <Phone className="h-4 w-4" aria-hidden="true" />
      Prefer to talk? Call us at{' '}
      <a href={siteConfig.phoneHref} className="font-bold text-green-700 underline">
        {siteConfig.phone}
      </a>
    </p>
  )
}
