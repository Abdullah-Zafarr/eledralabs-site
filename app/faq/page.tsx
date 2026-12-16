import type { Metadata } from 'next'
import FAQ from '@/components/FAQ'
import { faqItems } from '@/data/faq'

export const metadata: Metadata = {
  title: 'FAQ — EledraLabs',
  description:
    'Straight answers on EledraLabs launch timelines, data security, HIPAA compliance, fixed-scope pricing, and 90-day post-launch warranty.',
  alternates: {
    canonical: '/faq',
  },
}

export default function FAQPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }

  return (
    <div className="pt-[7.5rem]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <FAQ />
    </div>
  )
}
