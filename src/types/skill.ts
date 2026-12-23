export interface SkillCategory {
  readonly id: string;
  readonly index: string;
  readonly label: string;
  readonly summary: string;
  readonly items: readonly string[];
}
