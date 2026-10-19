import Link from 'next/link';
import {ArrowUpRight, ArrowRight, Factory, Ship, Globe2, FileText, Search, Ruler, MessagesSquare, ShieldCheck, Zap} from 'lucide-react';
import {GlobeLoader} from '@/components/3d/GlobeLoader';
import {SectionHead} from '@/components/ui/Section';
import {products,steps} from '@/lib/site';
const why=[
 {icon:Globe2,title:'Gulf Market Focus',body:'Focused on sourcing enquiries from UAE and Gulf buyers, including distributors, EPC contractors and industrial traders.'},
 {icon:Ruler,title:'Industrial Product Understanding',body:'Familiarity with specifications, engineering drawings, materials and technical enquiries.'},
 {icon:Search,title:'Manufacturer Evaluation',body:'Research and shortlisting based on relevant capability and buyer-specific requirements.'},
 {icon:FileText,title:'Documentation Coordination',body:'Support requesting and reviewing available technical and commercial documentation where applicable.'},
 {icon:Zap,title:'AI-Assisted Research',body:'Modern research tools help identify relevant opportunities and organise sourcing communications.'},
 {icon:MessagesSquare,title:'Transparent Communication',body:'Clear written follow-ups and structured coordination throughout the sourcing process.'}
];
export default function Home(){return <>
 <section className="relative min-h-[calc(100svh-76px)] hero-glow flex items-center border-b border-white/10 overflow-hidden">
  <div className="wrap hero-grid py-20 md:py-24 relative z-10">
   <div className="fade-rise max-w-[720px]">
    <p className="eyebrow mb-8">Industrial Sourcing from India to the Gulf</p>
    <h1 className="display text-[clamp(56px,6.3vw,99px)]">Connecting Indian Industry <em className="editorial-accent">to the Gulf.</em></h1>
    <p className="muted text-[17px] md:text-[19px] leading-relaxed mt-7 max-w-[530px]">Industrial and electrical sourcing support for Gulf buyers and Indian manufacturers.</p>
    <div className="mt-9 flex flex-wrap gap-3"><Link href="/gulf-buyers#inquiry" className="btn">Send Your Requirement <ArrowUpRight size={16}/></Link><Link href="/manufacturers#inquiry" className="btn outline">Become a Manufacturing Partner <ArrowUpRight size={16}/></Link></div>
    <div className="mt-12 border-t border-white/15 pt-5 flex flex-wrap items-center gap-4 text-[11px] text-slate-400 font-mono tracking-widest">AHMEDABAD · INDIA <span className="gold">↗</span> UAE &amp; GULF <span className="opacity-50">|</span> INDEPENDENT SOURCING</div>
   </div>
   <div className="hero-globe" aria-label="Globe and India to UAE sourcing concept">
    <GlobeLoader/>
   </div>
  </div>
  <div aria-hidden="true" className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] font-mono tracking-[.2em] text-slate-400">SCROLL <span className="h-8 w-px bg-gradient-to-b from-[#C58B52] to-transparent"/></div>
 </section>
 <section className="section"><div className="wrap grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-24 items-end">
  <div><p className="eyebrow mb-7">01 / Introduction</p><h2 className="display text-[clamp(42px,5vw,76px)]">A focused sourcing connection <em className="editorial-accent">between two markets.</em></h2></div>
  <div><p className="text-lg md:text-xl leading-[1.8]">AbhiSource is an Ahmedabad-based industrial sourcing initiative connecting Gulf product requirements with potential Indian manufacturing capabilities.</p><p className="muted mt-5 leading-loose">We support supplier research, specification discussions, documentation requests and commercial coordination. We are not a manufacturer, customs broker or freight forwarder.</p><Link href="/about" className="underline-link mt-7">Discover AbhiSource <ArrowUpRight size={16}/></Link></div>
 </div></section>
 <section className="section bg-[#04101F] border-y border-white/10"><div className="wrap">
  <div className="flex flex-wrap items-end justify-between gap-8 mb-12"><div><p className="eyebrow mb-7">02 / Our Focus Products</p><h2 className="display section-title">Industrial &amp; Electrical Components.</h2></div><Link href="/products" className="underline-link">Explore products <ArrowUpRight size={16}/></Link></div>
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">{products.map((p,i)=><Link key={p.slug} href={`/products#${p.slug}`} className={`card group flex flex-col justify-between min-h-[280px] ${i===0?'lg:col-span-2':''}`}>
   <div className="flex justify-between items-start"><span className="text-[11px] font-mono tracking-[.14em] gold">{p.number} / 05</span><ArrowUpRight size={20} className="gold group-hover:translate-x-1 group-hover:-translate-y-1 transition"/></div>
   <div className="text-right opacity-15 group-hover:opacity-30 transition" aria-hidden="true"><Factory size={i===0?94:64} strokeWidth={.6} className="inline-block text-[#E4B77A]"/></div>
   <div><h3 className="product-name max-w-[580px]">{p.name}</h3><p className="muted text-[13px] leading-[1.8] mt-4 max-w-lg">{p.description}</p></div>
  </Link>)}</div><p className="text-xs muted mt-7">Final specifications, availability and certifications are subject to manufacturer confirmation.</p>
 </div></section>
 <section className="section"><div className="wrap grid lg:grid-cols-[.85fr_1.15fr] gap-14 lg:gap-24">
  <div className="lg:sticky lg:top-36 self-start"><p className="eyebrow mb-7">03 / Sourcing Approach</p><h2 className="display section-title">From Requirement to <em className="editorial-accent">Reliable Coordination.</em></h2><p className="muted mt-7 mb-8">A clear, six-stage sourcing process from technical requirement to communication after order.</p><Link href="/how-we-work" className="btn outline">Explore our process <ArrowUpRight size={16}/></Link></div>
  <ol className="list-none m-0 p-0">{steps.map(s=><li className="timeline" key={s[0]}><div className="timeline-index">{s[0]}</div><div><p className="text-[11px] font-mono gold tracking-widest mt-1">STEP {s[0]}</p><h3 className="display text-[30px] md:text-[38px] mt-2">{s[1]}</h3><p className="muted mt-3 max-w-[510px]">{s[2]}</p></div></li>)}</ol>
 </div></section>
 <section className="section bg-[#091c30] border-y border-white/10"><div className="wrap"><SectionHead eyebrow="04 / Why AbhiSource" title="Industrial Understanding. Focused Sourcing. Clear Communication."/><div className="grid3">{why.map(x=>{const Icon=x.icon;return <article className="card min-h-[250px]" key={x.title}><Icon size={26} strokeWidth={1.4} className="gold mb-7"/><h3 className="display text-[30px] leading-tight">{x.title}</h3><p className="muted text-sm leading-[1.85] mt-4">{x.body}</p></article>})}</div></div></section>
 <section className="section"><div className="wrap grid lg:grid-cols-2 gap-12 lg:gap-24 items-center"><div className="media-placeholder corner-frame relative min-h-[350px] md:min-h-[490px] flex flex-col justify-between p-10"><span className="eyebrow">05 / Gujarat</span><div><span className="display text-[clamp(58px,8vw,106px)] text-[#E4B77A] opacity-75">Gujarat.</span><p className="text-xs uppercase tracking-[.2em] text-slate-300 mt-4">Industrial manufacturing clusters · India</p></div><p className="text-xs muted font-mono">Industrial photo placeholder · replace with licensed image</p></div><div><p className="eyebrow mb-7">Gujarat Manufacturing Advantage</p><h2 className="display section-title">Closer to the clusters <em className="editorial-accent">that make things.</em></h2><p className="muted mt-7 mb-9">Ahmedabad, Rajkot and Jamnagar form part of Gujarat's established manufacturing ecosystem. We research potential suppliers based on each enquiry.</p>{[['Ahmedabad','Electrical and industrial manufacturing'],['Rajkot','Engineering and industrial components'],['Jamnagar','Brass components and fittings']].map(([a,b])=><div className="grid grid-cols-[115px_1fr] md:grid-cols-[150px_1fr] gap-4 border-t border-white/15 py-5" key={a}><strong className="display text-2xl font-medium">{a}</strong><span className="muted text-sm self-center">{b}</span></div>)}</div></div></section>
 <section className="section bg-[#04101F] border-y border-white/10"><div className="wrap"><SectionHead eyebrow="06 / Two Audiences" title="Two pathways. One focused connection."/><div className="grid md:grid-cols-2 gap-5">
   <Link href="/gulf-buyers#inquiry" className="card min-h-[360px] md:p-10 flex flex-col justify-between group"><Ship size={33} strokeWidth={1.5} className="gold"/><div><p className="eyebrow mb-5">UAE &amp; Gulf Buyers</p><h3 className="display text-4xl md:text-5xl mb-6">Source industrial products from India with greater clarity.</h3><span className="underline-link">Send Your Requirement <ArrowUpRight size={16}/></span></div></Link>
   <Link href="/manufacturers#inquiry" className="card min-h-[360px] md:p-10 flex flex-col justify-between group"><Factory size={33} strokeWidth={1.5} className="gold"/><div><p className="eyebrow mb-5">Indian Manufacturers</p><h3 className="display text-4xl md:text-5xl mb-6">Explore business opportunities in the Gulf.</h3><span className="underline-link">Become a Manufacturing Partner <ArrowUpRight size={16}/></span></div></Link>
  </div></div></section>
 <section className="section bg-[radial-gradient(ellipse_at_50%_130%,#573b264b,transparent_68%)]"><div className="wrap text-center flex flex-col items-center"><p className="eyebrow mb-7">07 / Contact</p><h2 className="display text-[clamp(45px,5.2vw,78px)] max-w-4xl">Let's Build Better <em className="editorial-accent">Sourcing Connections.</em></h2><p className="muted mt-7 max-w-xl">Share your requirement, introduce your manufacturing capabilities or start a conversation.</p><div className="flex flex-wrap justify-center gap-3 mt-9"><Link className="btn" href="/gulf-buyers#inquiry">Send Your Requirement <ArrowRight size={16}/></Link><Link className="btn outline" href="/contact">Contact AbhiSource <ArrowUpRight size={16}/></Link></div></div></section>
 </>}
