import type { Metadata } from 'next'
import ProductsPageClient from '@/components/ProductsPageClient'
import JsonLd from '@/components/JsonLd'
import { buildBreadcrumbSchema, createPageMetadata } from '@/lib/seo'

export const metadata: Metadata = createPageMetadata({
  title: 'Business Software & Digital Products | Thenam Software Solutions',
  description:
    'Explore business software development and digital transformation products by Thenam in Chennai: AgriSmart, Paper Heros, ZaraBot AI, E-Commerce Platform, and CRM/ERP cockpit.',
  path: '/products',
  keywords: [
    'Business software development',
    'Digital transformation services',
    'Custom software development in Chennai',
  ],
  image: '/projects/featured-bizmgmt-hq.png',
  imageAlt: 'Thenam Software Solutions Proprietary Software Products',
})

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Products', path: '/products' },
        ])}
      />
      <ProductsPageClient />
    </>
  )
}
