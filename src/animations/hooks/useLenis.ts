'use client';

import { useEffect, useRef } from 'react';
import type gsap from 'gsap';
import type { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ANIMATION_CONFIG } from '@/lib/constants';
import { useReducedMotion } from '@/animations/hooks/useReducedMotion';

interface UseLenisOptions {
  readonly enabled?: boolean;
  readonly syncWithGsap?: boolean;
}

/**
 * Initializes Lenis smooth scrolling with automatic reduced-motion bypass
 * and optional GSAP ticker synchronization (single RAF loop).
 */
export function useLenis({
  enabled = true,
  syncWithGsap = false,
}: UseLenisOptions = {}) {
  const lenisRef = useRef<Lenis | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!enabled || prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      lerp: ANIMATION_CONFIG.lenis.lerp,
      smoothWheel: ANIMATION_CONFIG.lenis.smoothWheel,
      wheelMultiplier: ANIMATION_CONFIG.lenis.wheelMultiplier,
    });

    lenisRef.current = lenis;

    if (syncWithGsap) {
      let active = true;
      let removeTicker: (() => void) | undefined;

      void import('@/animations/gsap/plugins').then(({ gsap, ScrollTrigger }) => {
        if (!active) {
          return;
        }

        registerGsapBridge(gsap, ScrollTrigger, lenis);

        const update = (time: number) => {
          lenis.raf(time * 1000);
        };

        gsap.ticker.add(update);
        gsap.ticker.lagSmoothing(0);

        removeTicker = () => {
          gsap.ticker.remove(update);
        };
      });

      return () => {
        active = false;
        removeTicker?.();
        lenis.destroy();
        lenisRef.current = null;
      };
    }

    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enabled, prefersReducedMotion, syncWithGsap]);

  return lenisRef;
}

function registerGsapBridge(
  gsapInstance: typeof gsap,
  scrollTrigger: typeof ScrollTrigger,
  lenis: Lenis,
): void {
  gsapInstance.registerPlugin(scrollTrigger);
  lenis.on('scroll', scrollTrigger.update);
}
