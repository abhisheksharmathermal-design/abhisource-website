import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { site, waLink } from '@/lib/site';
import { Breadcrumbs } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'About & Contact · Ahmedabad Sourcing Desk',
  description:
    'AbhiSource is an industrial valve and casting sourcing desk in Ahmedabad, Gujarat, founded by Abhishek Sharma. WhatsApp +91 91737 23986.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs trail={[['About & Contact', '/about']]} />
      <PageHero
        eyebrow="About & contact"
        title={<>A purchase desk for <span className="accent">valves &amp; castings.</span></>}
        lead={site.tagline}
      />

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="story-title">
        <div className="container split">
          <div className="split__sticky">
            <figure className="founder">
              <Image
                src="/images/founder-abhishek-sharma.jpg"
                alt={`${site.founder}, founder of AbhiSource`}
                width={960}
                height={1200}
                sizes="(min-width: 960px) 400px, 90vw"
                priority
                className="founder__img"
              />
            </figure>
            <p className="eyebrow" style={{ marginTop: 28 }}>Founder</p>
            <h2 id="story-title" className="h2">{site.founder}</h2>
            <p className="coords" style={{ marginTop: 18 }}>Ahmedabad · {site.coordinates}</p>
          </div>
          <div className="prose reveal" data-delay="1">
            {/* TODO(owner): review and extend this story in your own words. Add only facts you are happy to publish. */}
            <p className="lead">
              AbhiSource was started by {site.founder} in Ahmedabad, after working in industrial sales across castings and
              valves.
            </p>
            <p>
              That work showed the same problem from both sides. Buyers in plants and contracting firms spend days chasing
              factories for quotes that are hard to compare. Good manufacturers lose orders because nobody follows up on
              the enquiry.
            </p>
            <p>
              AbhiSource sits in the middle as an outsourced purchase desk. The buyer sends one RFQ and gets up to 3
              comparable factory quotes, at factory rates with no markup. The manufacturer that wins the order pays our
              commission. We are not a manufacturer and we do not hold stock; we source from partner manufacturers in India.
            </p>
            <h3 className="h3" style={{ marginTop: 40, marginBottom: 12 }}>Mission</h3>
            <p>
              Make buying industrial valves and castings in India simple and transparent: complete RFQs, honest
              comparisons, factory rates and one point of contact until dispatch.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--alt" id="contact" aria-labelledby="contact-title">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title" className="h2">Talk to <span className="accent">us directly.</span></h2>
            <p className="lead" style={{ marginTop: 20 }}>WhatsApp is the fastest way to reach us. For quotes, the RFQ form keeps everything in one place.</p>
            <div className="btn-row" style={{ marginTop: 28 }}>
              <a href={waLink('Hello AbhiSource,')} className="btn" target="_blank" rel="noopener noreferrer"><MessageCircle size={17} strokeWidth={1.5} aria-hidden /> WhatsApp Us</a>
              <Link href="/rfq" className="btn btn--ghost">Send Your RFQ <ArrowRight size={17} strokeWidth={1.5} aria-hidden /></Link>
            </div>
          </div>
          <div className="reveal" data-delay="1">
            <dl className="kv">
              <div><dt>WhatsApp</dt><dd><a href={waLink()} target="_blank" rel="noopener noreferrer">{site.phone.display}</a></dd></div>
              <div><dt>Phone</dt><dd><a href={site.phone.tel}>{site.phone.display}</a></dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
              <div><dt>LinkedIn</dt><dd><a href={site.linkedin} target="_blank" rel="noopener noreferrer">{site.founder}</a></dd></div>
              <div><dt>Instagram</dt><dd><a href={site.instagram.url} target="_blank" rel="noopener noreferrer">{site.instagram.handle}</a></dd></div>
              <div><dt>Location</dt><dd>{site.location}</dd></div>
              <div><dt>Udyam</dt><dd><span className="mono" style={{ fontSize: 14 }}>{site.udyam}</span><br /><span className="small muted">{site.udyamNote}</span></dd></div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
