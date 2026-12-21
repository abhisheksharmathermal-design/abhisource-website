import type { Metadata } from 'next';
import Link from 'next/link';
import { Download, ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { CtaBand } from '@/components/ui/CtaBand';
import { rfqTemplate } from '@/lib/site';
import { Breadcrumbs, GuideArticle } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'How to Write a Valve RFQ · Checklist',
  description:
    'The ten details valve manufacturers need to quote, a worked RFQ example, and common gaps that delay quotes. Free Excel RFQ template from AbhiSource.',
  alternates: { canonical: '/guides/how-to-write-a-valve-rfq' },
};

const ten = [
  ['Valve type', 'Gate, globe, ball, butterfly, check, knife gate, plug, strainer, control.'],
  ['Size', 'With unit: NB / DN in mm, or inch.'],
  ['Pressure class', 'PN 10 / PN 16 / Class 150 / Class 300 / 800#. If unsure, give working pressure and temperature.'],
  ['Body material', 'Exact grade, for example IS 210 FG 260, ASTM A216 WCB, A351 CF8M.'],
  ['Trim and seat', 'For example 13Cr trim with metal seat, or SS 316 disc with EPDM seat.'],
  ['End connection', 'Flanged (with drilling standard), screwed, socket weld, butt weld, wafer or lug.'],
  ['Design standard', 'API 600, API 6D, BS 1873, IS 14846, IS 13095, API 609, or your consultant’s specification.'],
  ['Operation', 'Lever, handwheel, gear, pneumatic or electric actuator (with supply details).'],
  ['Quantity and date', 'Numbers per line, and when you need it on site.'],
  ['Documents and inspection', 'Test reports, EN 10204 3.1 MTC, drawings for approval, IBR, third-party inspection.'],
];

const gaps = [
  'Size without unit, or “4 inch” in one line and “100” in the next.',
  '“SS valve” without the grade (CF8 or CF8M) or the seat.',
  'No end connection or flange drilling standard.',
  'No service conditions, so the factory has to guess the trim and seat.',
  'Documents asked for after the order, when they could have been quoted for.',
];

const example = `Gate valve, 150 NB, Class 150
Body ASTM A216 WCB, 13Cr trim, metal seat
Flanged RF to ASME B16.5, face-to-face ASME B16.10
Design API 600, handwheel operated
Service: steam, 200 °C, 10 bar(g)
Quantity: 12 nos, required on site by [date]
Testing API 598; EN 10204 3.1 MTC; IBR if required
Delivery: Ahmedabad, Gujarat`;

export default function HowToRfqGuide() {
  return (
    <>
      <Breadcrumbs trail={[['Guides', '/guides'], ['How to write a valve RFQ', '/guides/how-to-write-a-valve-rfq']]} />
      <GuideArticle headline={'How to Write a Valve RFQ · Checklist'} description={'The ten details valve manufacturers need to quote, a worked RFQ example, and common gaps that delay quotes. Free Excel RFQ template from AbhiSource.'} path="/guides/how-to-write-a-valve-rfq" />
      <PageHero
        eyebrow="Guide · Writing an RFQ"
        title={<>How to write a valve RFQ <span className="accent">that gets comparable quotes.</span></>}
        lead="Factories quote faster, and closer to what you need, when every line carries the same ten details."
      >
        <div className="btn-row" style={{ marginTop: 32 }}>
          <a href={rfqTemplate.href} download className="btn"><Download size={17} strokeWidth={1.5} aria-hidden /> Download the Excel template</a>
          <Link href="/rfq" className="btn btn--ghost">Send your RFQ <ArrowRight size={17} strokeWidth={1.5} aria-hidden /></Link>
        </div>
      </PageHero>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container split">
          <div>
            <h2 className="h2">The ten <span className="accent">details.</span></h2>
            <div className="table-wrap" style={{ marginTop: 28 }} role="region" aria-label="Ten details for a valve RFQ" tabIndex={0}>
              <table className="table">
                <caption className="sr-only">Ten details every valve RFQ line needs</caption>
                <thead><tr><th scope="col">Detail</th><th scope="col">What to write</th></tr></thead>
                <tbody>{ten.map(([a, b], i) => <tr key={a}><th scope="row">{String(i + 1).padStart(2, '0')} · {a}</th><td>{b}</td></tr>)}</tbody>
              </table>
            </div>
          </div>
          <div className="stack" style={{ ['--stack' as string]: '24px' }}>
            <h2 className="h2">A worked <span className="accent">example.</span></h2>
            <code className="rfq-example">{example}</code>
            <p className="muted small">Illustrative example of a well-specified line. Use your own specification values.</p>
            <h3 className="h3" style={{ marginTop: 16 }}>Common gaps that slow quotes down</h3>
            <ul className="bullets">{gaps.map((g) => <li key={g}>{g}</li>)}</ul>
            <p className="muted">
              Not sure about a material? See the <Link className="link" href="/guides/valve-materials">valve material guide</Link>.
              For an old imported valve, use the <Link className="link" href="/replacement">replacement service</Link>.
            </p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
