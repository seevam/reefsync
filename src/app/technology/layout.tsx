import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Technology',
  description: 'Explore the Arduino-based multi-sensor system powering ReefSync coral reef monitoring. Learn about our sensors, hardware, and open-source code.',
  openGraph: {
    title: 'Technology | ReefSync',
    description: 'Arduino sensors and hardware for coral reef monitoring',
  },
}

export default function TechnologyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
