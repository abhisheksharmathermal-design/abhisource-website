import Link from 'next/link';

type Props = { size?: 'sm' | 'md' | 'lg'; showTagline?: boolean; className?: string };
export function BrandLogo({ size = 'md', showTagline = true, className }: Props) {
  return (
    <span className={['brand-lockup', 'brand-lockup-' + size, className].filter(Boolean).join(' ')} aria-label="AbhiSource">
      <span className="brand-symbol" aria-hidden="true">
        <span className="brand-a">A</span>
        <span className="brand-orbit"><span className="brand-orbit-core" /></span>
      </span>
      <span className="brand-lockup-copy">
        <span className="brand-name"><span>Abhi</span><span>Source</span></span>
        {showTagline && <span className="brand-lockup-tagline">Industrial Sourcing from India to the Gulf</span>}
      </span>
    </span>
  );
}
