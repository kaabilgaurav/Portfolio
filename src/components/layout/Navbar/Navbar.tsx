'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { mainNavItems } from '@/data/navigation';
import { siteConfig } from '@/data/site';
import {
  ArrowUpRightIcon,
  CloseIcon,
  MenuIcon,
} from '@/components/ui/Icons';
import { cn, safeExternalLinkProps } from '@/lib/utils';
import styles from './Navbar.module.scss';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className={cn(styles.header, scrolled && styles.scrolled)}>
      <div className={styles.inner}>
        <div className={cn(styles.bar, scrolled && styles.barScrolled)}>
          <Link
            href="/"
            className={styles.brand}
            aria-label={`${siteConfig.name} home`}
            onClick={() => setMenuOpen(false)}
          >
            <span className={styles.brandDot} aria-hidden="true" />
            <span>{siteConfig.shortName}</span>
          </Link>

          <nav aria-label="Primary navigation" className={styles.desktopNav}>
            <ul className={styles.navList}>
              {mainNavItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={styles.navLink}
                    {...safeExternalLinkProps(item.external)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.right}>
            <Link href="/#contact" className={styles.contactCta}>
              <span>Contact</span>
              <ArrowUpRightIcon width={14} height={14} />
            </Link>

            <button
              type="button"
              className={styles.menuButton}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className={styles.mobileMenu}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className={styles.mobileList}>
              {mainNavItems.map((item, idx) => (
                <li key={item.href} className={styles.mobileItem}>
                  <Link
                    href={item.href}
                    className={styles.mobileLink}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className={styles.mobileIndex}>0{idx + 1}</span>
                    <span>{item.label}</span>
                    <ArrowUpRightIcon className={styles.mobileArrow} />
                  </Link>
                </li>
              ))}
              <li className={styles.mobileItem}>
                <Link
                  href="/#contact"
                  className={styles.mobileLink}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className={styles.mobileIndex}>06</span>
                  <span>Contact</span>
                  <ArrowUpRightIcon className={styles.mobileArrow} />
                </Link>
              </li>
            </ul>

            <div className={styles.mobileFooter}>
              <p>{siteConfig.availabilityNote}</p>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
