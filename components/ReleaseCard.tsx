'use client';
import Link from 'next/link';
import {useEffect,useState} from 'react';
import Countdown from './Countdown';
import {MaskReveal} from './MotionPrimitives';
type Release={id:string;slug:string;title:string;cover_url:string|null;release_date:string;release_type:string;description:string|null;status:string;spotify_url:string|null;soundcloud_url:string|null;youtube_url:string|null;countdown_enabled:boolean;coming_soon_label:string|null;timezone:string|null};
export default function ReleaseCard({item,detailLink=true}:{item:Release;detailLink?:boolean}){
  const [now,setNow]=useState(Date.now());
  useEffect(()=>{const timer=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(timer)},[]);
  const upcoming=item.status==='upcoming'&&new Date(item.release_date).getTime()>now;
  const href='/music/'+encodeURIComponent(String(item.slug||item.id).trim());
  return <article className="music-card music-card-3d">
    <div className="music-card-stage"><div className="music-card-depth">
      <MaskReveal className="music-card-image">
        {item.cover_url?(detailLink?<Link href={href} aria-label={'Open '+item.title}><img src={item.cover_url} alt={item.title+' cover'}/></Link>:<img src={item.cover_url} alt={item.title+' cover'}/>):<div className="h-full w-full flex items-center justify-center wordmark text-5xl">RH</div>}
        <span className="status-tag">{upcoming?'UPCOMING':item.release_type}</span>
      </MaskReveal>
    </div></div>
    <div className="music-card-meta">
      <div className="flex items-start justify-between gap-3">
        {detailLink?<Link href={href} className="music-card-title hover:text-[#e32636]">{item.title}</Link>:<h3 className="music-card-title">{item.title}</h3>}
        <span className="text-[9px] tracking-widest text-[#706c67]">{item.release_type}</span>
      </div>
      <p className="mt-3 text-[10px] uppercase tracking-[.12em] text-[#706c67]">{new Date(item.release_date).toLocaleDateString('en-US',{year:'numeric',month:'short',day:'numeric'})}</p>
      {item.description&&<p className="mt-4 text-sm leading-6 text-[#625e59]">{item.description}</p>}
      {upcoming?<><Countdown date={item.release_date} enabled={item.countdown_enabled} label={item.coming_soon_label||'COMING SOON'}/>{detailLink&&<Link href={href} className="btn btn-outline mt-5">View release</Link>}</>:<div className="mt-5 flex flex-wrap gap-2">{item.spotify_url&&<a className="btn" href={item.spotify_url} target="_blank" rel="noreferrer">Spotify</a>}{item.soundcloud_url&&<a className="btn btn-outline" href={item.soundcloud_url} target="_blank" rel="noreferrer">SoundCloud</a>}{item.youtube_url&&<a className="btn btn-outline" href={item.youtube_url} target="_blank" rel="noreferrer">YouTube</a>}</div>}
    </div>
  </article>;
}
