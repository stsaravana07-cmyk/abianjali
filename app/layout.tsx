import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Jost, Pinyon_Script } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
})

const pinyon = Pinyon_Script({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-pinyon',
})

const jost = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-jost',
})

export const metadata: Metadata = {
  title: 'Abhiram & Anjali — Wedding Invitation · 27 December 2026',
  description:
    'With the blessings of our family and loved ones, Abhiram Prince and Anjali K Mathew joyfully invite you to their wedding at Sacred Heart Church, Chalil, Cherthala on Sunday, 27 December 2026.',
  openGraph: {
    title: 'Abhiram & Anjali — Wedding Invitation',
    description: 'Sunday, 27 December 2026 · Sacred Heart Church, Chalil, Cherthala',
    images: ['/images/doors-embrace.jpg'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#F7F2E9',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${pinyon.variable} ${jost.variable}`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
