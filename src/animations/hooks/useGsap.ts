'use client';

import { useEffect, type DependencyList, type RefObject } from 'react';
import { registerGsapPlugins } from '@/animations/gsap/plugins';
import { useReducedMotion } from '@/animations/hooks/useReducedMotion';

type GsapSetup = (context: gsap.Context) => void;

/**
 * Scoped GSAP lifecycle hook.
 * Automatically wraps animations in gsap.context(), reverts them on unmount,
 * and skips execution when the user prefers reduced motion.
 */
export function useGsap(
  scopeRef: RefObject<HTMLElement | null>,
  setup: GsapSetup,
  deps: DependencyList = [],
): void {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !scopeRef.current) {
      return;
    }

    const gsap = registerGsapPlugins();
    const ctx = gsap.context((self) => {
      setup(self);
    }, scopeRef);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReducedMotion, scopeRef, ...deps]);
}
