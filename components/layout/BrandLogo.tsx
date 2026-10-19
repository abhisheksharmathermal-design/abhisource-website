import Image from 'next/image';
type Props = {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
};

const sizes = {
  sm: { emblemW: 56, wordW: 128, globe: 25 },
  md: { emblemW: 76, wordW: 174, globe: 34 },
  lg: { emblemW: 110, wordW: 250, globe: 49 },
} as const;

export function BrandLogo({ size = 'md', showTagline = true, className }: Props) {
  const s = sizes[size];
  return (
    <div className={["brand-logo", className].filter(Boolean).join(' ')} aria-label="AbhiSource brand logo">
      <div className="brand-emblem" style={{ width: s.emblemW }}>
        <Image
          src="/brand/logo-emblem.png"
          alt="AbhiSource emblem"
          width={860}
          height={620}
          className="brand-emblem-img"
          priority
        />
        <Image
          src="/brand/logo-globe.png"
          alt=""
          aria-hidden="true"
          width={375}
          height={375}
          className="brand-globe-spin"
          style={{ width: s.globe, height: s.globe }}
          unoptimized
        />
      </div>
      <div className="brand-wordmark-wrap">
        <Image
          src="/brand/logo-wordmark.png"
          alt="AbhiSource"
          width={1430}
          height={435}
          className="brand-wordmark"
          style={{ width: s.wordW, height: 'auto' }}
          priority
        />
        {showTagline ? (
          <span className="brand-tagline">Industrial Sourcing from India to the Gulf</span>
        ) : null}
      </div>
    </div>
  );
}
