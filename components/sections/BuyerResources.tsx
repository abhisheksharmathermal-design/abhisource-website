import Link from 'next/link';
import { ArrowUpRight, Download, FileSpreadsheet, BookOpen, Search, Columns3 } from 'lucide-react';
import { rfqTemplate } from '@/lib/site';

const items = [
  { href: '/sample-quote', icon: Columns3, title: 'Sample quote comparison', text: 'See how three factory quotes are laid out on one page before you send an RFQ.', cta: 'View the sample' },
  { href: rfqTemplate.href, icon: FileSpreadsheet, title: 'Valve RFQ template', text: 'An Excel sheet with every column factories ask for. Fill it in and attach it to your RFQ.', cta: 'Download Excel', download: true },
  { href: '/guides', icon: BookOpen, title: 'Buyer guides', text: 'Plain guidance on valve body and seat materials, and on writing an RFQ that gets comparable quotes.', cta: 'Read the guides' },
  { href: '/rfq/status', icon: Search, title: 'Track your RFQ', text: 'Check where your RFQ stands with the reference number from your confirmation email.', cta: 'Check status' },
];

export function BuyerResources({ exclude }: { exclude?: string }) {
  const list = items.filter((i) => i.href !== exclude);
  return (
    <div className={`grid ${list.length === 4 ? 'grid--4' : 'grid--3'}`}>
      {list.map(({ href, icon: Icon, title, text, cta, download }, i) => {
        const inner = (
          <>
            <div className="icon-box"><Icon size={22} strokeWidth={1.5} aria-hidden /></div>
            <h3 className="card__title">{title}</h3>
            <p>{text}</p>
            <span className="text-link">{cta} {download ? <Download size={16} strokeWidth={1.5} aria-hidden /> : <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden />}</span>
          </>
        );
        return download ? (
          <a key={href} href={href} download className="card card--hover resource reveal" data-delay={String(i % 3)}>{inner}</a>
        ) : (
          <Link key={href} href={href} className="card card--hover resource reveal" data-delay={String(i % 3)}>{inner}</Link>
        );
      })}
    </div>
  );
}
