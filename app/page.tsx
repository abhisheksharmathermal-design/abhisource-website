import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight, ArrowUpRight, MessageCircle, BadgeCheck, MapPin, Wrench, IndianRupee,
  Scale, UserRound, ClipboardCheck, ScanSearch, Globe2, Factory,
} from 'lucide-react';
import { GlobeLoader } from '@/components/globe/GlobeLoader';
import { ProductMedia } from '@/components/ui/ProductMedia';
import { Faq, type FaqItem } from '@/components/ui/Faq';
import { CtaBand } from '@/components/ui/CtaBand';
import { BuyerResources } from '@/components/sections/BuyerResources';
import { site, waLink, valves, castings, languages } from '@/lib/site';

export const metadata: Metadata = {
  title: { absolute: 'AbhiSource | Industrial Valve Sourcing, Gujarat' },
  description:
    'Send one valve RFQ and get up to 3 verified factory quotes side by side. Valves and castings from Indian manufacturers. Ahmedabad, Gujarat. Zero markup.',
  alternates: { canonical: '/', languages: { en: '/', hi: '/hi', gu: '/gu', 'x-default': '/' } },
};

const steps = [
  ['01', 'Send RFQ', 'Specs, quantity, delivery city and your datasheet or drawing, by form, email or WhatsApp.'],
  ['02', 'We match partner factories', 'We shortlist partner manufacturers in India that make that valve or casting, and clarify gaps with you.'],
  ['03', 'Up to 3 quotes, side by side', 'You receive comparable factory quotes on one page: price, delivery, material, documents and terms.'],
  ['04', 'Order, inspection & dispatch', 'You choose. We follow up the order, support pre-dispatch inspection and track it to dispatch.'],
] as const;

const why = [
  { icon: IndianRupee, title: 'Factory rate, zero markup', text: 'You pay the rate the factory quotes. AbhiSource adds nothing on top and charges the buyer no fee.' },
  { icon: Scale, title: 'Quotes compared on one page', text: 'Up to 3 quotes laid out line by line, so price, delivery, material and documents are easy to compare.' },
  { icon: UserRound, title: 'One point of contact', text: 'One person handles your RFQ from first clarification to dispatch, so you are not chasing several factories.' },
  { icon: ClipboardCheck, title: 'Pre-dispatch inspection support', text: 'We help arrange inspection before dispatch. Third-party inspection can be arranged on request.' },
];

const faq: { q: string; a: string }[] = [
  { q: 'Do I pay AbhiSource anything?',
    a: 'No. You pay the factory rate as quoted by the manufacturer. AbhiSource adds no markup and charges the buyer no fee. We are paid a commission by the manufacturer that wins the order.' },
  { q: 'Do you favour the factory that pays more commission?',
    a: 'No. Commission terms can differ between partner factories, which is exactly why we do not pick the factory for you. Every quote is shown to you as the factory sent it, without changing price or terms, and we point out the differences. The choice is always yours.' },
  { q: 'Are you a manufacturer?',
    a: 'No. AbhiSource is a sourcing desk. We source industrial valves and castings from partner manufacturers in India and coordinate the order for you.' },
  // TODO(owner): confirm this answer matches how you want to handle small orders.
  { q: 'Do you handle small orders?',
    a: 'Yes, send them. Whether a factory will quote depends on its minimum order for that item. If we cannot find a suitable factory for a small quantity, we will tell you plainly.' },
  { q: 'Which documents can I get?',
    a: 'Test certificates, material test certificates, inspection reports, drawings and other documents as provided by the manufacturer for your order. Mention the documents you need in your RFQ so they can be quoted for.' },
  { q: 'Do you supply outside Gujarat, or outside India?',
    a: 'Yes. We coordinate orders for buyers across India. Buyers outside India, including the Gulf, use the same RFQ process; export packing, documents and shipping terms are agreed per order.' },
];

