import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export const metadata: Metadata = {
  title: 'Our Services — Chamundeswari Transports | Virajpet Coorg',
  description:
    'Transport services in Coorg: coffee bean transport, estate goods, household shifting, commercial freight. Call +91 99455 75932.',
}

const services = [
  {
    icon: (
      <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#FDF6EC', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6B3A2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/>
        </svg>
      </div>
    ),
    title: 'Coffee Bean Transport',
    tagline: 'For coffee estates and planters across Coorg',
    details: [
      'Specialized handling of green and roasted coffee beans',
      'Temperature-aware transport to preserve bean quality',
      'Experienced drivers familiar with plantation routes',
      'Serving estates across the Kodagu district',
    ],
  },
  {
    icon: (
      <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#FDF6EC', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6B3A2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
        </svg>
      </div>
    ),
    title: 'Estate Goods Transport',
    tagline: 'Reliable logistics for plantation operations',
    details: [
      'Agricultural produce — pepper, cardamom, and more',
      'Fertilizers, pesticides, and farming equipment',
      'Reliable scheduling aligned with harvest seasons',
      'Flexible loading and delivery options',
    ],
  },
  {
    icon: (
      <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#FDF6EC', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6B3A2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
        </svg>
      </div>
    ),
    title: 'Household Shifting',
    tagline: 'Safe and efficient home relocation services',
    details: [
      'Local moves within Coorg and outstation relocations',
      'Careful packing and loading assistance available',
      'Furniture and fragile item handling',
      'Transparent pricing with no hidden charges',
    ],
  },
  {
    icon: (
      <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#FDF6EC', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6B3A2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>
        </svg>
      </div>
    ),
    title: 'Commercial Goods Transport',
    tagline: 'Bulk freight and B2B logistics solutions',
    details: [
      'Bulk cargo and large-volume commercial freight',
      'Regular scheduled runs to Mysore, Bangalore, and beyond',
      'B2B freight partnerships for consistent volumes',
      'Tracking and communication throughout delivery',
    ],
  },
]

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Page Hero */}
        <section style={{ position: 'relative', padding: '120px 24px 80px', textAlign: 'center', overflow: 'hidden' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero/hero-bg.svg"
            alt="Western Ghats mountains with coffee plantation and transport truck"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(10, 25, 15, 0.80)' }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
              Our Transport Services
            </h1>
            <p className="max-w-2xl mx-auto text-lg" style={{ color: '#FDF6EC' }}>
              From coffee estates in the hills to destinations across Karnataka — we move what matters.
            </p>
          </div>
        </section>

        {/* Services Cards */}
        <section className="py-16 px-4" style={{ background: '#FDF6EC' }}>
          <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2">
            {services.map((service) => (
              <div
                key={service.title}
                className="rounded-2xl border-2 p-8 shadow-sm"
                style={{ background: '#FFFDF8', borderColor: '#6B3A2A' }}
              >
                {service.icon}
                <h2 className="mb-1 text-2xl font-bold" style={{ color: '#1B4332' }}>
                  {service.title}
                </h2>
                <p className="mb-5 text-sm font-medium" style={{ color: '#6B3A2A' }}>
                  {service.tagline}
                </p>
                <ul className="mb-6 space-y-2">
                  {service.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2 text-gray-700">
                      <span className="mt-0.5 shrink-0 text-[#1B4332]">✓</span>
                      <span className="text-sm">{detail}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="/contact"
                  className="inline-block rounded-full px-6 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  style={{ background: '#1B4332' }}
                >
                  Contact Us
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section
          className="py-16 px-4 text-center"
          style={{ background: '#1B4332' }}
        >
          <h2 className="mb-3 text-3xl font-bold text-white">Ready to Ship?</h2>
          <p className="mb-8 text-lg" style={{ color: '#FDF6EC' }}>
            Call us or WhatsApp to discuss your transport needs.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="flex flex-col items-center gap-3 rounded-2xl p-6" style={{ background: 'rgba(255,255,255,0.08)' }}>
              <span className="text-sm font-medium" style={{ color: '#FDF6EC' }}>Primary</span>
              <span className="text-xl font-bold text-white">+91 99455 75932</span>
              <div className="flex gap-3">
                <a
                  href="tel:+919945575932"
                  className="rounded-full px-5 py-2 text-sm font-semibold transition-opacity hover:opacity-90"
                  style={{ background: '#FDF6EC', color: '#1B4332' }}
                >
                  Call
                </a>
                <a
                  href="https://wa.me/919945575932"
                  className="rounded-full px-5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  style={{ background: '#25D366' }}
                >
                  WhatsApp
                </a>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3 rounded-2xl p-6" style={{ background: 'rgba(255,255,255,0.08)' }}>
              <span className="text-sm font-medium" style={{ color: '#FDF6EC' }}>Secondary</span>
              <span className="text-xl font-bold text-white">+91 97417 16972</span>
              <div className="flex gap-3">
                <a
                  href="tel:+919741716972"
                  className="rounded-full px-5 py-2 text-sm font-semibold transition-opacity hover:opacity-90"
                  style={{ background: '#FDF6EC', color: '#1B4332' }}
                >
                  Call
                </a>
                <a
                  href="https://wa.me/919741716972"
                  className="rounded-full px-5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  style={{ background: '#25D366' }}
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
