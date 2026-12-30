import './global.css'
import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import ScrollToTop from './components/scroll-to-top'
import { baseUrl } from './sitemap'
import { Instrument_Sans, Instrument_Serif } from 'next/font/google'
import Providers from './providers'

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Dylan Wahbe',
    template: '%s – Dylan Wahbe',
  },
  description:
    'Dylan Wahbe is a product manager and climate organizer building tools for movements and communities working toward climate justice.',
  openGraph: {
    title: 'Dylan Wahbe',
    description:
      'Dylan Wahbe is a product manager and climate organizer building tools for movements and communities working toward climate justice.',
    url: baseUrl,
    siteName: 'Dylan Wahbe',
    locale: 'en_US',
    type: 'website',
    images: [{ url: `${baseUrl}/og?title=Dylan%20Wahbe` }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
}

const cx = (...classes) => classes.filter(Boolean).join(' ')

const sans = Instrument_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-instrument-sans',
  weight: ['400', '500', '700'],
})

const serif = Instrument_Serif({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-instrument-serif',
  weight: ['400'],
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={cx(
        'bg-white font-sans text-neutral-900',
        sans.variable,
        sans.className,
        serif.variable,
      )}
      suppressHydrationWarning
    >
      <body className="text-lg antialiased">
        <Providers>
          <ScrollToTop />
          <main>{children}</main>
          <Analytics />
          <SpeedInsights />
        </Providers>
      </body>
    </html>
  )
}
