import Link from 'next/link';
import {getPages} from '@/lib/data';
import MobileNav from './MobileNav';

export default async function Header(){
  const pages=await getPages();
  return <header className="site-header"><div className="site-header-inner">
    <Link href="/" aria-label="RED HOOD home" className="wordmark text-[30px] sm:text-[35px]">RED HOOD</Link>
    <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
      <Link className="nav-link" href="/#music">Music</Link>
      <Link className="nav-link" href="/music">Discography</Link>
      {pages.map((page:any)=><Link key={page.id} className="nav-link" href={'/'+page.slug}>{page.title}</Link>)}
    </nav>
    <Link href="/music" className="hidden md:inline-flex btn btn-outline">Explore releases</Link>
    <MobileNav pages={pages.map((p:any)=>({id:String(p.id),title:String(p.title),slug:String(p.slug)}))}/>
  </div></header>;
}
