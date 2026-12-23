import { type AnchorHTMLAttributes } from 'react';

type ClassValue = string | false | null | undefined;

/**
 * Lightweight class name combiner with zero external dependencies.
 */
export function cn(...classes: readonly ClassValue[]): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Returns safe HTML attributes for external links opened in a new tab.
 */
export function safeExternalLinkProps(
  external = false,
): Pick<AnchorHTMLAttributes<HTMLAnchorElement>, 'target' | 'rel'> {
  if (!external) {
    return {};
  }

  return {
    target: '_blank',
    rel: 'noopener noreferrer',
  };
}

/**
 * Joins a base origin with a route path, guaranteeing a single slash boundary.
 */
export function buildAbsoluteUrl(origin: string, path = '/'): string {
  const normalizedOrigin = origin.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return normalizedPath === '/'
    ? `${normalizedOrigin}/`
    : `${normalizedOrigin}${normalizedPath}`;
}
