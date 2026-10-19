export const site = {
  name: 'AbhiSource',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://abhisource-website.vercel.app',
  email: 'abhisource.india@gmail.com',
  phone: '+91 9173723986',
  wa: '919173723986',
  linkedin: 'https://www.linkedin.com/in/abhishek-sharma-ba59b1428',
  location: 'Ahmedabad, Gujarat, India',
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/products', label: 'Products' },
  { href: '/how-we-work', label: 'How We Work' },
  { href: '/why-abhisource', label: 'Why AbhiSource' },
  { href: '/gulf-buyers', label: 'Gulf Buyers' },
  { href: '/manufacturers', label: 'Manufacturers' },
  { href: '/contact', label: 'Contact' },
];

export const products = [
  {
    slug: 'earth-rods',
    name: 'Copper Bonded Earth Rods',
    number: '01',
    kind: 'rod',
    image: '/images/products/earth-rods.png',
    short: 'Reliable earthing rods for industrial grounding systems.',
    description: 'Industrial earthing applications with buyer-specific dimensions and manufacturer-supplied specifications.',
    tags: ['Earthing', 'Copper bonded'],
  },
  {
    slug: 'clamps',
    name: 'Earthing Clamps & Connectors',
    number: '02',
    kind: 'clamp',
    image: '/images/products/clamps.png',
    short: 'Copper and brass grounding accessories sourced to requirement.',
    description: 'Copper and brass earthing accessories sourced against required connection details.',
    tags: ['Connections', 'Earthing'],
  },
  {
    slug: 'glands',
    name: 'Brass Cable Glands & Accessories',
    number: '03',
    kind: 'gland',
    image: '/images/products/glands.png',
    short: 'Industrial cable entry hardware in multiple designs and finishes.',
    description: 'Industrial cable entry components in manufacturer-specific designs and materials.',
    tags: ['Cable entry', 'Brass'],
  },
  {
    slug: 'lugs',
    name: 'Copper Cable Lugs',
    number: '04',
    kind: 'lug',
    image: '/images/products/lugs.png',
    short: 'Copper terminations and connectors based on required dimensions.',
    description: 'Electrical termination and copper connection accessories based on required dimensions.',
    tags: ['Termination', 'Copper'],
  },
  {
    slug: 'engineering',
    name: 'Engineering Components',
    number: '05',
    kind: 'gear',
    image: '/images/products/engineering.png',
    short: 'Custom machined and drawing-based industrial components.',
    description: 'Custom industrial components, drawing-based inquiries and capability-matched manufacturers.',
    tags: ['Custom', 'Drawing based'],
  },
];

export const steps = [
  ['01', 'Understand Your Requirement', 'Review specifications, drawings, quantities and expectations.'],
  ['02', 'Identify Suitable Manufacturers', 'Research and shortlist relevant Indian manufacturing capabilities and documentation.'],
  ['03', 'Present Manufacturing Options', 'Share available product and manufacturer information for buyer evaluation.'],
  ['04', 'Support Commercial Communication', 'Coordinate inquiries, samples, quotations, clarifications and negotiations.'],
  ['05', 'Coordinate After Order', 'Support updates relating to production, inspections and dispatch arrangements.'],
  ['06', 'Build Long-Term Relationships', 'Keep communication organised for repeat requirements and future opportunities.'],
] as const;
