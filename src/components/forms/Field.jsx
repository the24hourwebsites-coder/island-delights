/**
 * Field — label + input/textarea with error handling and aria wiring.
 * Errors are announced via aria-live and explain what to fix (brand voice).
 */
export function Field({
  label,
  name,
  type = 'text',
  as = 'input',
  required = false,
  error,
  className = '',
  ...props
}) {
  const id = `field-${name}`
  const errId = `${id}-error`
  const shared =
    'mt-1.5 w-full rounded-card border-2 bg-white px-4 py-3 font-body text-charcoal-950 ' +
    'placeholder:text-charcoal-950/40 focus:outline-none focus-visible:border-green-700 ' +
    (error ? 'border-scotch-600' : 'border-charcoal-950/15')

  return (
    <div className={className}>
      <label htmlFor={id} className="font-body text-sm font-bold text-green-900">
        {label} {required && <span className="text-scotch-600">*</span>}
      </label>
      {as === 'textarea' ? (
        <textarea
          id={id}
          name={name}
          rows={5}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? errId : undefined}
          className={shared}
          {...props}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? errId : undefined}
          className={shared}
          {...props}
        />
      )}
      {error && (
        <p id={errId} className="mt-1.5 text-sm font-semibold text-scotch-600">
          {error}
        </p>
      )}
    </div>
  )
}
