import { siteConfig } from '@/data/site';
import { getSiteUrl } from '@/lib/env';
import { buildAbsoluteUrl } from '@/lib/utils';
import type { BreadcrumbItem } from '@/types/global';

interface JsonLdGraph {
  readonly '@context': 'https://schema.org';
  readonly '@type': string;
  readonly [key: string]: unknown;
}

/**
 * Generates a factual WebSite JSON-LD object using configured site metadata.
 */
export function buildWebsiteJsonLd(): JsonLdGraph {
  const siteUrl = getSiteUrl();

  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    description: siteConfig.description,
    url: buildAbsoluteUrl(siteUrl, '/'),
    inLanguage: siteConfig.locale.replace('_', '-'),
  };
}

/**
 * Generates a factual Person JSON-LD object without inventing credentials,
 * ratings, awards, or affiliations.
 */
export function buildPersonJsonLd(): JsonLdGraph {
  const siteUrl = getSiteUrl();
  const sameAs = siteConfig.socialLinks
    .filter((link) => link.platform !== 'email' && link.platform !== 'phone')
    .map((link) => link.href);

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    description: siteConfig.description,
    url: buildAbsoluteUrl(siteUrl, '/'),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

/**
 * Generates a BreadcrumbList JSON-LD object for nested App Router routes.
 */
export function buildBreadcrumbJsonLd(
  items: readonly BreadcrumbItem[],
): JsonLdGraph {
  const siteUrl = getSiteUrl();

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: buildAbsoluteUrl(siteUrl, item.path),
    })),
  };
}

/**
 * Serializes JSON-LD safely for embedding inside a script tag.
 * Escapes `<` to prevent premature closing of the script element.
 */
export function serializeJsonLd(data: JsonLdGraph): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
