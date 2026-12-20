import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { waLink } from '@/lib/site';

export function CtaBand({
  eyebrow = 'One RFQ · Up to 3 factory quotes',
  title = <>Send one RFQ. <span className="accent">Compare factory quotes.</span></>,
  text = 'Share your specification, quantity and delivery city. Datasheets and drawings help us reply faster. As a buyer you pay the factory rate and no fee to AbhiSource.',
}: { eyebrow?: string; title?: React.ReactNode; text?: string }) {
  return (
    <section className="section cta-band" aria-labelledby="cta-title">
      <div className="container cta-band__inner">
        <div className="reveal">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id="cta-title" className="h2">{title}</h2>
          <p className="lead" style={{ marginTop: 20 }}>{text}</p>
        </div>
        <div className="btn-row reveal" data-delay="1">
          <Link href="/rfq" className="btn">Send Your RFQ <ArrowRight size={17} strokeWidth={1.5} aria-hidden /></Link>
          <a href={waLink('Hello AbhiSource, I would like to send an RFQ.')} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
            <MessageCircle size={17} strokeWidth={1.5} aria-hidden /> WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
