'use client';

import { motion } from 'framer-motion';
import { Reveal } from '@/components/motion/Reveal';
import { useReducedMotion } from '@/animations/hooks/useReducedMotion';
import { experienceEntries } from '@/data/experience';
import styles from './Experience.module.scss';

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      delay: Math.min(index * 0.055, 0.38),
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function Experience() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className={styles.section}
      aria-labelledby="experience-heading"
    >
      <div className={styles.inner}>
        <Reveal className={styles.header}>
          <p className={styles.eyebrow}>02 / Experience</p>
          <h2 id="experience-heading" className={styles.heading}>
            Building <span className={styles.accentWord}>multi-tenant</span> ERP
            systems in Java &amp; Spring Boot.
          </h2>
        </Reveal>

        <ol className={styles.timeline}>
          {experienceEntries.map((entry) => (
            <li key={entry.id}>
              <Reveal className={styles.item}>
                <span className={styles.node} aria-hidden="true" />
                <div className={styles.cardGlow} aria-hidden="true" />

                <div className={styles.topRow}>
                  <div className={styles.roleBlock}>
                    <p className={styles.organization}>{entry.organization}</p>
                    <h3 className={styles.role}>{entry.role}</h3>
                  </div>

                  <p className={styles.periodBadge}>
                    <span>
                      {entry.startDate} – {entry.endDate ?? 'Present'}
                    </span>
                  </p>
                </div>

                <dl className={styles.metaRow} aria-label="Role details">
                  {entry.employmentType ? (
                    <div className={styles.metaPill}>
                      <dt className="sr-only">Employment type</dt>
                      <dd>{entry.employmentType}</dd>
                    </div>
                  ) : null}
                  {entry.workMode ? (
                    <div className={styles.metaPill}>
                      <dt className="sr-only">Work mode</dt>
                      <dd>{entry.workMode}</dd>
                    </div>
                  ) : null}
                  {entry.location ? (
                    <div className={styles.metaPill}>
                      <dt className="sr-only">Location</dt>
                      <dd>{entry.location}</dd>
                    </div>
                  ) : null}
                </dl>

                <p className={styles.summary}>{entry.summary}</p>

                {entry.domains && entry.domains.length > 0 ? (
                  <div className={styles.domainBlock}>
                    <p className={styles.subLabel}>ERP Workflows</p>
                    <ul className={styles.domainList} aria-label="ERP workflows">
                      {entry.domains.map((domain) => (
                        <li key={domain} className={styles.domainChip}>
                          {domain}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className={styles.responsibilitiesBlock}>
                  <p className={styles.subLabel}>Key Responsibilities</p>
                  <ol className={styles.highlights}>
                    {entry.highlights.map((item, idx) => (
                      <motion.li
                        key={item}
                        className={styles.highlight}
                        custom={idx}
                        variants={itemVariants}
                        initial={prefersReducedMotion ? false : 'hidden'}
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                      >
                        <span className={styles.highlightIndex} aria-hidden="true">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className={styles.highlightText}>{item}</span>
                      </motion.li>
                    ))}
                  </ol>
                </div>

                <div className={styles.stackBlock}>
                  <p className={styles.subLabel}>Core Technologies</p>
                  <ul className={styles.stackList} aria-label="Technologies used">
                    {entry.stack.map((tech) => (
                      <li key={tech} className={styles.stackTag}>
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
