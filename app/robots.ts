import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/design-system', '/api/'],
    },
    sitemap: 'https://eledralabs.com/sitemap.xml',
    host: 'https://eledralabs.com',
  }
}
