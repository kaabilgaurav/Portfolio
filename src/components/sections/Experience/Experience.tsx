import { Reveal } from '@/components/motion/Reveal';
import { experienceEntries } from '@/data/experience';
import styles from './Experience.module.scss';

export function Experience() {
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
            Hands-on ERP backend work in production workflows.
          </h2>
        </Reveal>

        <ol className={styles.timeline}>
          {experienceEntries.map((entry) => (
            <li key={entry.id}>
              <Reveal className={styles.item}>
                <span className={styles.node} aria-hidden="true" />

                <div className={styles.topRow}>
                  <div className={styles.roleBlock}>
                    <h3 className={styles.role}>{entry.role}</h3>
                    <p className={styles.organization}>
                      {entry.organization}
                      {entry.location ? ` · ${entry.location}` : ''}
                    </p>
                  </div>

                  <p className={styles.periodBadge}>
                    {entry.endDate === null ? (
                      <span className={styles.liveDot} aria-hidden="true" />
                    ) : null}
                    <span>
                      {entry.startDate} – {entry.endDate ?? 'Present'}
                    </span>
                  </p>
                </div>

                <p className={styles.summary}>{entry.summary}</p>

                <ul className={styles.highlights}>
                  {entry.highlights.map((item) => (
                    <li key={item} className={styles.highlight}>
                      <span className={styles.bullet} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <ul className={styles.stackList} aria-label="Technologies used">
                  {entry.stack.map((tech) => (
                    <li key={tech} className={styles.stackTag}>
                      {tech}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
