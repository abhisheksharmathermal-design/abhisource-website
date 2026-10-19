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

function Intro({ eyebrow, title, desc, bg, align = 'left' }: { eyebrow: string; title: string; desc?: string; bg?: string; align?: 'left' | 'center' }) {
  return (
    <section className="relative py-22 md:py-28 border-b border-white/10 overflow-hidden">
      {bg ? (
        <div className="absolute inset-0">
          <Image src={bg} alt="" fill className="object-cover object-center opacity-25" priority />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,22,43,.95),rgba(6,22,43,.82),rgba(6,22,43,.88))]" />
        </div>
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_30%,#1d466340,transparent_55%)]" />
      )}
      <div className={`wrap relative z-10 ${align === 'center' ? 'text-center' : ''}`}>
        <p className={`eyebrow mb-7 ${align === 'center' ? 'justify-center' : ''}`}>{eyebrow}</p>
        <h1 className="display text-5xl md:text-[76px] max-w-4xl leading-[1.07] mx-auto">{title}</h1>
        {desc ? <p className="muted text-lg max-w-2xl mt-8 leading-relaxed mx-auto">{desc}</p> : null}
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
        <Intro eyebrow="The company / 01" title="Your Sourcing Connection Between India and the Gulf." desc="AbhiSource is an Ahmedabad-based industrial sourcing initiative focused on connecting UAE and Gulf buyers with suitable Indian manufacturers." bg="/images/about-preview.png" />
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
              <p className="muted leading-relaxed mt-4">His earlier work in textile sales and home-loan customer acquisition developed his experience in sales communication and customer relationships. Through AbhiSource, he aims to make cross-border industrial sourcing more organised, responsive and transparent.</p>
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
        <Intro eyebrow="Capabilities / 02" title="Our Focus Products." desc="Explore product categories we research for Gulf sourcing inquiries. Share your specifications to explore relevant Indian manufacturing options." bg="/images/home-preview.png" />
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
                    <div className="relative h-[290px] rounded-[10px] overflow-hidden border border-white/15 bg-[#0b2037]">
                      <Image src={p.image} alt={p.name} fill className="object-cover" />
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
        <Intro eyebrow="For procurement teams / 05" title="Source Industrial Products from India with Greater Clarity." desc="For UAE and Gulf importers, distributors, EPC contractors, procurement managers and industrial traders." bg="/images/gulf-buyers-hero.png" />
        <section className="section">
          <div className="wrap">
            <div className="card mb-14 relative overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <Image src="/images/gulf-buyers-hero.png" alt="Dubai skyline with sourcing visual" fill className="object-cover object-right" />
              </div>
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
        <Intro eyebrow="For Indian manufacturers / 06" title="Explore Business Opportunities in the Gulf." desc="AbhiSource works with relevant Indian manufacturers interested in connecting with UAE and Gulf buyers." bg="/images/manufacturers-hero.png" />
        <section className="section">
          <div className="wrap">
            <div className="card mb-14 relative overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <Image src="/images/manufacturers-hero.png" alt="Gujarat manufacturing visual" fill className="object-cover object-center" />
              </div>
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
            <p className="border-l-2 border-[#C58B52] pl-6 muted text-lg leading-relaxed mb-16 max-w-3xl">No advance sourcing-partnership fee. Commission terms are agreed in writing and linked to qualifying orders and receipt of buyer payment.</p>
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
