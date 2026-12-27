import type { Metadata } from 'next'
import CareersPageClient from '@/components/CareersPageClient'
import JsonLd from '@/components/JsonLd'
import { buildBreadcrumbSchema, createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'IT & Software Engineering Careers | Thenam Chennai',
  description:
    'Explore Next.js engineering, AI/ML specialist, UI/UX design, and frontend internship openings with Thenam Software Solutions in Chennai and remote.',
  path: '/careers',
  keywords: [
    'Software engineering careers Chennai',
    'IT jobs in Chennai',
    'Next.js developer internships Chennai',
  ],
  image: '/careers/careers-hero-bg.jpg',
  imageAlt: 'Software engineering and UI UX design careers at Thenam Chennai',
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
