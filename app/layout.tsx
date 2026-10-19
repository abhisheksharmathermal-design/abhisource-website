import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { WhatsApp } from '@/components/layout/WhatsApp';
import { site } from '@/lib/site';
import { ReduceMotion } from '@/components/layout/ReduceMotion';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'AbhiSource | Industrial Sourcing from India to the Gulf', template: '%s | AbhiSource' },
  description: 'Ahmedabad-based industrial and electrical product sourcing coordination for UAE and Gulf buyers and Indian manufacturers.',
  openGraph: {
    type: 'website',
    siteName: 'AbhiSource',
    title: 'AbhiSource | Industrial Sourcing India to Gulf',
    description: 'Industrial sourcing coordination connecting Indian manufacturing capabilities with Gulf requirements.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'AbhiSource industrial sourcing brand preview' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AbhiSource | Industrial Sourcing India to Gulf',
    description: 'Industrial sourcing coordination connecting Indian manufacturing capabilities with Gulf requirements.',
    images: ['/og.png'],
  },
  icons: {
    icon: [{ url: '/icon.png', type: 'image/png' }],
    apple: [{ url: '/apple-icon.png', type: 'image/png' }],
  },
  robots: { index: true, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'AbhiSource',
    url: site.url,
    email: site.email,
    telephone: site.phone,
    logo: `${site.url}/brand/logo-full.png`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Ahmedabad',
      addressRegion: 'Gujarat',
      addressCountry: 'IN',
    },
    sameAs: [site.linkedin],
    description: 'Independent industrial sourcing and coordination initiative.',
  };

  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
        <a className="sr-only focus:not-sr-only focus:absolute focus:z-[99] focus:bg-white focus:text-black focus:p-4" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsApp />
        <ReduceMotion />
      </body>
    </html>
  );
}
