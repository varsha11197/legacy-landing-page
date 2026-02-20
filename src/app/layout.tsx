import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Montserrat } from 'next/font/google'

import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'LEGACY Magazine | Redefining the Art of Influence',
  description:
    'A luxury digital and print magazine redefining the art of influence through powerful storytelling, visual mastery, and purpose-driven presence. Celebrating visionaries who lead, create, and inspire.',
  keywords: [
    'luxury magazine Dubai',
    'image building',
    'brand storytelling',
    'global lifestyle publication',
    'legacy magazine',
    'visionary leaders',
    'luxury branding',
    'generational wealth',
    'luxury PR',
  ],
  openGraph: {
    title: 'LEGACY Magazine | Redefining the Art of Influence',
    description:
      'A luxury digital and print magazine devoted to the craft of shaping powerful personal and brand presence.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable}`}>
      <body className="font-sans antialiased">
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  )
}
