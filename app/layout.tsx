import type { Metadata, Viewport } from 'next'
import { Archivo, Public_Sans } from 'next/font/google'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import './globals.css'

const sans = Public_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const display = Archivo({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const DESCRIPTION =
  'Storm Security 300 provides executive protection, tour and event security, residential security and dignitary protection from New York, with associates in Miami, Texas, Costa Rica and Nepal.'

export const metadata: Metadata = {
  title: {
    default: 'Storm Security 300 | Executive Protection, New York',
    template: '%s | Storm Security 300',
  },
  description: DESCRIPTION,
  openGraph: {
    title: 'Storm Security 300',
    description: DESCRIPTION,
    type: 'website',
    locale: 'en_US',
  },
}

export const viewport: Viewport = {
  themeColor: '#0f3d38',
  colorScheme: 'light',
}

const JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Storm Security 300 LLC',
  description: DESCRIPTION,
  founder: { '@type': 'Person', name: 'Peter Storm' },
  address: { '@type': 'PostalAddress', addressLocality: 'New York', addressRegion: 'NY', addressCountry: 'US' },
  areaServed: ['New York', 'Miami', 'Texas', 'Costa Rica', 'Nepal'],
  knowsLanguage: ['en', 'es'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
        <a className="skip" href="#main">
          Skip to main content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
