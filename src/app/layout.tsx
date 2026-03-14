import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Chamundeswari Transports — Coffee & Goods Transport, Virajpet Coorg',
    template: '%s | Chamundeswari Transports'
  },
  description: 'Reliable goods and coffee bean transportation in Coorg. Serving coffee estates and plantations in Virajpet, Kodagu, Karnataka. Call +91 99455 75932.',
  keywords: ['transport service virajpet', 'coffee transport coorg', 'coffee bean transport karnataka', 'goods transport kodagu', 'chamundeswari transports', 'virajpet transport', 'coorg goods transport'],
  authors: [{ name: 'Chamundeswari Transports' }],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://chamundeshwaritransports.com',
    siteName: 'Chamundeswari Transports',
    title: 'Chamundeswari Transports — Coffee & Goods Transport, Virajpet Coorg',
    description: 'Reliable goods and coffee bean transportation in Coorg. Call +91 99455 75932.',
  },
  twitter: {
    card: 'summary',
    title: 'Chamundeswari Transports — Virajpet, Coorg',
    description: 'Coffee bean & goods transport in Kodagu, Karnataka.',
  },
  alternates: {
    canonical: 'https://chamundeshwaritransports.com',
  },
  robots: {
    index: true,
    follow: true,
  }
}

// JSON-LD schemas as a component
function LocalBusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': 'https://chamundeshwaritransports.com/#business',
        'name': 'Chamundeswari Transports',
        'description': 'Reliable goods and coffee bean transportation in Coorg, Karnataka.',
        'url': 'https://chamundeshwaritransports.com',
        'telephone': ['+919945575932', '+919741716972'],
        'address': {
          '@type': 'PostalAddress',
          'addressLocality': 'Virajpet',
          'addressRegion': 'Karnataka',
          'addressCountry': 'IN',
          'description': 'Kodagu (Coorg)'
        },
        'geo': {
          '@type': 'GeoCoordinates',
          'latitude': 12.17,
          'longitude': 75.8
        },
        'areaServed': {
          '@type': 'State',
          'name': 'Kodagu, Karnataka'
        },
        'priceRange': '₹₹',
        'currenciesAccepted': 'INR',
        'paymentAccepted': 'Cash, Bank Transfer'
      },
      {
        '@type': 'TransportCompany',
        '@id': 'https://chamundeshwaritransports.com/#transport',
        'name': 'Chamundeswari Transports',
        'description': 'Coffee bean and agricultural goods transport services in Coorg.',
        'telephone': '+919945575932',
        'address': {
          '@type': 'PostalAddress',
          'addressLocality': 'Virajpet',
          'addressRegion': 'Kodagu, Karnataka',
          'addressCountry': 'IN'
        },
        'hasOfferCatalog': {
          '@type': 'OfferCatalog',
          'name': 'Transport Services',
          'itemListElement': [
            { '@type': 'Offer', 'name': 'Coffee Bean Transport' },
            { '@type': 'Offer', 'name': 'Estate Goods Transport' },
            { '@type': 'Offer', 'name': 'Household Shifting' },
            { '@type': 'Offer', 'name': 'Commercial Goods Transport' }
          ]
        }
      }
    ]
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <LocalBusinessSchema />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
