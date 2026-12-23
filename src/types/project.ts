export interface ProjectImage {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface ProjectLink {
  readonly label: string;
  readonly href: string;
  readonly kind: 'live' | 'repository' | 'case-study';
}

export interface ProjectArchitectureNode {
  readonly label: string;
  readonly detail: string;
}

export interface Project {
  readonly slug: string;
  readonly index: string;
  readonly category: string;
  readonly title: string;
  readonly shortTitle?: string;
  readonly summary: string;
  readonly contribution: string;
  readonly year: string;
  readonly role: string;
  readonly featured: boolean;
  readonly visualType: 'dms-architecture' | 'logistics-pipeline' | 'repository';
  readonly deploymentNote?: string;
  readonly stack: readonly string[];
  readonly highlights: readonly string[];
  readonly modules?: readonly string[];
  readonly workflowSteps?: readonly ProjectArchitectureNode[];
  readonly image?: ProjectImage;
  readonly links: readonly ProjectLink[];
}
