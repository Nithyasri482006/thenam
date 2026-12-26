import type { Metadata } from 'next'
import AboutPageClient from '@/components/AboutPageClient'
import JsonLd from '@/components/JsonLd'
import { buildBreadcrumbSchema, createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'About Thenam | IT Services & Software Company in Chennai',
  description:
    'Learn about Thenam Software Solutions, a Chennai-based IT services and software solutions company engineering custom web platforms, AI tools, and business software.',
  path: '/about',
  keywords: [
    'IT services company in Chennai',
    'Software solutions company in Chennai',
    'Software development company in Chennai',
  ],
  image: '/images/about-hero-fullbleed.jpg',
  imageAlt: 'About Thenam Software Solutions in Chennai',
})

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ])}
      />
      <AboutPageClient />
    </>
  )
}
