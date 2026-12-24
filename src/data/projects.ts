import type { Project } from '@/types/project';

/**
 * Verified featured projects.
 * No fabricated metrics, screenshots, or unverified live URLs.
 */
export const projects: readonly Project[] = [
  {
    slug: 'dealer-management-system',
    index: '01',
    category: 'Enterprise Backend · Spring Boot',
    title: 'Dealer Management System (DMS)',
    shortTitle: 'DMS Platform',
    summary:
      'Backend functionality for a dealer management platform covering dealer onboarding, inventory, orders, deliveries, sales, finance, and credit operations.',
    contribution:
      'Built Spring Boot REST APIs, PostgreSQL integration, domain business logic, and role-based access control across core operational modules.',
    year: 'Featured',
    role: 'Backend Developer',
    featured: true,
    visualType: 'dms-architecture',
    deploymentNote: 'Frontend hosted on Vercel · Backend hosted on Render',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'REST APIs', 'RBAC'],
    modules: [
      'Dealer Management',
      'Inventory',
      'Orders',
      'Deliveries',
      'Sales',
      'Finance & Credit',
    ],
    highlights: [
      'Designed and implemented Spring Boot REST APIs supporting multi-module dealer operations.',
      'Integrated PostgreSQL for persistent transactional records spanning dealers, inventory, orders, sales, and finance.',
      'Enforced role-based access control across operational workflows.',
      'Separated deployment topology with the frontend hosted on Vercel and the backend service hosted on Render.',
    ],
    links: [],
  },
  {
    slug: 'supply-chain-logistics-platform',
    index: '02',
    category: 'Workflow Engineering · Django',
    title: 'Supply Chain Logistics Management Platform',
    shortTitle: 'Supply Chain Platform',
    summary:
      'Backend platform managing inventory, warehouses, order processing, shipment scheduling, and end-to-end logistics workflows.',
    contribution:
      'Developed Django REST APIs and PostgreSQL data integration modeling the full order-to-delivery lifecycle from stock verification through delivery.',
    year: 'Featured',
    role: 'Backend Developer',
    featured: true,
    visualType: 'logistics-pipeline',
    stack: ['Python', 'Django', 'PostgreSQL', 'REST APIs'],
    workflowSteps: [
      { label: 'Stock Verification', detail: 'Inventory availability check' },
      { label: 'Fulfillment', detail: 'Order allocation & warehouse prep' },
      { label: 'Packing', detail: 'Shipment packaging stage' },
      { label: 'Shipment', detail: 'Scheduling & dispatch' },
      { label: 'Logistics', detail: 'Transit tracking workflow' },
      { label: 'Delivery', detail: 'Final order completion' },
    ],
    highlights: [
      'Built Django REST APIs for inventory, warehouse, order management, and shipment scheduling.',
      'Integrated PostgreSQL to coordinate relational state across fulfillment stages.',
      'Modeled end-to-end order-to-delivery workflows covering stock verification, fulfillment, packing, shipment, logistics, and delivery.',
    ],
    links: [],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
