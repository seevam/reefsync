import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Research & Data',
  description: 'Research timeline, environmental parameters, and data insights from ReefSync coral reef monitoring. Understand the science behind reef conservation.',
  openGraph: {
    title: 'Research & Data | ReefSync',
    description: 'Coral reef monitoring research and environmental data insights',
  },
}

export default function ResearchLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
