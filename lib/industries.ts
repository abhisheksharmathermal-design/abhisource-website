/**
 * Industry pages. General, publicly known practice only: what such plants typically ask for.
 * No client names, no claims of past supply. Plant specifications always decide.
 */
export type Industry = {
  slug: string;
  name: string;
  short: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  lines: { service: string; valves: string; materials: string }[];
  rfqTips: string[];
  note?: string;
  categories: { label: string; category: string }[];
};

export const industries: Industry[] = [
  {
    slug: 'sugar-mills',
    name: 'Sugar mills & distilleries',
    short: 'Juice, syrup, molasses, steam and cooling water lines, plus off-season replacement work.',
    metaTitle: 'Valves for Sugar Mills & Distilleries · Sourcing from Indian Factories',
    metaDescription:
      'Gate, globe, knife gate, butterfly and check valves for sugar mill juice, molasses, steam and water lines. Send one RFQ and get up to 3 factory quotes. Zero markup.',
    intro:
      'Sugar plants run a mix of slurry, juice, steam and water services, and much valve replacement is planned for the off-season shutdown. One RFQ with the full valve list lets us get comparable quotes before the season starts.',
    lines: [
      { service: 'Raw juice, mud and slurry', valves: 'Knife gate valves, plug valves', materials: 'CI or DI body, SS gate; CF8 / CF8M where corrosion is a concern' },
      { service: 'Clear juice, syrup and molasses', valves: 'Butterfly, plug and ball valves', materials: 'CI, DI or CF8M body; seat chosen for temperature' },
      { service: 'Steam and condensate', valves: 'Gate, globe and check valves, Y-strainers', materials: 'Cast carbon steel (WCB) body, 13Cr or stellited trim' },
      { service: 'Cooling and spray water', valves: 'Butterfly and sluice valves, dual plate check valves', materials: 'CI or DI body, EPDM or NBR seat' },
      { service: 'Pump suction and discharge', valves: 'Check valves, strainers, isolation valves', materials: 'As per line rating and media' },
    ],
    rfqTips: [
      'Send the full shutdown list in one RFQ, one line per size and rating.',
      'Mention IBR if the valve is on a steam line that needs it. Availability depends on the factory.',
      'For slurry lines, state solids content and temperature.',
      'Give the date the plant restarts so quotes can be compared on delivery.',
    ],
    categories: [
      { label: 'Knife gate valves', category: 'Knife Gate' },
      { label: 'Gate valves', category: 'Gate' },
      { label: 'Globe valves', category: 'Globe' },
      { label: 'Butterfly valves', category: 'Butterfly' },
    ],
  },
  {
    slug: 'dairy',
    name: 'Dairy & food processing',
    short: 'Utility lines for steam, chilled water and CIP, and hygienic valves where a partner factory makes them.',
    metaTitle: 'Valves for Dairy & Food Plants · Steam, Utility and Hygienic Lines',
    metaDescription:
      'Valves for dairy and food processing plants: steam, chilled water, CIP and utility lines, and hygienic valves where a partner factory makes the type you need. One RFQ, up to 3 quotes.',
    intro:
      'Dairy and food plants combine ordinary utility services with hygienic product lines. We source utility valves from partner factories, and for hygienic or sanitary valves we first confirm that a partner factory makes the exact type you need before asking for quotes.',
    lines: [
      { service: 'Steam to process and CIP heating', valves: 'Globe, gate and check valves, Y-strainers', materials: 'WCB body, 13Cr or stellited trim' },
      { service: 'Chilled and cooling water', valves: 'Butterfly valves, dual plate check valves', materials: 'CI or DI body, EPDM seat' },
      { service: 'CIP and utility chemicals', valves: 'Ball valves', materials: 'CF8M body, PTFE seat' },
      { service: 'Product lines (hygienic)', valves: 'Sanitary butterfly and ball valves', materials: 'SS 304 / SS 316L, food-grade seals' },
      { service: 'Effluent treatment', valves: 'Butterfly, knife gate and check valves', materials: 'CI or DI body, EPDM or NBR seat' },
    ],
    rfqTips: [
      'For hygienic valves, state the end type (tri-clover, DIN, SMS or butt weld), surface finish and seal material.',
      'Say which documents you need, such as material certificates for wetted parts.',
      'Separate utility valves and hygienic valves into different lines in the RFQ.',
    ],
    note: 'Hygienic and sanitary valves: we will confirm whether a partner factory makes the type you need before quoting. If none does, we will tell you.',
    categories: [
      { label: 'Ball valves', category: 'Ball' },
      { label: 'Butterfly valves', category: 'Butterfly' },
      { label: 'Globe valves', category: 'Globe' },
      { label: 'Strainers', category: 'Strainer' },
    ],
  },
  {
    slug: 'textile-processing',
    name: 'Textile processing',
    short: 'Steam, thermic fluid, hot water, dosing and effluent lines in dyeing and processing houses.',
    metaTitle: 'Valves for Textile Processing & Dyeing Units · Steam and Thermic Fluid',
    metaDescription:
      'Valves for textile dyeing and processing units: steam, thermic fluid, hot water, chemical dosing and effluent treatment lines. Send one RFQ, get up to 3 Indian factory quotes.',
    intro:
      'Dyeing and processing houses run on steam and thermic fluid, with chemical dosing and effluent treatment alongside. Getting the trim, seat and gland design right for each service matters more than the body alone.',
    lines: [
      { service: 'Steam headers and machines', valves: 'Globe, gate and check valves, Y-strainers', materials: 'WCB body for steam; CI for low-pressure utility where the specification allows' },
      { service: 'Thermic fluid', valves: 'Bellows-sealed globe valves are often specified', materials: 'WCB body; confirm temperature rating with the factory' },
      { service: 'Hot water and soft water', valves: 'Butterfly and ball valves', materials: 'CI or DI body, EPDM seat within its temperature range' },
      { service: 'Chemical dosing', valves: 'Ball valves', materials: 'CF8M body, PTFE seat' },
      { service: 'Effluent treatment', valves: 'Knife gate, butterfly and check valves', materials: 'CI or DI body, NBR or EPDM seat' },
    ],
    rfqTips: [
      'For thermic fluid lines, give the maximum fluid temperature and the fluid name.',
      'State whether you want bellows-sealed or standard gland valves.',
      'Mention IBR for steam lines where it applies.',
    ],
    categories: [
      { label: 'Globe valves', category: 'Globe' },
      { label: 'Ball valves', category: 'Ball' },
      { label: 'Gate valves', category: 'Gate' },
      { label: 'Strainers', category: 'Strainer' },
    ],
  },
  {
    slug: 'water-epc',
    name: 'Water supply & EPC contractors',
    short: 'Sluice, butterfly, non-return and other valves for water supply, sewerage and pumping schemes.',
    metaTitle: 'Valves for Water Supply & EPC Projects · Sluice, Butterfly, Check Valves',
    metaDescription:
      'Sluice valves, butterfly valves and non-return valves for water supply, sewerage and pumping projects. EPC contractors: send the BOQ once, get up to 3 Indian factory quotes. Zero markup.',
    intro:
      'Water supply and sewerage projects usually come with a BOQ, a consultant specification and third-party inspection. Send the BOQ once; we get comparable quotes against the same specification so you can price the tender or the order.',
    lines: [
      { service: 'Isolation on mains and distribution', valves: 'Sluice valves (often to IS 14846)', materials: 'CI or DI body, as specified' },
      { service: 'Large-diameter isolation and pump houses', valves: 'Butterfly valves (often to IS 13095)', materials: 'CI or DI body, EPDM or nitrile seat' },
      { service: 'Pump discharge', valves: 'Swing check (non-return) and dual plate check valves', materials: 'CI or DI body' },
      { service: 'Raw water and sludge', valves: 'Knife gate valves', materials: 'CI or DI body, SS gate' },
      { service: 'Pump suction protection', valves: 'Y-type and basket strainers', materials: 'CI, DI or WCB body' },
    ],
    rfqTips: [
      'Attach the BOQ and the relevant specification pages.',
      'State the inspection agency and the tests it will witness.',
      'Give the PN rating and flange drilling standard for every line.',
      'For tenders, give the bid date so quote validity covers it.',
    ],
    categories: [
      { label: 'Gate (sluice) valves', category: 'Gate' },
      { label: 'Butterfly valves', category: 'Butterfly' },
      { label: 'Check valves', category: 'Check (swing / dual plate)' },
      { label: 'Knife gate valves', category: 'Knife Gate' },
    ],
  },
  {
    slug: 'chemical-pharma',
    name: 'Chemical & pharma',
    short: 'Corrosive services, solvents and utilities, with material certificates usually required.',
    metaTitle: 'Valves for Chemical & Pharma Plants · CF8M, PTFE Seats, MTC',
    metaDescription:
      'Ball, plug, globe and check valves in CF8 / CF8M with PTFE seats for chemical and pharma plants. Material test certificates as provided by the manufacturer. One RFQ, up to 3 factory quotes.',
    intro:
      'Chemical and pharma buyers usually specify stainless bodies, PTFE seats and full material traceability. We put those requirements into the RFQ up front, so the quotes you compare already include the documents you need.',
    lines: [
      { service: 'Corrosive process lines', valves: 'Ball and plug valves', materials: 'CF8M body, PTFE seat or sleeve' },
      { service: 'Solvents and transfer lines', valves: 'Ball valves, check valves', materials: 'CF8 / CF8M body; fire-safe design where specified' },
      { service: 'Steam and utilities', valves: 'Globe, gate and check valves, strainers', materials: 'WCB body, 13Cr or stellited trim' },
      { service: 'Low-temperature service', valves: 'Gate, globe and ball valves', materials: 'LCB or stainless body, as rated' },
      { service: 'Automated on-off and control', valves: 'Actuated ball and butterfly valves, control valves', materials: 'As per process; actuator and accessories to be specified' },
    ],
    rfqTips: [
      'Name the media and concentration, and the temperature range.',
      'EN 10204 3.1 material certificates are often requested; say so in the RFQ.',
      'For lined valves (PFA, PTFE lined), ask us first and we will check whether a partner factory makes them.',
      'State fire-safe, anti-static or other design requirements if your specification calls for them.',
    ],
    categories: [
      { label: 'Ball valves', category: 'Ball' },
      { label: 'Plug valves', category: 'Plug' },
      { label: 'Control / actuated valves', category: 'Control/Actuated' },
      { label: 'Check valves', category: 'Check (swing / dual plate)' },
    ],
  },
];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