const faqItems: FaqItem[] = faq.map((f) => ({ q: f.q, a: <p>{f.a}</p> }));

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      {/* 1. Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div>
            <p className="eyebrow">Industrial Valve &amp; Casting Sourcing · Ahmedabad, India</p>
            <h1 id="hero-title" className="h1">
              Your outsourced <span className="accent">valve purchase desk.</span>
            </h1>
            <p className="lead hero__sub">
              Send one RFQ. We return up to 3 verified factory quotes for industrial valves and castings,
              compared side by side. You pay the factory rate, with zero markup.
            </p>
            <div className="btn-row hero__ctas">
              <Link href="/rfq" className="btn">Send Your RFQ <ArrowRight size={17} strokeWidth={1.5} aria-hidden /></Link>
              <a href={waLink('Hello AbhiSource, I have a valve / casting requirement.')} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
                <MessageCircle size={17} strokeWidth={1.5} aria-hidden /> WhatsApp Us
              </a>
            </div>
            <ul className="hero__points" aria-label="What you get">
              <li>Factory rate</li>
              <li>Zero markup</li>
              <li>Up to 3 quotes</li>
              <li>One point of contact</li>
            </ul>
            <nav className="lang-switch" aria-label="Language" style={{ marginTop: 20 }}>
              {languages.filter((l) => l.href !== '/').map((l) => (
                <Link key={l.href} href={l.href} hrefLang={l.lang} lang={l.lang}>{l.label}</Link>
              ))}
            </nav>
          </div>
          <div className="hero__visual">
            <div className="hero-globe">
              <GlobeLoader />
            </div>
            <p className="globe-caption">Ahmedabad, India to the Gulf · indicative sourcing links, not live shipments</p>
          </div>
        </div>
      </section>

      {/* 2. Trust strip */}
      <section className="trust" aria-label="About AbhiSource at a glance">
        <div className="container">
          <ul className="trust__list">
            <li className="trust__item"><BadgeCheck size={20} strokeWidth={1.5} aria-hidden /><span>Udyam Registered: <strong className="mono" style={{ fontSize: 13 }}>{site.udyam}</strong><span className="trust__note">Registered in Rajasthan · operations from Ahmedabad</span></span></li>
            <li className="trust__item"><MapPin size={20} strokeWidth={1.5} aria-hidden /><span>Based in <strong>Ahmedabad, Gujarat</strong></span></li>
            <li className="trust__item"><Wrench size={20} strokeWidth={1.5} aria-hidden /><span><strong>Valves &amp; castings</strong> only</span></li>
            <li className="trust__item"><IndianRupee size={20} strokeWidth={1.5} aria-hidden /><span>Buyer pays <strong>no fee</strong></span></li>
          </ul>
        </div>
      </section>

      {/* 3. How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <div className="split" style={{ marginBottom: 'clamp(48px, 6vw, 80px)', alignItems: 'end' }}>
            <div className="reveal">
              <p className="eyebrow">How it works</p>
              <h2 id="how-title" className="h2">One RFQ in. <span className="accent">Three quotes out.</span></h2>
            </div>
            <p className="lead reveal" data-delay="1">
              Think of us as your outsourced purchase desk for valves and castings. You send the requirement once; we do the
              factory search, the follow-up and the comparison.
            </p>
          </div>
          <ol className="steps" role="list">
            {steps.map(([n, title, text], i) => (
              <li className="step reveal" data-delay={String(i)} key={n}>
                <div className="step__num">{n}</div>
                <h3 className="step__title">{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div style={{ marginTop: 48 }} className="reveal">
            <div className="btn-row" style={{ gap: 28 }}>
              <Link href="/how-we-work" className="text-link">See the full process <ArrowRight size={16} strokeWidth={1.5} aria-hidden /></Link>
              <Link href="/sample-quote" className="text-link">See a sample quote comparison <ArrowRight size={16} strokeWidth={1.5} aria-hidden /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. What we source */}
      <section className="section section--alt" aria-labelledby="source-title">
        <div className="container">
          <div className="reveal" style={{ marginBottom: 'clamp(40px, 5vw, 64px)' }}>
            <p className="eyebrow">What we source</p>
            <h2 id="source-title" className="h2">Valves and castings. <span className="accent">Nothing else.</span></h2>
          </div>
          <div className="grid grid--2">
            <Link href="/products#valves" className="card card--hover source-card reveal">
              <div className="source-card__photos">
                {['gate-valves', 'butterfly-valves', 'ball-valves'].map((slug) => valves.find((v) => v.slug === slug)!).map((v) => <ProductMedia key={v.slug} item={v} sizes="(min-width: 640px) 180px, 30vw" />)}
              </div>
              <p className="index">01 · Industrial Valves</p>
              <h3 className="card__title" style={{ fontSize: 'clamp(30px, 3vw, 40px)', marginTop: 10 }}>Industrial Valves</h3>
              <p>For process plants, EPC, pipeline and water contractors, sugar mills, dairies, textile processing, chemical and pharma.</p>
              <ul className="bullets">
                <li>Gate, globe, ball, butterfly and check valves</li>
                <li>Knife gate, plug valves and strainers</li>
                <li>Actuated and control valves</li>
              </ul>
              <span className="text-link">View valves <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden /></span>
            </Link>
            <Link href="/products#castings" className="card card--hover source-card reveal" data-delay="1">
              <div className="source-card__photos">
                {castings.slice(0, 3).map((c) => <ProductMedia key={c.slug} item={c} sizes="(min-width: 640px) 180px, 30vw" />)}
              </div>
              <p className="index">02 · Engineering Castings</p>
              <h3 className="card__title" style={{ fontSize: 'clamp(30px, 3vw, 40px)', marginTop: 10 }}>Engineering Castings</h3>
              <p>Cast to your drawing and grade, from foundries matched to the part, size and quantity.</p>
              <ul className="bullets">
                <li>Valve body, bonnet and disc castings</li>
                <li>Pump casings, impellers and housings</li>
                <li>Grades such as CI, DI, WCB, LCB, CF8, CF8M</li>
              </ul>
              <span className="text-link">View castings <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden /></span>
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Why AbhiSource */}
      <section className="section" aria-labelledby="why-title">
        <div className="container split">
          <div className="split__sticky reveal">
            <p className="eyebrow">Why AbhiSource</p>
            <h2 id="why-title" className="h2">A purchase desk that <span className="accent">works for the buyer.</span></h2>
            <p className="lead" style={{ marginTop: 20 }}>
              The factory pays our commission when it wins your order. You get the factory rate and someone on your side
              to chase the details.
            </p>
            <div className="stack" style={{ ['--stack' as string]: '10px', marginTop: 24 }}>
              <Link href="/how-we-work#verified" className="text-link">What &ldquo;verified factory&rdquo; means <ArrowRight size={16} strokeWidth={1.5} aria-hidden /></Link>
              <Link href="/how-we-work#sourcing-policy" className="text-link">Our neutral sourcing policy <ArrowRight size={16} strokeWidth={1.5} aria-hidden /></Link>
            </div>
          </div>
          <div className="grid grid--2">
            {why.map(({ icon: Icon, title, text }, i) => (
              <article className="card reveal" data-delay={String(i % 2)} key={title}>
                <div className="icon-box"><Icon size={22} strokeWidth={1.5} aria-hidden /></div>
                <h3 className="card__title">{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Unique service */}
      <section className="section section--raised" aria-labelledby="replace-title">
        <div className="container">
          <article className="card card--feature reveal" style={{ padding: 'clamp(28px, 5vw, 64px)' }}>
            <div className="split" style={{ alignItems: 'center' }}>
              <div>
                <p className="eyebrow">Special service</p>
                <h2 id="replace-title" className="h2">Indian replacement for <span className="accent">imported or obsolete valves.</span></h2>
              </div>
              <div className="stack" style={{ ['--stack' as string]: '22px' }}>
                <p className="lead">
                  Send the old valve&apos;s nameplate, datasheet or a few clear photos. We source an Indian-made equivalent
                  for your evaluation, matched on size, rating, material, end connection and face-to-face where possible.
                </p>
                <ul className="bullets">
                  <li>Useful when an imported brand is slow, costly or discontinued</li>
                  <li>You review the offered equivalent and its documents before ordering</li>
                  <li>Same zero-markup model: you pay the factory rate</li>
                </ul>
                <div className="btn-row">
                  <Link href="/replacement" className="btn"><ScanSearch size={17} strokeWidth={1.5} aria-hidden /> How replacement works</Link>
                  <a href={waLink('Hello AbhiSource, I need an Indian replacement for an imported valve. I will share the nameplate photo.')} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
                    <MessageCircle size={17} strokeWidth={1.5} aria-hidden /> Send nameplate photo
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 7. Gulf & international buyers */}
      <section className="section section--tight" aria-labelledby="intl-title" id="international">
        <div className="container split" style={{ alignItems: 'center' }}>
          <div className="reveal">
            <p className="eyebrow">For Gulf &amp; international buyers</p>
            <h2 id="intl-title" className="h2" style={{ fontSize: 'clamp(30px, 3.4vw, 46px)' }}>Sourcing valves from India, <span className="accent">from abroad.</span></h2>
          </div>
          <div className="reveal stack" data-delay="1" style={{ ['--stack' as string]: '20px' }}>
            <p>
              Buyers in the UAE, Saudi Arabia, Oman, Qatar and elsewhere can use the same RFQ: one requirement, up to 3
              comparable quotes from Indian manufacturers. Export packing, documents and shipping terms are agreed per order.
            </p>
            <div className="btn-row">
              <Link href="/rfq" className="btn btn--ghost"><Globe2 size={17} strokeWidth={1.5} aria-hidden /> Send an international RFQ</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. For manufacturers */}
      <section className="section section--alt" aria-labelledby="mfr-title">
        <div className="container split" style={{ alignItems: 'center' }}>
          <div className="reveal">
            <p className="eyebrow">For manufacturers</p>
            <h2 id="mfr-title" className="h2">Serious, complete RFQs. <span className="accent">No sales team needed.</span></h2>
          </div>
          <div className="reveal stack" data-delay="1" style={{ ['--stack' as string]: '22px' }}>
            <p className="lead">
              Get serious, complete RFQs from real end users. We collect the specification, clarify it, send it to you and
              handle follow-up. You quote; we do the chasing. Commission is payable only on orders you win, under a simple
              written agreement.
            </p>
            <div className="btn-row">
              <Link href="/manufacturers" className="btn"><Factory size={17} strokeWidth={1.5} aria-hidden /> Become a Partner Factory</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sample comparison preview + buyer resources */}
      <section className="section" aria-labelledby="res-title">
        <div className="container">
          <div className="split" style={{ marginBottom: 'clamp(40px, 5vw, 64px)', alignItems: 'center' }}>
            <div className="reveal">
              <p className="eyebrow">Before you send an RFQ</p>
              <h2 id="res-title" className="h2">See what you get <span className="accent">back.</span></h2>
              <p className="lead" style={{ marginTop: 20 }}>
                Quotes are lined up on one page, with deviations from your RFQ flagged. Prices in the sample are hidden;
                every value is illustrative.
              </p>
              <div className="btn-row" style={{ marginTop: 28 }}>
                <Link href="/sample-quote" className="btn btn--ghost">Open the sample comparison <ArrowUpRight size={17} strokeWidth={1.5} aria-hidden /></Link>
              </div>
            </div>
            <div className="qpreview reveal" data-delay="1" aria-hidden="true">
              <div className="qpreview__row qpreview__row--head"><span>Sample</span><span>Factory A</span><span>Factory B</span><span>Factory C</span></div>
              <div className="qpreview__row"><span>Price / unit</span><span className="masked">₹ ●●●●</span><span className="masked">₹ ●●●●</span><span className="masked">₹ ●●●●</span></div>
              <div className="qpreview__row"><span>Freight</span><span>Extra</span><span>Extra</span><span>Included</span></div>
              <div className="qpreview__row"><span>Delivery</span><span>4–5 wks</span><span>3 wks</span><span>6 wks</span></div>
              <div className="qpreview__row"><span>Documents</span><span>MTC 3.1</span><span>Test only</span><span>MTC 3.1</span></div>
            </div>
          </div>
          <BuyerResources exclude="/sample-quote" />
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container split">
          <div className="split__sticky reveal">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-title" className="h2">Straight <span className="accent">answers.</span></h2>
            <p className="muted" style={{ marginTop: 20 }}>
              Anything else? WhatsApp <a className="link" href={waLink()} target="_blank" rel="noopener noreferrer">{site.phone.display}</a>.
            </p>
          </div>
          <div className="reveal" data-delay="1"><Faq items={faqItems} /></div>
        </div>
      </section>

      {/* 10. Final CTA */}
      <CtaBand />
    </>
  );
}
