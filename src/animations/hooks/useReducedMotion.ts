'use client';

import { useMediaQuery } from '@/hooks/useMediaQuery';

/**
 * Mirrors the OS/browser prefers-reduced-motion media query safely across SSR and CSR.
 */
export function useReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}
