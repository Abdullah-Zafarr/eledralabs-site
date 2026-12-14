import type { Metadata } from 'next'
import Hero from '@/components/Hero'
import HomeShowcase from '@/components/HomeShowcase'

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeShowcase />
    </>
  )
}
