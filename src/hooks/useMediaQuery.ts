'use client';

import { useSyncExternalStore } from 'react';

function subscribeToMediaQuery(query: string, callback: () => void): () => void {
  const mediaQuery = window.matchMedia(query);
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

/**
 * SSR-safe media query hook using useSyncExternalStore.
 * Returns `false` on the server and updates cleanly without hydration mismatch.
 */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onStoreChange) => subscribeToMediaQuery(query, onStoreChange),
    () => window.matchMedia(query).matches,
    () => false,
  );
}
