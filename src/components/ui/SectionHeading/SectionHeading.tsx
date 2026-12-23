import styles from './SectionHeading.module.scss';

interface SectionHeadingProps {
  readonly eyebrow?: string;
  readonly title: string;
  readonly description?: string;
  readonly level?: 'h1' | 'h2' | 'h3';
  readonly id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  level = 'h2',
  id,
}: SectionHeadingProps) {
  const HeadingTag = level;

  return (
    <header className={styles.header}>
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <HeadingTag id={id} className={styles.title}>
        {title}
      </HeadingTag>
      {description ? <p className={styles.description}>{description}</p> : null}
    </header>
  );
}
