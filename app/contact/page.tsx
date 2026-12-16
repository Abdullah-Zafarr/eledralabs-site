import type { Metadata } from 'next'
import Contact from '@/components/Contact'

export const metadata: Metadata = {
  title: 'Book a Free Audit — EledraLabs',
  description:
    'Book a free 30-minute workflow audit with EledraLabs. Get a reply within 12 hours and leave with your bottleneck map, ROI math, and fixed-scope build plan.',
  alternates: {
    canonical: '/contact',
  },
}

export default function ContactPage() {
  return (
    <div className="pt-[7.5rem]">
      <Contact />
    </div>
  )
}
