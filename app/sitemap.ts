import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

const routes = [
  { path: '', priority: 1, changeFrequency: 'weekly' as const },
  { path: '/gallery', priority: 0.95, changeFrequency: 'weekly' as const },
  { path: '/hezekiah-baker-jr', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/legacy', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/florida-landscapes', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/maine-landscapes', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/collector-guide', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/contact', priority: 0.6, changeFrequency: 'yearly' as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
