import type { ExperienceEntry } from '@/types/experience';

export const experienceEntries: readonly ExperienceEntry[] = [
  {
    id: 'itsoftlab-intern',
    role: 'Software Developer Intern',
    organization: 'ITSoftLab Consultancy Services Pvt. Ltd.',
    location: 'Indore, India',
    startDate: 'June 2026',
    endDate: null,
    summary:
      "Independently contributing to backend development of the company's ongoing ERP project using Java, Spring Boot, and PostgreSQL.",
    highlights: [
      "Independently contributing to backend development of the company's ongoing ERP project using Java and Spring Boot.",
      'Developing REST APIs, backend business logic, database integration, and application workflows using Spring Boot and PostgreSQL.',
      'Implementing and maintaining backend modules.',
      'Troubleshooting functional issues and resolving API and database-related problems.',
      'Collaborating with frontend and other development team members.',
      'Using Git/GitHub for version control.',
    ],
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'REST APIs', 'Git', 'GitHub'],
  },
];
