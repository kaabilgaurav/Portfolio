import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';

export default function NotFound() {
  return (
    <section
      className="container"
      style={{ paddingBlock: '6rem', display: 'grid', gap: '2rem' }}
      aria-labelledby="not-found-heading"
    >
      <SectionHeading
        id="not-found-heading"
        eyebrow="404"
        title="Page not found"
        description="The page you requested does not exist or has moved."
        level="h1"
      />
      <div>
        <Button href="/" variant="primary">
          Back to home
        </Button>
      </div>
    </section>
  );
}
