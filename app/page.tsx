import type { Metadata } from 'next'
import HomePageClient from '@/components/HomePageClient'
import JsonLd from '@/components/JsonLd'
import { buildBreadcrumbSchema, createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Thenam Software Solutions | Software Development Company in Chennai',
  description:
    'Software solutions and custom software development company in Chennai building web apps, mobile apps, business software, AI agents, and digital transformation services.',
  path: '/',
  keywords: [
    'Software solutions company in Chennai',
    'Software development company in Chennai',
    'Custom software development in Chennai',
    'Business software development',
    'Digital transformation services',
  ],
  image: '/hero-bg.png',
  imageAlt: 'Thenam Software Solutions - Software Development Company in Chennai',
})

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema([{ name: 'Home', path: '/' }])} />
      <HomePageClient />
    </>
  )
}
