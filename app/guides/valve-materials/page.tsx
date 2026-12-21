import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { CtaBand } from '@/components/ui/CtaBand';
import { Breadcrumbs, GuideArticle } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Valve Materials Guide · CI, DI, WCB, CF8M',
  description:
    'Plain guide to valve materials: CI, DI, WCB, LCB, CF8 and CF8M bodies, and EPDM, NBR, PTFE and metal seats. Where each is used and what to put in an RFQ.',
  alternates: { canonical: '/guides/valve-materials' },
};

const bodies = [
  ['CI · Cast iron', 'IS 210 (e.g. FG 200, FG 260), ASTM A126', 'Water, low-pressure utility services', 'Brittle; not for steam at higher pressures or for shock loads'],
  ['DI · Ductile iron', 'IS 1865, ASTM A536 (e.g. 65-45-12)', 'Water supply, pump houses, general utility', 'Tougher than cast iron for similar services'],
  ['WCB · Cast carbon steel', 'ASTM A216 WCB', 'Steam, oil, gas, general process service at moderate temperatures', 'The common default for cast steel valves'],
  ['LCB · Low-temperature carbon steel', 'ASTM A352 LCB', 'Low-temperature service where impact-tested steel is specified', 'Specify the minimum design temperature'],
  ['CF8 · Cast stainless (304 type)', 'ASTM A351 CF8', 'Mildly corrosive service, clean water, food utilities', 'Cast equivalent of 304'],
  ['CF8M · Cast stainless (316 type)', 'ASTM A351 CF8M', 'Chemicals, sea-water-adjacent and more corrosive service', 'Cast equivalent of 316; molybdenum improves corrosion resistance'],
];

const seats = [
  ['EPDM', 'Water, hot water, mild chemicals', 'Not suitable for oils and fuels'],
  ['NBR (nitrile)', 'Oils, fuels, water', 'Lower temperature limit than EPDM in hot-water service'],
  ['PTFE', 'Chemicals and solvents; ball valve seats', 'Wide chemical resistance; pressure-temperature limits depend on the grade (plain, glass-filled, etc.)'],
  ['Metal (13Cr, stellite)', 'Steam, high temperature, abrasive service', 'Used where soft seats would not survive; leakage class differs from soft seats'],
];

export default function MaterialsGuide() {
  return (
    <>
      <Breadcrumbs trail={[['Guides', '/guides'], ['Valve materials guide', '/guides/valve-materials']]} />
      <GuideArticle headline={'Valve Materials Guide · CI, DI, WCB, CF8M'} description={'Plain guide to valve materials: CI, DI, WCB, LCB, CF8 and CF8M bodies, and EPDM, NBR, PTFE and metal seats. Where each is used and what to put in an RFQ.'} path="/guides/valve-materials" />
      <PageHero
        eyebrow="Guide · Valve materials"
        title={<>Valve materials, <span className="accent">in plain words.</span></>}
        lead="What the common body and seat materials are, where they are usually used, and what to write in your RFQ."
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container stack" style={{ ['--stack' as string]: '28px' }}>
          <p className="disclaimer">
            General guidance only. Pressure-temperature limits depend on the exact grade, the valve design and the
            manufacturer. Always confirm the selection against your process conditions, your specification and the
            manufacturer&apos;s datasheet.
          </p>

          <h2 className="h2" id="body">Body <span className="accent">materials</span></h2>
          <div className="table-wrap" role="region" aria-label="Valve body materials" tabIndex={0}>
            <table className="table">
              <caption className="sr-only">Common valve body materials</caption>
              <thead><tr><th scope="col">Material</th><th scope="col">Common standards</th><th scope="col">Commonly used for</th><th scope="col">Note</th></tr></thead>
              <tbody>{bodies.map(([a, b, c, d]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td><td>{d}</td></tr>)}</tbody>
            </table>
          </div>

          <h2 className="h2" id="seat" style={{ marginTop: 56 }}>Seat and <span className="accent">trim</span></h2>
          <div className="table-wrap" role="region" aria-label="Valve seat materials" tabIndex={0}>
            <table className="table">
              <caption className="sr-only">Common valve seat materials</caption>
              <thead><tr><th scope="col">Seat</th><th scope="col">Commonly used for</th><th scope="col">Watch out for</th></tr></thead>
              <tbody>{seats.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody>
            </table>
          </div>

          <div className="prose" style={{ marginTop: 40 }}>
            <h2>What to write in your RFQ</h2>
            <ul>
              <li>The grade, not just the family: write <code>ASTM A216 WCB</code>, not just &ldquo;carbon steel&rdquo;.</li>
              <li>Trim and seat separately: for example <code>13Cr trim, metal seat</code> or <code>SS 316 disc, EPDM seat</code>.</li>
              <li>Media, temperature and pressure, so the factory can confirm the material suits the service.</li>
              <li>Whether an equivalent grade is acceptable, and which certificates you need (for example EN 10204 3.1).</li>
            </ul>
            <p>
              Next: <Link href="/guides/how-to-write-a-valve-rfq">how to write a valve RFQ</Link>, or send your requirement and
              we will clarify the material with you before it goes to factories.
            </p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
