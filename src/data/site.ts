import type { CertificationEntry, EducationEntry, SiteConfig } from '@/types/site';

export const siteConfig: SiteConfig = {
  name: 'Gaurav Chaudhary',
  shortName: 'GAURAV.',
  role: 'Developer',
  tagline: 'Backend systems, REST APIs, and database-driven applications.',
  description:
    'Computer Science undergraduate and Software Engineer building multi-tenant backend systems with Java 21, Spring Boot, Spring Security, REST APIs, and PostgreSQL.',
  longBio: [
    'I am a Computer Science undergraduate at IPS Academy, Indore (2023–2027) with full-time experience as a Software Engineer at IT SOFTLAB (June 2026 – December 2026), working on multi-tenant ERP backend development with Java 21, Spring Boot, Spring Security, and PostgreSQL.',
    'My work focuses on translating real operational requirements into structured backend modules — designing REST APIs, implementing business logic, integrating relational databases, and debugging application workflows across API and data layers.',
    'Alongside Java and Spring Boot, I have built backend services with Python and Django, explored socket programming and real-time dashboards, and stay grounded in core fundamentals: object-oriented design, SQL, clean API contracts, and consistent version control with Git and GitHub.',
  ],
  locale: 'en_IN',
  email: 'tech.gauravchaudhary@gmail.com',
  phone: '+91 8770799665',
  location: 'Indore, India',
  availabilityNote: 'Software Engineer · Indore, India',
  twitterHandle: null,
  socialLinks: [
    {
      label: 'GitHub',
      href: 'https://github.com/kaabilgaurav',
      platform: 'github',
      displayValue: 'github.com/kaabilgaurav',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/gauravchaudhary10/',
      platform: 'linkedin',
      displayValue: 'linkedin.com/in/gauravchaudhary10',
    },
    {
      label: 'Email',
      href: 'mailto:tech.gauravchaudhary@gmail.com',
      platform: 'email',
      displayValue: 'tech.gauravchaudhary@gmail.com',
    },
    {
      label: 'Phone',
      href: 'tel:+918770799665',
      platform: 'phone',
      displayValue: '+91 8770799665',
    },
  ],
};

export const educationEntries: readonly EducationEntry[] = [
  {
    id: 'ips-academy',
    institution: 'IPS Academy, Indore',
    degree: 'Bachelor of Technology in Computer Science',
    period: '2023 – 2027',
    scoreLabel: 'CGPA',
    scoreValue: '7.0',
    location: 'Indore, India',
  },
  {
    id: 'kv-betul',
    institution: 'Kendriya Vidyalaya, Betul',
    degree: 'Class 12 — PCM',
    period: '2022 – 2023',
    scoreLabel: 'Percentage',
    scoreValue: '68.5%',
    location: 'Betul, India',
  },
  {
    id: 'aps-ferozepur',
    institution: 'Army Public School, Ferozepur Cantt.',
    degree: 'Class 10',
    period: '2020 – 2021',
    scoreLabel: 'Percentage',
    scoreValue: '76.8%',
    location: 'Ferozepur Cantt., India',
  },
];

export const certifications: readonly CertificationEntry[] = [
  {
    id: 'java-iitb',
    title: 'Java Programming Training',
    issuer: 'IIT Bombay',
    category: 'Language',
  },
  {
    id: 'core-java-sterling',
    title: 'Core Java Certification',
    issuer: 'Sterling Institute',
    category: 'Language',
  },
  {
    id: 'postgres-iitb',
    title: 'RDBMS PostgreSQL Training',
    issuer: 'IIT Bombay',
    category: 'Database',
  },
  {
    id: 'python-iitb',
    title: 'Python 3.4.3 Training',
    issuer: 'IIT Bombay',
    category: 'Language',
  },
  {
    id: 'deloitte-cyber',
    title: 'Cyber Job Simulation',
    issuer: 'Deloitte',
    category: 'Security',
  },
];
