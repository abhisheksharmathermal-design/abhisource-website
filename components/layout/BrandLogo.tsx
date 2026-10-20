import Image from 'next/image';
type Props = { size?: 'sm' | 'md' | 'lg'; showTagline?: boolean; className?: string };
const sizes = {
  sm: { emblemW: 42, wordW: 114 },
  md: { emblemW: 54, wordW: 148 },
  lg: { emblemW: 80, wordW: 205 },
} as const;
export function BrandLogo({ size = 'md', showTagline = true, className }: Props) {
  const s = sizes[size];
  return (
    <span className={["brand-logo", className].filter(Boolean).join(' ')} aria-label="AbhiSource">
      <span className="brand-emblem" style={{ width: s.emblemW }}>
        <Image src="/brand/logo-emblem.png" alt="AbhiSource emblem" width={860} height={620} className="brand-emblem-img" priority />
      </span>
      <span className="brand-wordmark-wrap">
        <Image src="/brand/logo-wordmark.png" alt="AbhiSource" width={1430} height={435} className="brand-wordmark" style={{width:s.wordW,height:'auto'}} priority />
        {showTagline && <span className="brand-tagline">Industrial Sourcing from India to the Gulf</span>}
      </span>
    </span>
  );
}
