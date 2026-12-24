import { Button } from '@/components/ui/Button';
import { ArrowUpRightIcon, MailIcon } from '@/components/ui/Icons';
import { Reveal } from '@/components/motion/Reveal';
import { siteConfig } from '@/data/site';
import { safeExternalLinkProps } from '@/lib/utils';
import styles from './Contact.module.scss';

export function Contact() {
  const contactChannels = siteConfig.socialLinks.filter(
    (link) => link.platform !== 'email',
  );

  return (
    <section
      id="contact"
      className={styles.section}
      aria-labelledby="contact-heading"
    >
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.inner}>
        <Reveal className={styles.header}>
          <p className={styles.eyebrow}>06 / Contact</p>
          <h2 id="contact-heading" className={styles.heading}>
            Have a project or{' '}
            <span className={styles.accentWord}>opportunity</span> in mind?
          </h2>
          <p className={styles.subtitle}>
            Open to backend engineering roles, internships, and meaningful
            software development conversations. Reach out directly by email,
            LinkedIn, or phone.
          </p>
        </Reveal>

        <Reveal className={styles.actions} delay={0.06}>
          <Button href={`mailto:${siteConfig.email}`} variant="electric">
            <MailIcon />
            <span>Email Gaurav</span>
          </Button>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className={styles.channels}>
            {contactChannels.map((link) => {
              const isExternal = link.platform !== 'phone';
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={styles.channel}
                    {...safeExternalLinkProps(isExternal)}
                  >
                    <span className={styles.channelTop}>
                      <span className={styles.channelLabel}>{link.label}</span>
                      <ArrowUpRightIcon width={14} height={14} />
                    </span>
                    <span className={styles.channelValue}>
                      {link.displayValue ?? link.href}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
