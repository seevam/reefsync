import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Andy',
  description: 'Meet Andy, the high school student behind ReefSync. Learn about his journey, skills, and passion for combining technology with marine conservation.',
  openGraph: {
    title: 'About Andy | ReefSync',
    description: 'The student engineer behind ReefSync coral reef monitoring',
  },
}

export default function AboutAndyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
