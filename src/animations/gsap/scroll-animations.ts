import { ANIMATION_CONFIG } from '@/lib/constants';
import { registerGsapPlugins } from '@/animations/gsap/plugins';

export interface ScrollFadeOptions {
  readonly trigger?: Element | string;
  readonly start?: string;
  readonly y?: number;
  readonly duration?: number;
  readonly once?: boolean;
}

/**
 * Creates a GPU-friendly (transform + opacity) ScrollTrigger entrance animation.
 * Always invoke inside a gsap.context() scope so cleanup reverts cleanly.
 */
export function createScrollFade(
  targets: Element | Element[] | NodeListOf<Element> | string,
  options: ScrollFadeOptions = {},
) {
  const gsap = registerGsapPlugins();
  const {
    trigger,
    start = 'top 85%',
    y = 24,
    duration = ANIMATION_CONFIG.duration.base,
    once = true,
  } = options;

  return gsap.from(targets, {
    y,
    opacity: 0,
    duration,
    ease: ANIMATION_CONFIG.ease.gsapOut,
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger: trigger ?? (typeof targets === 'string' ? targets : undefined),
      start,
      once,
    },
  });
}
