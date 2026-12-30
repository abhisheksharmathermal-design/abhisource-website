import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { industries } from '@/lib/industries';
import { valves, castings } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number][] = [
    ['/', 1], ['/rfq', 0.9], ['/products', 0.9],
    ...[...valves, ...castings].map((p): [string, number] => [`/products/${p.slug}`, 0.8]), ['/replacement', 0.8], ['/industries', 0.8],
    ...industries.map((i): [string, number] => [`/industries/${i.slug}`, 0.7]),
    ['/sample-quote', 0.7], ['/how-we-work', 0.7], ['/manufacturers', 0.7],
    ['/guides', 0.6], ['/guides/valve-materials', 0.6], ['/guides/how-to-write-a-valve-rfq', 0.6], ['/guides/butterfly-valves-water-supply', 0.6], ['/products/sg-iron-castings', 0.8],
    ['/hi', 0.6], ['/gu', 0.6], ['/about', 0.6], ['/rfq/status', 0.3], ['/privacy', 0.2],
  ];
  const langAlt = { languages: { en: `${site.url}/`, hi: `${site.url}/hi`, gu: `${site.url}/gu` } };
  return pages.map(([path, priority]) => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority,
    ...(['/', '/hi', '/gu'].includes(path) ? { alternates: langAlt } : {}),
  }));
}
