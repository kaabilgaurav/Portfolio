import type { Metadata } from 'next';
import { siteConfig } from '@/data/site';
import {
  getGoogleSiteVerification,
  getSiteUrl,
  shouldNoIndex,
} from '@/lib/env';
import { buildAbsoluteUrl } from '@/lib/utils';

interface PageMetadataOptions {
  readonly title?: string;
  readonly description?: string;
  readonly path?: string;
  readonly noIndex?: boolean;
}

export function buildRootMetadata(): Metadata {
  const siteUrl = getSiteUrl();
  const noIndex = shouldNoIndex();
  const verification = getGoogleSiteVerification();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${siteConfig.name} — ${siteConfig.role}`,
      template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    applicationName: siteConfig.shortName,
    alternates: {
      canonical: '/',
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      type: 'website',
      locale: siteConfig.locale,
      url: buildAbsoluteUrl(siteUrl, '/'),
      siteName: siteConfig.name,
      title: `${siteConfig.name} — ${siteConfig.role}`,
      description: siteConfig.description,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${siteConfig.name} — ${siteConfig.role}`,
      description: siteConfig.description,
      ...(siteConfig.twitterHandle ? { creator: siteConfig.twitterHandle } : {}),
    },
    verification: verification ? { google: verification } : undefined,
  };
}

export function buildPageMetadata({
  title,
  description = siteConfig.description,
  path = '/',
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const siteUrl = getSiteUrl();
  const canonicalUrl = buildAbsoluteUrl(siteUrl, path);
  const resolvedTitle = title
    ? `${title} | ${siteConfig.name}`
    : `${siteConfig.name} — ${siteConfig.role}`;
  const blocked = noIndex || shouldNoIndex();

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    robots: blocked ? { index: false, follow: false } : undefined,
    openGraph: {
      type: 'website',
      locale: siteConfig.locale,
      url: canonicalUrl,
      siteName: siteConfig.name,
      title: resolvedTitle,
      description,
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedTitle,
      description,
      ...(siteConfig.twitterHandle ? { creator: siteConfig.twitterHandle } : {}),
    },
  };
}
