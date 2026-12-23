import type { SkillCategory } from '@/types/skill';

export const skillCategories: readonly SkillCategory[] = [
  {
    id: 'languages',
    index: '01',
    label: 'Languages',
    summary: 'Core programming and relational query languages used for backend logic and data handling.',
    items: ['Java', 'SQL'],
  },
  {
    id: 'backend-frameworks',
    index: '02',
    label: 'Backend & Frameworks',
    summary: 'Server-side frameworks and API architectures powering business workflows and integrations.',
    items: ['Spring Boot', 'Django', 'REST APIs'],
  },
  {
    id: 'databases',
    index: '03',
    label: 'Databases',
    summary: 'Relational databases for structured schemas, transactional integrity, and backend integration.',
    items: ['PostgreSQL', 'MySQL'],
  },
  {
    id: 'tools',
    index: '04',
    label: 'Developer Tools',
    summary: 'Version control and API testing workflows used across day-to-day backend engineering.',
    items: ['Git', 'GitHub', 'Postman'],
  },
  {
    id: 'concepts',
    index: '05',
    label: 'Core Concepts',
    summary: 'Foundational engineering practices applied to maintainable enterprise applications.',
    items: [
      'Object-Oriented Programming',
      'Backend Development',
      'API Integration',
      'Debugging',
    ],
  },
];
