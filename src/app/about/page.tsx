import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

export const metadata: Metadata = {
  title: 'About Us — Chamundeswari Transports | Virajpet Coorg',
  description:
    'Learn about Chamundeswari Transports — rooted in Virajpet, Coorg. Serving coffee estates and goods transport in Kodagu since our founding.',
}

const whyChooseUs = [
  {
    title: 'Local Expertise',
    desc: 'Deep knowledge of Kodagu terrain, roads, and routes built over years of operation.',
    icon: (
      <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#FDF6EC', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B3A2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/>
          <line x1="9" x2="9" y1="3" y2="18"/>
          <line x1="15" x2="15" y1="6" y2="21"/>
        </svg>
      </div>
    ),
  },
  {
    title: 'Reliable Fleet',
    desc: 'Well-maintained vehicles ready to handle everything from small loads to bulk cargo.',
    icon: (
      <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#FDF6EC', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B3A2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3"/><rect x="9" y="11" width="14" height="10" rx="2"/><circle cx="12" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
        </svg>
      </div>
    ),
  },
  {
    title: 'Fair Pricing',
    desc: 'Transparent, competitive rates with no hidden charges — always.',
    icon: (
      <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#FDF6EC', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B3A2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
        </svg>
      </div>
    ),
  },
  {
    title: 'Seasonal Availability',
    desc: 'Flexible scheduling to meet peak harvest and planting season demands.',
    icon: (
      <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#FDF6EC', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6B3A2A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>
        </svg>
      </div>
    ),
  },
]

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section
          className="flex flex-col items-center justify-center py-24 px-4 text-center"
          style={{ background: 'linear-gradient(135deg, #1B4332 0%, #2D6A4F 100%)' }}
        >
          <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
            About Chamundeswari Transports
          </h1>
          <p className="max-w-2xl text-lg" style={{ color: '#FDF6EC' }}>
            Rooted in Virajpet, built on trust — serving Coorg&apos;s transport needs.
          </p>
        </section>

        {/* Our Story */}
        <section className="py-14 px-4 bg-white">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-5 text-2xl font-bold" style={{ color: '#1B4332' }}>
              Our Story
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Chamundeswari Transports was founded in Virajpet — the administrative heart of Kodagu
                and a town nestled among the coffee hills of Coorg. What began as a modest transport
                operation has grown into a trusted name among coffee planters, estate owners, and
                residents across the Kodagu district.
              </p>
              <p>
                From humble beginnings moving goods along narrow plantation roads, we have expanded
                to serve the full breadth of the region&apos;s transport needs — always maintaining the
                personal, reliable service that earned us our reputation. Founded by{' '}
                <strong style={{ color: '#6B3A2A' }}>Mahalingam T V</strong>, the company has been
                built on decades of hands-on experience and an unwavering commitment to honest service.
              </p>
            </div>
          </div>
        </section>

        {/* Founder */}
        <section style={{ padding: '48px 24px', background: '#1B4332' }}>
          <div style={{ maxWidth: 760, margin: '0 auto', display: 'flex', gap: 40, alignItems: 'flex-start', flexWrap: 'wrap' }}>
            {/* Founder initial avatar */}
            <div style={{
              width: 96, height: 96, borderRadius: '50%',
              background: '#FDF6EC', display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, fontSize: 36, fontFamily: 'var(--font-playfair)', color: '#1B4332', fontWeight: 700
            }}>
              M
            </div>
            <div style={{ flex: 1, minWidth: 240 }}>
              <p style={{ fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#a0c4b0', marginBottom: 8 }}>FOUNDER</p>
              <h3 style={{ fontFamily: 'var(--font-playfair)', fontSize: 26, color: '#FDF6EC', fontWeight: 700, marginBottom: 8 }}>
                Mahalingam T V
              </h3>
              <p style={{ fontSize: 15, color: '#c8ddd3', lineHeight: 1.75 }}>
                With over <strong style={{ color: '#FDF6EC' }}>40 years of experience</strong> behind the wheel and on the road, Mahalingam T V founded Chamundeswari Transports on a simple belief: that every customer deserves honest service, careful handling, and a driver who takes pride in his work. His decades of experience navigating the winding roads of Coorg — through rain, harvest season, and everything in between — is the foundation on which this company stands.
              </p>
            </div>
          </div>
        </section>

        {/* Our Name */}
        <section className="py-14 px-4" style={{ background: '#FDF6EC' }}>
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-5 text-2xl font-bold" style={{ color: '#1B4332' }}>
              Our Name
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                We are named after <strong style={{ color: '#6B3A2A' }}>Goddess Chamundeshwari</strong> —
                the presiding deity of Mysore and a revered presence throughout Coorg and the broader
                Mysore region. Chamundeshwari is a symbol of strength, protection, and prosperity.
              </p>
              <p>
                Our name is a reflection of our values: reliable protection of the goods entrusted to
                us, the strength to serve even in challenging terrain, and a commitment to the
                prosperity of the communities we serve.
              </p>
            </div>
          </div>
        </section>

        {/* Coorg Context */}
        <section className="py-14 px-4 bg-white">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-5 text-2xl font-bold" style={{ color: '#1B4332' }}>
              Coorg — India&apos;s Coffee Country
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Kodagu (Coorg) is <strong>India&apos;s largest coffee-producing region</strong>, responsible
                for over 30% of the country&apos;s coffee output. The district&apos;s estates produce both
                Arabica and Robusta beans, alongside pepper, cardamom, and other spices.
              </p>
              <p>
                We understand the seasonal rhythm of coffee harvest — the urgency of moving freshly
                picked beans quickly, the demands of the October-to-February harvest window, and the
                care required in handling green beans destined for auction or direct export.
              </p>
              <p>
                Our deep local knowledge of Kodagu&apos;s terrain, roads, and communities sets us apart.
                We are not just transporters — we are part of the fabric of this land.
              </p>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 px-4" style={{ background: '#FDF6EC' }}>
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-10 text-center text-2xl font-bold" style={{ color: '#1B4332' }}>
              Why Choose Us
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {whyChooseUs.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col rounded-xl border-2 p-6"
                  style={{ background: '#FFFDF8', borderColor: '#6B3A2A' }}
                >
                  {item.icon}
                  <div>
                    <h3 className="mb-1 font-bold" style={{ color: '#1B4332' }}>
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section
          className="py-16 px-4 text-center"
          style={{ background: '#1B4332' }}
        >
          <h2 className="mb-3 text-3xl font-bold text-white">Get in Touch</h2>
          <p className="mb-8 text-lg" style={{ color: '#FDF6EC' }}>
            Ready to work with us? Call or WhatsApp today.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="tel:+919945575932"
              className="rounded-full px-7 py-3 text-base font-semibold transition-opacity hover:opacity-90"
              style={{ background: '#FDF6EC', color: '#1B4332' }}
            >
              📞 +91 99455 75932
            </a>
            <a
              href="https://wa.me/919945575932"
              className="rounded-full px-7 py-3 text-base font-semibold text-white transition-opacity hover:opacity-90"
              style={{ background: '#25D366' }}
            >
              💬 WhatsApp Us
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
