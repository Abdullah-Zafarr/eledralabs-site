import type { MetadataRoute } from 'next'
import { getAllPosts } from '@/data/blog'

export const dynamic = 'force-static'

const BASE_URL = 'https://eledralabs.com'

// Explicit last-modified dates so builds do not stamp unchanged pages with Date.now(),
// which causes Google to distrust and ignore <lastmod> across the sitemap.
const ROUTE_LAST_MODIFIED = {
  home: '2026-12-14',
  solutions: '2026-12-14',
  products: '2026-12-14',
  contact: '2026-12-14',
  faq: '2026-12-14',
  security: '2026-06-06',
  privacyPolicy: '2026-06-06',
  termsOfService: '2026-06-06',
} as const

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts()

  const latestBlogTimestamp = posts.reduce((latest, post) => {
    const ts = new Date(post.updatedAt).getTime()
    return ts > latest ? ts : latest
  }, new Date('2026-12-01').getTime())

  const latestBlogDate = new Date(latestBlogTimestamp)

  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  return [
    {
      url: BASE_URL,
      lastModified: new Date(ROUTE_LAST_MODIFIED.home),
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [
        `${BASE_URL}/og-image.png`,
        `${BASE_URL}/icons/favicon-512x512.png`,
      ],
    },
    {
      url: `${BASE_URL}/solutions`,
      lastModified: new Date(ROUTE_LAST_MODIFIED.solutions),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/products`,
      lastModified: new Date(ROUTE_LAST_MODIFIED.products),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: latestBlogDate,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    ...blogEntries,
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date(ROUTE_LAST_MODIFIED.contact),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/faq`,
      lastModified: new Date(ROUTE_LAST_MODIFIED.faq),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/security`,
      lastModified: new Date(ROUTE_LAST_MODIFIED.security),
      changeFrequency: 'yearly',
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified: new Date(ROUTE_LAST_MODIFIED.privacyPolicy),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/terms-of-service`,
      lastModified: new Date(ROUTE_LAST_MODIFIED.termsOfService),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ]
}
