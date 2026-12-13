import type { Metadata } from 'next'
import BlogIndex from '@/components/BlogIndex'
import { getAllPosts } from '@/data/blog'

export const metadata: Metadata = {
  title: 'Blog & Comparisons — EledraLabs',
  description:
    'Field notes on how EledraLabs builds AI voice agents and automation workflows, plus direct comparisons against traditional engineering firms like NetSol and Devsinc.',
  alternates: {
    canonical: 'https://eledralabs.com/blog',
  },
  openGraph: {
    title: 'Blog & Comparisons — EledraLabs',
    description:
      'Operational field notes, AI engineering architecture, and agency comparisons from EledraLabs.',
    url: 'https://eledralabs.com/blog',
    type: 'website',
  },
}

export default function BlogPage() {
  const posts = getAllPosts()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'EledraLabs Blog & Field Notes',
    url: 'https://eledralabs.com/blog',
    description:
      'Operational playbooks, AI engineering guides, and direct comparisons between Eledra Labs and traditional IT/staff augmentation firms.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: posts.map((post, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: `https://eledralabs.com/blog/${post.slug}`,
        name: post.title,
      })),
    },
  }

  return (
    <div className="pt-[7.5rem]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogIndex posts={posts} />
    </div>
  )
}
