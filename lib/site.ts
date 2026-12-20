/**
 * Single source of truth for AbhiSource contact data, navigation and catalogue.
 * Change a phone number, email or link here and it updates everywhere:
 * header, footer, forms, WhatsApp links, JSON-LD, auto-reply emails and OG data.
 */

function siteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return (/^https?:\/\//.test(explicit) ? explicit : `https://${explicit}`).replace(/\/+$/, '');
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return 'http://localhost:3000';
}

export const site = {
  name: 'AbhiSource',
  tagline: 'Your outsourced valve purchase desk.',
  promise: 'Factory rates. Zero markup. Up to 3 verified factory quotes, side by side.',
  // Set NEXT_PUBLIC_SITE_URL on the host to the live domain, e.g. https://www.yourdomain.com (see SETUP_HI.md).
  url: siteUrl(),

  /** The ONLY phone number on the website. */
  phone: {
    display: '+91 91737 23986',
    tel: 'tel:+919173723986',
    e164: '+919173723986',
    schema: '+91-9173723986',
    wa: '919173723986',
  },
  whatsappUrl: 'https://wa.me/919173723986',
  email: 'abhisource.india@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abhishek-sharma-ba59b1428',
  instagram: { handle: '@abhisource', url: 'https://www.instagram.com/abhisource' },
  location: 'Ahmedabad, Gujarat, India',
  coordinates: '23.02° N · 72.57° E',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Ahmedabad%2C%20Gujarat%2C%20India',
  udyam: 'UDYAM-RJ-07-0158584',
  udyamNote: 'Udyam registered in Rajasthan; operations from Ahmedabad, Gujarat',
  founder: 'Abhishek Sharma',
} as const;

export function waLink(text?: string) {
  return text ? `${site.whatsappUrl}?text=${encodeURIComponent(text)}` : site.whatsappUrl;
}

export const nav = [
  { href: '/products', label: 'Products' },
  { href: '/industries', label: 'Industries' },
  { href: '/replacement', label: 'Replacement' },
  { href: '/how-we-work', label: 'How We Work' },
  { href: '/manufacturers', label: 'Partner Factories' },
  { href: '/about', label: 'About & Contact' },
] as const;

/** Buyer resources, shown in the footer, mobile menu and resource blocks. */
export const resources = [
  { href: '/sample-quote', label: 'Sample quote comparison' },
  { href: '/guides/valve-materials', label: 'Valve material guide' },
  { href: '/guides/how-to-write-a-valve-rfq', label: 'How to write a valve RFQ' },
  { href: '/rfq/status', label: 'Track your RFQ' },
] as const;

export const rfqTemplate = {
  href: '/downloads/AbhiSource-Valve-RFQ-Template.xlsx',
  label: 'Valve RFQ template (Excel)',
};

export const languages = [
  { href: '/', label: 'English', short: 'EN', lang: 'en' },
  { href: '/hi', label: 'हिंदी', short: 'हिं', lang: 'hi' },
  { href: '/gu', label: 'ગુજરાતી', short: 'ગુ', lang: 'gu' },
] as const;

/**
 * What AbhiSource checks before a factory becomes a partner ("verified").
 * Owner-confirmed list (Dec 2026). Only list checks that are actually done.
 */
export const verificationChecks = [
  { title: 'GST and company registration', text: 'We confirm the GSTIN is active and the company registration details match the business we are dealing with.' },
  { title: 'Plant visit or video walk-through', text: 'We see the plant, either in person or on a live video call, before sending RFQs to it.' },
  { title: 'Testing facility', text: 'We check what testing the factory can do in-house, such as hydrostatic shell and seat tests.' },
  { title: 'Products and catalogue', text: 'We review the products it actually makes, its catalogue and sample test certificates from past supplies.' },
];

/**
 * Sourcing policy on commission and neutrality. Owner-confirmed (Dec 2026):
 * commission rates can differ by factory; quotes are passed on unchanged; the buyer chooses.
 */
export const sourcingPolicy = {
  title: 'Our sourcing policy',
  points: [
    'Every quote is shown to you as the factory sent it. We do not change prices or terms.',
    'We point out differences in price, delivery, material, documents and deviations, so you can compare like with like.',
    'Commission terms can differ from one partner factory to another. That is why the choice of factory is always yours, not ours.',
  ],
};

/** RFQ form categories. Product cards pre-select one of these via /rfq?category=... */
export const rfqCategories = [
  'Gate',
  'Globe',
  'Ball',
  'Butterfly',
  'Check (swing / dual plate)',
  'Knife Gate',
  'Plug',
  'Strainer',
  'Control/Actuated',
  'Valve Castings',
  'Pump Castings',
  'Engineering Castings',
  'Other',
] as const;
export type RfqCategory = (typeof rfqCategories)[number];

export const materialOptions = ['CI', 'DI', 'WCB', 'CF8', 'CF8M', 'LCB', 'Other'];
export const pressureOptions = ['PN 10', 'PN 16', 'PN 25', 'PN 40', 'Class 150', 'Class 300', 'Class 600', 'Class 800'];
export const endOptions = ['Flanged', 'Wafer', 'Lug', 'Butt weld', 'Socket weld', 'Screwed', 'Flangeless'];

