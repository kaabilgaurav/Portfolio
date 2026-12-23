export interface SocialLink {
  readonly label: string;
  readonly href: string;
  readonly platform: 'github' | 'linkedin' | 'x' | 'email' | 'phone' | 'website' | 'other';
  readonly displayValue?: string;
}

export interface EducationEntry {
  readonly id: string;
  readonly institution: string;
  readonly degree: string;
  readonly period: string;
  readonly scoreLabel: string;
  readonly scoreValue: string;
  readonly location?: string;
}

export interface CertificationEntry {
  readonly id: string;
  readonly title: string;
  readonly issuer: string;
  readonly category: 'Backend' | 'Language' | 'Database' | 'Security';
}

export interface SiteConfig {
  readonly name: string;
  readonly shortName: string;
  readonly role: string;
  readonly tagline: string;
  readonly description: string;
  readonly longBio: readonly string[];
  readonly locale: string;
  readonly email: string;
  readonly phone: string;
  readonly location: string;
  readonly availabilityNote: string;
  readonly twitterHandle: string | null;
  readonly socialLinks: readonly SocialLink[];
}
