'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import Countdown from '@/components/Countdown';
import {Instagram,Youtube,Music2,Cloud,ArrowUpRight} from 'lucide-react';
import {MaskReveal,Reveal,TextReveal} from '@/components/MotionPrimitives';
type Release={title:string;slug:string;type:string;release_type:string;release_date:string;description:string|null;cover_url:string|null;status:string;spotify_url:string|null;soundcloud_url:string|null;youtube_url:string|null;countdown_enabled:boolean;coming_soon_label:string|null};
type Settings={site_name?:string|null;profile_image?:string|null;instagram_url?:string|null;spotify_url?:string|null;soundcloud_url?:string|null;youtube_url?:string|null};
export default function ReleaseLanding({item,settings}:{item:Release;settings:Settings}){
 const [now,setNow]=useState(Date.now());useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(t)},[]);
 const released=item.status==='released'||new Date(item.release_date).getTime()<=now;
 const links=[{name:'Spotify',url:item.spotify_url,Icon:Music2},{name:'SoundCloud',url:item.soundcloud_url,Icon:Cloud},{name:'YouTube',url:item.youtube_url,Icon:Youtube}].filter(x=>x.url);
 const socials=[{name:'Instagram',url:settings.instagram_url,Icon:Instagram},{name:'Spotify',url:settings.spotify_url,Icon:Music2},{name:'SoundCloud',url:settings.soundcloud_url,Icon:Cloud},{name:'YouTube',url:settings.youtube_url,Icon:Youtube}].filter(x=>x.url);
 return <main className="min-h-screen pt-28 pb-20">
  <section className="page-intro"><p className="eyebrow">RED HOOD / {released?'Out now':'Upcoming release'}</p><h1 className="display"><TextReveal>{item.title}</TextReveal><span className="ruby">.</span></h1><p className="text-xs uppercase tracking-[.2em] text-[#706c67]">{item.release_type||item.type}</p></section>
  <Reveal><section className="px-[max(6vw,22px)] grid lg:grid-cols-[1.05fr_.95fr] gap-12 items-start">
   <MaskReveal className="bg-white border border-black/10 p-3">{item.cover_url?<img src={item.cover_url} alt={item.title+' cover'} className="w-full aspect-square object-cover"/>:<div className="aspect-square flex items-center justify-center wordmark text-7xl">RED HOOD</div>}</MaskReveal>
   <div className="pt-3"><p className="eyebrow mb-5">The release / {item.release_type||item.type}</p><h2 className="display text-5xl sm:text-7xl leading-[.88] uppercase">{item.title}</h2>{item.description&&<p className="mt-7 text-sm leading-8 text-[#625e59] whitespace-pre-wrap">{item.description}</p>}
    {!released&&<div className="mt-8"><Countdown date={item.release_date} enabled={item.countdown_enabled} label={item.coming_soon_label||'COMING SOON'}/></div>}
    {released&&links.length>0&&<div className="mt-9"><p className="eyebrow mb-4">Listen on</p><div className="flex flex-wrap gap-3">{links.map(({name,url,Icon}:any)=><a key={name} href={url} target="_blank" rel="noreferrer" className="btn"><Icon size={15}/>{name}<ArrowUpRight size={13}/></a>)}</div></div>}
    <div className="mt-12 pt-7 border-t border-black/10"><p className="eyebrow mb-4">Follow RED HOOD</p><div className="flex gap-4">{socials.map(({name,url,Icon}:any)=><a key={name} href={url} aria-label={name} title={name} target="_blank" rel="noreferrer" className="text-[#706c67] hover:text-[#e32636]"><Icon size={20}/></a>)}</div></div>
    <Link href="/music" className="inline-block mt-12 nav-link">← Back to discography</Link>
   </div>
  </section></Reveal>
 </main>;
}
