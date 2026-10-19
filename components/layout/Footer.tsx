import Link from 'next/link';
import { site, nav } from '@/lib/site';
import { ArrowUpRight } from 'lucide-react';
import { BrandLogo } from '@/components/layout/BrandLogo';

export function Footer() {
  return (
    <footer className="border-t border-white/15 bg-[#041122] pt-20 pb-8">
      <div className="wrap">
        <div className="grid md:grid-cols-[2fr_1fr_1fr] gap-12 pb-16">
          <div>
            <BrandLogo size="lg" className="mb-6" />
            <p className="muted mt-5 max-w-md">
              An independent sourcing and coordination initiative connecting industrial requirements with Indian manufacturing capability.
            </p>
            <p className="text-sm gold mt-7">Ahmedabad · India ↗ Gulf</p>
          </div>

          <div>
            <p className="eyebrow mb-6">Explore</p>
            <div className="grid gap-3">
              {nav.slice(1, 7).map((x) => (
                <Link key={x.href} href={x.href} className="text-sm text-slate-300 hover:text-white">
                  {x.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow mb-6">Contact</p>
            <a className="block text-sm mb-3" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <a className="block text-sm mb-3" href={`https://wa.me/${site.wa}`} target="_blank" rel="noopener noreferrer">
              {site.phone} ↗
            </a>
            <a className="block text-sm" href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight className="inline" size={13} />
            </a>
          </div>
        </div>

        <div className="line mb-6" />
        <div className="flex flex-wrap justify-between gap-4 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} AbhiSource. Independent B2B sourcing coordination.</span>
          <div className="flex flex-wrap items-center gap-4"><Link href="/privacy" className="text-slate-300 hover:text-white underline underline-offset-4">Privacy Policy</Link><span>Product images are illustrative. Final specifications remain subject to manufacturer confirmation.</span></div>
        </div>
      </div>
    </footer>
  );
}
