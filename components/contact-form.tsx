'use client'

import { useState } from 'react'
import { ArrowRight, Check, LoaderCircle } from 'lucide-react'

export function ContactForm() {
  const [status, setStatus] = useState<'idle'|'loading'|'success'|'error'>('idle')
  const [message, setMessage] = useState('')
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'loading') return
    setStatus('loading'); setMessage('')
    const form = e.currentTarget
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(Object.fromEntries(new FormData(form))) })
      const body = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(body.error || 'Unable to send enquiry')
      setStatus('success'); form.reset(); setMessage('Thank you. Your enquiry has been sent. We will contact you shortly.')
    } catch (error) { setStatus('error'); setMessage(error instanceof Error ? `${error.message}. Call 7387761292 or email us directly.` : 'Unable to send enquiry. Please call 7387761292.') }
  }
  return <form className="contact-form" onSubmit={submit}><div className="form-grid"><label>Full name<input name="name" required placeholder="Your name" /></label><label>Phone number<input name="phone" required pattern="[0-9+() -]{10,}" placeholder="Your phone number" /></label></div><label>Email address<input type="email" name="email" required placeholder="you@example.com" /></label><label>What can we help with?<select name="service" defaultValue="Rooftop solar"><option>Rooftop solar</option><option>Industrial & commercial solar</option><option>Installation & maintenance</option><option>Complete solar EPC</option></select></label><label>Your message<textarea name="message" required rows={5} placeholder="Tell us about your property, location, and monthly bill" /></label><button className="button button-primary" disabled={status === 'loading'}>{status === 'loading' ? <LoaderCircle className="spin" size={17} /> : status === 'success' ? <Check size={17} /> : <ArrowRight size={17} />}{status === 'success' ? 'Enquiry sent' : 'Send enquiry'}</button>{message && <p role="status" className={status === 'error' ? 'form-message error' : 'form-message'}>{message}</p>}</form>
}
