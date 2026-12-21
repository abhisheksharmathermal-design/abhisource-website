import { site } from '@/lib/site';

/** Renders one JSON-LD block for search engines. Nothing visible on the page. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/**
 * Breadcrumb trail for Google results ("abhisource.in › Guides › Valve materials").
 * Pass the pages after Home, in order, e.g. [['Guides', '/guides'], ['Valve materials', '/guides/valve-materials']].
 */
export function Breadcrumbs({ trail }: { trail: [string, string][] }) {
  const items = [['Home', '/'] as [string, string], ...trail];
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map(([name, path], i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name,
          item: `${site.url}${path === '/' ? '/' : path}`,
        })),
      }}
    />
  );
}

/** Article markup for buyer guides, written by the founder and published by AbhiSource. */
export function GuideArticle({ headline, description, path }: { headline: string; description: string; path: string }) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline,
        description,
        mainEntityOfPage: `${site.url}${path}`,
        url: `${site.url}${path}`,
        image: [`${site.url}/og.png`],
        inLanguage: 'en-IN',
        author: { '@type': 'Person', name: site.founder, url: `${site.url}/about` },
        publisher: { '@id': `${site.url}/#org` },
      }}
    />
  );
}
