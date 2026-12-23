import { Reveal } from '@/components/motion/Reveal';
import { certifications, educationEntries } from '@/data/site';
import styles from './Education.module.scss';

export function Education() {
  return (
    <section
      id="education"
      className={styles.section}
      aria-labelledby="education-heading"
    >
      <div className={styles.inner}>
        <Reveal className={styles.header}>
          <p className={styles.eyebrow}>05 / Education &amp; Certifications</p>
          <h2 id="education-heading" className={styles.heading}>
            Academic foundation &amp; continuous training.
          </h2>
        </Reveal>

        <div className={styles.columns}>
          <Reveal className={styles.col}>
            <h3 className={styles.colTitle}>Education</h3>
            <ol className={styles.eduList}>
              {educationEntries.map((edu) => (
                <li key={edu.id} className={styles.eduItem}>
                  <div className={styles.eduTop}>
                    <h4 className={styles.institution}>{edu.institution}</h4>
                    <span className={styles.period}>{edu.period}</span>
                  </div>
                  <p className={styles.degree}>{edu.degree}</p>
                  <p className={styles.score}>
                    {edu.scoreLabel}: {edu.scoreValue}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal className={styles.col} delay={0.08}>
            <h3 className={styles.colTitle}>Certifications &amp; Training</h3>
            <ul className={styles.certGrid}>
              {certifications.map((cert) => (
                <li key={cert.id} className={styles.certItem}>
                  <span className={styles.certTitle}>{cert.title}</span>
                  <span className={styles.certMeta}>
                    <span className={styles.certIssuer}>{cert.issuer}</span>
                    <span className={styles.certTag}>{cert.category}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
