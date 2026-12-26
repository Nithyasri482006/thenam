import type { Metadata } from 'next'
import ContactPageClient from '@/components/ContactPageClient'
import JsonLd from '@/components/JsonLd'
import { buildBreadcrumbSchema, createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Contact & Project Quote | Software Development Company in Chennai',
  description:
    'Request a custom software development, web development, mobile app, or digital transformation quote from Thenam Software Solutions in Chennai.',
  path: '/contact',
  keywords: [
    'Software development company in Chennai',
    'Custom software development in Chennai',
    'Business software development',
  ],
})

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />
      <ContactPageClient />
    </>
  )
}
