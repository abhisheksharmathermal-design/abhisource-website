import Image from 'next/image';
type Props = {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
};

const sizes = {
  sm: { emblemW: 42, wordW: 114, globe: 19 },
  md: { emblemW: 54, wordW: 148, globe: 24 },
  lg: { emblemW: 80, wordW: 205, globe: 36 },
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
