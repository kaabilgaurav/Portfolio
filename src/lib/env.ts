const DEFAULT_LOCAL_URL = 'http://localhost:3000';

/**
 * Strips any trailing slash so canonical URLs and path joins stay consistent.
 */
function normalizeBaseUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return DEFAULT_LOCAL_URL;
  }

  const withProtocol =
    trimmed.startsWith('http://') || trimmed.startsWith('https://')
      ? trimmed
      : `https://${trimmed}`;

  try {
    return new URL(withProtocol).origin;
  } catch {
    return DEFAULT_LOCAL_URL;
  }
}

/**
 * Resolves the canonical site URL from environment variables.
 * Uses Vercel's automatically injected URL for preview deployments
 * when NEXT_PUBLIC_SITE_URL is not explicitly configured.
 */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured && configured.trim().length > 0) {
    return normalizeBaseUrl(configured);
  }

  const vercelProdUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProdUrl && process.env.VERCEL_ENV === 'production') {
    return normalizeBaseUrl(vercelProdUrl);
  }

  const vercelPreviewUrl = process.env.VERCEL_URL;
  if (vercelPreviewUrl && vercelPreviewUrl.trim().length > 0) {
    return normalizeBaseUrl(vercelPreviewUrl);
  }

  return DEFAULT_LOCAL_URL;
}

export function shouldNoIndex(): boolean {
  if (process.env.NEXT_PUBLIC_NOINDEX === 'true') {
    return true;
  }

  // Prevent non-production Vercel preview deployments from being indexed
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') {
    return true;
  }

  return false;
}

export function getGoogleSiteVerification(): string | undefined {
  const token = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
  return token && token.length > 0 ? token : undefined;
}
