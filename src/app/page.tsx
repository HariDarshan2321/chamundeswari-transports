import fs from 'fs'
import path from 'path'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import CoffeePriceDashboard from '@/components/CoffeePriceDashboard'
import PhotoGallery from '@/components/PhotoGallery'
import QuoteForm from '@/components/QuoteForm'

const services = [
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#6B3A2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 8h1a4 4 0 1 1 0 8h-1"/>
        <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/>
        <line x1="6" x2="6" y1="2" y2="4"/>
        <line x1="10" x2="10" y1="2" y2="4"/>
        <line x1="14" x2="14" y1="2" y2="4"/>
      </svg>
    ),
    title: 'Coffee Bean Transport',
    desc: 'Specialized transport for coffee estates and planters across Coorg and Kodagu.',
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#6B3A2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
      </svg>
    ),
    title: 'Estate Goods Transport',
    desc: 'Reliable movement of plantation produce and supplies throughout the region.',
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#6B3A2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    title: 'Household Shifting',
    desc: 'Safe and efficient home relocation services handled with care.',
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#6B3A2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
        <path d="m3.3 7 8.7 5 8.7-5"/>
        <path d="M12 22V12"/>
      </svg>
    ),
    title: 'Commercial Goods',
    desc: 'Bulk cargo and commercial freight solutions for businesses of all sizes.',
  },
]

