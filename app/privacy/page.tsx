import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How AbhiSource handles RFQs, partner applications, attachments and contact details submitted through this website.',
  alternates: { canonical: '/privacy' },
};

const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section style={{ marginBottom: 44 }}>
    <h2 className="h3" style={{ marginBottom: 14 }}>{title}</h2>
    <div className="prose">{children}</div>
  </section>
);

export default function PrivacyPage() {
  const mail = <a href={`mailto:${site.email}`}>{site.email}</a>;
  return (
    <section className="hero" style={{ paddingBottom: 'var(--section)' }}>
      <div className="container" style={{ maxWidth: 860, position: 'relative' }}>
        <p className="eyebrow">Privacy</p>
        <h1 className="h1--page display">Privacy <span className="accent">Policy.</span></h1>
        <p className="mono muted" style={{ margin: '20px 0 56px' }}>Updated 20 December 2026 · {site.location}</p>

        <Block title="Who we are">
          <p>
            AbhiSource is an industrial valve and casting sourcing desk operating from {site.location} (Udyam {site.udyam}, registered in Rajasthan).
            We are not a manufacturer. This notice explains how we handle information you submit through this website.
          </p>
          <p>Contact: {mail} · WhatsApp {site.phone.display}.</p>
        </Block>

        <Block title="Information you submit">
          <p>
            When you send an RFQ, we receive your name, company, optional GSTIN, email, mobile / WhatsApp number, product
            requirement, quantity, delivery location, project name and any datasheet or drawing you attach.
          </p>
          <p>
            When a manufacturer applies as a partner factory, we receive company and contact details, products, materials,
            size range, certifications as declared, website and any plant photos or catalogue attached.
          </p>
          <p>Please send only documents you are authorised to share. Do not include bank details or passwords.</p>
        </Block>

        <Block title="How we use it">
          <p>
            We use RFQ details to understand your requirement, ask clarifying questions and obtain quotes. To get quotes,
            we share the technical requirement and attachments with suitable partner manufacturers. We use partner
            applications to assess whether a manufacturer is a good fit for RFQs we receive.
          </p>
          <p>We do not sell your contact details and we do not use them for unrelated marketing.</p>
        </Block>

        <Block title="How it is processed">
          <p>
            Form submissions are sent by email from our website server to the AbhiSource mailbox, and a confirmation
            email is sent to the address you entered. If a private database archive is enabled, a copy of the form
            fields may also be stored there, with a reference number and status so that you can track your RFQ. The
            status page shows it only to someone who enters both the reference and the email address used for the RFQ. Our hosting and email providers process this data on our behalf.
          </p>
          <p>
            To understand how visitors use the website, we use Google Analytics and Microsoft Clarity. They set cookies
            and record usage data, such as pages visited, clicks and scrolling, and Clarity can replay a visit with
            sensitive fields masked. We do not use advertising cookies. Links to WhatsApp, LinkedIn,
            Instagram and Google Maps open those services under their own privacy terms.
          </p>
        </Block>

        <Block title="Retention and security">
          <p>
            We keep enquiry information for as long as reasonably needed for follow-up, records and legal obligations. We
            limit file types and sizes and use reasonable precautions, but no online service can promise absolute
            security.
          </p>
        </Block>

        <Block title="Your choices">
          <p>
            You can ask us to correct or delete your information by emailing {mail}, subject to records we must keep by
            law. We may update this notice when the website changes; the current version is always on this page.
          </p>
        </Block>

        <div className="divider" style={{ margin: '12px 0 28px' }} />
        <Link href="/about#contact" className="text-link">Contact AbhiSource</Link>
      </div>
    </section>
  );
}
