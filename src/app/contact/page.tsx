import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import QuoteForm from '@/components/QuoteForm'

export const metadata: Metadata = {
  title: 'Contact — Chamundeswari Transports | Virajpet Coorg',
  description:
    'Contact Chamundeswari Transports. Call +91 99455 75932 or WhatsApp. Transport services in Virajpet, Coorg, Karnataka.',
}

const PhoneIcon = ({ color = '#FDF6EC' }: { color?: string }) => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.9a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16.92z"/>
  </svg>
)

const WhatsAppIcon = ({ color = '#fff' }: { color?: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill={color} aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
  </svg>
)

const PinIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1B4332" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 10c0 6-8 13-8 13s-8-7-8-13a8 8 0 0 1 16 0Z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
)

const CallIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.9a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16.92z"/>
  </svg>
)

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section
          className="flex flex-col items-center justify-center py-24 px-4 text-center"
          style={{ background: 'linear-gradient(135deg, #1B4332 0%, #2D6A4F 100%)' }}
        >
          <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl">Contact Us</h1>
          <p className="max-w-xl text-lg" style={{ color: '#c8e6c9' }}>
            Reach us by phone or WhatsApp — we&apos;re always ready to help with your transport needs.
          </p>
        </section>

        {/* Contact Cards */}
        <section className="py-16 px-4" style={{ background: '#FDF6EC' }}>
          <div className="mx-auto max-w-3xl">
            <div className="grid gap-6 sm:grid-cols-2">

              {/* Primary — Mahalingam */}
              <div
                className="flex flex-col items-center rounded-2xl border-2 p-8 text-center shadow-sm"
                style={{ background: '#FFFDF8', borderColor: '#1B4332' }}
              >
                <div
                  className="mb-4 flex h-14 w-14 items-center justify-center rounded-full"
                  style={{ background: '#1B4332' }}
                >
                  <PhoneIcon color="#FDF6EC" />
                </div>
                <p className="mb-0.5 text-xs font-semibold uppercase tracking-widest" style={{ color: '#6B3A2A' }}>Primary Contact</p>
                <p className="mb-0.5 text-xl font-bold" style={{ fontFamily: 'var(--font-playfair)', color: '#1B4332' }}>
                  Mahalingam T V
                </p>
                <p className="mb-5 text-lg font-semibold" style={{ color: '#1B4332' }}>
                  +91 99455 75932
                </p>
                <div className="flex flex-col gap-3 w-full">
                  <a
                    href="tel:+919945575932"
                    className="flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
                    style={{ background: '#1B4332', color: '#FDF6EC' }}
                  >
                    <CallIcon />
                    Call Now
                  </a>
                  <a
                    href="https://wa.me/919945575932"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    style={{ background: '#25D366' }}
                  >
                    <WhatsAppIcon color="#fff" />
                    WhatsApp
                  </a>
                </div>
              </div>

              {/* Secondary — Rohith */}
              <div
                className="flex flex-col items-center rounded-2xl border-2 p-8 text-center shadow-sm"
                style={{ background: '#FFFDF8', borderColor: '#6B3A2A' }}
              >
                <div
                  className="mb-4 flex h-14 w-14 items-center justify-center rounded-full"
                  style={{ background: '#6B3A2A' }}
                >
                  <PhoneIcon color="#FDF6EC" />
                </div>
                <p className="mb-0.5 text-xs font-semibold uppercase tracking-widest" style={{ color: '#1B4332' }}>Secondary Contact</p>
                <p className="mb-0.5 text-xl font-bold" style={{ fontFamily: 'var(--font-playfair)', color: '#6B3A2A' }}>
                  Rohith
                </p>
                <p className="mb-5 text-lg font-semibold" style={{ color: '#6B3A2A' }}>
                  +91 97417 16972
                </p>
                <div className="flex flex-col gap-3 w-full">
                  <a
                    href="tel:+919741716972"
                    className="flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
                    style={{ background: '#6B3A2A', color: '#FDF6EC' }}
                  >
                    <CallIcon />
                    Call Now
                  </a>
                  <a
                    href="https://wa.me/919741716972"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                    style={{ background: '#25D366' }}
                  >
                    <WhatsAppIcon color="#fff" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="mt-8 flex items-start gap-4 rounded-xl border-2 p-5" style={{ borderColor: '#1B4332', background: '#FFFDF8' }}>
              <div className="shrink-0 mt-0.5">
                <PinIcon />
              </div>
              <div>
                <p className="font-semibold" style={{ color: '#1B4332' }}>Our Location</p>
                <p className="text-gray-600">Virajpet, Kodagu (Coorg), Karnataka, India</p>
              </div>
            </div>
          </div>
        </section>

        {/* Google Map */}
        <section className="py-12 px-4 bg-white">
          <h2 className="mb-8 text-center text-2xl font-bold" style={{ color: '#1B4332' }}>
            Find Us in Virajpet
          </h2>
          <div className="aspect-video max-w-4xl mx-auto rounded-lg overflow-hidden shadow-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3893.5!2d75.8!3d12.17!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sVirajpet%2C+Karnataka!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Chamundeswari Transports location"
            />
          </div>
        </section>

        {/* Quote Form */}
        <section className="py-12 px-4" style={{ background: '#1B4332' }} id="quote-section">
          <QuoteForm />
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
