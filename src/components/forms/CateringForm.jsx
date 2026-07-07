import { Send } from 'lucide-react'
import { Field } from './Field.jsx'
import Button from '../Button.jsx'
import { useNetlifyForm, isEmail } from './useNetlifyForm.js'
import { SuccessState, ErrorBanner, PhoneFallback } from './FormStates.jsx'

function validate(v) {
  const e = {}
  if (!v.name?.trim()) e.name = 'Please add your name.'
  if (!v.email?.trim()) e.email = 'We need an email to send your quote.'
  else if (!isEmail(v.email)) e.email = 'That email looks off. Mind checking it?'
  if (!v.phone?.trim()) e.phone = 'A phone number helps us sort details fast.'
  if (!v.guests?.trim()) e.guests = 'Roughly how many guests are we feeding?'
  if (!v.message?.trim()) e.message = 'Tell us a little about your event.'
  return e
}

export default function CateringForm() {
  const { status, errors, handleSubmit } = useNetlifyForm('catering', validate)

  if (status === 'success') {
    return (
      <SuccessState title="Big up! Request received 🎉">
        Thanks so much. We will be in touch about your event soon. For anything
        urgent, call us and we will sort you out.
      </SuccessState>
    )
  }

  return (
    <form
      name="catering"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5"
    >
      <input type="hidden" name="form-name" value="catering" />
      <p className="hidden">
        <label>
          Don't fill this out: <input name="bot-field" />
        </label>
      </p>

      {status === 'error' && <ErrorBanner />}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" required error={errors.name} autoComplete="name" />
        <Field
          label="Email"
          name="email"
          type="email"
          required
          error={errors.email}
          autoComplete="email"
        />
        <Field
          label="Phone"
          name="phone"
          type="tel"
          required
          error={errors.phone}
          autoComplete="tel"
        />
        <Field label="Event date" name="event-date" type="date" />
        <Field
          label="Number of guests"
          name="guests"
          type="number"
          min="1"
          required
          error={errors.guests}
          className="sm:col-span-2 sm:max-w-[12rem]"
        />
      </div>
      <Field
        label="Tell us about your event"
        name="message"
        as="textarea"
        required
        error={errors.message}
        placeholder="Occasion, location, any dishes you're dreaming of…"
      />

      <Button type="submit" variant="green" disabled={status === 'submitting'}>
        <Send className="h-4 w-4" />
        {status === 'submitting' ? 'Sending…' : 'Send catering enquiry'}
      </Button>

      <PhoneFallback />
    </form>
  )
}
