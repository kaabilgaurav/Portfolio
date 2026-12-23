import Link from 'next/link';
import { Reveal } from '@/components/motion/Reveal';
import { ProjectVisual } from '@/components/ui/ProjectVisual';
import { ArrowUpRightIcon } from '@/components/ui/Icons';
import { featuredProjects, repositoryProjects } from '@/data/projects';
import { cn, safeExternalLinkProps } from '@/lib/utils';
import styles from './Projects.module.scss';

export function Projects() {
  return (
    <section
      id="projects"
      className={styles.section}
      aria-labelledby="projects-heading"
    >
      <div className={styles.inner}>
        <Reveal className={styles.headerRow}>
          <div className={styles.header}>
            <p className={styles.eyebrow}>03 / Selected Work</p>
            <h2 id="projects-heading" className={styles.heading}>
              Backend architecture &amp;{' '}
              <span className={styles.accentWord}>verified</span> builds.
            </h2>
          </div>

          <Link href="/projects" className={styles.allLink}>
            <span>View all projects</span>
            <ArrowUpRightIcon width={14} height={14} />
          </Link>
        </Reveal>

        <div className={styles.featuredList}>
          {featuredProjects.map((project, index) => (
            <Reveal key={project.slug}>
              <article
                className={cn(styles.plate, index % 2 === 1 && styles.plateReversed)}
              >
                <div className={styles.visualCol}>
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`View architecture details for ${project.title}`}
                  >
                    <ProjectVisual project={project} />
                  </Link>
                </div>

                <div className={styles.copyCol}>
                  <div className={styles.metaTop}>
                    <span className={styles.index}>{project.index}</span>
                    <span className={styles.category}>{project.category}</span>
                  </div>

                  <h3 className={styles.title}>
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>

                  <p className={styles.summary}>{project.summary}</p>
                  <p className={styles.contribution}>{project.contribution}</p>

                  <ul className={styles.stackRow} aria-label="Technology stack">
                    {project.stack.map((tech) => (
                      <li key={tech} className={styles.stackChip}>
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {project.deploymentNote ? (
                    <p className={styles.deploymentNote}>{project.deploymentNote}</p>
                  ) : null}

                  <Link href={`/projects/${project.slug}`} className={styles.caseLink}>
                    <span>Explore project details</span>
                    <ArrowUpRightIcon width={16} height={16} />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className={styles.moreBlock}>
          <h3 className={styles.moreHeading}>More repositories on GitHub</h3>
          <ul className={styles.repoList}>
            {repositoryProjects.map((project) => {
              const repoLink = project.links[0];
              const href = repoLink?.href ?? `/projects/${project.slug}`;
              const isExternal = Boolean(repoLink);

              return (
                <li key={project.slug} className={styles.repoRow}>
                  <a
                    href={href}
                    className={styles.repoLink}
                    {...safeExternalLinkProps(isExternal)}
                  >
                    <span className={styles.repoIndex}>{project.index}</span>
                    <span className={styles.repoTitleGroup}>
                      <span className={styles.repoCategory}>{project.category}</span>
                      <span className={styles.repoTitle}>{project.title}</span>
                    </span>
                    <span className={styles.repoStack}>
                      {project.stack.slice(0, 3).join(' · ')}
                    </span>
                    <ArrowUpRightIcon className={styles.repoArrow} width={18} height={18} />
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
