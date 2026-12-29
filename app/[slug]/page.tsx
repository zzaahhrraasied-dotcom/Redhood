import {notFound} from 'next/navigation';
import Header from '@/components/Header';
import {getPages} from '@/lib/data';
export const revalidate=0;
export default async function DynamicPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const page=(await getPages()).find((p:any)=>p.slug===slug);if(!page)notFound();
 return <><Header/><main className="min-h-screen"><section className="page-intro"><p className="eyebrow">RED HOOD / {page.slug}</p><h1 className="display">{page.title}<span className="ruby">.</span></h1></section><section className={`px-[max(6vw,22px)] pb-24 ${page.layout==='immersive'?'max-w-none':page.layout==='wide'?'max-w-6xl mx-auto':page.layout==='split'?'max-w-6xl mx-auto grid md:grid-cols-2 gap-10':'max-w-4xl mx-auto'}`}>{page.hero_image&&<img src={page.hero_image} alt="" className="w-full max-h-[560px] object-cover mb-12"/>}<div className="whitespace-pre-wrap text-base leading-8 text-[#55514c]">{page.content}</div></section></main><footer className="site-footer"><span className="wordmark text-3xl">RED HOOD</span><span className="eyebrow">Independent by design</span></footer></>;
}
