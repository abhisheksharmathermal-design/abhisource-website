import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Manrope, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFab } from '@/components/layout/WhatsAppFab';
import { RevealObserver } from '@/components/ui/RevealObserver';
import { Analytics } from '@/components/layout/Analytics';
import { site } from '@/lib/site';

const display = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500'], style: ['normal', 'italic'], variable: '--font-display', display: 'swap' });
const sans = Manrope({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

const description =
  'AbhiSource is a valve and casting sourcing desk in Ahmedabad, Gujarat. Send one RFQ and get up to 3 verified factory quotes for industrial valves and castings from Indian manufacturers. Factory rates, zero markup.';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'AbhiSource | Industrial Valve Suppliers India · Valve Sourcing Gujarat',
    template: '%s | AbhiSource',
  },
  description,
  applicationName: 'AbhiSource',
  keywords: ['industrial valve suppliers India', 'valve sourcing Gujarat', 'valve RFQ', 'valve castings Ahmedabad', 'butterfly valve supplier', 'gate valve manufacturer India'],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'AbhiSource',
    locale: 'en_IN',
    title: 'AbhiSource | Factory rates. Zero markup.',
    description: site.promise,
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'AbhiSource - valve and casting sourcing desk, Ahmedabad' }],
  },
  twitter: { card: 'summary_large_image', title: 'AbhiSource | Factory rates. Zero markup.', description: site.promise, images: ['/og.png'] },
  robots: { index: true, follow: true },
  // Bing Webmaster Tools ownership check. Keep this, or Bing un-verifies the site.
  verification: { other: { 'msvalidate.01': '8503657179809C6BDAF654F3F2FB8BE1' } },
};

export const viewport: Viewport = { themeColor: '#06162B', width: 'device-width', initialScale: 1 };

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      name: site.name,
      alternateName: ['Abhi Source', 'abhisource.in'],
      url: `${site.url}/`,
      inLanguage: ['en-IN', 'hi-IN', 'gu-IN'],
      publisher: { '@id': `${site.url}/#org` },
    },
    {
      '@type': 'Organization',
      '@id': `${site.url}/#org`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/brand/abhisource-logo-full.jpg`,
      email: site.email,
      telephone: site.phone.schema,
      slogan: site.tagline,
      founder: { '@type': 'Person', name: site.founder, image: `${site.url}/images/founder-abhishek-sharma.jpg` },
      sameAs: [site.linkedin, site.instagram.url],
      contactPoint: [{ '@type': 'ContactPoint', telephone: site.phone.schema, email: site.email, contactType: 'sales', areaServed: 'IN' }],
    },
    {
      '@type': 'LocalBusiness',
      '@id': `${site.url}/#business`,
      name: site.name,
      description,
      url: site.url,
      image: [`${site.url}/og.png`, `${site.url}/brand/abhisource-logo-full.jpg`],
      email: site.email,
      telephone: site.phone.schema,
      address: { '@type': 'PostalAddress', addressLocality: 'Ahmedabad', addressRegion: 'Gujarat', addressCountry: 'IN' },
      geo: { '@type': 'GeoCoordinates', latitude: 23.02, longitude: 72.57 },
      areaServed: ['India', 'Middle East'],
      parentOrganization: { '@id': `${site.url}/#org` },
      identifier: { '@type': 'PropertyValue', propertyID: 'Udyam Registration Number', value: site.udyam },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFab />
        <RevealObserver />
        <Analytics />
      </body>
    </html>
  );
}
