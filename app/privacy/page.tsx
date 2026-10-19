import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How AbhiSource handles business inquiries, attachments, contact information and its own Gmail API email notifications.',
  alternates: { canonical: '/privacy' },
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-10">
    <h2 className="text-2xl md:text-3xl font-semibold mb-4">{title}</h2>
    <div className="text-slate-300 leading-8 space-y-3">{children}</div>
  </section>
);

export default function PrivacyPage() {
  return <div className="section">
    <div className="wrap max-w-4xl">
      <p className="eyebrow mb-5">AbhiSource / Privacy</p>
      <h1 className="display section-title mb-5">Privacy <em className="editorial-accent">Policy.</em></h1>
      <p className="text-slate-400 mb-12">Effective 19 October 2026 · Ahmedabad, India</p>

      <Section title="Who we are">
        <p>AbhiSource is an independent Ahmedabad-based industrial sourcing and business coordination initiative. This notice explains how information provided through our website is handled. We are not a manufacturer, freight forwarder or certification authority.</p>
        <p>Contact: <a className="gold underline" href="mailto:abhisource.india@gmail.com">abhisource.india@gmail.com</a>.</p>
      </Section>

      <Section title="Information you submit">
        <p>When you submit a sourcing requirement, manufacturing partnership application or contact request, we receive the details you enter, including your name, company, country, business email, phone or WhatsApp number, product requirements, quantities, specifications, comments and any optional PDF or image attachment.</p>
        <p>Please submit only drawings and documents you are authorised to share. We do not ask website visitors to sign in using a Google account.</p>
      </Section>

      <Section title="How we use your information">
        <p>We use the submitted information to review and reply to your request, communicate about potential sourcing opportunities, identify relevant manufacturing capabilities and coordinate related inquiries. Where relevant and necessary for the request, product requirements may be shared with prospective manufacturing contacts. We do not sell your personal contact details.</p>
      </Section>

      <Section title="Gmail API and Google user data">
        <p>Our website uses the Gmail API with access granted by AbhiSource to its own email account solely to send incoming website-inquiry notifications to the designated AbhiSource mailbox. The requested OAuth scope is gmail.send. The website does not request visitors' Google account access and does not use the Gmail API to read, modify or delete mailbox messages.</p>
        <p>OAuth credentials are configured in server-side environment variables and are not intentionally exposed to website visitors. Google processes email notifications as the email service provider. We do not use Google user data obtained through the Gmail API for advertising, resale or training generalised AI models.</p>
      </Section>

      <Section title="Storage, retention and security">
        <p>Submitted details and attachments are transmitted through the website backend for processing and email notification. Copies can remain in the receiving mailbox and, if a private inquiry archive is separately enabled, in that archive. We retain business-inquiry information for as long as reasonably necessary for follow-up, recordkeeping or applicable legal obligations.</p>
        <p>We use reasonable technical precautions and limit file types and upload sizes, but no online service can guarantee absolute security. Do not submit financial credentials or sensitive personal records in an RFQ.</p>
      </Section>

      <Section title="Service providers and your choices">
        <p>The website uses hosting and email infrastructure to process inquiries. Technical anti-spam and database services may be used when configured. You may request correction or deletion of submitted personal information by emailing <a className="gold underline" href="mailto:abhisource.india@gmail.com">abhisource.india@gmail.com</a>, subject to necessary retention obligations.</p>
        <p>We may update this notice if website functionality or data-handling practices change. The current version will be posted on this page.</p>
      </Section>

      <div className="border-t border-white/15 pt-8">
        <Link href="/contact" className="underline-link">Contact AbhiSource ↗</Link>
      </div>
    </div>
  </div>;
}
