import type { Metadata } from 'next'
import Products from '@/components/Products'

export const metadata: Metadata = {
  title: 'Products — EledraLabs',
  description:
    'Developer-centric AI tools and infrastructure: Custom LLM Chatbots, Voice AI Agents, IT Service Automation, and AI Workflow Automation.',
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
