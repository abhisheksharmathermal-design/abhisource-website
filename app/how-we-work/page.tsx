import type { Metadata } from 'next';
import Link from 'next/link';
import { FileText, Factory, Download, ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { CtaBand } from '@/components/ui/CtaBand';
import { VerifiedChecklist } from '@/components/sections/VerifiedChecklist';
import { SourcingPolicy } from '@/components/sections/SourcingPolicy';
import { rfqTemplate } from '@/lib/site';
import { Breadcrumbs } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'How We Work · RFQ to Dispatch',
  description:
    'How AbhiSource sources valves and castings: RFQ, factory matching, up to 3 quotes compared, inspection support and dispatch. Who pays what, explained.',
  alternates: { canonical: '/how-we-work' },
};

const timeline = [
  { n: '01', title: 'You send the RFQ', text: 'By form, email or WhatsApp. One message with everything we need to get comparable quotes.',
    points: ['Specification, size, rating, material and quantity', 'Delivery city and required-by date', 'Datasheet, drawing or nameplate photo if you have one'] },
  { n: '02', title: 'We check and clarify', text: 'We read the RFQ the way a factory will and come back with questions before it goes out, so quotes are comparable.',
    points: ['Missing data such as end connection, trim or operation', 'Documents and inspection you will need'] },
  { n: '03', title: 'We match partner factories', text: 'We send the RFQ to partner manufacturers in India that make that product in that size, rating and material.' },
  { n: '04', title: 'You get up to 3 quotes, side by side', text: 'One page that lines up the quotes so you can compare like with like.',
    points: ['Factory rate, taxes, freight and packing as quoted', 'Delivery period, payment terms and validity', 'Material, standards and documents offered'] },
  { n: '05', title: 'Samples and order', text: 'Where needed, we coordinate samples or drawing approval. You place the order with the factory you choose, at the quoted factory rate.' },
  { n: '06', title: 'Follow-up, inspection support & dispatch', text: 'We follow up production, support pre-dispatch inspection and keep you posted until dispatch.',
    points: ['Third-party inspection on request', 'Test certificates and documents as provided by the manufacturer', 'Dispatch details shared with you'] },
];

const buyerSends = [
  'Valve or casting type and category',
  'Size, pressure class / rating and end connection',
  'Body and trim material (e.g. CI, DI, WCB, CF8M)',
  'Quantity and required-by date',
  'Delivery city and country',
  'Datasheet, drawing, or nameplate photo for replacements',
  'Documents and inspection you need',
];

const factorySends = [
  'Price per item at factory rate, with taxes shown',
  'Delivery period from order',
  'Freight, packing and payment terms',
  'Material and standard offered, and any deviations',
  'Documents included, e.g. test certificates',
  'Quote validity',
];

export default function HowWeWorkPage() {
  return (
    <>
      <Breadcrumbs trail={[['How we work', '/how-we-work']]} />
      <PageHero
        eyebrow="How we work"
        title={<>From RFQ <span className="accent">to dispatch.</span></>}
        lead="We act as your outsourced purchase desk for valves and castings: one RFQ from you, comparable factory quotes back, and one person following it through to dispatch."
      />

      <section className="section" aria-labelledby="process-title" style={{ paddingTop: 0 }}>
        <div className="container split">
          <div className="split__sticky reveal">
            <p className="eyebrow">The process</p>
            <h2 id="process-title" className="h2">Six steps, <span className="accent">one contact.</span></h2>
          </div>
          <ol className="timeline" role="list">
            {timeline.map((s) => (
              <li className="timeline__item reveal" key={s.n}>
                <div className="step__num">{s.n}</div>
                <div className="timeline__body">
                  <h3 className="h3">{s.title}</h3>
                  <p>{s.text}</p>
                  {s.points && <ul className="bullets">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="send-title">
        <div className="container">
          <div className="reveal" style={{ marginBottom: 48 }}>
            <p className="eyebrow">Checklists</p>
            <h2 id="send-title" className="h2">What to <span className="accent">send us.</span></h2>
          </div>
          <div className="grid grid--2">
            <article className="card reveal">
              <div className="icon-box"><FileText size={22} strokeWidth={1.5} aria-hidden /></div>
              <h3 className="card__title">Buyers send</h3>
              <ul className="bullets" style={{ marginTop: 16 }}>{buyerSends.map((b) => <li key={b}>{b}</li>)}</ul>
            </article>
            <article className="card reveal" data-delay="1">
              <div className="icon-box"><Factory size={22} strokeWidth={1.5} aria-hidden /></div>
              <h3 className="card__title">Manufacturers send</h3>
              <ul className="bullets" style={{ marginTop: 16 }}>{factorySends.map((b) => <li key={b}>{b}</li>)}</ul>
            </article>
          </div>
          <div className="btn-row reveal" style={{ marginTop: 36 }}>
            <a href={rfqTemplate.href} download className="btn btn--ghost"><Download size={17} strokeWidth={1.5} aria-hidden /> {rfqTemplate.label}</a>
            <Link href="/sample-quote" className="btn btn--ghost">See a sample quote comparison <ArrowUpRight size={17} strokeWidth={1.5} aria-hidden /></Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="verified-title" id="verified">
        <div className="container">
          <div className="split reveal" style={{ marginBottom: 44, alignItems: 'end' }}>
            <div>
              <p className="eyebrow">Partner factories</p>
              <h2 id="verified-title" className="h2">What <span className="accent">&ldquo;verified&rdquo;</span> means here.</h2>
            </div>
            <p className="lead">Before a factory receives RFQs through AbhiSource, we complete four checks.</p>
          </div>
          <VerifiedChecklist />
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="pays-title">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">Who pays what</p>
            <h2 id="pays-title" className="h2">Simple, and <span className="accent">in the open.</span></h2>
            <p className="lead" style={{ marginTop: 20 }}>
              The buyer pays the factory rate. The manufacturer that wins the order pays AbhiSource a commission under a
              written agreement. Nobody pays for quotes that do not turn into orders.
            </p>
          </div>
          <div className="table-wrap reveal" data-delay="1">
            {/* TODO(owner): confirm payment flow (buyer pays the manufacturer directly?) and inspection charges wording. */}
            <table className="table">
              <caption className="sr-only">Who pays what in an AbhiSource order</caption>
              <thead>
                <tr><th scope="col">Item</th><th scope="col">Buyer</th><th scope="col">Manufacturer</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">RFQ and quote comparison</th><td><strong>Nothing</strong></td><td>Nothing</td></tr>
                <tr><th scope="row">Product price</th><td>Factory rate as quoted, <strong>no markup</strong></td><td>Receives its quoted rate</td></tr>
                <tr><th scope="row">AbhiSource fee</th><td><strong>Nothing</strong></td><td>Commission on orders it wins, per written agreement</td></tr>
                <tr><th scope="row">Taxes, freight, packing</th><td>As per the factory quote</td><td>Shown in its quote</td></tr>
                <tr><th scope="row">Third-party inspection</th><td>On request; charges confirmed before booking</td><td>Provides access and documents</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="policy-title">
        <div className="container split" style={{ alignItems: 'center' }}>
          <div className="reveal">
            <p className="eyebrow">Commission and neutrality</p>
            <h2 id="policy-title" className="h2">The factory pays us. <span className="accent">You still choose.</span></h2>
            <p className="lead" style={{ marginTop: 20 }}>
              A fair question to ask any sourcing agent. Here is how we keep the comparison honest.
            </p>
          </div>
          <div className="reveal" data-delay="1"><SourcingPolicy /></div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
