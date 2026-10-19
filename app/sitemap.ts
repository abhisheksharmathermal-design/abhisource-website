import type {MetadataRoute} from 'next';
import {site,nav} from '@/lib/site';
export default function sitemap():MetadataRoute.Sitemap {
  const paths = [...nav.map(n=>n.href), '/privacy'];
  return paths.map(path=>({
    url: `${site.url}${path}`,
    changeFrequency: 'monthly',
    priority: path === '/' ? 1 : path === '/privacy' ? 0.4 : 0.7,
  }));
}
