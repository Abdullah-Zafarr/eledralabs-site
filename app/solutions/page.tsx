import type { Metadata } from 'next'
import Solutions from '@/components/Solutions'

export const metadata: Metadata = {
  title: 'Industry Solutions — EledraLabs',
  description:
    'Done-for-you AI voice agents, chatbots, and workflow automation for healthcare, real estate, local trades, e-commerce, and hospitality—live in 2 to 3 weeks.',
  alternates: {
    canonical: '/solutions',
  },
}

export default function SolutionsPage() {
  return (
    <div className="pt-[7.5rem]">
      <Solutions />
    </div>
  )
}