export default function Home() {
  return (
    <>
      <Navbar />
      <main>

        {/* ── Hero Section ── */}
        <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero/hero-bg.svg"
            alt="Western Ghats mountains with coffee plantation and transport truck"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          />
          {/* Subtle overlay to ensure text contrast */}
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(10, 25, 15, 0.48)' }} />
          {/* Hero content */}
          <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '0 24px', maxWidth: '800px' }}>
            <p style={{
              fontSize: '11px',
              fontFamily: 'var(--font-inter), system-ui, sans-serif',
              fontWeight: 600,
              letterSpacing: '0.22em',
              color: '#FDF6EC',
              opacity: 0.8,
              textTransform: 'uppercase',
              marginBottom: '20px',
            }}>
              Virajpet · Coorg · Karnataka
            </p>
            <h1 style={{
              fontFamily: 'var(--font-playfair), Georgia, serif',
              fontSize: 'clamp(38px, 7vw, 68px)',
              fontWeight: 700,
              color: '#ffffff',
              lineHeight: 1.15,
              marginBottom: '20px',
              letterSpacing: '-0.01em',
            }}>
              Chamundeswari Transports
            </h1>
            {/* Divider */}
            <div style={{
              width: '60px',
              height: '3px',
              background: '#6B3A2A',
              margin: '0 auto 24px',
              borderRadius: '2px',
            }} />
            <p style={{
              fontFamily: 'var(--font-inter), system-ui, sans-serif',
              fontSize: 'clamp(15px, 2.2vw, 19px)',
              color: '#FDF6EC',
              opacity: 0.9,
              lineHeight: 1.65,
              marginBottom: '40px',
              maxWidth: '580px',
              marginLeft: 'auto',
              marginRight: 'auto',
            }}>
              Trusted goods &amp; coffee bean transportation across Coorg since 2013
            </p>
            {/* CTA Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', justifyContent: 'center', marginBottom: '48px' }}>
              <a
                href="tel:+919945575932"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: '#FDF6EC',
                  color: '#1B4332',
                  fontFamily: 'var(--font-inter), system-ui, sans-serif',
                  fontWeight: 600,
                  fontSize: '15px',
                  padding: '13px 28px',
                  borderRadius: '999px',
                  textDecoration: 'none',
                  transition: 'opacity 0.2s',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1B4332" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12 19.79 19.79 0 0 1 1.08 3.4 2 2 0 0 1 3.05 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16.92z"/>
                </svg>
                Call Now
              </a>
              <a
                href="https://wa.me/919945575932"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: '#25D366',
                  color: '#ffffff',
                  fontFamily: 'var(--font-inter), system-ui, sans-serif',
                  fontWeight: 600,
                  fontSize: '15px',
                  padding: '13px 28px',
                  borderRadius: '999px',
                  textDecoration: 'none',
                  transition: 'opacity 0.2s',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
                </svg>
                WhatsApp
              </a>
              <a
                href="#quote-section"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'transparent',
                  color: '#FDF6EC',
                  fontFamily: 'var(--font-inter), system-ui, sans-serif',
                  fontWeight: 600,
                  fontSize: '15px',
                  padding: '12px 28px',
                  borderRadius: '999px',
                  border: '2px solid rgba(253,246,236,0.7)',
                  textDecoration: 'none',
                  transition: 'background 0.2s, color 0.2s',
                }}
              >
                Get a Quote
              </a>
            </div>
            {/* Star rating */}
            <p style={{
              fontFamily: 'var(--font-inter), system-ui, sans-serif',
              fontSize: '13px',
              color: 'rgba(253,246,236,0.7)',
              letterSpacing: '0.04em',
            }}>
              ⭐ 5.0 &nbsp;·&nbsp; Rated on Google
            </p>
          </div>
        </section>

        {/* ── Services Section ── */}
        <section style={{ background: '#FDF6EC', padding: '80px 24px' }}>
          <h2 style={{
            textAlign: 'center',
            color: '#1B4332',
            fontFamily: 'var(--font-playfair), Georgia, serif',
            fontSize: 'clamp(26px, 4vw, 36px)',
            fontWeight: 700,
            marginBottom: '12px',
          }}>
            What We Transport
          </h2>
          <p style={{
            textAlign: 'center',
            color: '#6B3A2A',
            fontFamily: 'var(--font-inter), system-ui, sans-serif',
            fontSize: '15px',
            marginBottom: '52px',
            letterSpacing: '0.03em',
          }}>
            Serving Coorg&apos;s coffee estates and communities since 2013
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '24px',
            maxWidth: '1080px',
            margin: '0 auto',
          }}>
            {services.map((service) => (
              <div
                key={service.title}
                className="service-card"
                style={{
                  background: '#ffffff',
                  borderRadius: '16px',
                  padding: '32px 24px 28px',
                  boxShadow: '0 2px 16px rgba(27,67,50,0.08)',
                  borderLeft: '4px solid #6B3A2A',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                }}
              >
                {/* Icon circle */}
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  background: '#FDF6EC',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px',
                  flexShrink: 0,
                }}>
                  {service.icon}
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-playfair), Georgia, serif',
                  fontWeight: 700,
                  fontSize: '17px',
                  color: '#1B4332',
                  marginBottom: '10px',
                }}>
                  {service.title}
                </h3>
                <p style={{
                  fontFamily: 'var(--font-inter), system-ui, sans-serif',
                  fontSize: '14px',
                  color: '#4b5563',
                  lineHeight: 1.6,
                }}>
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Coffee Price Dashboard ── */}
        <section style={{ background: '#ffffff', padding: '72px 24px' }}>
          <h2 style={{
            textAlign: 'center',
            color: '#1B4332',
            fontFamily: 'var(--font-playfair), Georgia, serif',
            fontSize: 'clamp(26px, 4vw, 36px)',
            fontWeight: 700,
            marginBottom: '36px',
          }}>
            Coffee Market Prices
          </h2>
          <CoffeePriceDashboard />
          <p style={{ fontSize: '12px', color: '#888', textAlign: 'center', marginTop: '8px' }}>
            Prices are indicative. Updated at build time from Coffee Board of India sources.
          </p>
        </section>

        {/* Photo Gallery — only shown when images exist */}
        {(() => {
          try {
            const galleryDir = path.join(process.cwd(), 'public', 'images', 'gallery')
            const files = fs.readdirSync(galleryDir).filter(f => /\.(jpe?g|png|webp)$/i.test(f))
            if (files.length === 0) return null
          } catch { return null }
          return (
            <section className="py-12 px-4" style={{ background: '#FDF6EC' }}>
              <PhotoGallery />
            </section>
          )
        })()}

        {/* ── Google Map ── */}
        <section style={{ background: '#ffffff', padding: '72px 24px' }}>
          <h2 style={{
            textAlign: 'center',
            color: '#1B4332',
            fontFamily: 'var(--font-playfair), Georgia, serif',
            fontSize: 'clamp(26px, 4vw, 36px)',
            fontWeight: 700,
            marginBottom: '36px',
          }}>
            Find Us in Virajpet
          </h2>
          <div style={{
            maxWidth: '896px',
            margin: '0 auto',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 4px 24px rgba(27,67,50,0.12)',
            aspectRatio: '16/9',
          }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3893.5!2d75.7877!3d12.1700!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba5b3a1a12942fb%3A0xe5319b0ab6fa91be!2sChamundeswari%20transport!5e0!3m2!1sen!2sin!4v1741958400000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Chamundeswari Transports location in Virajpet, Coorg"
            />
          </div>
        </section>

        {/* ── Quote Form ── */}
        <section
          id="quote-section"
          style={{
            padding: '80px 24px',
            background: '#1B4332',
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        >
          <QuoteForm />
        </section>

      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
