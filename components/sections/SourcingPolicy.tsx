import { Scale } from 'lucide-react';
import { sourcingPolicy } from '@/lib/site';

export function SourcingPolicy({ headingLevel = 3 }: { headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <div className="card" id="sourcing-policy">
      <p className="eyebrow">Neutral sourcing</p>
      <H className="h3" style={{ marginBottom: 18 }}>{sourcingPolicy.title}</H>
      <ul className="policy">
        {sourcingPolicy.points.map((p) => (
          <li key={p}><Scale size={18} strokeWidth={1.5} aria-hidden /><span>{p}</span></li>
        ))}
      </ul>
    </div>
  );
}
