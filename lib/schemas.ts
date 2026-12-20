import { z } from 'zod';
import { rfqCategories } from './site';

// No runtime code generation: keeps the strict Content-Security-Policy (no eval) clean.
z.config({ jitless: true });

const req = (label: string, min = 2, max = 160) =>
  z.string(`${label} is required`).trim().min(min, `${label} is required`).max(max, `${label} is too long`);
const opt = (max = 160) => z.string().trim().max(max, 'Too long').optional().default('');

const GSTIN = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;

export const rfqSchema = z.object({
  kind: z.literal('rfq'),
  name: req('Name'),
  company: req('Company'),
  gstin: z.string().trim().toUpperCase().max(15).optional().default('')
    .refine((v) => !v || GSTIN.test(v), 'Enter a valid 15-character GSTIN or leave it blank'),
  email: z.string('Email is required').trim().pipe(z.email('Enter a valid email address')),
  phone: z.string('Mobile / WhatsApp is required').trim().regex(/^[+0-9 ()-]{7,20}$/, 'Enter a valid mobile / WhatsApp number'),
  category: z.enum(rfqCategories, 'Choose a category'),
  material: opt(80),
  size: opt(80),
  pressure: opt(80),
  endConnection: opt(80),
  quantity: req('Quantity', 1, 80),
  city: req('Delivery city'),
  country: req('Country'),
  project: opt(160),
  requiredBy: opt(20),
  message: opt(4000),
  websiteTrap: z.string().max(0).optional().default(''),
});

export const partnerSchema = z.object({
  kind: z.literal('partner'),
  company: req('Company'),
  name: req('Contact person'),
  email: z.string('Email is required').trim().pipe(z.email('Enter a valid email address')),
  phone: z.string('Mobile / WhatsApp is required').trim().regex(/^[+0-9 ()-]{7,20}$/, 'Enter a valid mobile / WhatsApp number'),
  city: req('City'),
  products: req('Products', 3, 600),
  materials: opt(300),
  sizeRange: opt(200),
  certifications: opt(400),
  website: z.string().trim().max(200).optional().default('')
    .refine((v) => !v || /^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/\S*)?$/i.test(v), 'Enter a valid website address'),
  message: opt(4000),
  websiteTrap: z.string().max(0).optional().default(''),
});

export type RfqData = z.infer<typeof rfqSchema>;
export type PartnerData = z.infer<typeof partnerSchema>;

export const FILE_RULES = {
  // Set per host in next.config.ts (smaller on serverless hosts such as Netlify).
  maxFileBytes: (Number(process.env.UPLOAD_MAX_FILE_MB) || 8) * 1024 * 1024,
  maxTotalBytes: (Number(process.env.UPLOAD_MAX_TOTAL_MB) || 10) * 1024 * 1024,
  rfqExtensions: ['pdf', 'jpg', 'jpeg', 'png', 'dwg', 'xlsx'],
  partnerExtensions: ['pdf', 'jpg', 'jpeg', 'png'],
  maxPhotos: 5,
};

/** Flattens zod issues into { field: message } for inline form errors. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? 'form');
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

/** Human label for a byte limit, e.g. 8 MB. */
export const mb = (bytes: number) => `${Math.round(bytes / (1024 * 1024))} MB`;
