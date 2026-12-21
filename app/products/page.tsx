import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ProductMedia } from '@/components/ui/ProductMedia';
import { PageHero } from '@/components/ui/PageHero';
import { CtaBand } from '@/components/ui/CtaBand';
import { valves, castings, castingGrades, type CatalogueItem } from '@/lib/site';
import { Breadcrumbs } from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'Industrial Valves & Valve Castings',
  description:
    'Gate, globe, ball, butterfly, check, knife gate and plug valves, strainers and valve castings from partner manufacturers in India. Request a quote per item.',
  alternates: { canonical: '/products' },
};

function Item({ item, i }: { item: CatalogueItem; i: number }) {
  return (
    <article className="card card--hover product reveal" data-delay={String(i % 3)} id={item.slug}>
      <ProductMedia item={item} />
      <h3 className="card__title"><Link className="link" href={`/products/${item.slug}`}>{item.name}</Link></h3>
      <p>{item.description}</p>
      <div className="tags">{item.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
      <Link href={`/rfq?category=${encodeURIComponent(item.category)}`} className="btn btn--ghost btn--sm" aria-label={`Request a quote for ${item.name}`}>
        Request quote <ArrowRight size={15} strokeWidth={1.5} aria-hidden />
      </Link>
    </article>
  );
}

export default function ProductsPage() {
  return (
    <>
      <Breadcrumbs trail={[['Products', '/products']]} />
      <PageHero
        eyebrow="Products"
        title={<>Industrial valves <span className="accent">&amp; castings.</span></>}
        lead="What we source from partner manufacturers in India. Sizes, ratings and materials are as per your specification; tell us what you need and we find factories that make it."
      />

      <nav className="subnav" aria-label="Product sections">
        <div className="container subnav__inner">
          <a href="#valves">Industrial Valves</a>
          <a href="#castings">Engineering Castings</a>
        </div>
      </nav>

      <section className="section" id="valves" aria-labelledby="valves-title">
        <div className="container">
          <div className="split reveal" style={{ marginBottom: 48, alignItems: 'end' }}>
            <div>
              <p className="eyebrow">01 · Valves</p>
              <h2 id="valves-title" className="h2">Industrial <span className="accent">valves.</span></h2>
            </div>
            <p className="muted">
              For water, steam, oil, chemical and process service. Common materials include CI, DI, WCB, CF8 and CF8M; end
              connections, ratings and operation as per your datasheet.
            </p>
          </div>
          <div className="grid grid--3">{valves.map((v, i) => <Item key={v.slug} item={v} i={i} />)}</div>
        </div>
      </section>

      <section className="section section--alt" id="castings" aria-labelledby="castings-title">
        <div className="container">
          <div className="split reveal" style={{ marginBottom: 48, alignItems: 'end' }}>
            <div>
              <p className="eyebrow">02 · Castings</p>
              <h2 id="castings-title" className="h2">Engineering <span className="accent">castings.</span></h2>
            </div>
            <div>
              <p className="muted">Cast to your drawing, pattern and grade. Grades such as the following, as per buyer specification:</p>
              <div className="tags" style={{ marginTop: 16 }}>{castingGrades.map((g) => <span key={g} className="tag">{g}</span>)}</div>
            </div>
          </div>
          <div className="grid grid--3">{castings.map((c, i) => <Item key={c.slug} item={c} i={i} />)}</div>
          <p className="small muted" style={{ marginTop: 32 }}>
            Product images are illustrative, not photos of a specific manufacturer's product. No prices or stock are
            listed: every item is quoted fresh by the manufacturer against your RFQ.
          </p>
        </div>
      </section>

      <CtaBand eyebrow="Not listed?" title={<>Need something close to this? <span className="accent">Ask anyway.</span></>} text="If it is a valve or a casting, send the RFQ with a drawing or photo and we will check whether a partner factory can make it." />
    </>
  );
}
