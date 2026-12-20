import { Plus } from 'lucide-react';

export type FaqItem = { q: string; a: React.ReactNode };

/** Native <details> accordion: keyboard accessible, works without JavaScript. */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="faq">
      {items.map((item) => (
        <details key={item.q}>
          <summary>
            {item.q}
            <span className="faq__icon" aria-hidden><Plus size={16} strokeWidth={1.5} /></span>
          </summary>
          <div className="faq__answer">{item.a}</div>
        </details>
      ))}
    </div>
  );
}
