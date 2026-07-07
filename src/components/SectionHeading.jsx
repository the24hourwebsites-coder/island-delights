/**
 * SectionHeading — eyebrow + H2 + optional intro, with the signature flag-rule.
 * tone: 'light' (on cream/white) | 'dark' (on green/charcoal)
 */
export default function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = 'light',
  align = 'left',
  as: Heading = 'h2',
  className = '',
}) {
  const dark = tone === 'dark'
  const centered = align === 'center'
  return (
    <div
      className={`${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <p
          className={`eyebrow mb-3 ${dark ? 'text-gold-300' : 'text-green-700'}`}
        >
          {eyebrow}
        </p>
      )}
      <Heading
        className={`text-[clamp(2rem,5vw,3.5rem)] ${dark ? 'text-cream-50' : 'text-green-900'}`}
      >
        {title}
      </Heading>
      <div className={`flag-rule mt-5 ${centered ? 'mx-auto' : ''}`} />
      {intro && (
        <p
          className={`mt-5 text-lg leading-relaxed text-pretty ${dark ? 'text-cream-100/90' : 'text-charcoal-950/80'}`}
        >
          {intro}
        </p>
      )}
    </div>
  )
}
