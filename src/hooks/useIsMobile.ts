'use client';

import { useMediaQuery } from '@/hooks/useMediaQuery';
import { SCENE_CONFIG } from '@/lib/constants';

export function useIsMobile(): boolean {
  return useMediaQuery(SCENE_CONFIG.mobileBreakpointQuery);
}
