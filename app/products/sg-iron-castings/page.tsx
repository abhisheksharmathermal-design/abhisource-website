import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { CtaBand } from '@/components/ui/CtaBand';
import { Faq } from '@/components/ui/Faq';
import { Breadcrumbs } from '@/components/seo/JsonLd';

const path = '/products/sg-iron-castings';

export const metadata: Metadata = {
  title: 'SG Iron Castings from Gujarat Foundries (IS 1865, SG 400/15, SG 500/7)',
  description:
    'Get up to 3 quotes for SG iron (ductile iron) castings from Gujarat foundries. Grades SG 400/15 to SG 700/2, as-cast or machined. Send your drawing.',
  alternates: { canonical: path },
};

const grades = [
  ['SG 400/15', 'EN-GJS-400-15', 'Min. 400 MPa tensile, 15% elongation', 'Valve bodies, water fittings, parts that need toughness'],
  ['SG 450/10', 'EN-GJS-450-10', 'Min. 450 MPa, 10%', 'Valve and pump parts needing a little more strength'],
  ['SG 500/7', 'EN-GJS-500-7', 'Min. 500 MPa, 7%', 'Pump casings, housings, general engineering'],
  ['SG 600/3', 'EN-GJS-600-3', 'Min. 600 MPa, 3%', 'Gears, wear parts, higher-strength components'],
  ['SG 700/2', 'EN-GJS-700-2', 'Min. 700 MPa, 2%', 'High-strength, wear-resistant parts'],
];

const basics = [
  ['Minimum order', 'Each foundry sets its own minimum, usually by weight per pour or number of pieces. Very small lots are possible at some foundries at a higher per-kg rate. Tell us the quantity now and the expected yearly quantity, so the right foundries quote.'],
  ['Pattern cost', 'A new part needs a pattern (wood, aluminium or metal). It is a one-time cost, quoted separately from the casting price, and depends on size and shape. If you already have a pattern, say so: there is then no new pattern cost.'],
  ['Price basis', 'SG iron castings are usually quoted per kg for as-cast parts, plus machining, testing and packing where needed. We show each foundry’s quote as it was sent, so you can compare like with like.'],
];

const send = [
  ['Drawing', '2D PDF or DWG, and 3D STEP if you have it.'],
  ['Grade', 'For example SG 500/7 to IS 1865, or the customer’s standard.'],
  ['Weight and quantity', 'Weight per piece, quantity now and yearly quantity.'],
  ['As-cast or machined', 'With the machining drawing if machined.'],
  ['Pattern', 'Do you have one, or does it need to be made?'],
  ['Tests', 'Chemistry, tensile, hardness, nodularity (microstructure), UT or RT if needed.'],
  ['Certificates and inspection', 'For example EN 10204 3.1 or third-party inspection.'],
  ['Delivery', 'Delivery city and required date.'],
];

const faq = [
  { q: 'Is SG iron the same as ductile iron?', a: 'Yes. SG (spheroidal graphite) iron, ductile iron and nodular iron are names for the same family. The graphite forms round nodules, which makes it much tougher than grey cast iron.' },
  { q: 'SG iron or cast iron: which should I choose?', a: 'Grey cast iron is cheaper and machines well, but it is brittle. Choose SG iron where the part sees pressure, shock or bending, such as valve bodies, pump casings and housings.' },
  { q: 'Can I get one sample piece first?', a: 'Some foundries make samples before a bulk order. Say so in your RFQ and we will ask the foundries about sample cost and timing.' },
  { q: 'Who owns the pattern?', a: 'Usually the buyer who pays for it. Confirm ownership and storage with the foundry before the order.' },
  { q: 'Is AbhiSource a foundry?', a: 'No. AbhiSource is a sourcing desk based in Ahmedabad. We send your RFQ to partner foundries and pass their quotes to you unchanged. The choice of foundry is always yours.' },
];

export default function SgIronCastingsPage() {
  return (
    <>
      <Breadcrumbs trail={[['Products', '/products'], ['SG iron castings', path]]} />
      <PageHero
        eyebrow="Castings · Ductile iron"
        title={<>SG iron castings from <span className="accent">Gujarat foundries.</span></>}
        lead="Send one drawing. We send it to partner foundries in Gujarat and bring back up to 3 quotes for your SG iron (ductile iron) castings, compared on one page. You pay the foundry's rate and no fee to AbhiSource."
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container stack" style={{ ['--stack' as string]: '28px' }}>
          <div className="prose">
            <p>
              <strong>Good fit for:</strong> valve bodies and discs, pump casings and impellers, gearbox and bearing housings,
              hubs, brackets and other engineering castings, supplied as-cast or machined. See also{' '}
              <Link href="/products/valve-body-castings">valve body castings</Link>,{' '}
              <Link href="/products/pump-castings">pump castings</Link> and{' '}
              <Link href="/products/engineering-castings">engineering castings</Link>.
            </p>
          </div>

          <h2 className="h2" id="grades" style={{ marginTop: 40 }}>Common <span className="accent">grades.</span></h2>
          <div className="table-wrap" role="region" aria-label="SG iron grades" tabIndex={0}>
            <table className="table">
              <caption className="sr-only">Common SG iron grades with EN equivalents</caption>
              <thead><tr><th scope="col">IS 1865</th><th scope="col">EN 1563</th><th scope="col">What the numbers mean</th><th scope="col">Often used for</th></tr></thead>
              <tbody>{grades.map(([a, b, c, d]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td><td>{d}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="muted small">
            ASTM A536 grades such as 60-40-18 and 65-45-12 are often quoted as near-equivalents for export orders. Equivalents
            are not always identical, so write the exact grade your drawing or customer needs.
          </p>

          <h2 className="h2" id="moq-pattern-price" style={{ marginTop: 56 }}>MOQ, pattern cost and <span className="accent">price basis.</span></h2>
          <div className="grid grid--3">
            {basics.map(([a, b]) => (
              <div key={a} className="card">
                <h3 className="card__title">{a}</h3>
                <p>{b}</p>
              </div>
            ))}
          </div>

          <h2 className="h2" id="what-to-send" style={{ marginTop: 56 }}>What to send for <span className="accent">a fast quote.</span></h2>
          <div className="table-wrap" role="region" aria-label="What to send for an SG iron casting quote" tabIndex={0}>
            <table className="table">
              <caption className="sr-only">Details to send for an SG iron casting quote</caption>
              <thead><tr><th scope="col">Detail</th><th scope="col">What to send</th></tr></thead>
              <tbody>{send.map(([a, b], i) => <tr key={a}><th scope="row">{String(i + 1).padStart(2, '0')} · {a}</th><td>{b}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="muted small">
            Buying valves with ductile iron bodies? Read{' '}
            <Link className="link" href="/guides/butterfly-valves-water-supply">butterfly valves for water supply: how to specify</Link>.
          </p>

          <h2 className="h2" id="faq" style={{ marginTop: 56 }}>Questions <span className="accent">buyers ask.</span></h2>
          <Faq items={faq} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
