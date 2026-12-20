import type { Metadata } from 'next'
import { getThemeVars } from '@/lib/theme'
import { SITE_NAME, SITE_URL } from '@/lib/seo'
import Navbar from '@/components/layout/Navbar'
import BottomNav from '@/components/layout/BottomNav'
import Footer from '@/components/layout/Footer'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} — India's EV Two-Wheeler Decision Engine`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Compare electric scooters & motorcycles in India by verified real-world range, state subsidies, and 5-year TCO savings vs. petrol.',
  keywords: [
    'electric scooter india',
    'best ev scooter 2026',
    'ev real world range india',
    'electric scooter subsidy',
    'ev tco calculator india',
  ],
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    siteName: SITE_NAME,
    locale: 'en_IN',
    type: 'website',
    title: `${SITE_NAME} — India's EV Two-Wheeler Decision Engine`,
    description:
      'Find the best electric scooter or motorcycle for your daily commute with verified real-world range and petrol savings math.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} — India's EV Decision Engine`,
    description:
      'Real-world range, state subsidies, and petrol vs. EV savings for Indian two-wheeler buyers.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const themeVars = getThemeVars(process.env.NEXT_PUBLIC_THEME)

  return (
    <html
      lang="en"
      style={themeVars as React.CSSProperties}
    >
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  )
}
