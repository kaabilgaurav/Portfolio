export interface ExperienceEntry {
  readonly id: string;
  readonly role: string;
  readonly organization: string;
  readonly location?: string;
  readonly startDate: string;
  readonly endDate: string | null;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly stack: readonly string[];
}
