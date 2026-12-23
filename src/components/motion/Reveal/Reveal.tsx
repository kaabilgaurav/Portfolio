'use client';

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { fadeUpVariants } from '@/animations/motion/variants';
import { useReducedMotion } from '@/animations/hooks/useReducedMotion';
import { ANIMATION_CONFIG } from '@/lib/constants';

interface RevealProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly delay?: number;
}

/**
 * Progressive Framer Motion reveal wrapper.
 * Renders immediately without opacity hiding when reduced motion is preferred,
 * and never blocks SSR content from appearing in initial HTML.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={fadeUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={ANIMATION_CONFIG.viewport}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
