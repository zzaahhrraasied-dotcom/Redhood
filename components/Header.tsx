import Link from 'next/link';
import { getPages, getSettings } from '@/lib/data';
import MobileNav from './MobileNav';

export default async function Header() {
  const [s, p] = await Promise.all([getSettings(), getPages()]);
  return (
    <header className="fixed z-50 top-0 left-0 right-0 border-b border-white/10 bg-black/75 backdrop-blur-xl">
      <div className="max-w-[1500px] mx-auto px-6 h-[76px] flex items-center justify-between">
        <Link href="/" aria-label="RED HOOD home" className="flex items-center">
          <img src={s.logo_url || '/red-hood-logo.svg'} alt="RED HOOD" className="h-12 w-[148px] object-contain" />
        </Link>
        <nav className="hidden md:flex gap-8 text-[10px] tracking-[.2em] uppercase text-zinc-400">
          <Link href="/#music" className="hover:text-white">Music</Link>
          <Link href="/music" className="hover:text-white">Discography</Link>
          {p.map((x: any) => <Link key={x.id} href={'/' + x.slug} className="hover:text-white">{x.title}</Link>)}
        </nav>
        <Link href="/music" className="hidden md:inline-flex text-[10px] tracking-[.18em] uppercase border border-zinc-700 px-4 py-3 hover:bg-white hover:text-black transition">Explore releases</Link>
        <MobileNav pages={p.map((x: any) => ({id:String(x.id),title:String(x.title),slug:String(x.slug)}))} />
      </div>
    </header>
  );
}
