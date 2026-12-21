import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowLeft, Download, Info } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { CtaBand } from '@/components/ui/CtaBand';
import { industries, industryBySlug } from '@/lib/industries';
import { rfqTemplate } from '@/lib/site';
import { Breadcrumbs } from '@/components/seo/JsonLd';

export const dynamicParams = false;
export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const ind = industryBySlug((await params).slug);
  if (!ind) return {};
  return { title: ind.metaTitle, description: ind.metaDescription, alternates: { canonical: `/industries/${ind.slug}` } };
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const ind = industryBySlug((await params).slug);
  if (!ind) notFound();
  const others = industries.filter((i) => i.slug !== ind.slug);

  return (
    <>
      <Breadcrumbs trail={[['Industries', '/industries'], [ind.name, `/industries/${ind.slug}`]]} />
      <PageHero eyebrow={`Industries · ${ind.name}`} title={<>Valves for <span className="accent">{ind.name.toLowerCase()}.</span></>} lead={ind.intro}>
        <div className="btn-row" style={{ marginTop: 32 }}>
          <Link href={`/rfq?category=${encodeURIComponent(ind.categories[0].category)}`} className="btn">Send your RFQ <ArrowRight size={17} strokeWidth={1.5} aria-hidden /></Link>
          <a href={rfqTemplate.href} download className="btn btn--ghost"><Download size={17} strokeWidth={1.5} aria-hidden /> RFQ template (Excel)</a>
        </div>
      </PageHero>

      <section className="section section--paper" aria-labelledby="lines-title">
        <div className="container stack" style={{ ['--stack' as string]: '28px' }}>
          <div>
            <p className="eyebrow">Typical lines</p>
            <h2 id="lines-title" className="h2">What is <span className="accent">usually asked for.</span></h2>
          </div>
          <div className="table-wrap" role="region" aria-label={`Typical valves for ${ind.name}`} tabIndex={0}>
            <table className="table">
              <caption className="sr-only">Typical services, valve types and materials for {ind.name}</caption>
              <thead><tr><th scope="col">Service</th><th scope="col">Valve types typically used</th><th scope="col">Common materials</th></tr></thead>
              <tbody>
                {ind.lines.map((l) => (
                  <tr key={l.service}><th scope="row">{l.service}</th><td>{l.valves}</td><td>{l.materials}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="small" style={{ color: '#4a5666' }}>
            General guidance based on common practice, not a design recommendation. Your plant specification, consultant&apos;s
            datasheet and process conditions decide the final selection.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="tips-title">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">For your RFQ</p>
            <h2 id="tips-title" className="h2">Put this in, <span className="accent">get comparable quotes.</span></h2>
            <ul className="bullets" style={{ marginTop: 24 }}>{ind.rfqTips.map((t) => <li key={t}>{t}</li>)}</ul>
            {ind.note && (
              <p className="sample-banner" style={{ marginTop: 28 }}><Info size={18} strokeWidth={1.5} aria-hidden /><span>{ind.note}</span></p>
            )}
          </div>
          <div className="reveal card" data-delay="1">
            <h3 className="card__title">Start an RFQ by valve type</h3>
            <ul className="bullets" style={{ marginTop: 16 }}>
              {ind.categories.map((c) => (
                <li key={c.category}><Link className="link" href={`/rfq?category=${encodeURIComponent(c.category)}`}>{c.label}</Link></li>
              ))}
            </ul>
            <p className="muted" style={{ marginTop: 20 }}>
              Not sure of the type? Read the <Link className="link" href="/guides/valve-materials">valve material guide</Link> or{' '}
              <Link className="link" href="/guides/how-to-write-a-valve-rfq">how to write a valve RFQ</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--alt section--tight" aria-labelledby="other-ind">
        <div className="container">
          <h2 id="other-ind" className="eyebrow">Other industries</h2>
          <div className="btn-row" style={{ marginTop: 16 }}>
            <Link href="/industries" className="btn btn--ghost btn--sm"><ArrowLeft size={15} strokeWidth={1.5} aria-hidden /> All industries</Link>
            {others.map((o) => <Link key={o.slug} href={`/industries/${o.slug}`} className="btn btn--ghost btn--sm">{o.name}</Link>)}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
