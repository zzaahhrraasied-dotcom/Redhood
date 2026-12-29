'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

type NavPage = { id: string; title: string; slug: string };

export default function MobileNav({ pages }: { pages: NavPage[] }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <div className="mobile-nav">
      <button type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(value => !value)} className="mobile-nav__toggle">
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      {open && <nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-nav__panel">
        <Link onClick={close} href="/#about">About <span>01</span></Link>
        <Link onClick={close} href="/#work">Selected work <span>02</span></Link>
        <Link onClick={close} href="/#services">Focus <span>03</span></Link>
        <Link onClick={close} href="/music">Discography <span>04</span></Link>
        {pages.map(page => <Link key={page.id} onClick={close} href={'/'+page.slug}>{page.title} <span>↗</span></Link>)}
        <Link onClick={close} href="/#contact" className="mobile-nav__contact">Start a conversation ↗</Link>
      </nav>}
    </div>
  );
}
