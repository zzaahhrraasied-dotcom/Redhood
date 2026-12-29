'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import MobileNav from './MobileNav';

type PageLink = { id: string; title: string; slug: string };

export default function Header({ pages = [] }: { pages?: PageLink[] }) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let previous = window.scrollY;
    const onScroll = () => {
      const current = window.scrollY;
      if (current < 48) setHidden(false);
      else if (current > previous + 5) setHidden(true);
      else if (current < previous - 5) setHidden(false);
      previous = current;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${hidden ? 'site-header--hidden' : ''}`}>
      <div className="site-header__inner">
        <Link href="/" className="wordmark wordmark--small" aria-label="صفحه اصلی رد هود">RED HOOD<span>®</span></Link>
        <nav className="desktop-nav" aria-label="ناوبری اصلی">
          <Link href="/#about">درباره</Link>
          <Link href="/#work">آثار منتخب</Link>
          <Link href="/#services">حوزه فعالیت</Link>
          <Link href="/music">موسیقی</Link>
          {pages.slice(0, 2).map(page => <Link key={page.id} href={`/${page.slug}`}>{page.title}</Link>)}
        </nav>
        <Link href="/#contact" className="header-contact">ارتباط <span>↗</span></Link>
        <MobileNav pages={pages} />
      </div>
    </header>
  );
}
