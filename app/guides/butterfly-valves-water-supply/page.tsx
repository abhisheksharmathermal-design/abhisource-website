import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/ui/PageHero';
import { CtaBand } from '@/components/ui/CtaBand';
import { Faq } from '@/components/ui/Faq';
import { Breadcrumbs, GuideArticle } from '@/components/seo/JsonLd';
import { rfqTemplate } from '@/lib/site';

const title = 'Butterfly Valves for Water Supply: How to Specify (PN10, PN16, IS 13095)';
const description =
  'How to specify butterfly valves for water supply lines: PN10 vs PN16, wafer vs double flanged, CI/DI body, disc and EPDM seat, IS 13095, and an RFQ checklist.';
const path = '/guides/butterfly-valves-water-supply';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
};

const styles = [
  ['Wafer', 'Clamped between two pipe flanges with long bolts. Light and lower cost. Common in pump houses and plant utility lines. The line has to be opened on both sides to remove it.'],
  ['Lug', 'Threaded lugs let one side of the line be removed while the other side stays bolted. Useful at the end of a line or where one side needs maintenance.'],
  ['Double flanged', 'Own flanges on both sides. The usual choice for larger sizes, buried and chamber installations, and municipal transmission mains.'],
];

const materials = [
  ['Body', 'Cast iron (IS 210 FG 200 / FG 260); ductile iron, also called SG iron (IS 1865, e.g. SG 400/15 or SG 500/7)', 'Ductile iron takes shock and surge better than cast iron. Many water specifications ask for DI on larger sizes.'],
  ['Disc', 'Stainless steel (CF8 / CF8M); ductile iron with nylon or epoxy coating; nickel-aluminium bronze', 'Bronze or duplex is used for sea water and aggressive raw water.'],
  ['Seat / liner', 'EPDM for drinking and treated water; NBR where oil is present', 'If the client needs a drinking-water approval for rubber parts (such as WRAS or NSF/ANSI 61), write it in the RFQ.'],
  ['Shaft', 'Stainless steel (for example SS 410 or SS 304/316)', 'One-piece or two-piece shaft; state if a through-shaft is required.'],
  ['Coating', 'Fusion-bonded epoxy inside and outside on DI bodies', 'State the coating type and thickness if your client specifies them.'],
];

const checklist = [
  ['Size (DN) and quantity', 'For each size.'],
  ['Pressure rating', 'PN10 or PN16, and the line’s test pressure.'],
  ['Body style', 'Wafer, lug or double flanged, and the face-to-face standard.'],
  ['Flange drilling standard', 'For example IS 1538 or EN 1092-2.'],
  ['Materials', 'Body, disc, seat and shaft, written as grades.'],
  ['Coating', 'Type and thickness, if specified.'],
  ['Operator', 'Lever, gearbox or actuator, with actuator details.'],
  ['Design standard', 'IS 13095, EN 593 or AWWA C504.'],
  ['Tests, inspection and certificates', 'TPI, witness tests, EN 10204 3.1 certificates.'],
  ['Delivery city and required date', 'Plus the client’s approved vendor list, if there is one.'],
];

const faq = [
  { q: 'Is a butterfly valve or a sluice valve better for water mains?', a: 'Both are used. Butterfly valves are shorter, lighter and quicker to operate, which helps on larger sizes. Sluice (gate) valves give a full bore when open. Many municipal specifications name the valve type, so check yours first.' },
  { q: 'Can a PN16 valve be used on a PN10 line?', a: 'Pressure-wise yes, but from DN 200 upward the flange drilling can differ, so check the drilling standard before ordering.' },
  { q: 'Which seat is right for drinking water?', a: 'EPDM is the usual choice. If the client asks for a drinking-water approval for rubber parts, mention it in the RFQ so the factory quotes an approved compound.' },
  { q: 'What is the difference between CI and DI bodies?', a: 'Ductile (SG) iron has graphite in round nodules, which makes it much tougher than grey cast iron. It handles surge and shock loads better.' },
  { q: 'Does AbhiSource manufacture these valves?', a: 'No. AbhiSource is a sourcing desk. We send your RFQ to partner factories and show you up to 3 quotes side by side, as the factories sent them.' },
];

