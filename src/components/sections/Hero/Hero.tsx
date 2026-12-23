'use client';

import { useRef } from 'react';
import { Button } from '@/components/ui/Button';
import {
  ArrowRightIcon,
  GithubIcon,
  LinkedinIcon,
} from '@/components/ui/Icons';
import { SceneContainer } from '@/components/3d/SceneContainer';
import { useGsap } from '@/animations/hooks/useGsap';
import { siteConfig } from '@/data/site';
import { safeExternalLinkProps } from '@/lib/utils';
import styles from './Hero.module.scss';

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const github = siteConfig.socialLinks.find((item) => item.platform === 'github');
  const linkedin = siteConfig.socialLinks.find((item) => item.platform === 'linkedin');

  useGsap(
    sectionRef,
    (ctx) => {
      const elements = ctx.selector?.('[data-hero-motion]');
      if (!elements || elements.length === 0) {
        return;
      }

      // Animate subtle vertical settle only so the LCP headline remains readable from frame 0.
      void import('@/animations/gsap/plugins').then(({ gsap }) => {
        gsap.from(elements, {
          y: 18,
          duration: 0.72,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform',
        });
      });
    },
    [],
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      className={styles.hero}
      aria-labelledby="hero-heading"
    >
      <div className={styles.atmosphere} aria-hidden="true">
        <SceneContainer className={styles.scene} />
        <div className={styles.gridOverlay} />
        <div className={styles.vignette} />
      </div>

      <div className={styles.inner}>
        <div className={styles.content}>
          <p className={styles.kicker} data-hero-motion>
            <span className={styles.kickerDot} aria-hidden="true" />
            <span>Hello, I&apos;m Gaurav.</span>
          </p>

          <h1 id="hero-heading" className={styles.headline} data-hero-motion>
            Building reliable{' '}
            <span className={styles.serifWord}>backend</span> systems for real
            workflows.
          </h1>

          <p className={styles.summary} data-hero-motion>
            {siteConfig.description}
          </p>

          <div className={styles.actionsRow} data-hero-motion>
            <Button href="/#projects" variant="electric">
              <span>Explore My Work</span>
              <ArrowRightIcon width={15} height={15} />
            </Button>
            <Button href="/#contact" variant="secondary">
              Let&apos;s Connect
            </Button>

            <div className={styles.socials}>
              {github ? (
                <a
                  href={github.href}
                  className={styles.socialLink}
                  aria-label="Gaurav Chaudhary on GitHub"
                  {...safeExternalLinkProps(true)}
                >
                  <GithubIcon />
                </a>
              ) : null}
              {linkedin ? (
                <a
                  href={linkedin.href}
                  className={styles.socialLink}
                  aria-label="Gaurav Chaudhary on LinkedIn"
                  {...safeExternalLinkProps(true)}
                >
                  <LinkedinIcon />
                </a>
              ) : null}
            </div>
          </div>
        </div>

        <div className={styles.metaBar} data-hero-motion>
          <span>{siteConfig.availabilityNote}</span>
          <span className={styles.metaCenter}>
            Java · Spring Boot · PostgreSQL · REST APIs
          </span>
          <a href="#about" className={styles.metaRight}>
            <span>Scroll to explore</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
