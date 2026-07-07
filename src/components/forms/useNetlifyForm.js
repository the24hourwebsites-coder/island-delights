import { useState } from 'react'
import { siteConfig } from '../../data/siteConfig.js'

// Netlify Forms POST helper. The matching static form lives in index.html so
// Netlify registers it at build time. Locally (no Netlify) the POST 404s — we
// treat that as a dev no-op so the success state is still demoable.
function encode(data) {
  return Object.keys(data)
    .map((k) => encodeURIComponent(k) + '=' + encodeURIComponent(data[k]))
    .join('&')
}

/**
 * useNetlifyForm — shared submit logic + status for the contact/catering forms.
 * @param {string} formName matches the static form-name in index.html
 * @param {(values:object)=>object} validate returns { field: message } errors
 */
export function useNetlifyForm(formName, validate) {
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [errors, setErrors] = useState({})

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const values = Object.fromEntries(new FormData(form).entries())

    // Honeypot: if filled, silently succeed (bot).
    if (values['bot-field']) {
      setStatus('success')
      return
    }

    const found = validate ? validate(values) : {}
    setErrors(found)
    if (Object.keys(found).length) {
      setStatus('idle')
      return
    }

    setStatus('submitting')
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': formName, ...values }),
      })
      // On Netlify this is a 200. In local dev the endpoint doesn't exist.
      if (res.ok || import.meta.env.DEV) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      // Network error — offer the phone fallback.
      setStatus(import.meta.env.DEV ? 'success' : 'error')
      if (import.meta.env.DEV) form.reset()
    }
  }

  return { status, errors, handleSubmit, phone: siteConfig.phone, phoneHref: siteConfig.phoneHref }
}

export function isEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v || '')
}
