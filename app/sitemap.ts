import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number][] = [
    ['/', 1], ['/rfq', 0.9], ['/products', 0.9], ['/how-we-work', 0.7], ['/manufacturers', 0.7], ['/about', 0.6], ['/privacy', 0.2],
  ];
  return pages.map(([path, priority]) => ({ url: `${site.url}${path}`, lastModified: now, changeFrequency: 'monthly', priority }));
}
