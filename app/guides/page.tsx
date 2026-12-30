import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Download } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { CtaBand } from '@/components/ui/CtaBand';
import { rfqTemplate } from '@/lib/site';
import { Breadcrumbs } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Valve Buyer Guides · Materials and RFQ Writing',
  description:
    'Guides for valve buyers in India: body and seat materials (CI, DI, WCB, CF8M, EPDM, PTFE) and how to write a valve RFQ that gets comparable quotes.',
  alternates: { canonical: '/guides' },
};

const guides = [
  { href: '/guides/valve-materials', title: 'Valve materials, in plain words', text: 'CI, DI, WCB, LCB, CF8 and CF8M bodies; EPDM, NBR, PTFE and metal seats; where each is commonly used.' },
  { href: '/guides/how-to-write-a-valve-rfq', title: 'How to write a valve RFQ', text: 'The ten details factories need to quote, a worked example, and the gaps that slow quotes down.' },
  { href: '/guides/butterfly-valves-water-supply', title: 'Butterfly valves for water supply', text: 'PN10 or PN16, wafer or double flanged, CI or DI body, EPDM seat, IS 13095, and an RFQ checklist.' },
];

export default function GuidesPage() {
  return (
    <>
      <Breadcrumbs trail={[['Guides', '/guides']]} />
      <PageHero
        eyebrow="Buyer guides"
        title={<>Know what to ask for, <span className="accent">before you ask.</span></>}
        lead="Short, practical guides for purchase and maintenance teams. General guidance only: your specification and the manufacturer's datasheet decide."
      />
      <section className="section" style={{ paddingTop: 0 }} aria-label="Guides">
        <div className="container grid grid--3">
          {guides.map((g, i) => (
            <Link key={g.href} href={g.href} className="card card--hover resource reveal" data-delay={String(i)}>
              <h2 className="card__title">{g.title}</h2>
              <p>{g.text}</p>
              <span className="text-link">Read the guide <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden /></span>
            </Link>
          ))}
          <a href={rfqTemplate.href} download className="card card--hover resource reveal" data-delay="2">
            <h2 className="card__title">Valve RFQ template</h2>
            <p>Excel sheet with project details, line items and a how-to-fill tab. Attach it to your RFQ.</p>
            <span className="text-link">Download Excel <Download size={16} strokeWidth={1.5} aria-hidden /></span>
          </a>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
