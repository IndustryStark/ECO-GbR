import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/paths'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/impressum', '/tr/kunye', '/en/imprint'],
      },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
    host: absoluteUrl('/'),
  }
}
