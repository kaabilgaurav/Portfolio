import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Contact } from '@/components/sections/Contact';
import { Button } from '@/components/ui/Button';
import { ArrowUpRightIcon } from '@/components/ui/Icons';
import { ProjectVisual } from '@/components/ui/ProjectVisual';
import { getProjectBySlug, projects } from '@/data/projects';
import { buildPageMetadata } from '@/lib/metadata';
import { buildBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo';
import styles from './page.module.scss';

interface ProjectDetailPageProps {
  readonly params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return buildPageMetadata({
      title: 'Project Not Found',
      path: `/projects/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects' },
      { name: project.title, path: `/projects/${project.slug}` },
    ]),
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />

      <section className={styles.hero} aria-labelledby="project-title">
        <div className={styles.inner}>
          <Link href="/projects" className={styles.backLink}>
            ← All projects
          </Link>

          <p className={styles.eyebrow}>
            {project.index} / {project.category}
          </p>
          <h1 id="project-title" className={styles.title}>
            {project.title}
          </h1>
          <p className={styles.summary}>{project.summary}</p>

          <dl className={styles.metaGrid}>
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>Role</dt>
              <dd className={styles.metaValue}>{project.role}</dd>
            </div>
            <div className={styles.metaItem}>
              <dt className={styles.metaLabel}>Timeline</dt>
              <dd className={styles.metaValue}>{project.year}</dd>
            </div>
            {project.deploymentNote ? (
              <div className={styles.metaItem}>
                <dt className={styles.metaLabel}>Deployment</dt>
                <dd className={styles.metaValue}>{project.deploymentNote}</dd>
              </div>
            ) : null}
          </dl>
        </div>
      </section>

      <section className={styles.content} aria-label="Project details">
        <div className={styles.contentGrid}>
          <div className={styles.detailCol}>
            <div className={styles.block}>
              <h2 className={styles.blockTitle}>Engineering Contribution</h2>
              <p className={styles.blockText}>{project.contribution}</p>
            </div>

            <div className={styles.block}>
              <h2 className={styles.blockTitle}>Verified Scope</h2>
              <ul className={styles.list}>
                {project.highlights.map((highlight) => (
                  <li key={highlight} className={styles.listItem}>
                    <span className={styles.dot} aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.block}>
              <h2 className={styles.blockTitle}>Technology Stack</h2>
              <ul className={styles.stackRow}>
                {project.stack.map((tech) => (
                  <li key={tech} className={styles.stackChip}>
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {project.links.length > 0 ? (
              <div className={styles.actions}>
                {project.links.map((link) => (
                  <Button
                    key={link.href}
                    href={link.href}
                    variant="electric"
                    external
                  >
                    <span>{link.label}</span>
                    <ArrowUpRightIcon width={14} height={14} />
                  </Button>
                ))}
              </div>
            ) : null}
          </div>

          {project.visualType !== 'repository' ? (
            <div>
              <ProjectVisual project={project} />
            </div>
          ) : null}
        </div>
      </section>

      <Contact />
    </>
  );
}
