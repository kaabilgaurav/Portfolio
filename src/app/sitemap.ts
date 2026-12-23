import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { getSiteUrl } from '@/lib/env';
import { buildAbsoluteUrl } from '@/lib/utils';

const STATIC_ROUTES = [
  { path: '/', changeFrequency: 'monthly' as const, priority: 1 },
  { path: '/about', changeFrequency: 'monthly' as const, priority: 0.8 },
  { path: '/projects', changeFrequency: 'weekly' as const, priority: 0.9 },
  { path: '/contact', changeFrequency: 'yearly' as const, priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  const projectRoutes = projects.map((project) => ({
    url: buildAbsoluteUrl(siteUrl, `/projects/${project.slug}`),
    lastModified,
    changeFrequency: 'monthly' as const,
    priority: project.featured ? 0.85 : 0.7,
  }));

  return [
    ...STATIC_ROUTES.map((route) => ({
      url: buildAbsoluteUrl(siteUrl, route.path),
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...projectRoutes,
  ];
}
