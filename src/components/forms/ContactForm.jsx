import { Send } from 'lucide-react'
import { Field } from './Field.jsx'
import Button from '../Button.jsx'
import { useNetlifyForm, isEmail } from './useNetlifyForm.js'
import { SuccessState, ErrorBanner, PhoneFallback } from './FormStates.jsx'

function validate(v) {
  const e = {}
  if (!v.name?.trim()) e.name = 'Please add your name so we know who we are chatting to.'
  if (!v.email?.trim()) e.email = 'We need an email to reply to you.'
  else if (!isEmail(v.email)) e.email = 'That email looks off. Mind checking it?'
  if (!v.message?.trim()) e.message = 'Let us know what you need a hand with.'
  return e
}

export default function ContactForm() {
  const { status, errors, handleSubmit } = useNetlifyForm('contact', validate)

  if (status === 'success') {
    return (
      <SuccessState title="Give thanks! 🙏">
        We've got your message and will get back to you soon. For anything
        urgent, just give us a call.
      </SuccessState>
    )
  }

  return (
    <form
      name="contact"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5"
    >
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>
          Don't fill this out: <input name="bot-field" />
        </label>
      </p>

      {status === 'error' && <ErrorBanner />}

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
        label="Message"
        name="message"
        as="textarea"
        required
        error={errors.message}
        placeholder="Tell us what you need…"
      />

      <Button type="submit" variant="green" disabled={status === 'submitting'}>
        <Send className="h-4 w-4" />
        {status === 'submitting' ? 'Sending…' : 'Send message'}
      </Button>

      <PhoneFallback />
    </form>
  )
}
