import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { InquiryForm } from '@/components/forms/InquiryForm';
import { ProductViewer } from '@/components/3d/ProductViewer';
import { products, site, steps } from '@/lib/site';
import { SectionHead } from '@/components/ui/Section';

const pages: Record<string, { title: string; desc: string }> = {
  about: { title: 'About AbhiSource', desc: 'Learn how AbhiSource connects Gulf buyers with Indian manufacturing capability.' },
  products: { title: 'Our Products', desc: 'Requirement-based industrial and electrical product categories supported by AbhiSource.' },
  'how-we-work': { title: 'How We Work', desc: 'See the six-step sourcing and coordination approach followed by AbhiSource.' },
  'why-abhisource': { title: 'Why AbhiSource', desc: 'Understand the sourcing strengths and communication-focused approach of AbhiSource.' },
  'gulf-buyers': { title: 'For Gulf Buyers', desc: 'Submit sourcing requirements for industrial products from India.' },
  manufacturers: { title: 'For Indian Manufacturers', desc: 'Showcase your manufacturing capability for relevant opportunities in the Gulf.' },
  contact: { title: 'Contact AbhiSource', desc: 'Connect with AbhiSource in Ahmedabad about industrial sourcing and manufacturer partnerships.' },
};

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = pages[slug];
  return p ? { title: p.title, description: p.desc, alternates: { canonical: `/${slug}` } } : {};
}

function Intro({ eyebrow, title, desc, theme = 'generic', align = 'left' }: { eyebrow: string; title: string; desc?: string; theme?: 'generic' | 'about' | 'products' | 'gulf' | 'manufacturers'; align?: 'left' | 'center' }) {
  return (
    <section className="relative py-20 md:py-28 min-h-[360px] md:min-h-[420px] flex items-center border-b border-white/10 overflow-hidden">
      <div className={`intro-backdrop intro-${theme} absolute inset-0 pointer-events-none`} aria-hidden="true" />
      {theme === 'products' ? (
        <div className="intro-product-strip absolute inset-y-0 right-0 hidden lg:grid grid-cols-3 gap-3 items-center pointer-events-none" aria-hidden="true">
          {products.slice(0, 3).map((product) => <div key={product.slug} className="intro-product-tile"><Image src={product.image} alt="" fill className="object-contain p-2" /></div>)}
        </div>
      ) : null}
      {(theme === 'gulf' || theme === 'manufacturers') && (
        <div className="regional-art" aria-hidden="true">
          {theme === 'gulf' ? (
            <svg viewBox="0 0 900 430" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
              <defs><linearGradient id="gulfSky" x2="0" y2="1"><stop stopColor="#16435f"/><stop offset="1" stopColor="#07192e"/></linearGradient><linearGradient id="gulfMetal" x2="0" y2="1"><stop stopColor="#cfa777"/><stop offset="1" stopColor="#426681"/></linearGradient></defs>
              <rect width="900" height="430" fill="url(#gulfSky)"/><circle cx="710" cy="100" r="120" fill="#d4a063" opacity=".08"/>
              <path d="M0 333h900v97H0z" fill="#071b30"/><path d="M0 337h900" stroke="#cfa777" strokeWidth="2" opacity=".6"/>
              <g fill="url(#gulfMetal)" opacity=".78">
                <path d="M475 335V115h14V78h8V52h7V29h5v23h7v26h7v37h13v220z"/>
                <path d="M465 335V160h80v175z" fill="#1c4660"/><path d="M494 78h27v257h-27z"/>
                <rect x="278" y="213" width="57" height="122"/><rect x="345" y="160" width="46" height="175"/><rect x="397" y="237" width="62" height="98"/>
                <rect x="555" y="193" width="43" height="142"/><rect x="610" y="165" width="60" height="170"/><rect x="685" y="228" width="65" height="107"/><rect x="759" y="178" width="36" height="157"/>
              </g>
              <g stroke="#d8af76" strokeWidth="1" opacity=".4"><path d="M0 365 Q200 335 430 363 T900 370" fill="none"/><path d="M0 390 Q300 369 560 390 T900 400" fill="none"/></g>
              <g fill="#f2cd91" opacity=".45">{Array.from({length:25},(_,i)=><rect key={i} x={280+(i%11)*43} y={244+Math.floor(i/11)*26} width="3" height="6"/>)}</g>
              <path d="M125 335h190l-20 22H146z" fill="#a77a53"/><path d="M170 335V230m0 12h95" stroke="#dab784" strokeWidth="4"/><path d="M190 244l28 45" stroke="#dab784" strokeWidth="2"/>
            </svg>
          ) : (
            <svg viewBox="0 0 900 430" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
              <defs><linearGradient id="factorySky" x2="0" y2="1"><stop stopColor="#1a5266"/><stop offset="1" stopColor="#071d32"/></linearGradient></defs>
              <rect width="900" height="430" fill="url(#factorySky)"/>
              <g stroke="#a8c6d1" opacity=".14"><path d="M0 100h900M0 190h900M0 280h900M200 0v430M400 0v430M600 0v430M800 0v430"/></g>
              <path d="M0 340h900v90H0z" fill="#061b2d"/>
              <path d="M160 340V190l110-64 95 59 100-52 100 55v152z" fill="#254f61" stroke="#bd9468" strokeWidth="3"/>
              <path d="M170 220l100-54 95 58 100-52 90 53" fill="none" stroke="#d5ae74" strokeWidth="4"/>
              <g fill="#102b42" stroke="#7997a6" strokeWidth="2"><rect x="200" y="245" width="70" height="85"/><rect x="297" y="245" width="70" height="85"/><rect x="394" y="245" width="70" height="85"/></g>
              <g fill="#426779"><rect x="600" y="190" width="38" height="150"/><rect x="655" y="153" width="33" height="187"/><rect x="707" y="220" width="38" height="120"/></g>
              <g fill="none" stroke="#d7ae79" strokeWidth="5"><circle cx="790" cy="274" r="49"/><circle cx="790" cy="274" r="23"/><path d="M742 274h96M790 225v98"/></g>
              <path d="M110 340v-120h28v120M124 220v-80" stroke="#d3a26d" strokeWidth="8" fill="none"/>
              <path d="M75 142h190" stroke="#d3a26d" strokeWidth="6"/><path d="M124 140l90 48" stroke="#d3a26d" strokeWidth="3"/>
            </svg>
          )}
        </div>
      )}
      <div className={`wrap relative z-10 ${align === 'center' ? 'text-center' : ''}`}>
        <p className={`eyebrow mb-7 ${align === 'center' ? 'justify-center' : ''}`}>{eyebrow}</p>
        <h1 className="display text-[clamp(42px,5.2vw,76px)] max-w-4xl leading-[1.08]">{title}</h1>
        {desc ? <p className="muted text-base md:text-lg max-w-2xl mt-7 leading-relaxed">{desc}</p> : null}
      </div>
    </section>
  );
}

