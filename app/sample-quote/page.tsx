import type { Metadata } from 'next';
import Link from 'next/link';
import { Info, ArrowRight, Download } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { CtaBand } from '@/components/ui/CtaBand';
import { SourcingPolicy } from '@/components/sections/SourcingPolicy';
import { rfqTemplate } from '@/lib/site';
import { Breadcrumbs } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Sample Quote Comparison · 3 Factory Quotes',
  description:
    'How AbhiSource lays out up to 3 factory quotes for one valve RFQ: price basis, GST, freight, delivery, documents and deviations on one page. Sample.',
  alternates: { canonical: '/sample-quote' },
};

type Cell = { v: string; flag?: string; ok?: boolean; masked?: boolean };
type Row = { label: string; cells: [Cell, Cell, Cell] } | { group: string };

const M: Cell = { v: '₹ ●●,●●●', masked: true };

const rows: Row[] = [
  { group: 'Commercial' },
  { label: 'Price per unit', cells: [M, M, M] },
  { label: 'Price basis', cells: [{ v: 'Ex-works' }, { v: 'Ex-works' }, { v: 'Delivered to site', flag: 'Freight included', ok: true }] },
  { label: 'GST', cells: [{ v: '18% extra' }, { v: '18% extra' }, { v: '18% extra' }] },
  { label: 'Freight', cells: [{ v: 'Extra, at actuals', flag: 'Add to compare' }, { v: 'Extra, at actuals', flag: 'Add to compare' }, { v: 'Included' }] },
  { label: 'Packing', cells: [{ v: 'Included' }, { v: '2% extra', flag: 'Add to compare' }, { v: 'Included' }] },
  { label: 'Payment terms', cells: [{ v: '30% advance, balance before dispatch' }, { v: '100% before dispatch' }, { v: '50% advance, balance before dispatch' }] },
  { label: 'Delivery period', cells: [{ v: '4–5 weeks from PO' }, { v: '3 weeks from PO' }, { v: '6 weeks from drawing approval', flag: 'Starts after approval' }] },
  { label: 'Quote validity', cells: [{ v: '30 days' }, { v: '15 days', flag: 'Short validity' }, { v: '30 days' }] },
  { group: 'Technical' },
  { label: 'Product offered', cells: [{ v: 'Gate valve, 150 NB, Class 150' }, { v: 'Gate valve, 150 NB, Class 150' }, { v: 'Gate valve, 150 NB, Class 150' }] },
  { label: 'Body material', cells: [{ v: 'ASTM A216 WCB', flag: 'As per RFQ', ok: true }, { v: 'ASTM A216 WCB', flag: 'As per RFQ', ok: true }, { v: 'ASTM A216 WCC', flag: 'Deviation: grade', }] },
  { label: 'Trim', cells: [{ v: '13Cr' }, { v: '13Cr' }, { v: 'SS 410' }] },
  { label: 'Design standard', cells: [{ v: 'API 600' }, { v: 'BS 1414', flag: 'Deviation: standard' }, { v: 'API 600' }] },
  { label: 'Testing', cells: [{ v: 'API 598 shell and seat' }, { v: 'API 598 shell and seat' }, { v: 'API 598 shell and seat' }] },
  { label: 'Documents', cells: [{ v: 'Test report, EN 10204 3.1 MTC' }, { v: 'Test report only', flag: 'MTC not offered' }, { v: 'Test report, EN 10204 3.1 MTC, GA drawing' }] },
  { label: 'Our notes for you', cells: [
    { v: 'Matches the RFQ. Add freight to compare landed cost.' },
    { v: 'Fastest delivery, but different design standard and no MTC. Ask whether that is acceptable.' },
    { v: 'Delivered price. Body grade differs from RFQ; needs your approval before ordering.' },
  ] },
];

export default function SampleQuotePage() {
  return (
    <>
      <Breadcrumbs trail={[['Sample quote comparison', '/sample-quote']]} />
      <PageHero
        eyebrow="Sample · Quote comparison"
        title={<>Three quotes, <span className="accent">one page.</span></>}
        lead="This is how we lay out factory quotes for one RFQ, so you compare like with like. Factory names are hidden until you decide, and every quote is passed on exactly as the factory sent it."
      />

      <section className="section section--paper" aria-labelledby="sheet-title" style={{ paddingTop: 'clamp(40px, 5vw, 72px)' }}>
        <div className="container stack" style={{ ['--stack' as string]: '24px' }}>
          <div className="sample-banner" style={{ color: '#7a4a1f', background: '#fff8ef' }}>
            <Info size={18} strokeWidth={1.5} aria-hidden />
            <span>
              <strong>Sample only.</strong> Every value on this page is illustrative and not a real quote. Prices are hidden
              on purpose: real prices depend on your specification, quantity, delivery city and the date of the RFQ.
            </span>
          </div>
          <div>
            <p className="eyebrow">Illustrative RFQ</p>
            <h2 id="sheet-title" className="h2">Gate valve, 150 NB, Class 150, WCB, 12 nos</h2>
            <p className="lead" style={{ marginTop: 12 }}>Delivery: Ahmedabad · Documents asked: test report and EN 10204 3.1 MTC</p>
          </div>
          <div className="table-wrap" role="region" aria-label="Sample quote comparison table" tabIndex={0}>
            <table className="table qsheet">
              <caption className="sr-only">Sample comparison of three factory quotes. Illustrative values only.</caption>
              <thead>
                <tr><th scope="col">Line</th><th scope="col">Factory A</th><th scope="col">Factory B</th><th scope="col">Factory C</th></tr>
              </thead>
              <tbody>
                {rows.map((r) =>
                  'group' in r ? (
                    <tr className="qsheet__group" key={r.group}><th scope="rowgroup" colSpan={4}>{r.group}</th></tr>
                  ) : (
                    <tr key={r.label}>
                      <th scope="row">{r.label}</th>
                      {r.cells.map((c, i) => (
                        <td key={i}>
                          <span className={c.masked ? 'masked' : undefined}>{c.masked ? <><span aria-hidden>{c.v}</span><span className="sr-only">Price hidden in this sample</span></> : c.v}</span>
                          {c.flag && <><br /><span className={`flag${c.ok ? ' flag--ok' : ''}`}>{c.flag}</span></>}
                        </td>
                      ))}
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
          <p className="small" style={{ color: '#4a5666' }}>
            Scroll the table sideways on a phone. In a real comparison we also add the landed cost per unit once freight,
            packing and taxes are known.
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="read-title">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">How to read it</p>
            <h2 id="read-title" className="h2">The cheapest line is <span className="accent">not always the cheapest order.</span></h2>
            <ul className="bullets" style={{ marginTop: 24 }}>
              <li>Price basis, freight and packing change the landed cost, so we flag what to add.</li>
              <li>Deviations from your RFQ (material grade, design standard, documents) are marked, not hidden.</li>
              <li>Delivery and validity are shown as quoted, including when the clock starts.</li>
              <li>You choose the factory. We then follow the order through to dispatch.</li>
            </ul>
            <div className="btn-row" style={{ marginTop: 28 }}>
              <Link href="/rfq" className="btn">Send your RFQ <ArrowRight size={17} strokeWidth={1.5} aria-hidden /></Link>
              <a href={rfqTemplate.href} download className="btn btn--ghost"><Download size={17} strokeWidth={1.5} aria-hidden /> RFQ template (Excel)</a>
            </div>
          </div>
          <div className="reveal" data-delay="1"><SourcingPolicy /></div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
