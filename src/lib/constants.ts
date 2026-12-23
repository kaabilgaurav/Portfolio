export const ANIMATION_CONFIG = {
  duration: {
    fast: 0.2,
    base: 0.45,
    slow: 0.8,
  },
  ease: {
    standard: [0.22, 1, 0.36, 1] as const,
    gsapOut: 'power3.out',
    gsapInOut: 'power2.inOut',
  },
  viewport: {
    once: true,
    amount: 0.2 as const,
  },
  lenis: {
    lerp: 0.1,
    smoothWheel: true,
    wheelMultiplier: 1,
  },
} as const;

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1440,
} as const;

export const SCENE_CONFIG = {
  maxDpr: 2,
  mobileBreakpointQuery: '(max-width: 767px)',
} as const;
