import Link from 'next/link';
import Header from '@/components/Header';
import ReleaseCard from '@/components/ReleaseCard';
import {getReleases} from '@/lib/data';

export const revalidate=0;

export default async function DiscographyPage(){
  const releases=await getReleases('released');
  return <><Header/><main className="min-h-screen pt-32 pb-24">
    <section className="section pt-8">
      <div className="max-w-[1500px] mx-auto text-center">
        <div className="eyebrow mb-5">رد هود / مجموعه آثار</div>
        <div className="flex flex-col items-center justify-center gap-5 mb-12 text-center">
          <h1 className="display text-6xl sm:text-8xl uppercase">آثار موسیقی</h1>
          <span className="text-xs tracking-widest text-zinc-600">{releases.length.toString().padStart(2,'0')} اثر منتشرشده</span>
        </div>
        {releases.length>0?<div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{releases.map((item:any)=><ReleaseCard key={item.id} item={item}/>)}</div>:<div className="border border-zinc-800 bg-[#101010] p-8 text-sm text-zinc-500 text-center">هنوز اثری منتشر نشده است.</div>}
        <Link href="/" className="btn btn-dark mt-12 inline-flex justify-center">بازگشت به صفحه اصلی</Link>
      </div>
    </section>
  </main></>;
}
