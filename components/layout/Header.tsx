"use client";

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { nav } from '@/lib/site';
import { BrandLogo } from '@/components/layout/BrandLogo';

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#06162Bed] backdrop-blur-xl">
      <div className="wrap flex h-[82px] items-center justify-between gap-6">
        <Link href="/" aria-label="AbhiSource home" className="shrink-0">
          <BrandLogo size="md" showTagline={false} />
        </Link>

        <nav aria-label="Main navigation" className="hidden 2xl:flex gap-4">
          {nav.map((x) => (
            <Link key={x.href} href={x.href} className="text-[12px] text-slate-300 hover:text-[#E4B77A] transition underline-link">
              {x.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex">
          <Link className="btn !py-2.5" href="/gulf-buyers#inquiry">
            Send Requirement <ArrowUpRight size={15} />
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="2xl:hidden p-3 border border-white/20"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile navigation" className="2xl:hidden bg-[#091d33] border-t border-white/10 p-5 grid gap-4">
          <div className="pb-3 border-b border-white/10">
            <BrandLogo size="sm" showTagline={false} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {nav.map((x) => (
              <Link onClick={() => setOpen(false)} href={x.href} key={x.href} className="text-sm py-2">
                {x.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
