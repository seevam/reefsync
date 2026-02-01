import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Impact & Vision',
  description: 'Discover the environmental impact of ReefSync and our vision for expanding coral reef monitoring worldwide through technology and collaboration.',
  openGraph: {
    title: 'Impact & Vision | ReefSync',
    description: 'Environmental impact and future vision for coral reef conservation',
  },
}

export default function ImpactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
