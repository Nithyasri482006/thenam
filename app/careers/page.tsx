import type { Metadata } from 'next'
import CareersPageClient from '@/components/CareersPageClient'
import JsonLd from '@/components/JsonLd'
import { buildBreadcrumbSchema, createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'IT & Software Engineering Careers in Chennai | Thenam Software Solutions',
  description:
    'Explore IT software engineering, AI/ML, product design, and developer internship careers at Thenam Software Solutions in Chennai and remote teams.',
  path: '/careers',
  keywords: [
    'IT services company in Chennai',
    'Software development company in Chennai',
    'Chennai software engineering careers',
  ],
})

export default function CareersPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Careers', path: '/careers' },
        ])}
      />
      <CareersPageClient />
    </>
  )
}
