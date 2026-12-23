import type { Project } from '@/types/project';

/**
 * Verified featured projects (resume) + verified public GitHub repositories
 * inspected directly from github.com/kaabilgaurav.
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
  {
    slug: 'money-laundering-pattern',
    index: '03',
    category: 'Real-Time Analytics · Python',
    title: 'Money Laundering Pattern Detection Dashboard',
    summary:
      'Real-time anti-money-laundering monitoring dashboard combining a Flask + SocketIO backend, Isolation Forest anomaly detection, and interactive risk scoring charts.',
    contribution:
      'Built around Flask, Flask-SocketIO, Scikit-learn, Pandas/NumPy, and Chart.js to flag structuring, layering, smurfing, velocity, and round-amount patterns.',
    year: '2025',
    role: 'Developer',
    featured: false,
    visualType: 'repository',
    stack: ['Python', 'Flask', 'SocketIO', 'Scikit-learn', 'Chart.js'],
    highlights: [
      'Real-time transaction stream over WebSockets using Flask-SocketIO.',
      'Detection checks for structuring, layering, smurfing, velocity, geographic risk, and round-amount patterns.',
      'Unsupervised anomaly detection using Scikit-learn Isolation Forest with interactive Chart.js dashboard.',
    ],
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/kaabilgaurav/Money-Laundering-Pattern',
        kind: 'repository',
      },
    ],
  },
  {
    slug: 'chat-application',
    index: '04',
    category: 'Networking · Java Sockets',
    title: 'Chat Application (Java)',
    summary:
      'Console-based client-server messaging application built using Java TCP/IP socket programming.',
    contribution:
      'Implemented paired ChatServer and ChatClient programs supporting two-way terminal messaging and graceful disconnection via the exit command.',
    year: '2025',
    role: 'Developer',
    featured: false,
    visualType: 'repository',
    stack: ['Java', 'TCP/IP Sockets', 'OOP'],
    highlights: [
      'Direct client-server communication over TCP/IP sockets.',
      'Separate ChatServer.java and ChatClient.java runtime classes.',
      'Graceful session teardown using an exit command.',
    ],
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/kaabilgaurav/Chat-Application',
        kind: 'repository',
      },
    ],
  },
  {
    slug: 'expense-tracker',
    index: '05',
    category: 'Core Java · File I/O',
    title: 'Expense Tracker',
    summary:
      'Console-based Java application to record monthly income, categorize expenses, compute balances, and persist entries to disk.',
    contribution:
      'Structured Expense and ExpenseTracker classes using object-oriented programming and Java file handling backed by expenses.txt.',
    year: '2025',
    role: 'Developer',
    featured: false,
    visualType: 'repository',
    stack: ['Java', 'File I/O', 'OOP'],
    highlights: [
      'Captures monthly income and categorized expense entries.',
      'Generates summary reports for total income, expenses, and remaining balance.',
      'Persists records locally with Java File I/O in expenses.txt.',
    ],
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/kaabilgaurav/ExpenseTracker',
        kind: 'repository',
      },
    ],
  },
  {
    slug: 'recipe-book',
    index: '06',
    category: 'Web Fundamentals · Frontend',
    title: 'Recipe Book',
    summary:
      'Multi-page static HTML, CSS, and JavaScript recipe catalog organizing 15 individual recipe pages with shared navigation and styling.',
    contribution:
      'Built static markup, stylesheet, and interactive client script across an index, catalog view, and dedicated recipe pages.',
    year: '2026',
    role: 'Developer',
    featured: false,
    visualType: 'repository',
    stack: ['HTML', 'CSS', 'JavaScript'],
    highlights: [
      'Dedicated index, recipes listing, and 15 individual recipe pages.',
      'Shared stylesheet, client-side script, and local image assets directory.',
    ],
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/kaabilgaurav/Recipe-Book',
        kind: 'repository',
      },
    ],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
export const repositoryProjects = projects.filter((project) => !project.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
