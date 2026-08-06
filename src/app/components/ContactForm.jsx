'use client'

import { useState } from 'react'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [status, setStatus] = useState('idle')
  const [fieldErrors, setFieldErrors] = useState({ name: false, phone: false })

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
    if (fieldErrors[name] && value.trim()) {
      setFieldErrors({ ...fieldErrors, [name]: false })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const errors = {
      name: !form.name.trim(),
      phone: !form.phone.trim()
    }

    if (errors.name || errors.phone) {
      setFieldErrors(errors)
      return
    }

    setStatus('loading')

    try {
      const res = await fetch('/api/send-message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })

      if (res.ok) {
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputClass = (field) =>
    `w-full border rounded-lg px-4 py-3 transition outline-none focus:ring-2 focus:ring-[var(--accent)]/30 focus:border-[var(--accent)] ${
      fieldErrors[field] ? 'border-red-500 bg-red-50 placeholder-red-400' : 'border-gray-300'
    }`

  if (status === 'success') {
    return (
      <p className="text-[var(--accent)] font-semibold">
        Thank you — we've received your message and will contact you shortly.
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      {status === 'error' && (
        <p className="text-red-600 text-sm">Something went wrong. Please try calling us directly instead.</p>
      )}

      <div>
        <input name="name" placeholder="Your Name *" value={form.name} onChange={handleChange} className={inputClass('name')} />
        {fieldErrors.name && <p className="text-red-500 text-xs mt-1">Name is required</p>}
      </div>

      <div>
        <input name="phone" type="tel" placeholder="Your Phone Number *" value={form.phone} onChange={handleChange} className={inputClass('phone')} />
        {fieldErrors.phone && <p className="text-red-500 text-xs mt-1">Phone number is required</p>}
      </div>

      <input name="email" type="email" placeholder="Your Email" value={form.email} onChange={handleChange} className={inputClass('email')} />

      <div className="relative">
        <textarea
          name="message"
          placeholder="How can we help?"
          value={form.message}
          onChange={handleChange}
          rows={4}
          className="w-full border border-gray-300 rounded-lg px-4 py-3 transition outline-none focus:ring-2 focus:ring-[var(--accent)]/30 focus:border-[var(--accent)] resize-none"
        />
        <p className="text-xs text-gray-400 mt-1">
          Please avoid sharing sensitive medical details here — a team member will follow up by phone.
        </p>
      </div>

      <button type="submit" disabled={status === 'loading'} className="bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white py-3 rounded-lg font-semibold disabled:opacity-50 transition">
        {status === 'loading' ? 'Sending...' : 'Request Consultation'}
      </button>
    </form>
  )
}