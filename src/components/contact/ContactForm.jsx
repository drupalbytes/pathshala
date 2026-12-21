import React, { useState } from 'react'
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'

const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

export default function ContactForm({ heading, note }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    subject: '',
    message: '',
  })
  const [fieldErrors, setFieldErrors] = useState({ phone: '', email: '' })
  const [status, setStatus] = useState('idle') // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target

    if (name === 'phone') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 10)
      setFormData((prev) => ({ ...prev, phone: digitsOnly }))
      if (fieldErrors.phone) setFieldErrors((prev) => ({ ...prev, phone: '' }))
      return
    }

    if (name === 'email' && fieldErrors.email) {
      setFieldErrors((prev) => ({ ...prev, email: '' }))
    }

    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const validateFields = () => {
    const errors = { phone: '', email: '' }
    let isValid = true

    if (!/^\d{10}$/.test(formData.phone)) {
      errors.phone = 'Please enter a valid 10-digit mobile number.'
      isValid = false
    }

    if (
      formData.email.trim() !== '' &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      errors.email = 'Please enter a valid email address.'
      isValid = false
    }

    setFieldErrors(errors)
    return isValid
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateFields()) return

    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus('error')
      setErrorMsg('Form configuration is missing. Please set VITE_WEB3FORMS_KEY.')
      return
    }

    setStatus('submitting')
    setErrorMsg('')

    const fullPhone = `+91 ${formData.phone}`
    const submittedAt = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'medium',
      timeStyle: 'short',
    })
    const whatsappLink = `https://wa.me/91${formData.phone}?text=${encodeURIComponent(
      `Hello ${formData.fullName}, thank you for contacting Pathshala Prep. Public School. How may we help you?`
    )}`

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: 'Pathshala Contact Portal',
          subject: `📩 New Contact Message | ${formData.subject || 'General Enquiry'} – ${formData.fullName}`,
          ...(formData.email.trim() ? { replyto: formData.email.trim() } : {}),

          '📅 Submitted On (IST)': submittedAt,
          '👤 Full Name': formData.fullName,
          '📞 Phone Number': fullPhone,
          '📧 Email Address': formData.email.trim() || 'Not provided',
          '📌 Subject': formData.subject.trim() || 'General Enquiry',
          '💬 Message': formData.message.trim(),
          '📲 Reply on WhatsApp': whatsappLink,
          '🌐 Source Page': window.location.href,
        }),
      })

      const result = await response.json()

      if (result.success) {
        setStatus('success')
        setFieldErrors({ phone: '', email: '' })
        setFormData({
          fullName: '',
          phone: '',
          email: '',
          subject: '',
          message: '',
        })
      } else {
        setStatus('error')
        setErrorMsg(result.message || 'Could not send message. Please try again.')
      }
    } catch {
      setStatus('error')
      setErrorMsg('Network error. Please check your connection and try again.')
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 sm:p-7 h-full">
      <h2 className="text-lg sm:text-xl font-extrabold text-[#0B1F3A] uppercase mb-5">
        {heading}
      </h2>

      {status === 'success' ? (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
          <h3 className="text-base font-extrabold text-[#0B1F3A]">
            Message Sent!
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Thank you for reaching out. We will get back to you shortly.
          </p>
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="mt-4 text-xs font-bold text-[#E8792A] hover:underline cursor-pointer"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {status === 'error' && (
            <div className="flex items-start gap-2 rounded-lg bg-red-50 border border-red-200 p-3 text-xs text-red-700">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-[#0B1F3A] mb-1.5">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="fullName"
              required
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#E8792A] focus:ring-2 focus:ring-[#E8792A]/15 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1F3A] mb-1.5">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <div
              className={`flex items-center rounded-lg border bg-white overflow-hidden transition-all focus-within:ring-2 ${
                fieldErrors.phone
                  ? 'border-red-400 focus-within:border-red-500 focus-within:ring-red-500/15'
                  : 'border-slate-200 focus-within:border-[#E8792A] focus-within:ring-[#E8792A]/15'
              }`}
            >
              <span className="px-3.5 py-2.5 text-sm font-semibold text-slate-600 bg-slate-50 border-r border-slate-200 select-none shrink-0">
                +91
              </span>
              <input
                type="tel"
                name="phone"
                inputMode="numeric"
                maxLength={10}
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="9876543210"
                className="w-full bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
            </div>
            {fieldErrors.phone && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1F3A] mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                fieldErrors.email
                  ? 'border-red-400 focus-within:border-red-500 focus-within:ring-red-500/15'
                  : 'border-slate-200 focus:border-[#E8792A] focus:ring-[#E8792A]/15'
              }`}
            />
            {fieldErrors.email && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1F3A] mb-1.5">
              Subject
            </label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Select or enter subject"
              className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#E8792A] focus:ring-2 focus:ring-[#E8792A]/15 transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1F3A] mb-1.5">
              Message <span className="text-red-500">*</span>
            </label>
            <textarea
              name="message"
              rows={4}
              required
              value={formData.message}
              onChange={handleChange}
              placeholder="Type your message here..."
              className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#E8792A] focus:ring-2 focus:ring-[#E8792A]/15 transition-all resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#E8792A] hover:bg-[#d3671e] disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold text-sm py-3 rounded-lg shadow-sm hover:shadow-md active:scale-[0.98] transition-all cursor-pointer"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Send Message
              </>
            )}
          </button>

          {note && (
            <p className="text-center text-xs text-slate-500 pt-1">{note}</p>
          )}
        </form>
      )}
    </div>
  )
}