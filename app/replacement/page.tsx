import type { Metadata } from 'next';
import { Camera, FileText, Ruler, MessageCircle } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { RfqForm } from '@/components/forms/RfqForm';
import { Faq, type FaqItem } from '@/components/ui/Faq';
import { waLink, site } from '@/lib/site';
import { Breadcrumbs, JsonLd } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Indian Replacement for Imported Valves',
  description:
    'Send the nameplate or datasheet of an imported or discontinued valve. We source an Indian-made equivalent for your evaluation, at the factory rate.',
  alternates: { canonical: '/replacement' },
};

const steps = [
  { n: '01', title: 'You send what you have', text: 'Nameplate photo, datasheet, old purchase order, drawing, or clear photos of the valve and its ends.' },
  { n: '02', title: 'We read the details', text: 'We work out the type, size, rating, materials and connections, and come back with questions where something is unclear.' },
  { n: '03', title: 'We match an Indian equivalent', text: 'We ask partner manufacturers that make that valve to offer an equivalent, and line the offers up side by side.' },
  { n: '04', title: 'You evaluate before ordering', text: 'You review the offered datasheet, drawing and deviations. Nothing is ordered until you approve it.' },
];

const send = [
  { icon: Camera, title: 'Photos', items: ['Nameplate, close and readable', 'Whole valve, from the side', 'Both ends (flange face and bolt holes)', 'Operator: lever, gear or actuator'] },
  { icon: FileText, title: 'Documents', items: ['Old datasheet or catalogue page', 'Old purchase order or invoice line', 'P&ID tag or line list, if available', 'Make and model of the old valve'] },
  { icon: Ruler, title: 'Measurements', items: ['Face-to-face length', 'Flange OD, PCD, number and size of holes', 'Line size and service (media, temperature, pressure)', 'Quantity and required-by date'] },
];

const matchOn = [
  ['Type and size', 'Valve type, nominal size and bore'],
  ['Rating', 'Pressure class / PN and temperature'],
  ['Materials', 'Body, trim and seat materials, or the closest standard grade'],
  ['Connections', 'End connection and flange drilling standard'],
  ['Installation', 'Face-to-face length where possible, so it fits the existing gap'],
  ['Operation', 'Lever, gear, or actuator mounting'],
];

const faqText: { q: string; a: string }[] = [
  { q: 'Will the Indian valve be an exact copy?', a: 'No. It will be an equivalent made to a standard, matched on the points above. Where something differs, such as face-to-face length or a material grade, the offer will say so and you decide whether it is acceptable.' },
  { q: 'What if no equivalent exists?', a: 'Some imported valves are special designs with no direct Indian equivalent. If we cannot find a suitable partner factory for it, we will tell you plainly instead of offering something that does not fit.' },
  { q: 'Do I pay for this service?', a: 'No. As with every RFQ, you pay the factory rate as quoted and AbhiSource adds no markup. We are paid by the manufacturer that wins the order.' },
  { q: 'Can I send it on WhatsApp?', a: `Yes. Send the nameplate photo and details to ${site.phone.display} on WhatsApp, or use the form on this page.` },
];

const faq: FaqItem[] = faqText.map((f) => ({ q: f.q, a: <p>{f.a}</p> }));

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqText.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function ReplacementPage() {
  return (
    <>
      <Breadcrumbs trail={[['Replacement for imported valves', '/replacement']]} />
      <JsonLd data={faqLd} />
      <PageHero
        eyebrow="Special service · Replacement"
        title={<>Indian replacement for <span className="accent">imported or obsolete valves.</span></>}
        lead="When an imported brand is slow, costly or discontinued, send us the old valve's details. We source an Indian-made equivalent from partner manufacturers for your evaluation."
      >
        <div className="btn-row" style={{ marginTop: 32 }}>
          <a href="#replacement-form" className="btn">Send old valve details</a>
          <a href={waLink('Hello AbhiSource, I need an Indian replacement for an imported valve. I am sending the nameplate photo.')} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
            <MessageCircle size={17} strokeWidth={1.5} aria-hidden /> Send nameplate photo
          </a>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="rep-how" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 id="rep-how" className="sr-only">How replacement sourcing works</h2>
          <ol className="steps" role="list">
            {steps.map((s, i) => (
              <li className="step reveal" data-delay={String(i % 4)} key={s.n}>
                <div className="step__num">{s.n}</div>
                <h3 className="step__title">{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rep-send">
        <div className="container">
          <div className="reveal" style={{ marginBottom: 40 }}>
            <p className="eyebrow">What to send</p>
            <h2 id="rep-send" className="h2">The more we see, <span className="accent">the closer the match.</span></h2>
          </div>
          <div className="grid grid--3">
            {send.map(({ icon: Icon, title, items }, i) => (
              <article className="card reveal" data-delay={String(i)} key={title}>
                <div className="icon-box"><Icon size={22} strokeWidth={1.5} aria-hidden /></div>
                <h3 className="card__title">{title}</h3>
                <ul className="bullets" style={{ marginTop: 12 }}>{items.map((x) => <li key={x}>{x}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper" aria-labelledby="rep-match">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">What we match on</p>
            <h2 id="rep-match" className="h2">Matched point by point, <span className="accent">deviations shown.</span></h2>
            <p className="lead" style={{ marginTop: 20 }}>
              A direct equivalent may not exist for every imported valve. When it does not, we say so.
            </p>
          </div>
          <div className="table-wrap reveal" data-delay="1">
            <table className="table">
              <caption className="sr-only">Points we match when sourcing a replacement valve</caption>
              <thead><tr><th scope="col">Point</th><th scope="col">What we check</th></tr></thead>
              <tbody>{matchOn.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="rep-form" id="replacement-form">
        <div className="container split">
          <div className="split__sticky">
            <p className="eyebrow">Send old valve details</p>
            <h2 id="rep-form" className="h2">Start with the <span className="accent">nameplate.</span></h2>
            <p className="lead" style={{ marginTop: 20 }}>Attach a nameplate photo or datasheet. Choose the closest category, or leave it as Other.</p>
            <div style={{ marginTop: 36 }}><Faq items={faq} /></div>
          </div>
          <RfqForm initialCategory="Other" replacement />
        </div>
      </section>
    </>
  );
}