export default function ButterflyWaterGuide() {
  return (
    <>
      <Breadcrumbs trail={[['Guides', '/guides'], ['Butterfly valves for water supply', path]]} />
      <GuideArticle headline={title} description={description} path={path} />
      <PageHero
        eyebrow="Guide · Water supply valves"
        title={<>Butterfly valves for water supply: <span className="accent">how to specify.</span></>}
        lead="A plain checklist for water EPC contractors, municipal projects and plant engineers: pressure rating, body style, materials, standards and what to write in your RFQ so factories quote the same valve."
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container stack" style={{ ['--stack' as string]: '28px' }}>
          <p className="disclaimer">
            General guidance only. Pressure and temperature limits depend on the exact design, materials and manufacturer.
            Always check the selection against your project specification and the manufacturer&apos;s datasheet.
          </p>

          <div className="prose">
            <p>
              <strong>Short answer:</strong> for most treated-water and raw-water lines, buyers specify a centric (concentric)
              rubber-seated butterfly valve, double flanged or wafer, with a CI or ductile iron body, a stainless steel or
              coated ductile iron disc, an EPDM seat, PN10 or PN16 to suit the line, and a gearbox on larger sizes. Your project
              specification and the client&apos;s approved vendor list come first.
            </p>
          </div>

          <h2 className="h2" id="pressure" style={{ marginTop: 40 }}>PN10 or PN16: <span className="accent">pick by the line.</span></h2>
          <div className="prose">
            <p>
              PN is the nominal pressure rating in bar at room temperature. A PN10 valve is rated for 10 bar and a PN16 valve
              for 16 bar. Choose the rating from the pipeline&apos;s design pressure, including surge (water hammer) and the
              hydro-test pressure of the line, not only the normal working pressure.
            </p>
          </div>
          <ul className="bullets">
            <li><strong>Gravity mains and low-pressure distribution:</strong> PN10 is common.</li>
            <li><strong>Pumping mains, rising mains and lines near pumps:</strong> PN16 is common because of surge.</li>
            <li>
              <strong>Flange drilling must match the mating flanges.</strong> Write the drilling standard (for example IS 1538
              or EN 1092-2) and the PN. In EN 1092 tables, PN10 and PN16 drilling is the same up to DN 150 and differs from
              DN 200 upward, so a PN16 valve does not always bolt onto PN10 pipework.
            </li>
          </ul>

          <h2 className="h2" id="body-style" style={{ marginTop: 56 }}>Body style: <span className="accent">wafer, lug or double flanged.</span></h2>
          <div className="grid grid--3">
            {styles.map(([a, b]) => (
              <div key={a} className="card">
                <h3 className="card__title">{a}</h3>
                <p>{b}</p>
              </div>
            ))}
          </div>
          <p className="muted small">
            Also state the face-to-face length (for example the EN 558 series or the length given in IS 13095), so a replacement
            valve fits the existing gap.
          </p>

          <h2 className="h2" id="materials" style={{ marginTop: 56 }}>Materials for <span className="accent">water service.</span></h2>
          <div className="table-wrap" role="region" aria-label="Butterfly valve materials for water service" tabIndex={0}>
            <table className="table">
              <caption className="sr-only">Common butterfly valve materials for water service</caption>
              <thead><tr><th scope="col">Part</th><th scope="col">Common choices</th><th scope="col">Note</th></tr></thead>
              <tbody>{materials.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="muted small">
            More on grades in our <Link className="link" href="/guides/valve-materials">valve materials guide</Link>. For
            ductile iron castings to your drawing, see <Link className="link" href="/products/sg-iron-castings">SG iron castings</Link>.
          </p>

          <h2 className="h2" id="standards" style={{ marginTop: 56 }}>Standards and <span className="accent">tests.</span></h2>
          <ul className="bullets">
            <li><strong>IS 13095:</strong> the Indian standard for butterfly valves for general purposes, often named in Indian water supply and municipal tenders.</li>
            <li><strong>EN 593:</strong> common in European and export specifications.</li>
            <li><strong>AWWA C504:</strong> rubber-seated butterfly valves, used in North American and some Gulf water projects.</li>
            <li><strong>Tests:</strong> ask for the hydrostatic shell and seat tests as per the named standard, with test pressures written on the test certificate. Say if you need third-party inspection (TPI) or a witness test, and the certificate type (for example EN 10204 3.1).</li>
          </ul>

          <h2 className="h2" id="operator" style={{ marginTop: 56 }}>Operator: <span className="accent">lever, gearbox or actuator.</span></h2>
          <ul className="bullets">
            <li><strong>Lever:</strong> small sizes in pump houses and plant lines.</li>
            <li><strong>Manual gearbox with handwheel:</strong> larger sizes, and wherever slow closing matters to avoid water hammer.</li>
            <li><strong>Electric actuator:</strong> for SCADA and remote operation. Give the power supply, enclosure rating and control signal.</li>
            <li><strong>Buried or chamber valves:</strong> state the extension spindle length, cap top or handwheel, and the position indicator.</li>
          </ul>

          <h2 className="h2" id="rfq-checklist" style={{ marginTop: 56 }}>RFQ checklist for <span className="accent">water butterfly valves.</span></h2>
          <div className="table-wrap" role="region" aria-label="RFQ checklist for water butterfly valves" tabIndex={0}>
            <table className="table">
              <caption className="sr-only">Details to include in a butterfly valve RFQ for water service</caption>
              <thead><tr><th scope="col">Detail</th><th scope="col">What to write</th></tr></thead>
              <tbody>{checklist.map(([a, b], i) => <tr key={a}><th scope="row">{String(i + 1).padStart(2, '0')} · {a}</th><td>{b}</td></tr>)}</tbody>
            </table>
          </div>
          <p className="muted small">
            Our free <a className="link" href={rfqTemplate.href} download>Excel RFQ template</a> has these fields ready. See also{' '}
            <Link className="link" href="/guides/how-to-write-a-valve-rfq">how to write a valve RFQ</Link>.
          </p>

          <h2 className="h2" id="faq" style={{ marginTop: 56 }}>Questions <span className="accent">buyers ask.</span></h2>
          <Faq items={faq} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
