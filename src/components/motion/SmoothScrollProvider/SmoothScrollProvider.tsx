'use client';

import type { ReactNode } from 'react';
import { useLenis } from '@/animations/hooks/useLenis';

interface SmoothScrollProviderProps {
  readonly children: ReactNode;
  readonly enabled?: boolean;
  readonly syncWithGsap?: boolean;
}

/**
 * Optional client wrapper for Lenis smooth scrolling.
 * Automatically disabled when prefers-reduced-motion is active.
 */
export function SmoothScrollProvider({
  children,
  enabled = true,
  syncWithGsap = false,
}: SmoothScrollProviderProps) {
  useLenis({ enabled, syncWithGsap });
  return children;
}
