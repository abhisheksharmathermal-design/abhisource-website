import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight, Ship, Globe2, FileText, Search, Ruler, MessagesSquare, Zap } from 'lucide-react';
import { GlobeLoader } from '@/components/3d/GlobeLoader';
import { SectionHead } from '@/components/ui/Section';
import { products, steps } from '@/lib/site';

const why = [
  { icon: Globe2, title: 'Gulf Market Focus', body: 'Focused on sourcing enquiries from UAE and Gulf buyers, including distributors, EPC contractors and industrial traders.' },
  { icon: Ruler, title: 'Industrial Product Understanding', body: 'Familiarity with specifications, engineering drawings, materials and technical enquiries.' },
  { icon: Search, title: 'Manufacturer Evaluation', body: 'Research and shortlisting based on relevant capability and buyer-specific requirements.' },
  { icon: FileText, title: 'Documentation Coordination', body: 'Support requesting and reviewing available technical and commercial documentation where applicable.' },
  { icon: Zap, title: 'AI-Assisted Research', body: 'Modern research tools help identify relevant opportunities and organise sourcing communications.' },
  { icon: MessagesSquare, title: 'Transparent Communication', body: 'Clear written follow-ups and structured coordination throughout the sourcing process.' },
];

export default function Home() {
  return (
    <>
      <section className="relative min-h-[calc(100svh-76px)] hero-glow flex items-center border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.16] pointer-events-none">
          <Image src="/images/home-preview.png" alt="India Gulf trade visual" fill className="object-cover object-center" priority />
        </div>
        <div className="wrap hero-grid py-20 md:py-24 relative z-10">
          <div className="fade-rise max-w-[720px]">
            <p className="eyebrow mb-8">Industrial Sourcing from India to the Gulf</p>
            <h1 className="display text-[clamp(56px,6.3vw,99px)]">Connecting Indian Industry <em className="editorial-accent">to the Gulf.</em></h1>
            <p className="muted text-[17px] md:text-[19px] leading-relaxed mt-7 max-w-[530px]">
              Industrial and electrical sourcing support for Gulf buyers and Indian manufacturers.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/gulf-buyers#inquiry" className="btn">Send Your Requirement <ArrowUpRight size={16} /></Link>
              <Link href="/manufacturers#inquiry" className="btn outline">Become a Manufacturing Partner <ArrowUpRight size={16} /></Link>
            </div>
            <div className="mt-12 border-t border-white/15 pt-5 flex flex-wrap items-center gap-4 text-[11px] text-slate-400 font-mono tracking-widest">
              AHMEDABAD · INDIA <span className="gold">↗</span> UAE &amp; GULF <span className="opacity-50">|</span> INDEPENDENT SOURCING
            </div>
          </div>
          <div className="hero-globe" aria-label="Globe and India to UAE sourcing concept">
            <GlobeLoader />
          </div>
        </div>
        <div aria-hidden="true" className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] font-mono tracking-[.2em] text-slate-400">SCROLL <span className="h-8 w-px bg-gradient-to-b from-[#C58B52] to-transparent" /></div>
      </section>

      <section className="section">
        <div className="wrap grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-24 items-end">
          <div>
            <p className="eyebrow mb-7">01 / Introduction</p>
            <h2 className="display text-[clamp(42px,5vw,76px)]">A focused sourcing connection <em className="editorial-accent">between two markets.</em></h2>
          </div>
          <div>
            <p className="text-lg md:text-xl leading-[1.8]">AbhiSource is an Ahmedabad-based industrial sourcing initiative connecting Gulf product requirements with potential Indian manufacturing capabilities.</p>
            <p className="muted mt-5 leading-loose">We support supplier research, specification discussions, documentation requests and commercial coordination. We are not a manufacturer, customs broker or freight forwarder.</p>
            <Link href="/about" className="underline-link mt-7">Discover AbhiSource <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="section bg-[#04101F] border-y border-white/10">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-8 mb-12">
            <div>
              <p className="eyebrow mb-7">02 / Our Focus Products</p>
              <h2 className="display section-title">Industrial &amp; Electrical Components.</h2>
            </div>
            <Link href="/products" className="underline-link">Explore products <ArrowUpRight size={16} /></Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((p, i) => (
              <Link key={p.slug} href={`/products#${p.slug}`} className={`card group flex flex-col justify-between min-h-[360px] ${i === 0 ? 'lg:col-span-2' : ''}`}>
                <div>
                  <div className="flex justify-between items-start mb-5">
                    <span className="text-[11px] font-mono tracking-[.14em] gold">{p.number} / 05</span>
                    <ArrowUpRight size={20} className="gold opacity-50 group-hover:opacity-100 transition" />
                  </div>
                  <div className="relative h-[170px] md:h-[200px] rounded-[8px] overflow-hidden border border-white/10 mb-6 bg-[#0b2037]">
                    <Image src={p.image} alt={p.name} fill className="object-contain p-3" />
                  </div>
                  <h3 className="product-name mb-3">{p.name}</h3>
                  <p className="muted text-sm leading-relaxed">{p.short}</p>
                </div>
                <div className="flex gap-2 flex-wrap mt-5">{p.tags.map((t) => <span key={t} className="px-3 py-1 border border-[#C58B5255] gold text-[11px]">{t}</span>)}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid lg:grid-cols-[.9fr_1.1fr] gap-16 items-start">
          <div>
            <SectionHead eyebrow="03 / Our Sourcing Approach" title="Designed to keep industrial communication structured." description="A practical sourcing process from requirement capture to follow-up coordination." />
            <div className="mt-10 card flex items-start gap-4">
              <Ship className="gold shrink-0 mt-1" />
              <p className="muted text-sm leading-relaxed">Our role is to keep technical enquiries, supplier discussions and follow-ups organised so buyers and manufacturers can focus on practical next steps.</p>
            </div>
          </div>
          <div className="space-y-6">
            {steps.map((s) => (
              <div key={s[0]} className="timeline">
                <div className="timeline-index">{s[0]}</div>
                <div>
                  <h3 className="display text-3xl md:text-4xl">{s[1]}</h3>
                  <p className="muted mt-3">{s[2]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-[#081624] border-y border-white/10">
        <div className="wrap">
          <SectionHead eyebrow="04 / Why Work With AbhiSource" title="Industrial understanding with clearer execution." />
          <div className="grid3 mt-12">
            {why.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card">
                  <Icon className="gold" size={24} />
                  <h3 className="display text-3xl mt-10 mb-4">{item.title}</h3>
                  <p className="muted text-sm leading-relaxed">{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid md:grid-cols-2 gap-5">
          <div className="card min-h-[280px] relative overflow-hidden">
            <div className="absolute inset-0 opacity-25">
              <Image src="/images/gulf-buyers-hero.png" alt="Dubai sourcing visual" fill className="object-cover object-center" />
            </div>
            <div className="relative z-10">
              <p className="eyebrow mb-5">For Gulf Buyers</p>
              <h2 className="display text-4xl mb-4">Source from India with more clarity.</h2>
              <p className="muted max-w-md">Share your RFQ, technical details and quantity requirements for structured manufacturer research and coordination.</p>
              <Link href="/gulf-buyers#inquiry" className="btn mt-8">Send Your Requirement <ArrowRight size={16} /></Link>
            </div>
          </div>
          <div className="card min-h-[280px] relative overflow-hidden">
            <div className="absolute inset-0 opacity-25">
              <Image src="/images/manufacturers-hero.png" alt="Indian manufacturing visual" fill className="object-cover object-center" />
            </div>
            <div className="relative z-10">
              <p className="eyebrow mb-5">For Indian Manufacturers</p>
              <h2 className="display text-4xl mb-4">Present your capability for Gulf opportunities.</h2>
              <p className="muted max-w-md">Introduce your factory, product strengths and available documents to explore relevant enquiries and future coordination.</p>
              <Link href="/manufacturers#inquiry" className="btn outline mt-8">Become a Partner <ArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-white/10">
        <div className="wrap text-center max-w-4xl">
          <p className="eyebrow justify-center mb-8">05 / Final contact CTA</p>
          <h2 className="display text-[clamp(42px,5vw,76px)]">Let&apos;s build better sourcing connections.</h2>
          <p className="muted text-lg mt-6 max-w-2xl mx-auto">If you are a Gulf buyer or an Indian manufacturer, AbhiSource can help structure the next conversation.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn">Contact AbhiSource <ArrowUpRight size={16} /></Link>
            <Link href="/products" className="btn outline">See product focus <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
