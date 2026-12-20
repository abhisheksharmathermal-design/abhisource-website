import nodemailer from 'nodemailer';
import { site } from './site';

export type MailAttachment = { filename: string; content: Buffer; contentType: string };

export function smtpConfigured() {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

function transporter() {
  const port = Number(process.env.SMTP_PORT || 465);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465, // 465 = SSL, 587 = STARTTLS
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
  });
}

/** Many SMTP servers (Gmail, Hostinger) only allow sending FROM the logged-in mailbox. */
function fromAddress(label: string) {
  return { name: label, address: process.env.SMTP_FROM || process.env.SMTP_USER! };
}

export function leadRecipient() {
  return process.env.LEAD_TO_EMAIL || site.email;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export function renderTable(title: string, rows: [string, string][], footer: string) {
  const text = [title, '', ...rows.map(([k, v]) => `${k}: ${v || '-'}`), '', footer].join('\n');
  const html = `<div style="font-family:Arial,sans-serif;color:#101820;max-width:640px">
  <h2 style="font-family:Georgia,serif;font-weight:400;color:#06162B;border-bottom:2px solid #C58B52;padding-bottom:8px">${esc(title)}</h2>
  <table cellpadding="8" style="border-collapse:collapse;width:100%;font-size:14px">
  ${rows.map(([k, v]) => `<tr><td style="border-bottom:1px solid #e5e0d8;color:#5b6573;width:38%;vertical-align:top">${esc(k)}</td><td style="border-bottom:1px solid #e5e0d8;white-space:pre-wrap">${esc(v || '-')}</td></tr>`).join('')}
  </table>
  <p style="font-size:12px;color:#5b6573;margin-top:16px">${esc(footer)}</p></div>`;
  return { text, html };
}

export async function sendLead(opts: {
  subject: string; replyTo: string; text: string; html: string; attachments: MailAttachment[];
}) {
  const info = await transporter().sendMail({
    from: fromAddress('AbhiSource Website'),
    to: leadRecipient(),
    replyTo: opts.replyTo,
    subject: opts.subject,
    text: opts.text,
    html: opts.html,
    attachments: opts.attachments,
  });
  if (!info.accepted || info.accepted.length === 0) throw new Error('SMTP server accepted no recipients');
  return info.messageId;
}

export async function sendAutoReply(opts: { to: string; name: string; kind: 'rfq' | 'partner'; reference: string; summary?: string; tracking?: boolean }) {
  const first = opts.name.split(' ')[0] || opts.name;
  const isRfq = opts.kind === 'rfq';
  const subject = isRfq
    ? `We received your RFQ - AbhiSource (ref ${opts.reference})`
    : `We received your partner application - AbhiSource (ref ${opts.reference})`;
  const body = isRfq
    ? [
        `Dear ${first},`,
        '',
        `We received your RFQ${opts.summary ? ` (${opts.summary})` : ''}. Thank you.`,
        'We will review the details, match it with suitable partner manufacturers and reply by email or WhatsApp. We aim to reply within 24 working hours.',
        'If you have a datasheet, drawing or photo you did not attach, simply reply to this email with it.',
        '',
        'As a buyer you pay the factory rate. AbhiSource adds no markup and charges you no fee.',
        ...(opts.tracking
          ? ['', `You can check the status of this RFQ at ${site.url}/rfq/status with reference ${opts.reference} and this email address.`]
          : []),
      ]
    : [
        `Dear ${first},`,
        '',
        'We received your application to become an AbhiSource partner factory. Thank you.',
        'We will review your products and capabilities and get back to you by email or WhatsApp.',
      ];
  const signature = [
    '',
    'Regards,',
    `${site.founder}`,
    'AbhiSource - Valve & Casting Sourcing Desk',
    `WhatsApp / Phone: ${site.phone.display}`,
    `Email: ${site.email}`,
    site.location,
  ];
  const text = [...body, ...signature, '', `Reference: ${opts.reference}`].join('\n');
  const html = `<div style="font-family:Arial,sans-serif;color:#101820;max-width:600px;line-height:1.6">
  ${body.map((l) => (l ? `<p style="margin:0 0 10px">${esc(l)}</p>` : '')).join('')}
  <p style="margin:18px 0 0;border-top:2px solid #C58B52;padding-top:12px">Regards,<br>${esc(site.founder)}<br>
  <strong>AbhiSource</strong> - Valve &amp; Casting Sourcing Desk<br>
  WhatsApp / Phone: <a href="${site.whatsappUrl}">${esc(site.phone.display)}</a><br>
  Email: <a href="mailto:${site.email}">${site.email}</a><br>${esc(site.location)}</p>
  <p style="font-size:12px;color:#5b6573">Reference: ${esc(opts.reference)}</p></div>`;

  await transporter().sendMail({
    from: fromAddress('AbhiSource'),
    to: opts.to,
    replyTo: site.email,
    subject,
    text,
    html,
  });
}
