import Image from 'next/image';
import { ValveGlyph } from './ValveGlyph';
import type { CatalogueItem } from '@/lib/site';

/** 4:3 media frame: product image if available, otherwise a large line illustration. */
export function ProductMedia({ item, sizes = '(min-width: 1024px) 380px, (min-width: 640px) 45vw, 90vw' }: { item: CatalogueItem; sizes?: string }) {
  return (
    <div className={`media${item.image ? '' : ' media--glyph'}`}>
      {item.image ? (
        <Image src={item.image} alt={`${item.name}, illustrative product image`} fill sizes={sizes} className="media__img" />
      ) : (
        <ValveGlyph kind={item.glyph} className="media__glyph" />
      )}
      <span className="media__badge">Illustrative</span>
    </div>
  );
}
