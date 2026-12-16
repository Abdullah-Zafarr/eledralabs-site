import type { Metadata } from 'next'
import Products from '@/components/Products'

export const metadata: Metadata = {
  title: 'Core Systems — EledraLabs',
  description:
    'Done-for-you AI Voice Agents, Custom LLM Chatbots, Workflow Automation, and IT Service Automation—plugged into your tools and live in 2 to 3 weeks.',
  alternates: {
    canonical: '/products',
  },
}

export default function ProductsPage() {
  return (
    <div className="pt-[7.5rem]">
      <Products />
    </div>
  )
}
