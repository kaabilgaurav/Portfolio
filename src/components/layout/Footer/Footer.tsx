'use client';

import Link from 'next/link';
import { footerNavItems } from '@/data/navigation';
import { siteConfig } from '@/data/site';
import { ArrowUpIcon, ArrowUpRightIcon } from '@/components/ui/Icons';
import { safeExternalLinkProps } from '@/lib/utils';
import styles from './Footer.module.scss';

export function Footer() {
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.identity}>
            <Link href="/" className={styles.brand}>
              <span className={styles.brandDot} aria-hidden="true" />
              {siteConfig.shortName}
            </Link>
            <p className={styles.tagline}>
              {siteConfig.name} — {siteConfig.role} · {siteConfig.location}
            </p>
          </div>

          <div className={styles.columns}>
            <nav aria-label="Footer navigation" className={styles.col}>
              <h2 className={styles.colHeading}>Navigation</h2>
              <ul className={styles.list}>
                {footerNavItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={styles.link}
                      {...safeExternalLinkProps(item.external)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className={styles.col}>
              <h2 className={styles.colHeading}>Connect</h2>
              <ul className={styles.list}>
                {siteConfig.socialLinks
                  .filter((link) => link.platform !== 'phone')
                  .map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        className={styles.link}
                        {...safeExternalLinkProps(link.platform !== 'email')}
                      >
                        <span>{link.label}</span>
                        <ArrowUpRightIcon width={13} height={13} />
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            © {year} {siteConfig.name}. Built with Next.js, TypeScript &amp; SCSS.
          </p>

          <button
            type="button"
            className={styles.backToTop}
            onClick={handleBackToTop}
          >
            <span>Back to top</span>
            <ArrowUpIcon width={14} height={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
