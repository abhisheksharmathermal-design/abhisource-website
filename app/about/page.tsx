import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { site, waLink } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About & Contact · Valve Sourcing Desk in Ahmedabad, Gujarat',
  description:
    'AbhiSource is an industrial valve and casting sourcing desk in Ahmedabad, Gujarat, founded by Abhishek Sharma. Contact by WhatsApp +91 91737 23986 or email abhisource.india@gmail.com.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <>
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
            <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="map-pin" style={{ display: 'block', marginTop: 28 }} aria-label="Open Ahmedabad, Gujarat, India in Google Maps">
              <svg viewBox="0 0 400 300" fill="none" aria-hidden>
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0v40" stroke="rgba(185,197,210,.08)" /></pattern>
                </defs>
                <rect width="400" height="300" fill="url(#grid)" />
                <path d="M0 150H400M200 0V300" stroke="rgba(197,139,82,.35)" strokeDasharray="3 6" />
                <circle cx="200" cy="150" r="46" stroke="rgba(197,139,82,.25)" />
                <circle cx="200" cy="150" r="20" stroke="rgba(197,139,82,.5)" />
                <path d="M200 110c-14 0-24 10-24 23 0 18 24 39 24 39s24-21 24-39c0-13-10-23-24-23z" fill="#C58B52" />
                <circle cx="200" cy="133" r="8" fill="#06162B" />
                <text x="200" y="215" textAnchor="middle" fill="#FFFFFF" style={{ font: '500 15px var(--sans)' }}>Ahmedabad, Gujarat, India</text>
                <text x="200" y="238" textAnchor="middle" fill="#B9C5D2" style={{ font: '500 11px var(--mono)', letterSpacing: '.14em' }}>{site.coordinates}</text>
                <text x="384" y="284" textAnchor="end" fill="#E4B77A" style={{ font: '500 11px var(--mono)', letterSpacing: '.1em' }}>OPEN IN MAPS</text>
              </svg>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
