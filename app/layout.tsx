import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import Script from 'next/script'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import LenisInit from '@/components/LenisInit'
import TiltInit from '@/components/TiltInit'
import './globals.css'
import './responsive.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://eledralabs.com'),
  title: 'EledraLabs — AI Voice Agents, Chatbots & Workflow Automation',
  description:
    'Answer every call, qualify every lead, and cut 18+ hours of weekly busywork without hiring. Done-for-you AI voice agents, custom chatbots, and automation—live in 2 to 3 weeks.',
  openGraph: {
    title: 'EledraLabs — Scale Output Without Adding Payroll',
    description: 'Done-for-you AI voice agents, custom chatbots, and workflow automation live in 2–3 weeks.',
    url: 'https://eledralabs.com',
    siteName: 'EledraLabs',
    images: [
      {
        url: 'https://eledralabs.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'EledraLabs - AI Voice Agents, Chatbots & Workflow Automation',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EledraLabs — Scale Output Without Adding Payroll',
    description: 'Done-for-you AI voice agents, custom chatbots, and workflow automation live in 2–3 weeks.',
    images: ['https://eledralabs.com/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icons/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icons/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/icons/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/eledralabs-logo-black-bg.svg', type: 'image/svg+xml' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://eledralabs.com/#organization',
      name: 'EledraLabs',
      alternateName: 'Eledra Labs',
      url: 'https://eledralabs.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://eledralabs.com/icons/favicon-512x512.png',
        width: 512,
        height: 512,
      },
      email: 'contact@eledralabs.com',
      sameAs: [
        'https://www.linkedin.com/company/eledra-labs/',
        'https://www.instagram.com/eledralabs/',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://eledralabs.com/#website',
      url: 'https://eledralabs.com',
      name: 'EledraLabs',
      alternateName: ['Eledra Labs', 'eledralabs.com'],
      publisher: {
        '@id': 'https://eledralabs.com/#organization',
      },
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <head>
        {/* Critical image preloads */}
        <link rel="preload" as="image" href="/icons/eledralabs-logo.svg" />
        <link rel="preload" as="image" href="/backgrounds/pi-glass-loop-poster.webp" />

        {/* Font preloads — eliminates FOUT for ABC Favorit Mono */}
        <link rel="preload" as="font" type="font/woff2" href="/fonts/ABCFavoritMono-Regular-Trial.woff2" crossOrigin="anonymous" />
        <link rel="preload" as="font" type="font/woff2" href="/fonts/ABCFavoritMono-Medium-Trial.woff2" crossOrigin="anonymous" />

        {/* Preconnect to external CDNs used for logos and smooth scroll */}
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link rel="dns-prefetch" href="https://cdn.jsdelivr.net" />
        <link rel="preconnect" href="https://unpkg.com" />
        <link rel="dns-prefetch" href="https://unpkg.com" />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {/* Google Tag Manager (noscript fallback) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NVBMZCW5"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>

        <Header />

        <div className="max-w-360 mx-auto px-4 md:px-5">
          <main className="min-h-screen">{children}</main>
        </div>

        <Footer />

        {/* Vercel Analytics & Speed Insights */}
        <Analytics />
        <SpeedInsights />

        {/* Lenis Smooth Scroll */}
        <LenisInit />

        {/* 3D Tilt Hover Dynamic Initializer */}
        <TiltInit />

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-MLWHF2QR9E"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-MLWHF2QR9E');
        `}</Script>
      </body>
    </html>
  )
}
