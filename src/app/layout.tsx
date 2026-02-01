import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  metadataBase: new URL('https://reefsync.vercel.app'),
  title: {
    default: 'ReefSync | Coral Reef Monitoring System',
    template: '%s | ReefSync',
  },
  description:
    'An Arduino-based multi-sensor system for real-time coral reef health monitoring. Innovative student-led environmental technology project combining marine conservation with IoT.',
  keywords: [
    'coral reef monitoring',
    'Arduino sensors',
    'marine conservation',
    'environmental technology',
    'reef health assessment',
    'student research',
    'IoT',
    'Singapore',
  ],
  authors: [{ name: 'Andy' }],
  creator: 'Andy',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'ReefSync',
    title: 'ReefSync | Coral Reef Monitoring System',
    description:
      'Real-time coral reef health monitoring through innovative sensor technology',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ReefSync - Coral Reef Monitoring System',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ReefSync | Coral Reef Monitoring System',
    description:
      'Real-time coral reef health monitoring through innovative sensor technology',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-grow pt-16 md:pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
