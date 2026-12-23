import { ANIMATION_CONFIG } from '@/lib/constants';
import { registerGsapPlugins } from '@/animations/gsap/plugins';

/**
 * Creates a reusable paused GSAP timeline with project-standard easing defaults.
 * Always call inside gsap.context() so timelines revert cleanly on unmount.
 */
export function createSectionTimeline() {
  const gsap = registerGsapPlugins();

  return gsap.timeline({
    paused: true,
    defaults: {
      duration: ANIMATION_CONFIG.duration.base,
      ease: ANIMATION_CONFIG.ease.gsapOut,
    },
  });
}
