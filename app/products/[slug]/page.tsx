import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Download, MessageCircle } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { CtaBand } from '@/components/ui/CtaBand';
import { ProductMedia } from '@/components/ui/ProductMedia';
import { Breadcrumbs } from '@/components/seo/JsonLd';
import { industries } from '@/lib/industries';
import {
  valves, castings, castingGrades, materialOptions, pressureOptions, endOptions, rfqTemplate, waLink, site,
  type CatalogueItem,
} from '@/lib/site';

const all: CatalogueItem[] = [...valves, ...castings];
const bySlug = (slug: string) => all.find((p) => p.slug === slug);
const isCasting = (item: CatalogueItem) => castings.some((c) => c.slug === item.slug);

export const dynamicParams = false;
export function generateStaticParams() {
  return all.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const item = bySlug((await params).slug);
  if (!item) return {};
  const casting = isCasting(item);
  return {
    title: casting ? `${item.name} India · Cast to Your Drawing` : `${item.name} Suppliers in India · Factory Quotes`,
    description: `${item.name} from partner manufacturers in India. Send one RFQ and get up to 3 factory quotes side by side, at factory rates with zero markup. AbhiSource, Ahmedabad, Gujarat.`,
    alternates: { canonical: `/products/${item.slug}` },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const item = bySlug((await params).slug);
  if (!item) notFound();
  const casting = isCasting(item);
  const usedIn = industries.filter((ind) => ind.categories.some((c) => c.category === item.category));
  const related = (casting ? castings : valves).filter((p) => p.slug !== item.slug);
  const rfqHref = `/rfq?category=${encodeURIComponent(item.category)}`;

  const rfqPoints = casting
    ? [
        'Drawing with dimensions, or the existing pattern details',
        `Material grade, for example ${castingGrades.join(', ')}`,
        'Approximate weight per piece',
        'Rough casting or machined, and any surface or test requirements',
        'Quantity, delivery city and required-by date',
        'Documents needed, such as material test certificates',
      ]
    : [
        'Size (DN or inch) and quantity for each line item',
        `Pressure rating, for example ${pressureOptions.slice(0, 4).join(', ')}`,
        `Body material, for example ${materialOptions.filter((m) => m !== 'Other').join(', ')}`,
        `End connection, for example ${endOptions.slice(0, 4).join(', ')}`,
        'Service: media, temperature and pressure',
        'Operation (lever, gear or actuator), delivery city and required-by date',
      ];

  return (
    <>
      <Breadcrumbs trail={[['Products', '/products'], [item.name, `/products/${item.slug}`]]} />
      <PageHero
        eyebrow={casting ? 'Products · Castings' : 'Products · Industrial valves'}
        title={<>{item.name} <span className="accent">from Indian factories.</span></>}
        lead={item.description}
      >
        <div className="btn-row" style={{ marginTop: 32 }}>
          <Link href={rfqHref} className="btn">Get quotes for {item.name.toLowerCase()} <ArrowRight size={17} strokeWidth={1.5} aria-hidden /></Link>
          <a href={waLink(`Hi AbhiSource, I need a quote for ${item.name}.`)} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
            <MessageCircle size={17} strokeWidth={1.5} aria-hidden /> WhatsApp {site.phone.display}
          </a>
        </div>
      </PageHero>

      <section className="section section--paper" aria-labelledby="about-title">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">How it works</p>
            <h2 id="about-title" className="h2">One RFQ, <span className="accent">up to 3 factory quotes.</span></h2>
            <p style={{ marginTop: 20 }}>
              AbhiSource is a sourcing desk in Ahmedabad, Gujarat. We send your {item.name.toLowerCase()} requirement to
              partner manufacturers in India that make that item, and line up their quotes side by side so you can compare
              price, delivery, material and documents. You pay the factory rate; we add no markup.
            </p>
            <div className="tags" style={{ marginTop: 20 }}>{item.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
            <p className="small muted" style={{ marginTop: 20 }}>
              Sizes, ratings and materials are as per your specification. No prices or stock are listed: every item is
              quoted fresh by the manufacturer against your RFQ.
            </p>
          </div>
          <div className="reveal" data-delay="1"><ProductMedia item={item} sizes="(min-width: 1024px) 520px, 90vw" /></div>
        </div>
      </section>

      <section className="section" aria-labelledby="rfq-title">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">For your RFQ</p>
            <h2 id="rfq-title" className="h2">What to send <span className="accent">for a clean quote.</span></h2>
            <ul className="bullets" style={{ marginTop: 24 }}>{rfqPoints.map((p) => <li key={p}>{p}</li>)}</ul>
            <div className="btn-row" style={{ marginTop: 28 }}>
              <Link href={rfqHref} className="btn">Send your RFQ <ArrowRight size={17} strokeWidth={1.5} aria-hidden /></Link>
              <a href={rfqTemplate.href} download className="btn btn--ghost"><Download size={17} strokeWidth={1.5} aria-hidden /> RFQ template (Excel)</a>
            </div>
          </div>
          <div className="reveal card" data-delay="1">
            {usedIn.length > 0 && (
              <>
                <h3 className="card__title">Commonly asked for by</h3>
                <ul className="bullets" style={{ marginTop: 16 }}>
                  {usedIn.map((ind) => (
                    <li key={ind.slug}><Link className="link" href={`/industries/${ind.slug}`}>{ind.name}</Link></li>
                  ))}
                </ul>
              </>
            )}
            <h3 className="card__title" style={{ marginTop: usedIn.length > 0 ? 28 : 0 }}>Buyer guides</h3>
            <ul className="bullets" style={{ marginTop: 16 }}>
              <li><Link className="link" href="/guides/valve-materials">Valve material guide</Link></li>
              <li><Link className="link" href="/guides/how-to-write-a-valve-rfq">How to write a valve RFQ</Link></li>
              {!casting && <li><Link className="link" href="/replacement">Indian replacement for imported valves</Link></li>}
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="related-title">
        <div className="container">
          <p className="eyebrow">Also sourced</p>
          <h2 id="related-title" className="h2" style={{ marginBottom: 28 }}>Other {casting ? 'castings' : 'valves'}</h2>
          <ul className="tags">
            {related.map((p) => (
              <li key={p.slug} style={{ listStyle: 'none' }}><Link className="tag" href={`/products/${p.slug}`}>{p.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand eyebrow="Ready?" title={<>Send one RFQ. <span className="accent">Compare factory quotes.</span></>} text={`Share your ${item.name.toLowerCase()} requirement by form, email or WhatsApp.`} />
    </>
  );
}