export type GlyphKind =
  | 'gate' | 'globe' | 'ball' | 'butterfly' | 'check' | 'knife' | 'plug' | 'strainer' | 'actuated'
  | 'valve-casting' | 'pump-casting' | 'eng-casting';

export type CatalogueItem = {
  slug: string;
  name: string;
  glyph: GlyphKind;
  category: RfqCategory;
  description: string;
  tags: string[];
  /**
   * Optional product image in /public/images/products (4:3, about 1024x768).
   * Without it the card shows a large line illustration instead.
   * To add one: save e.g. /public/images/products/butterfly-valves.jpg and set image: '/images/products/butterfly-valves.jpg'.
   */
  image?: string;
};

export const valves: CatalogueItem[] = [
  { slug: 'gate-valves', image: '/images/products/gate-valves.jpg', name: 'Gate Valves', glyph: 'gate', category: 'Gate',
    description: 'On/off isolation for water, steam, oil and process lines. Rising or non-rising stem, flanged or butt-weld ends, as per your specification.',
    tags: ['Isolation', 'Full bore'] },
  { slug: 'globe-valves', image: '/images/products/globe-valves.jpg', name: 'Globe Valves', glyph: 'globe', category: 'Globe',
    description: 'Throttling and flow regulation where tight shut-off and controllability matter, including steam and utility services.',
    tags: ['Throttling', 'Steam'] },
  { slug: 'ball-valves', image: '/images/products/ball-valves.jpg', name: 'Ball Valves', glyph: 'ball', category: 'Ball',
    description: 'Quarter-turn shut-off in one-, two- and three-piece designs, floating or trunnion mounted, screwed, socket-weld or flanged.',
    tags: ['Quarter-turn', 'Shut-off'] },
  { slug: 'butterfly-valves', image: '/images/products/butterfly-valves.jpg', name: 'Butterfly Valves', glyph: 'butterfly', category: 'Butterfly',
    description: 'Compact wafer, lug and double-flanged valves for water, HVAC and large-bore process lines. Lever, gear or actuated.',
    tags: ['Wafer / lug', 'Large bore'] },
  { slug: 'check-valves', image: '/images/products/check-valves.jpg', name: 'Check Valves', glyph: 'check', category: 'Check (swing / dual plate)',
    description: 'Swing, lift and dual-plate non-return valves to protect pumps and lines from reverse flow.',
    tags: ['Non-return', 'Dual plate'] },
  { slug: 'knife-gate-valves', image: '/images/products/knife-gate-valves.jpg', name: 'Knife Gate Valves', glyph: 'knife', category: 'Knife Gate',
    description: 'For slurry, pulp, sugar-mill and effluent service where a sharp gate cuts through solids.',
    tags: ['Slurry', 'Pulp'] },
  { slug: 'plug-valves', image: '/images/products/plug-valves.jpg', name: 'Plug Valves', glyph: 'plug', category: 'Plug',
    description: 'Lubricated and sleeved plug valves for quick shut-off and multi-port diversion.',
    tags: ['Shut-off', 'Multi-port'] },
  { slug: 'strainers', image: '/images/products/strainers.jpg', name: 'Strainers', glyph: 'strainer', category: 'Strainer',
    description: 'Y-type, bucket and basket strainers to protect pumps, meters and control valves from debris.',
    tags: ['Y-type', 'Basket'] },
  { slug: 'control-actuated-valves', image: '/images/products/control-actuated-valves.jpg', name: 'Actuated & Control Valves', glyph: 'actuated', category: 'Control/Actuated',
    description: 'Pneumatic and electric actuated ball and butterfly valves, and control valves sized to your process data.',
    tags: ['Pneumatic', 'Electric'] },
];

export const castings: CatalogueItem[] = [
  { slug: 'valve-body-castings', image: '/images/products/valve-body-castings.jpg', name: 'Valve Body Castings', glyph: 'valve-casting', category: 'Valve Castings',
    description: 'Bodies, bonnets, discs and wedges cast to your drawing and pattern, rough or machined.',
    tags: ['To drawing', 'Rough / machined'] },
  { slug: 'pump-castings', image: '/images/products/pump-castings.jpg', name: 'Pump Castings', glyph: 'pump-casting', category: 'Pump Castings',
    description: 'Volute casings, impellers, bearing housings and covers for pump manufacturers and maintenance teams.',
    tags: ['Casings', 'Impellers'] },
  { slug: 'engineering-castings', image: '/images/products/engineering-castings.jpg', name: 'Engineering Castings', glyph: 'eng-casting', category: 'Engineering Castings',
    description: 'General engineering castings such as brackets, housings and machine parts made to your drawing.',
    tags: ['Housings', 'Machine parts'] },
];

export const castingGrades = ['CI', 'DI', 'WCB', 'LCB', 'CF8', 'CF8M'];
