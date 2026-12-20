import type { GlyphKind } from '@/lib/site';

/** Simple line icons for valve and casting types. Illustrative, not to scale. */
const pipe = 'M4 24v16M60 24v16M4 27h8M4 37h8M52 27h8M52 37h8';

const paths: Record<GlyphKind, React.ReactNode> = {
  gate: (
    <>
      <path d={pipe} />
      <path d="M12 27h6l5-9h18l5 9h6M12 37h6l5 9h18l5-9h6" />
      <rect x="26" y="11" width="12" height="7" />
      <path d="M32 4v26M24 4h16" />
      <rect x="29" y="22" width="6" height="16" className="hl" />
    </>
  ),
  globe: (
    <>
      <path d={pipe} />
      <path d="M12 27h6c0-12 28-12 28 0h6M12 37h6c0 12 28 12 28 0h6" />
      <path d="M22 38c4-5 16-5 20 0" />
      <rect x="28" y="28" width="8" height="5" className="hl" />
      <path d="M32 4v24M24 4h16" />
    </>
  ),
  ball: (
    <>
      <path d={pipe} />
      <path d="M12 27h7M12 37h7M45 27h7M45 37h7" />
      <circle cx="32" cy="32" r="13" />
      <path d="M21 28.5h22M21 35.5h22" className="hl" />
      <path d="M32 19v-9M32 10h20" />
    </>
  ),
  butterfly: (
    <>
      <path d={pipe} />
      <path d="M12 27h10M12 37h10M42 27h10M42 37h10" />
      <rect x="22" y="12" width="20" height="40" rx="2" />
      <path d="M27 20l10 24" className="hl" />
      <path d="M32 12V5M32 5h16" />
    </>
  ),
  check: (
    <>
      <path d={pipe} />
      <path d="M12 27h6l4-9h20l4 9h6M12 37h6l5 9h18l5-9h6" />
      <path d="M20 18h24" />
      <circle cx="27" cy="22" r="1.6" />
      <path d="M27 22l6 18" className="hl" />
      <path d="M40 32h8m-3-3 3 3-3 3" />
    </>
  ),
  knife: (
    <>
      <path d={pipe} />
      <path d="M12 27h14M12 37h14M38 27h14M38 37h14" />
      <rect x="26" y="16" width="12" height="32" />
      <rect x="30" y="6" width="4" height="34" className="hl" />
      <path d="M24 6h16" />
    </>
  ),
  plug: (
    <>
      <path d={pipe} />
      <path d="M12 27h8l3-10h18l3 10h8M12 37h8l3 10h18l3-10h8" />
      <path d="M26 20h12l-2 26h-8z" className="hl" />
      <path d="M32 20V8M32 8h18" />
    </>
  ),
  strainer: (
    <>
      <path d={pipe} />
      <path d="M12 27h40M12 37h10l12 14M30 37h22" />
      <path d="M36 37l12 14" />
      <path d="M32 54l18-6" />
      <path d="M28 37l13 15" strokeDasharray="2 2.5" className="hl" />
    </>
  ),
  actuated: (
    <>
      <path d={pipe} />
      <path d="M12 30h8M12 42h8M44 30h8M44 42h8" transform="translate(0 -3)" />
      <circle cx="32" cy="33" r="11" />
      <path d="M23 30h18M23 36h18" className="hl" />
      <path d="M32 22v-4" />
      <rect x="18" y="4" width="28" height="14" rx="1" />
      <circle cx="40" cy="11" r="2.5" />
    </>
  ),
  'valve-casting': (
    <>
      <path d="M8 26h8l6-10h20l6 10h8v12h-8l-6 10H22l-6-10H8z" />
      <path d="M26 16v-6h12v6" />
      <path d="M14 30l6-6M14 36l12-12M22 40l16-16M30 44l14-14M40 42l10-10" className="hatch" />
    </>
  ),
  'pump-casting': (
    <>
      <path d="M32 52a20 20 0 1 1 20-20v-4h6V12H42v6" />
      <circle cx="32" cy="32" r="7" />
      <path d="M32 25v-5M39 32h5M32 39v5M25 32h-5" className="hl" />
      <path d="M14 46h-6v8h48v-8h-8" />
    </>
  ),
  'eng-casting': (
    <>
      <path d="M8 52h48V42H36L30 14H18v28H8z" />
      <circle cx="24" cy="22" r="3" />
      <circle cx="16" cy="47" r="2" />
      <circle cx="48" cy="47" r="2" />
      <path d="M21 34l6-6M21 40l10-10M28 40l6-6" className="hatch" />
    </>
  ),
};

export function ValveGlyph({ kind, className, title }: { kind: GlyphKind; className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`glyph${className ? ` ${className}` : ''}`}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      {paths[kind]}
    </svg>
  );
}
