import { Reveal } from '@/components/motion/Reveal';
import { siteConfig } from '@/data/site';
import styles from './About.module.scss';

const ENGINEERING_PILLARS = [
  {
    index: '01',
    title: 'Backend & APIs',
    description: 'REST APIs, business logic, and modular service code in Java, Spring Boot, and Django.',
  },
  {
    index: '02',
    title: 'Relational Data',
    description: 'PostgreSQL and MySQL integration built around clear schemas and transactional workflows.',
  },
  {
    index: '03',
    title: 'ERP & Debugging',
    description: 'Hands-on troubleshooting across API and database layers inside active enterprise modules.',
  },
] as const;

export function About() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-heading">
      <div className={styles.inner}>
        <Reveal className={styles.lead}>
          <p className={styles.eyebrow}>01 / About</p>
          <h2 id="about-heading" className={styles.heading}>
            Focused on the{' '}
            <span className={styles.accentWord}>systems</span> behind the
            screen.
          </h2>
          <p className={styles.meta}>
            B.Tech CSE · IPS Academy, Indore · 2023–2027
          </p>
        </Reveal>

        <div className={styles.body}>
          <Reveal className={styles.paragraphs} delay={0.06}>
            {siteConfig.longBio.map((paragraph) => (
              <p key={paragraph} className={styles.paragraph}>
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <ul className={styles.pillars}>
              {ENGINEERING_PILLARS.map((pillar) => (
                <li key={pillar.index} className={styles.pillar}>
                  <span className={styles.pillarIndex}>{pillar.index}</span>
                  <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                  <p className={styles.pillarCopy}>{pillar.description}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
