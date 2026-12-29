import Link from 'next/link';
import Header from '@/components/Header';
import ReleaseCard from '@/components/ReleaseCard';
import {Stagger,StaggerItem,TextReveal} from '@/components/MotionPrimitives';
import {getReleases} from '@/lib/data';
export const revalidate=0;
export default async function DiscographyPage(){
 const releases=await getReleases('released');
 return <><Header/><main className="min-h-screen"><section className="page-intro"><p className="eyebrow">RED HOOD / The catalog</p><h1 className="display"><TextReveal>DISCOGRAPHY</TextReveal><span className="ruby">.</span></h1><div className="flex items-center justify-between gap-5"><p className="text-sm text-[#706c67]">Every release. Every chapter.</p><span className="eyebrow">{String(releases.length).padStart(2,'0')} releases</span></div></section><section className="px-[max(6vw,22px)] pb-24">{releases.length?<Stagger className="release-grid">{releases.map((item:any)=><StaggerItem key={item.id}><ReleaseCard item={item}/></StaggerItem>)}</Stagger>:<div className="bg-white border border-black/10 p-8 text-sm text-[#706c67]">No releases published yet.</div>}<Link href="/" className="btn btn-outline mt-12">Back to home</Link></section></main><footer className="site-footer"><span className="wordmark text-3xl">RED HOOD</span><span className="eyebrow">Independent by design</span></footer></>;
}
