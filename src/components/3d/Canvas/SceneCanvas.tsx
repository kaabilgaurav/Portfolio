'use client';

import { useEffect, useRef } from 'react';
import {
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  WebGLRenderer,
  type Vector2,
} from 'three';
import { SCENE_CONFIG } from '@/lib/constants';
import { createAmbientMaterial } from '@/shaders/materials/ambientMaterial';

interface SceneCanvasProps {
  readonly className?: string;
}

/**
 * Isolated Three.js ambient shader canvas.
 * - Caps device pixel ratio to avoid GPU overload on high-DPI displays.
 * - Pauses rendering when scrolled out of view or when the tab is hidden.
 * - Disposes geometry, material, renderer, and observers on unmount.
 */
export function SceneCanvas({ className }: SceneCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);

    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({
        alpha: false,
        antialias: false,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, SCENE_CONFIG.maxDpr));
    renderer.setSize(width, height, false);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const geometry = new PlaneGeometry(2, 2);
    const material = createAmbientMaterial(width, height);
    const mesh = new Mesh(geometry, material);
    scene.add(mesh);

    let rafId = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;
    const startTime = performance.now();

    const renderFrame = (now: number) => {
      if (!isVisible || !isTabVisible) {
        rafId = 0;
        return;
      }

      const timeUniform = material.uniforms.uTime;
      if (timeUniform) {
        timeUniform.value = (now - startTime) * 0.001;
      }

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderFrame);
    };

    const syncLoop = () => {
      if (isVisible && isTabVisible && rafId === 0) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else if ((!isVisible || !isTabVisible) && rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) {
        return;
      }
      const nextWidth = Math.max(Math.round(entry.contentRect.width), 1);
      const nextHeight = Math.max(Math.round(entry.contentRect.height), 1);
      renderer.setSize(nextWidth, nextHeight, false);

      const resolutionUniform = material.uniforms.uResolution;
      if (resolutionUniform?.value) {
        (resolutionUniform.value as Vector2).set(nextWidth, nextHeight);
      }
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver((entries) => {
      isVisible = Boolean(entries[0]?.isIntersecting);
      syncLoop();
    });
    intersectionObserver.observe(container);

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      syncLoop();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    syncLoop();

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={containerRef} className={className} aria-hidden="true" />;
}
