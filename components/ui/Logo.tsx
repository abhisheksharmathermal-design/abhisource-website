import Image from 'next/image';

/**
 * AbhiSource brand lockup: the gold "A" + globe emblem (cut from the official logo artwork)
 * with the wordmark set in type, "Abhi" in silver and "Source" in gold, as on the logo.
 */
export function Logo({ size = 'md', priority = false }: { size?: 'md' | 'lg'; priority?: boolean }) {
  return (
    <span className={`logo logo--${size}`}>
      <Image src="/brand/emblem.png" alt="" width={307} height={192} priority={priority} className="logo__mark" />
      <span className="logo__word" aria-hidden>
        <span className="logo__abhi">Abhi</span><span className="logo__source">Source</span>
      </span>
      <span className="sr-only">AbhiSource</span>
    </span>
  );
}
