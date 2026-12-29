'use client';
import {useState} from 'react';
import Link from 'next/link';
import {Menu,X} from 'lucide-react';
type NavPage={id:string;title:string;slug:string};
export default function MobileNav({pages}:{pages:NavPage[]}){
  const [open,setOpen]=useState(false);
  const close=()=>setOpen(false);
  return <div className="md:hidden">
    <button type="button" aria-label={open?'Close navigation menu':'Open navigation menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(v=>!v)} className="flex h-11 w-11 items-center justify-center border border-black/20 text-[#171717]">
      {open?<X size={20}/>:<Menu size={20}/>}
    </button>
    {open&&<nav id="mobile-navigation" aria-label="Mobile navigation" className="absolute left-0 right-0 top-full border-b border-black/15 bg-[#f5f4f0] px-6 py-5 shadow-xl">
      {[{title:'Home',href:'/'},{title:'Music',href:'/#music'},{title:'Discography',href:'/music'}].map(item=><Link key={item.title} onClick={close} href={item.href} className="block border-b border-black/10 py-4 text-xs uppercase tracking-[.2em]">{item.title}</Link>)}
      {pages.map(page=><Link key={page.id} onClick={close} href={'/'+page.slug} className="block border-b border-black/10 py-4 text-xs uppercase tracking-[.2em]">{page.title}</Link>)}
      <Link onClick={close} href="/music" className="btn mt-5 w-full">Explore releases</Link>
    </nav>}
  </div>;
}
