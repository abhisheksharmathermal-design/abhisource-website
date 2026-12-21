import type { Metadata } from 'next';
import { ClipboardList, Handshake, PhoneForwarded, Target } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { PartnerForm } from '@/components/forms/PartnerForm';
import { VerifiedChecklist } from '@/components/sections/VerifiedChecklist';
import { Breadcrumbs } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Partner Factories · Valve Makers in India',
  description:
    'Valve and casting manufacturers in India: get complete RFQs from real end users through AbhiSource. No sales team needed. Commission only on orders you win.',
  alternates: { canonical: '/manufacturers' },
};

const benefits = [
  { icon: Target, title: 'Real end-user RFQs', text: 'Requirements from plants, contractors and maintenance teams that intend to buy, not from directories.' },
  { icon: ClipboardList, title: 'Complete specifications', text: 'We clarify size, rating, material, quantity, documents and delivery before the RFQ reaches you.' },
  { icon: PhoneForwarded, title: 'Follow-up handled', text: 'We handle clarifications, reminders and buyer follow-up, so your team can focus on quoting and production.' },
  { icon: Handshake, title: 'Simple written agreement', text: 'Commission is payable only on orders you win, under a simple written commission agreement.' },
];

export default function ManufacturersPage() {
  return (
    <>
      <Breadcrumbs trail={[['Partner factories', '/manufacturers']]} />
      <PageHero
        eyebrow="Partner factories"
        title={<>More serious RFQs. <span className="accent">No sales team needed.</span></>}
        lead="If you manufacture industrial valves or castings in India, AbhiSource can send you complete RFQs from real end users and handle the follow-up."
      />

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="benefits-title">
        <div className="container">
          <h2 id="benefits-title" className="sr-only">Benefits for partner factories</h2>
          <div className="grid grid--4">
            {benefits.map(({ icon: Icon, title, text }, i) => (
              <article className="card reveal" data-delay={String(i)} key={title}>
                <div className="icon-box"><Icon size={22} strokeWidth={1.5} aria-hidden /></div>
                <h3 className="card__title">{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="onboard-title" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="split reveal" style={{ marginBottom: 44, alignItems: 'end' }}>
            <div>
              <p className="eyebrow">Onboarding</p>
              <h2 id="onboard-title" className="h2">Four checks <span className="accent">before the first RFQ.</span></h2>
            </div>
            <p className="lead">
              Buyers see partner factories described as verified, so we complete these checks with every factory first. Quotes
              you send are shown to the buyer as you sent them; the buyer chooses.
            </p>
          </div>
          <VerifiedChecklist />
        </div>
      </section>

      <section className="section section--alt" id="apply" aria-labelledby="apply-title">
        <div className="container split">
          <div className="split__sticky reveal">
            <p className="eyebrow">Apply</p>
            <h2 id="apply-title" className="h2">Become a <span className="accent">partner factory.</span></h2>
            <p className="lead" style={{ marginTop: 20 }}>Tell us what you make. We will review your application and contact you to discuss the agreement.</p>
            <ul className="bullets" style={{ marginTop: 24 }}>
              <li>Valve manufacturers and foundries only</li>
              <li>List only certifications you currently hold</li>
              <li>Plant photos and a catalogue help us match RFQs correctly</li>
              <li>We will arrange a plant visit or video walk-through as part of the checks</li>
            </ul>
          </div>
          <PartnerForm />
        </div>
      </section>
    </>
  );
}
