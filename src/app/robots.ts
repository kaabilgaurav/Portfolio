import type { MetadataRoute } from 'next';
import { getSiteUrl, shouldNoIndex } from '@/lib/env';
import { buildAbsoluteUrl } from '@/lib/utils';

/**
 * Deliberate crawler policy:
 * - Blocks all crawlers on staging / non-production preview deployments.
 * - Allows legitimate search and AI discovery crawlers on public routes in production.
 * - Excludes internal API endpoints.
 */
export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();

  if (shouldNoIndex()) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: buildAbsoluteUrl(siteUrl, '/sitemap.xml'),
    host: siteUrl,
  };
}
