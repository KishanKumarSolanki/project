import { useState } from 'react'
import { Check, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Field } from '../components/common/UIPrimitives'
import { ui } from '../constants/store'

const WHATSAPP_NUMBER = '917830125984'
const SUPPORT_EMAIL = 'doritaagakirti1@gmail.com'

const CONTACT_ITEMS = [
  {
    label: 'WhatsApp & Phone',
    value: '+91 78301 25984',
    hint: 'Fastest response for styling & orders',
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    Icon: Phone,
  },
  {
    label: 'Email Support',
    value: SUPPORT_EMAIL,
    hint: 'For order queries, custom requests & international shipping',
    href: `mailto:${SUPPORT_EMAIL}`,
    Icon: Mail,
  },
  {
    label: 'Studio & Dispatch',
    value: 'Coimbatore, Tamil Nadu · Pan-India & Global',
    hint: 'Mon – Sat, 10:00 AM – 7:00 PM IST',
    Icon: MapPin,
  },
]

function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!formData.name.trim() || !formData.message.trim()) return

    const text = `Hello Dori Taaga!%0AName: ${encodeURIComponent(formData.name.trim())}${
      formData.phone.trim() ? `%0APhone: ${encodeURIComponent(formData.phone.trim())}` : ''
    }${formData.email.trim() ? `%0AEmail: ${encodeURIComponent(formData.email.trim())}` : ''}%0AMessage: ${encodeURIComponent(formData.message.trim())}`

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  return (
    <section className={ui.section}>
      <div className={ui.container}>
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#85642e]">
            <span className="h-2 w-2 rotate-45 bg-[#b88a3e]" aria-hidden="true" />
            We&apos;d Love to Hear From You
          </span>
          <h1
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-[#2c1e19] sm:text-5xl"
          >
            Contact Us
          </h1>
          <p className="mt-3 text-base leading-7 text-[#71645b] sm:text-lg">
            Need help choosing a saree, checking Fall & Pico customization, or tracking an
            international shipment? Reach out anytime.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Contact cards */}
          <div className="space-y-4 lg:col-span-5">
            {CONTACT_ITEMS.map(({ label, value, hint, href, Icon }) => (
              <div key={label} className={`${ui.card} flex items-start gap-4 p-5`}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f6efe0] text-[#85642e]">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#8a7f73]">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="mt-1 block break-words text-base font-semibold text-[#2c1e19] hover:text-[#85642e]"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1 text-base font-semibold text-[#2c1e19]">{value}</p>
                  )}
                  <p className="mt-1 text-xs text-[#71645b]">{hint}</p>
                </div>
              </div>
            ))}

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1fb959]"
            >
              <MessageCircle size={18} />
              Chat directly on WhatsApp
            </a>
          </div>

          {/* Inquiry form */}
          <div className={`${ui.card} ${ui.cardPad} lg:col-span-7 sm:p-8`}>
            <h2 className="font-serif text-2xl font-semibold text-[#2c1e19]">Send us a message</h2>
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#71645b]">
              <Clock size={13} className="text-[#85642e]" /> Usually replies within a few hours
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-[#d7e8dc] bg-[#eaf7f1] p-6 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#247b5c] text-white">
                  <Check size={22} />
                </span>
                <h3 className="mt-3 font-serif text-xl font-semibold text-[#2c1e19]">
                  Message ready on WhatsApp
                </h3>
                <p className="mt-1.5 text-sm text-[#493b32]">
                  Thank you, {formData.name}. Your message has been opened in WhatsApp so our team
                  can assist you right away.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false)
                    setFormData({ name: '', email: '', phone: '', message: '' })
                  }}
                  className={`${ui.btnSecondary} mt-5`}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Your name">
                    <input
                      className={ui.input}
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                    />
                  </Field>
                  <Field label="Phone / WhatsApp">
                    <input
                      className={ui.input}
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                    />
                  </Field>
                </div>
                <Field label="Email address">
                  <input
                    className={ui.input}
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                  />
                </Field>
                <Field label="How can we help?">
                  <textarea
                    className={`${ui.input} min-h-[120px] resize-y`}
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Ask about a saree, preorder dispatch, Fall & Pico, or your order ID…"
                  />
                </Field>
                <button type="submit" className={`${ui.btnPrimary} w-full sm:w-auto sm:px-8`}>
                  <MessageCircle size={17} />
                  Send message via WhatsApp
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactPage
