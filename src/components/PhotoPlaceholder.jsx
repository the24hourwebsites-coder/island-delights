import { ImageIcon } from 'lucide-react'

/**
 * PhotoPlaceholder — a tasteful, clearly-marked stand-in for real photography.
 * Renders the actual <img> when `src` is provided; otherwise shows a warm
 * branded placeholder that names exactly which shot the client needs to supply.
 *
 * Every placeholder is intentional and listed in the README / handoff notes.
 */
export default function PhotoPlaceholder({
  src,
  alt = '',
  label,
  aspect = 'aspect-[4/3]',
  className = '',
  imgClassName = '',
  eager = false,
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    )
  }

  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label || alt || 'photo to be supplied'}`}
      className={`relative flex ${aspect} w-full items-center justify-center overflow-hidden bg-green-900 ${className}`}
    >
      {/* Subtle flag-diagonal texture so placeholders still feel on-brand. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(-45deg, #F2B705 0 2px, transparent 2px 22px)',
        }}
      />
      <div className="relative z-10 flex flex-col items-center gap-2 px-4 text-center">
        <ImageIcon className="h-6 w-6 text-gold-300" aria-hidden="true" />
        <span className="font-body text-xs font-bold uppercase tracking-[0.14em] text-gold-300">
          {`[[PHOTO]]`}
        </span>
        <span className="max-w-[22ch] font-body text-sm text-cream-100/90">
          {label || alt}
        </span>
      </div>
    </div>
  )
}
