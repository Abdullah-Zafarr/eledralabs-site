import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import BlogArticle from '@/components/BlogArticle'
import { getAllPosts, getPostBySlug, getRelatedPosts } from '@/data/blog'

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) {
    return { title: 'Article Not Found — EledraLabs' }
  }

  const canonical = `https://eledralabs.com/blog/${post.slug}`
  return {
    title: `${post.shortTitle} — EledraLabs`,
    description: post.description,
    alternates: { canonical },
    openGraph: {
      title: post.title,
      description: post.description,
      url: canonical,
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
    },
  }
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) {
    notFound()
  }

  const url = `https://eledralabs.com/blog/${post.slug}`
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    mainEntityOfPage: url,
    author: {
      '@type': 'Organization',
      name: 'EledraLabs',
      url: 'https://eledralabs.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'EledraLabs',
      url: 'https://eledralabs.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://eledralabs.com/icons/favicon-512x512.png',
        width: 512,
        height: 512,
      },
    },
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://eledralabs.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://eledralabs.com/blog' },
      { '@type': 'ListItem', position: 3, name: post.shortTitle, item: url },
    ],
  }

  return (
    <div className="pt-[7.5rem]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([articleSchema, faqSchema, breadcrumbSchema]) }}
      />
      <BlogArticle post={post} related={getRelatedPosts(post.slug, 2)} />
    </div>
  )
}
