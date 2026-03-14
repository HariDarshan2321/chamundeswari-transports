'use client'

import { useState, FormEvent } from 'react'

interface FormData {
  name: string
  phone: string
  from: string
  to: string
  goodsType: string
  weightQty: string
  message: string
}

const GOODS_OPTIONS = [
  'Coffee Beans',
  'Agricultural Produce',
  'Household Goods',
  'Commercial Goods',
  'Other',
]

const inputClass =
  'w-full rounded-md px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-opacity-50'
const inputStyle = {
  border: '1.5px solid #6B3A2A',
  background: '#FDF6EC',
  focusRingColor: '#1B4332',
}
const labelStyle = { color: '#1B4332' }

export default function QuoteForm() {
  const [form, setForm] = useState<FormData>({
    name: '',
    phone: '',
    from: '',
    to: '',
    goodsType: 'Coffee Beans',
    weightQty: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()

    const lines = [
      `*Quote Request — Chamundeswari Transports*`,
      ``,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `From: ${form.from}`,
      `To: ${form.to}`,
      `Type of Goods: ${form.goodsType}`,
      form.weightQty ? `Weight/Quantity: ${form.weightQty}` : null,
      form.message ? `Message: ${form.message}` : null,
    ]
      .filter(Boolean)
      .join('\n')

    const encoded = encodeURIComponent(lines)
    window.open(`https://wa.me/919945575932?text=${encoded}`, '_blank')
    setSubmitted(true)
  }

  return (
    <section id="quote" className="py-16 px-4" style={{ background: '#FDF6EC' }}>
      <div className="max-w-2xl mx-auto">
        <h2
          className="text-3xl font-bold mb-8 text-center"
          style={{ color: '#1B4332' }}
        >
          Get a Free Quote
        </h2>

        {submitted && (
          <div
            className="mb-6 rounded-lg px-4 py-3 text-sm font-medium"
            style={{ background: '#d1fae5', color: '#1B4332' }}
          >
            WhatsApp opened! We&apos;ll get back to you shortly.
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold mb-1" style={labelStyle}>
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Your full name"
              className={inputClass}
              style={inputStyle}
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold mb-1" style={labelStyle}>
              Phone <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
              placeholder="+91 98765 43210"
              className={inputClass}
              style={inputStyle}
            />
          </div>

          {/* From / To */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1" style={labelStyle}>
                From <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="from"
                value={form.from}
                onChange={handleChange}
                required
                placeholder="Origin city / village"
                className={inputClass}
                style={inputStyle}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1" style={labelStyle}>
                To <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="to"
                value={form.to}
                onChange={handleChange}
                required
                placeholder="Destination city / village"
                className={inputClass}
                style={inputStyle}
              />
            </div>
          </div>

          {/* Type of Goods */}
          <div>
            <label className="block text-sm font-semibold mb-1" style={labelStyle}>
              Type of Goods <span className="text-red-500">*</span>
            </label>
            <select
              name="goodsType"
              value={form.goodsType}
              onChange={handleChange}
              required
              className={inputClass}
              style={inputStyle}
            >
              {GOODS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Weight / Quantity */}
          <div>
            <label className="block text-sm font-semibold mb-1" style={labelStyle}>
              Weight / Quantity
            </label>
            <input
              type="text"
              name="weightQty"
              value={form.weightQty}
              onChange={handleChange}
              placeholder="e.g. 2 tonnes, 50 bags"
              className={inputClass}
              style={inputStyle}
            />
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-semibold mb-1" style={labelStyle}>
              Additional Message
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              rows={4}
              placeholder="Any special requirements, pickup date, etc."
              className={inputClass}
              style={inputStyle}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full py-3 rounded-lg font-bold text-white text-base transition-opacity hover:opacity-90 active:opacity-80"
            style={{ background: '#1B4332' }}
          >
            Request Quote via WhatsApp
          </button>
        </form>
      </div>
    </section>
  )
}
