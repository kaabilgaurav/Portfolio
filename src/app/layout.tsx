import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { SmoothScrollProvider } from '@/components/motion/SmoothScrollProvider';
import { buildRootMetadata } from '@/lib/metadata';
import {
  buildPersonJsonLd,
  buildWebsiteJsonLd,
  serializeJsonLd,
} from '@/lib/seo';
import './globals.scss';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-sans',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-display',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-mono',
});

export const metadata: Metadata = buildRootMetadata();

export const viewport: Viewport = {
  themeColor: '#040507',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

interface RootLayoutProps {
  readonly children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  const websiteJsonLd = serializeJsonLd(buildWebsiteJsonLd());
  const personJsonLd = serializeJsonLd(buildPersonJsonLd());

  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: websiteJsonLd }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: personJsonLd }}
        />
        <SmoothScrollProvider syncWithGsap>
          <PageWrapper>{children}</PageWrapper>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
