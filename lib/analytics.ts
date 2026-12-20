// Visitor analytics. These IDs are public (they appear in every page's HTML), so they can live in the code.
// Override on the host with NEXT_PUBLIC_GA_ID / NEXT_PUBLIC_CLARITY_ID, or set either to "off" to switch it off.
const pick = (value: string | undefined, fallback: string) => {
  const v = (value ?? fallback).trim();
  return v && v.toLowerCase() !== 'off' ? v : '';
};

export const analytics = {
  /** Google Analytics 4 measurement ID (G-...). */
  gaId: pick(process.env.NEXT_PUBLIC_GA_ID, 'G-GEBWH91MHS'),
  /** Microsoft Clarity project ID. */
  clarityId: pick(process.env.NEXT_PUBLIC_CLARITY_ID, 'zw1m1alcew'),
};
