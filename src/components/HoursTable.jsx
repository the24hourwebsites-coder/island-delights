import { siteConfig } from '../data/siteConfig.js'

/**
 * HoursTable — renders the weekly hours from siteConfig.
 * Shows a clear "confirm" note while siteConfig.hoursConfirmed is false.
 * tone: 'light' | 'dark' · compact: tighter type for the footer.
 */
export default function HoursTable({ tone = 'light', compact = false }) {
  const dark = tone === 'dark'
  const rowText = dark ? 'text-cream-100/90' : 'text-charcoal-950/80'
  const dayText = dark ? 'text-cream-50' : 'text-green-900'

  return (
    <div>
      <table className={`w-full ${compact ? 'text-sm' : 'text-base'}`}>
        <caption className="sr-only">Weekly opening hours</caption>
        <tbody>
          {siteConfig.hours.map((h) => (
            <tr key={h.day} className="border-b border-current/10 last:border-0">
              <th
                scope="row"
                className={`py-1.5 pr-4 text-left font-semibold ${dayText}`}
              >
                {h.day}
              </th>
              <td className={`py-1.5 text-right tabular-nums ${rowText}`}>
                {h.open ? (
                  <>
                    {h.open}
                    {h.close ? ` to ${h.close}` : ''}
                  </>
                ) : (
                  <span className="opacity-60">Closed</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {!siteConfig.hoursConfirmed && (
        <p
          className={`mt-3 rounded-md px-3 py-2 text-xs font-semibold ${
            dark ? 'bg-gold-500/15 text-gold-300' : 'bg-scotch-600/10 text-scotch-600'
          }`}
        >
          [[CONFIRM]] Exact weekly hours needed before launch.
        </p>
      )}
    </div>
  )
}
