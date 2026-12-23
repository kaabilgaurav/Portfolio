import type { Metadata } from 'next';
import { Projects } from '@/components/sections/Projects';
import { Contact } from '@/components/sections/Contact';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { buildPageMetadata } from '@/lib/metadata';
import { buildBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Projects',
  description:
    'Featured backend projects — Dealer Management System (Spring Boot, PostgreSQL) and Supply Chain Logistics Management Platform (Django, PostgreSQL) — plus verified GitHub repositories.',
  path: '/projects',
});

export default function ProjectsPage() {
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects' },
    ]),
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />
      <section
        className="container"
        style={{
          paddingTop: 'clamp(7.5rem, 12vw, 10rem)',
          paddingBottom: 'clamp(2rem, 4vw, 3rem)',
        }}
        aria-labelledby="projects-page-heading"
      >
        <SectionHeading
          id="projects-page-heading"
          eyebrow="Selected Work"
          title="Projects built around real workflows."
          description="Enterprise backend platforms, REST API integrations, and verified public repositories from GitHub."
          level="h1"
        />
      </section>
      <Projects />
      <Contact />
    </>
  );
}