function CTA({ title, description, href, label }: { title: string; description: string; href: string; label: string }) {
  return (
    <section className="section border-t border-white/10">
      <div className="wrap text-center max-w-4xl">
        <h2 className="display text-[clamp(40px,5vw,72px)]">{title}</h2>
        <p className="muted text-lg mt-6 max-w-2xl mx-auto">{description}</p>
        <Link href={href} className="btn mt-9">{label} <ArrowUpRight size={16} /></Link>
      </div>
    </section>
  );
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!pages[slug]) notFound();

  if (slug === 'about') {
    return (
      <>
        <Intro eyebrow="The company / 01" title="Your Sourcing Connection Between India and the Gulf." desc="AbhiSource is an Ahmedabad-based industrial sourcing initiative focused on connecting UAE and Gulf buyers with suitable Indian manufacturers." theme="about" />
        <section className="section">
          <div className="wrap grid md:grid-cols-2 gap-16">
            <div><SectionHead eyebrow="Our purpose" title="Thoughtful sourcing. Clear coordination." /></div>
            <div className="text-lg leading-relaxed muted">
              <p>We support product inquiries, manufacturer identification, technical communication, documentation and order coordination.</p>
              <p className="mt-5">AbhiSource acts as an independent commission-based sourcing and business-development partner, not as a manufacturer or freight-forwarding provider.</p>
            </div>
          </div>
        </section>
        <section className="section bg-[#081d33]">
          <div className="wrap grid md:grid-cols-2 gap-12 items-center">
            <div className="corner-frame founder-frame">
              <Image src="/images/founder/abhishek-sharma.jpg" alt="Abhishek Sharma, Founder of AbhiSource" width={1080} height={1350} className="founder-photo" priority />
            </div>
            <div>
              <p className="eyebrow mb-4">The founder</p>
              <h2 className="display text-5xl">Abhishek Sharma</h2>
              <p className="gold mt-3 mb-7">Founder, AbhiSource · Ahmedabad, Gujarat, India</p>
              <p className="muted leading-relaxed">Abhishek Sharma has a background in industrial B2B sales and business development, with exposure to industrial products, engineering drawings, material requirements and inquiry coordination.</p>
              <p className="muted leading-relaxed mt-4">Through AbhiSource, his focus is on building professional connections between Indian manufacturing capabilities and real sourcing requirements from Gulf businesses.</p>
            </div>
          </div>
        </section>
        <CTA title="Let&apos;s discuss your sourcing priorities." description="An informed conversation is the first step towards a useful manufacturing connection." href="/contact" label="Get in touch" />
      </>
    );
  }

  if (slug === 'products') {
    return (
      <>
        <Intro eyebrow="Capabilities / 02" title="Our Focus Products." desc="Explore product categories we research for Gulf sourcing inquiries. Share your specifications to explore relevant Indian manufacturing options." theme="products" />
        <section className="section">
          <div className="wrap space-y-16">
            {products.map((p, i) => (
              <article key={p.slug} id={p.slug} className="scroll-mt-24 grid lg:grid-cols-2 gap-10 items-center">
                <div className={i % 2 ? 'lg:order-2' : ''}>
                  <p className="eyebrow mb-6">{p.number} / Product category</p>
                  <h2 className="display text-4xl md:text-5xl mb-6">{p.name}</h2>
                  <p className="muted text-lg leading-relaxed mb-7">{p.description}</p>
                  <div className="flex gap-3 flex-wrap mb-8">{p.tags.map((t) => <span key={t} className="px-4 py-2 border border-[#C58B5255] gold text-xs">{t}</span>)}</div>
                  <Link className="btn" href={`/gulf-buyers?product=${encodeURIComponent(p.name)}#inquiry`}>Request sourcing assistance <ArrowUpRight size={16} /></Link>
                </div>
                <div className={i % 2 ? 'lg:order-1' : ''}>
                  <div className="grid gap-4">
                    <div className="relative h-[230px] sm:h-[290px] rounded-[10px] overflow-hidden border border-white/15 bg-[#0b2037]">
                      <Image src={p.image} alt={p.name} fill className="object-contain p-3" />
                    </div>
                    <ProductViewer kind={p.kind} />
                    <p className="text-xs muted">Realistic product image plus optional illustrative 3D model. Final specifications remain subject to manufacturer confirmation.</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </>
    );
  }

  if (slug === 'how-we-work') {
    return (
      <>
        <Intro eyebrow="The process / 03" title="From Requirement to Reliable Coordination." desc="A deliberate process designed to make industrial sourcing communication more structured and transparent." />
        <section className="section">
          <div className="wrap max-w-[990px]">
            {steps.map((s) => (
              <div key={s[0]} className="grid grid-cols-[65px_1fr] md:grid-cols-[135px_1fr] gap-5 md:gap-10 border-b border-white/15 py-10">
                <span className="display text-5xl gold">{s[0]}</span>
                <div>
                  <h2 className="display text-3xl md:text-4xl">{s[1]}</h2>
                  <p className="muted mt-5 text-lg">{s[2]}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
        <CTA title="Have a requirement in mind?" description="Share the essentials so we can evaluate a suitable next step." href="/gulf-buyers#inquiry" label="Send Your Requirement" />
      </>
    );
  }

  if (slug === 'why-abhisource') {
    const benefits = [
      ['Gulf Market Focus', 'Dedicated focus on UAE and Gulf buyers, including distributors, EPC contractors and industrial traders.'],
      ['Industrial Product Understanding', 'Familiarity with technical inquiries, engineering drawings and material requirements.'],
      ['Manufacturer Evaluation', 'Supplier shortlisting based on relevant capability, documents and buyer requirements.'],
      ['Documentation Coordination', 'Assistance requesting and reviewing available test reports, ISO documentation and Certificates of Origin where applicable.'],
      ['AI-Assisted Research', 'Modern research tools to identify potentially relevant opportunities and organise communications.'],
      ['Transparent Communication', 'Clear written follow-ups and organised coordination across inquiry and order stages.'],
    ];

    return (
      <>
        <Intro eyebrow="The difference / 04" title="Industrial Understanding. Focused Sourcing. Clear Communication." />
        <section className="section">
          <div className="wrap grid3">
            {benefits.map(([a, b], i) => (
              <div className="card min-h-[260px]" key={a}>
                <p className="eyebrow">0{i + 1} / Advantage</p>
                <h2 className="display text-3xl mt-12 mb-4">{a}</h2>
                <p className="muted text-sm leading-relaxed">{b}</p>
              </div>
            ))}
          </div>
        </section>
        <CTA title="Start with a practical conversation." description="No inflated claims. Just requirement-based research and communication." href="/contact" label="Contact us" />
      </>
    );
  }

  if (slug === 'gulf-buyers') {
    return (
      <>
        <Intro eyebrow="For procurement teams / 05" title="Source Industrial Products from India with Greater Clarity." desc="For UAE and Gulf importers, distributors, EPC contractors, procurement managers and industrial traders." theme="gulf" />
        <section className="section">
          <div className="wrap">
            <div className="card mb-14 relative overflow-hidden">
              <div className="sourcing-panel sourcing-panel-gulf absolute inset-0" aria-hidden="true" />
              <div className="relative z-10 max-w-3xl">
                <SectionHead eyebrow="Sourcing for Gulf businesses" title="Indian manufacturing options for your next requirement." description="Share product specifications, quantities and delivery expectations. AbhiSource helps research suitable Indian manufacturers and coordinate technical and commercial conversations." />
              </div>
            </div>
            <SectionHead eyebrow="Areas of support" title="What we can coordinate." />
            <div className="grid3 mb-16">
              {['Requirement discussion', 'Manufacturer identification', 'Technical specification coordination', 'Available documentation review', 'Sample and quotation follow-up', 'Production and dispatch communication'].map((x) => (
                <div key={x} className="card flex items-center gap-4"><CheckCircle2 size={22} className="gold shrink-0" /><span>{x}</span></div>
              ))}
            </div>
            <div id="inquiry" className="scroll-mt-28 max-w-4xl mx-auto">
              <SectionHead eyebrow="Buyer inquiry" title="Tell us what you need." description="Share enough detail to support meaningful manufacturer research. Inquiries are subject to review, not guaranteed matching." />
              <InquiryForm kind="buyer" />
            </div>
          </div>
        </section>
      </>
    );
  }

  if (slug === 'manufacturers') {
    return (
      <>
        <Intro eyebrow="For Indian manufacturers / 06" title="Explore Business Opportunities in the Gulf." desc="AbhiSource works with relevant Indian manufacturers interested in connecting with UAE and Gulf buyers." theme="manufacturers" />
        <section className="section">
          <div className="wrap">
            <div className="card mb-14 relative overflow-hidden">
              <div className="sourcing-panel sourcing-panel-india absolute inset-0" aria-hidden="true" />
              <div className="relative z-10 max-w-3xl">
                <SectionHead eyebrow="Manufacturing partnerships" title="Present your strengths to potential Gulf buyers." description="Tell us about your factory, core products, production capabilities and available certifications so we can evaluate relevant sourcing enquiries." />
              </div>
            </div>
            <SectionHead eyebrow="Partnership support" title="Present your manufacturing capability with clarity." />
            <div className="grid3 mb-12">
              {['Targeted buyer research', 'Product representation support', 'Inquiry coordination', 'English business communication', 'Documentation follow-up', 'Long-term business development opportunities'].map((x) => (
                <div className="card flex items-center gap-4" key={x}><CheckCircle2 className="gold shrink-0" /><span>{x}</span></div>
              ))}
            </div>
            <p className="border-l-2 border-[#C58B52] pl-6 muted text-lg leading-relaxed mb-16 max-w-3xl">Commercial arrangements, where applicable, are discussed transparently and confirmed in writing before any engagement.</p>
            <div id="inquiry" className="scroll-mt-28 max-w-4xl mx-auto">
              <SectionHead eyebrow="Manufacturer inquiry" title="Introduce your factory." description="Share your product categories, manufacturing capabilities and available documentation." />
              <InquiryForm kind="manufacturer" />
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <Intro eyebrow="Contact / 07" title="Let’s Build Better Sourcing Connections." desc="Whether you're sourcing products or manufacturing them, tell us what you have in mind." />
      <section className="section">
        <div className="wrap grid lg:grid-cols-[.7fr_1.3fr] gap-14">
          <div>
            <p className="eyebrow mb-5">Reach the founder</p>
            <h2 className="display text-4xl">Abhishek Sharma</h2>
            <p className="muted mt-3">Founder · AbhiSource</p>
            <p className="muted mt-3">{site.location}</p>
            <div className="line my-9" />
            <a href={`mailto:${site.email}`} className="block gold break-all mb-5">{site.email}</a>
            <a href={`https://wa.me/${site.wa}`} className="block gold mb-5" target="_blank" rel="noopener noreferrer">WhatsApp: {site.phone} ↗</a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="block gold">LinkedIn Profile ↗</a>
          </div>
          <div><InquiryForm kind="contact" /></div>
        </div>
      </section>
    </>
  );
}
