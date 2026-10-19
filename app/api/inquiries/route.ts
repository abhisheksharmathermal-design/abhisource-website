import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';
import { Resend } from 'resend';
import nodemailer from 'nodemailer';
import { randomUUID } from 'crypto';

export const runtime = 'nodejs';

const base = z.object({
  kind: z.enum(['buyer', 'manufacturer', 'contact']),
  consent: z.literal('yes'),
  name: z.string().trim().min(2).max(120),
  email: z.email().max(200),
  phone: z.string().trim().min(7).max(40),
  message: z.string().max(4000).optional(),
  websiteTrap: z.string().optional(),
});
const buyer = base.extend({
  kind: z.literal('buyer'),
  company: z.string().trim().min(2).max(150),
  country: z.string().trim().min(2).max(100),
  category: z.string().trim().min(2).max(120),
  product: z.string().trim().min(2).max(180),
  quantity: z.string().trim().min(1).max(120),
  specs: z.string().trim().min(5).max(6000),
  timeline: z.string().trim().min(2).max(120),
});
const manufacturer = base.extend({
  kind: z.literal('manufacturer'),
  company: z.string().trim().min(2).max(150),
  city: z.string().trim().min(2).max(120),
  category: z.string().trim().min(2).max(250),
  capabilities: z.string().trim().min(10).max(6000),
  exportExperience: z.string().max(1500).optional(),
  certifications: z.string().max(2000).optional(),
  companyWebsite: z.union([z.url(), z.literal('')]).optional(),
});
const contact = base.extend({ kind: z.literal('contact'), message: z.string().trim().min(4).max(4000) });
const schema = z.discriminatedUnion('kind', [buyer, manufacturer, contact]);
const allowedTypes = new Set(['application/pdf', 'image/jpeg', 'image/png', 'image/webp']);
const bucket = 'inquiry-attachments';
const MAX_FILE_SIZE = 8 * 1024 * 1024;
// This single-instance limiter is not sufficient for production; use a shared
// Redis / edge rate limit and Turnstile to guard an internet-facing mail endpoint.
const rateLimits = new Map<string, { count: number; until: number }>();

function fileHeaderMatches(type: string, data: Uint8Array): boolean {
  if (type === 'application/pdf') return data.length >= 5 && [37, 80, 68, 70, 45].every((b, i) => data[i] === b);
  if (type === 'image/jpeg') return data[0] === 255 && data[1] === 216 && data[2] === 255;
  if (type === 'image/png') return [137, 80, 78, 71, 13, 10, 26, 10].every((b, i) => data[i] === b);
  if (type === 'image/webp') return [82, 73, 70, 70].every((b, i) => data[i] === b) && [87, 69, 66, 80].every((b, i) => data[i + 8] === b);
  return false;
}

function reply(status: number, error: string) {
  return NextResponse.json({ error }, { status });
}

const textFields: Record<string, string> = {
  kind: 'Inquiry type', name: 'Contact name', company: 'Company', country: 'Country',
  email: 'Email', phone: 'Phone / WhatsApp', category: 'Product category',
  product: 'Requested product', quantity: 'Quantity', specs: 'Technical specifications',
  timeline: 'Requested timeline', city: 'City / State', capabilities: 'Manufacturing capabilities',
  exportExperience: 'Existing export experience', certifications: 'Available certificates / reports',
  companyWebsite: 'Company website', message: 'Message',
};

