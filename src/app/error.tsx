'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface ErrorPageProps {
  readonly error: Error & { digest?: string };
  readonly reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error('Unhandled route error:', error);
  }, [error]);

  return (
    <section
      className="container"
      style={{ paddingBlock: '6rem', display: 'grid', gap: '2rem' }}
      aria-labelledby="error-heading"
    >
      <SectionHeading
        id="error-heading"
        eyebrow="Error"
        title="Something went wrong"
        description="An unexpected error occurred while rendering this page."
        level="h1"
      />
      <div>
        <Button type="button" variant="primary" onClick={reset}>
          Try again
        </Button>
      </div>
    </section>
  );
}
