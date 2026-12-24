import type { ExperienceEntry } from '@/types/experience';

export const experienceEntries: readonly ExperienceEntry[] = [
  {
    id: 'it-softlab-software-engineer',
    role: 'Software Engineer',
    organization: 'IT SOFTLAB',
    employmentType: 'Full-time',
    location: 'Indore, Madhya Pradesh, India',
    workMode: 'On-site',
    startDate: 'June 2026',
    endDate: 'December 2026',
    summary:
      'Contributed to backend engineering for a multi-tenant ERP platform built with Java 21, Spring Boot, Spring Security, and PostgreSQL across core enterprise operations.',
    domains: [
      'Fleet Management',
      'Warehouse Management',
      'Inventory',
      'Procurement',
      'Production',
      'Quality Control',
    ],
    highlights: [
      'Contributed to the development of a multi-tenant ERP application using Java 21, Spring Boot, Spring Security, and PostgreSQL.',
      'Developed and maintained RESTful APIs for business modules, implementing backend business logic, validation, and database operations.',
      'Worked on Fleet Management, Warehouse Management, Inventory, Procurement, Production, and Quality Control workflows.',
      'Implemented role-based access control (RBAC), JWT authentication, and organization-level data isolation to support secure multi-tenant operations.',
      'Worked with Spring Data JPA, Hibernate, Flyway, and PostgreSQL for database interactions, entity management, and schema migrations.',
      'Debugged and resolved backend issues, performed API testing using Postman, and contributed to QA and regression testing.',
      'Collaborated with frontend developers to integrate backend services and support end-to-end business workflows.',
      'Contributed to deploying and testing the ERP application in cloud-based development and deployment environments.',
    ],
    stack: [
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'PostgreSQL',
      'Spring Data JPA',
      'Hibernate',
      'Flyway',
      'JWT',
      'RBAC',
      'REST APIs',
      'Postman',
    ],
  },
];
