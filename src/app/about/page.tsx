import type { Metadata } from 'next';
import { About } from '@/components/sections/About';
import { Experience } from '@/components/sections/Experience';
import { Education } from '@/components/sections/Education';
import { Skills } from '@/components/sections/Skills';
import { Contact } from '@/components/sections/Contact';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { buildPageMetadata } from '@/lib/metadata';
import { buildBreadcrumbJsonLd, serializeJsonLd } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About',
  description:
    'Computer Science undergraduate and Software Engineer (Full-time, June 2026 – December 2026) at IT SOFTLAB in Indore working with Java 21, Spring Boot, Spring Security, PostgreSQL, and REST APIs.',
  path: '/about',
});

export default function AboutPage() {
  const breadcrumbJsonLd = serializeJsonLd(
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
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
          paddingBottom: 'clamp(2.5rem, 5vw, 4rem)',
        }}
        aria-labelledby="about-page-heading"
      >
        <SectionHeading
          id="about-page-heading"
          eyebrow="About Gaurav Chaudhary"
          title="Backend engineering rooted in clear fundamentals."
          description="Software Engineer at IT SOFTLAB (Full-time, June 2026 – December 2026) and B.Tech Computer Science student at IPS Academy, Indore."
          level="h1"
        />
      </section>
      <About />
      <Experience />
      <Skills />
      <Education />
      <Contact />
    </>
  );
}
