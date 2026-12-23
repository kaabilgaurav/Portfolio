'use client';

import dynamic from 'next/dynamic';
import { useIsMobile } from '@/hooks/useIsMobile';
import { useReducedMotion } from '@/animations/hooks/useReducedMotion';
import { cn } from '@/lib/utils';
import styles from './SceneContainer.module.scss';

const DynamicSceneCanvas = dynamic(
  () => import('@/components/3d/Canvas').then((mod) => mod.SceneCanvas),
  {
    ssr: false,
    loading: () => null,
  },
);

interface SceneContainerProps {
  readonly className?: string;
}

/**
 * Safe boundary for WebGL/Three.js scenes:
 * - Dynamically imported with SSR disabled so Three.js stays out of the initial bundle.
 * - Falls back to a lightweight CSS gradient on mobile or when reduced motion is preferred.
 */
export function SceneContainer({ className }: SceneContainerProps) {
  const isMobile = useIsMobile();
  const prefersReducedMotion = useReducedMotion();
  const shouldRenderCanvas = !isMobile && !prefersReducedMotion;

  return (
    <div className={cn(styles.container, className)} aria-hidden="true">
      <div className={styles.fallback} />
      {shouldRenderCanvas ? <DynamicSceneCanvas className={styles.canvas} /> : null}
    </div>
  );
}
