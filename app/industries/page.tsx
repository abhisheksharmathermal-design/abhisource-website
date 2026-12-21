import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { CtaBand } from '@/components/ui/CtaBand';
import { industries } from '@/lib/industries';
import { Breadcrumbs } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Valves by Industry · Sugar, Dairy, Water',
  description:
    'How AbhiSource sources industrial valves for sugar mills, dairy plants, textile processing units, water supply EPC projects and chemical and pharma plants in India.',
  alternates: { canonical: '/industries' },
};

export default function IndustriesPage() {
  return (
    <>
      <Breadcrumbs trail={[['Industries', '/industries']]} />
      <PageHero
        eyebrow="Industries"
        title={<>Valves by <span className="accent">plant and service.</span></>}
        lead="Typical lines, valve types and materials for the plants we source for, and what to put in your RFQ. General guidance: your plant specification always decides."
      />
      <section className="section" style={{ paddingTop: 0 }} aria-label="Industries">
        <div className="container grid grid--3">
          {industries.map((ind, i) => (
            <Link key={ind.slug} href={`/industries/${ind.slug}`} className="card card--hover resource reveal" data-delay={String(i % 3)}>
              <p className="eyebrow" style={{ marginBottom: 6 }}>{String(i + 1).padStart(2, '0')}</p>
              <h2 className="card__title">{ind.name}</h2>
              <p>{ind.short}</p>
              <span className="text-link">Valves for {ind.name.split(' ')[0].toLowerCase()} {ind.slug === 'water-epc' ? 'projects' : 'plants'} <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden /></span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
