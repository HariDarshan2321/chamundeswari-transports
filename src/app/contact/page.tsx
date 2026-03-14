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
          <p className="max-w-xl text-lg" style={{ color: '#FDF6EC' }}>
            Reach us by phone or WhatsApp — we&apos;re always ready to help with your transport needs.
          </p>
        </section>

        {/* Contact Cards */}
        <section className="py-16 px-4" style={{ background: '#FDF6EC' }}>
          <div className="mx-auto max-w-3xl">
            <div className="grid gap-6 sm:grid-cols-2">
              {/* Primary */}
              <div
                className="flex flex-col items-center rounded-2xl border-2 p-8 text-center shadow-sm"
                style={{ background: '#FFFDF8', borderColor: '#1B4332' }}
              >
                <div
                  className="mb-4 flex h-14 w-14 items-center justify-center rounded-full text-2xl"
                  style={{ background: '#1B4332' }}
                >
                  📞
                </div>
                <p className="mb-1 text-sm font-medium text-gray-500">Primary</p>
                <p className="mb-6 text-2xl font-bold" style={{ color: '#1B4332' }}>
                  +91 99455 75932
                </p>
                <div className="flex flex-col gap-3 w-full">
                  <a
                    href="tel:+919945575932"
                    className="rounded-full py-2.5 text-sm font-semibold text-center transition-opacity hover:opacity-90"
                    style={{ background: '#1B4332', color: '#FDF6EC' }}
                  >
                    📞 Call Now
                  </a>
                  <a
                    href="https://wa.me/919945575932"
                    className="rounded-full py-2.5 text-sm font-semibold text-center text-white transition-opacity hover:opacity-90"
                    style={{ background: '#25D366' }}
                  >
                    💬 WhatsApp
                  </a>
                </div>
              </div>

              {/* Secondary */}
              <div
                className="flex flex-col items-center rounded-2xl border-2 p-8 text-center shadow-sm"
                style={{ background: '#FFFDF8', borderColor: '#6B3A2A' }}
              >
                <div
                  className="mb-4 flex h-14 w-14 items-center justify-center rounded-full text-2xl"
                  style={{ background: '#6B3A2A' }}
                >
                  📞
                </div>
                <p className="mb-1 text-sm font-medium text-gray-500">Secondary</p>
                <p className="mb-6 text-2xl font-bold" style={{ color: '#6B3A2A' }}>
                  +91 97417 16972
                </p>
                <div className="flex flex-col gap-3 w-full">
                  <a
                    href="tel:+919741716972"
                    className="rounded-full py-2.5 text-sm font-semibold text-center transition-opacity hover:opacity-90"
                    style={{ background: '#6B3A2A', color: '#FDF6EC' }}
                  >
                    📞 Call Now
                  </a>
                  <a
                    href="https://wa.me/919741716972"
                    className="rounded-full py-2.5 text-sm font-semibold text-center text-white transition-opacity hover:opacity-90"
                    style={{ background: '#25D366' }}
                  >
                    💬 WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="mt-8 flex items-start gap-3 rounded-xl border-2 p-5" style={{ borderColor: '#1B4332', background: '#FFFDF8' }}>
              <span className="text-2xl shrink-0">📍</span>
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