export async function POST(req: NextRequest) {
  try {
    // Do not accept a submission and quietly skip the email. The inbox is the
    // primary destination; Supabase is an optional, private archive.
    const provider = process.env.MAIL_PROVIDER || 'gmail_api';
    const gmailApiEnabled = provider === 'gmail_api'
      && Boolean(process.env.GMAIL_ADDRESS && process.env.GMAIL_OAUTH_CLIENT_ID
        && process.env.GMAIL_OAUTH_CLIENT_SECRET && process.env.GMAIL_OAUTH_REFRESH_TOKEN);
    const gmailSmtpEnabled = provider === 'gmail'
      && Boolean(process.env.GMAIL_ADDRESS && process.env.GMAIL_APP_PASSWORD);
    const resendEnabled = provider === 'resend'
      && Boolean(process.env.RESEND_API_KEY && process.env.NOTIFICATION_FROM);
    if (!gmailApiEnabled && !gmailSmtpEnabled && !resendEnabled) {
      return reply(503, 'RFQ email delivery is not configured. Please email abhisource.india@gmail.com directly.');
    }

    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
    const now = Date.now();
    const previous = rateLimits.get(ip);
    if (previous && previous.until > now && previous.count >= 5) {
      return reply(429, 'Too many submissions. Please try again later.');
    }
    rateLimits.set(ip, previous && previous.until > now
      ? { count: previous.count + 1, until: previous.until }
      : { count: 1, until: now + 60 * 60 * 1000 });

    const contentLength = Number(req.headers.get('content-length') || 0);
    if (contentLength > 10 * 1024 * 1024) return reply(413, 'Submission is too large.');

    const form = await req.formData();
    const candidate = Object.fromEntries([...form.entries()].filter(([, value]) => typeof value === 'string'));
    const parsed = schema.safeParse(candidate);
    if (!parsed.success) return reply(400, 'Please check the required fields and try again.');
    const fields = parsed.data;
    if (fields.websiteTrap) return reply(400, 'Submission rejected.');

    const secret = process.env.TURNSTILE_SECRET_KEY;
    if (secret) {
      const token = String(form.get('cf-turnstile-response') || '');
      if (!token) return reply(403, 'Please complete the anti-spam verification.');
      const challenge = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ secret, response: token, remoteip: ip }),
        signal: AbortSignal.timeout(8000),
      });
      if (!challenge.ok || !(await challenge.json()).success) return reply(403, 'Anti-spam verification failed.');
    }

    let attachment: { filename: string; content: Buffer; type: string; extension: string } | null = null;
    const uploaded = form.get('attachment');
    if (uploaded instanceof File && uploaded.size > 0) {
      if (fields.kind === 'contact') return reply(400, 'Contact form attachments are not supported.');
      if (!allowedTypes.has(uploaded.type) || uploaded.size > MAX_FILE_SIZE) {
        return reply(400, 'Only PDF, JPEG, PNG or WebP files up to 8 MB are allowed.');
      }
      const data = new Uint8Array(await uploaded.arrayBuffer());
      if (!fileHeaderMatches(uploaded.type, data)) return reply(400, 'Attachment content does not match the file format.');
      const extension: Record<string, string> = {
        'application/pdf': 'pdf', 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp',
      };
      attachment = {
        filename: uploaded.name.replace(/[^a-zA-Z0-9_.-]/g, '_').slice(0, 90) || `attachment.${extension[uploaded.type]}`,
        content: Buffer.from(data), type: uploaded.type, extension: extension[uploaded.type],
      };
    }

    const reference = randomUUID();
    const category = fields.kind === 'buyer' ? 'BUYER RFQ' : fields.kind === 'manufacturer' ? 'MANUFACTURER PARTNERSHIP' : 'CONTACT MESSAGE';
    const productName = fields.kind === 'buyer' ? fields.product.replace(/[\r\n]/g, ' ').slice(0, 65) : '';
    const subject = `AbhiSource | ${category} | ${reference.slice(0, 8)}${productName ? ` | ${productName}` : ''}`;
    const message = [
      `New AbhiSource ${category}`,
      `Reference: ${reference}`,
      `Received: ${new Date().toISOString()}`,
      '',
      ...Object.entries(textFields)
        .filter(([key]) => key in fields)
        .map(([key, label]) => `${label}: ${String(fields[key as keyof typeof fields] || 'Not provided')}`),
      '',
      attachment ? `Attachment included with this email: ${attachment.filename}` : 'Attachment: None',
      '',
      'Reply to the buyer/manufacturer using Reply. The sender email is in Reply-To.',
      'This is an independent sourcing inquiry, not an order or verified transaction.',
    ].join('\n');

    // ChatGPT's Gmail connector cannot be reused by a public Next.js website.
    // OAuth tokens and the client secret stay in private server env vars only.
    const notificationTo = process.env.NOTIFICATION_TO || 'abhisource.india@gmail.com';
    if (gmailApiEnabled) {
      const senderAddress = process.env.GMAIL_ADDRESS!;
      try {
        // Gmail API requires an RFC 2822 MIME message encoded as base64url.
        // Nodemailer's stream transport builds the MIME including PDF/image
        // attachments without ever opening an SMTP connection.
        const mimeTransport = nodemailer.createTransport({
          streamTransport: true, buffer: true, newline: 'unix',
        });
        const prepared = await mimeTransport.sendMail({
          from: { name: 'AbhiSource RFQ', address: senderAddress },
          to: notificationTo,
          replyTo: fields.email,
          subject,
          text: message,
          attachments: attachment
            ? [{ filename: attachment.filename, content: attachment.content, contentType: attachment.type }]
            : undefined,
        });
        const bytes = Buffer.isBuffer(prepared.message)
          ? prepared.message : Buffer.from(String(prepared.message));
        const raw = bytes.toString('base64url');
        // Offline OAuth refresh: this step never needs a visitor's Google login.
        const tokenReply = await fetch('https://oauth2.googleapis.com/token', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({
            client_id: process.env.GMAIL_OAUTH_CLIENT_ID!,
            client_secret: process.env.GMAIL_OAUTH_CLIENT_SECRET!,
            refresh_token: process.env.GMAIL_OAUTH_REFRESH_TOKEN!,
            grant_type: 'refresh_token',
          }),
          signal: AbortSignal.timeout(12000),
          cache: 'no-store',
        });
        if (!tokenReply.ok) {
          console.error('Gmail OAuth token exchange failed', reference, tokenReply.status);
          return reply(502, 'Gmail authorization needs attention. Please contact AbhiSource directly by email.');
        }
        const tokenData: unknown = await tokenReply.json();
        const accessToken = tokenData && typeof tokenData === 'object'
          && 'access_token' in tokenData && typeof tokenData.access_token === 'string'
          ? tokenData.access_token : null;
        if (!accessToken) {
          console.error('Gmail OAuth token response missing access token', reference);
          return reply(502, 'Gmail authorization needs attention. Please contact AbhiSource directly by email.');
        }
        const sent = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ raw }),
          signal: AbortSignal.timeout(18000),
          cache: 'no-store',
        });
        if (!sent.ok) {
          console.error('Gmail API RFQ rejected', reference, sent.status);
          return reply(502, 'The RFQ email could not be sent. Please contact AbhiSource directly.');
        }
        const delivered: unknown = await sent.json();
        if (!delivered || typeof delivered !== 'object' || !('id' in delivered)) {
          console.error('Gmail API response missing message ID', reference);
          return reply(502, 'Email sending could not be confirmed. Please contact AbhiSource directly.');
        }
      } catch (gmailApiError) {
        console.error('Gmail API transport failure', reference, gmailApiError instanceof Error ? gmailApiError.name : 'unknown');
        return reply(502, 'The RFQ email could not be sent. Please contact AbhiSource directly.');
      }
    } else if (gmailSmtpEnabled) {
      const senderAddress = process.env.GMAIL_ADDRESS!;
      const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: { user: senderAddress, pass: process.env.GMAIL_APP_PASSWORD! },
        connectionTimeout: 12000,
        greetingTimeout: 12000,
        socketTimeout: 15000,
      });
      try {
        const sent = await transporter.sendMail({
          from: { name: 'AbhiSource RFQ', address: senderAddress },
          to: notificationTo,
          replyTo: fields.email,
          subject,
          text: message,
          attachments: attachment ? [{ filename: attachment.filename, content: attachment.content, contentType: attachment.type }] : undefined,
        });
        if (!sent.accepted.some((recipient) => {
          // Nodemailer may return either an email string or an Address object.
          const acceptedAddress = typeof recipient === 'string' ? recipient : recipient.address;
          return acceptedAddress.trim().toLowerCase() === notificationTo.trim().toLowerCase();
        })) {
          console.error('Gmail SMTP did not accept RFQ recipient', reference);
          return reply(502, 'The RFQ email was not accepted by the mail server. Please contact us directly.');
        }
      } catch (smtpError) {
        console.error('Gmail SMTP rejected RFQ submission', reference, smtpError);
        return reply(502, 'The RFQ email could not be sent. Please contact us directly by email.');
      }
    } else {
      // Resend requires the FROM domain to be verified. Gmail remains the recipient.
      const resend = new Resend(process.env.RESEND_API_KEY!);
      const sent = await resend.emails.send({
        from: process.env.NOTIFICATION_FROM!,
        to: [notificationTo],
        replyTo: fields.email,
        subject,
        text: message,
        attachments: attachment ? [{ filename: attachment.filename, content: attachment.content }] : undefined,
      });
      if (sent.error || !sent.data?.id) {
        console.error('RFQ email provider rejected submission', reference, sent.error);
        return reply(502, 'The RFQ email could not be sent. Please try again or contact us directly by email.');
      }
    }

    // Best-effort secondary archive. Failure does not change the confirmed
    // email-provider acceptance or show a false failure to the visitor.
    const url = process.env.SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (url && serviceKey) {
      try {
        const supabase = createClient(url, serviceKey, { auth: { persistSession: false } });
        let path: string | null = null;
        if (attachment) {
          path = `${fields.kind}/${reference}.${attachment.extension}`;
          const storage = await supabase.storage.from(process.env.SUPABASE_STORAGE_BUCKET || bucket)
            .upload(path, attachment.content, { contentType: attachment.type, upsert: false });
          if (storage.error) { console.error('Archive attachment failed', reference, storage.error); path = null; }
        }
        const { error } = await supabase.from('inquiries').insert({
          id: reference, kind: fields.kind,
          contact_name: fields.name, contact_email: fields.email,
          contact_phone: fields.phone, payload: fields, attachment_path: path,
        });
        if (error) console.error('Inquiry archive failed', reference, error);
      } catch (archiveError) {
        console.error('Inquiry archive exception', reference, archiveError);
      }
    }

    return NextResponse.json({
      reference, emailAccepted: true,
      message: 'Your inquiry was accepted by the email sending service.',
    }, { status: 201 });
  } catch (error) {
    console.error('Inquiry processing failed', error);
    return reply(500, 'Unable to process your inquiry. Please contact us directly by email or WhatsApp.');
  }
}
