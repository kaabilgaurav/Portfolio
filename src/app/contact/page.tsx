import type { Metadata } from 'next';
import { ContactForm } from '@/components/ui/ContactForm';
import { ArrowUpRightIcon } from '@/components/ui/Icons';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { siteConfig } from '@/data/site';
import { buildPageMetadata } from '@/lib/metadata';
import { buildBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo';
import { safeExternalLinkProps } from '@/lib/utils';
import styles from './page.module.scss';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact',
  description:
    'Get in touch with Gaurav Chaudhary for backend engineering roles, internships, and software development opportunities.',
  path: '/contact',
});

export default function ContactPage() {
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ]),
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />
      <section className={styles.page} aria-labelledby="contact-page-heading">
        <div className={styles.inner}>
          <div className={styles.info}>
            <SectionHeading
              id="contact-page-heading"
              eyebrow="Contact"
              title="Have a project or opportunity in mind?"
              description={`Based in ${siteConfig.location}. Reach out directly via email, LinkedIn, GitHub, phone, or use the message form.`}
              level="h1"
            />

            <ul className={styles.channels}>
              {siteConfig.socialLinks.map((link) => {
                const isExternal =
                  link.platform !== 'email' && link.platform !== 'phone';
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={styles.channel}
                      {...safeExternalLinkProps(isExternal)}
                    >
                      <span className={styles.channelMeta}>
                        <span className={styles.channelLabel}>{link.label}</span>
                        <span className={styles.channelValue}>
                          {link.displayValue ?? link.href}
                        </span>
                      </span>
                      <ArrowUpRightIcon width={16} height={16} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
