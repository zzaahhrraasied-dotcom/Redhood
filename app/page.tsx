import Link from 'next/link';
import Header from '@/components/Header';
import ReleaseCard from '@/components/ReleaseCard';
import Countdown from '@/components/Countdown';
import {getReleases,getSettings,getPages} from '@/lib/data';
import {Instagram,Youtube,Music2,Cloud,ArrowUpRight} from 'lucide-react';
import {Reveal,Stagger,StaggerItem,TextReveal,MaskReveal} from '@/components/MotionPrimitives';

export const revalidate=0;

export default async function Home(){
  const [settings,all,pages]=await Promise.all([getSettings(),getReleases(),getPages()]);
  const now=Date.now();
  const released=all.filter((item:any)=>item.status==='released');
  const upcoming=all
    .filter((item:any)=>item.status==='upcoming'&&Number.isFinite(new Date(item.release_date||item.release_at).getTime())&&new Date(item.release_date||item.release_at).getTime()>now)
    .sort((a:any,b:any)=>new Date(a.release_date||a.release_at).getTime()-new Date(b.release_date||b.release_at).getTime());
  const recent=released
    .filter((item:any)=>{const time=new Date(item.release_date||item.release_at).getTime();return Number.isFinite(time)&&time<=now&&now-time<86400000;})
    .sort((a:any,b:any)=>new Date(b.release_date||b.release_at).getTime()-new Date(a.release_date||a.release_at).getTime())[0];
  const hero=recent||upcoming[0];
  const heroUpcoming=!recent&&Boolean(upcoming[0]);
  const featured=all.find((item:any)=>item.id===settings.featured_release_id)||released[0];
  const showFeatured=Boolean(featured)&&(!hero||hero.id!==featured.id);
  const socials=[
    {url:settings.spotify_url,Icon:Music2,label:'Spotify'},
    {url:settings.soundcloud_url,Icon:Cloud,label:'SoundCloud'},
    {url:settings.instagram_url,Icon:Instagram,label:'Instagram'},
    {url:settings.youtube_url,Icon:Youtube,label:'YouTube'}
  ].filter((item:any)=>item.url);

  return (
    <>
      <Header/>
      <main>
        <section className="editorial-hero">
          <div className="hero-index eyebrow">
            <span>Independent artist / 021</span>
            <span>South Tehran · Est. RED HOOD</span>
          </div>
          {settings.profile_image ? (
            <MaskReveal className="hero-art">
              <img src={settings.profile_image} alt="RED HOOD artist portrait"/>
            </MaskReveal>
          ) : null}
          <div className="relative z-10 reveal-up">
            <p className="eyebrow mb-7">A voice from the south side</p>
            <h1 className="display hero-title"><TextReveal>RED</TextReveal><span className="line-two"><TextReveal>HOOD.</TextReveal></span></h1>
          </div>
          <div className="hero-bottom">
            <p className="hero-copy">{settings.bio||'Independent artist. South Tehran DNA.'}</p>
            <div className="flex flex-wrap items-center gap-3">
              {socials.map(({url,Icon,label}:any)=>(
                <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label} title={label} className="w-11 h-11 flex items-center justify-center border border-black/20 hover:border-[#e32636] hover:text-[#e32636] transition">
                  <Icon size={17}/>
                </a>
              ))}
              <Link href="/music" className="btn ml-2">Explore catalog <ArrowUpRight size={14}/></Link>
            </div>
          </div>
          <span className="hero-stamp" aria-hidden="true">NO<br/>RULES</span>
        </section>

        {hero ? (
          <section className="px-[max(6vw,22px)] pb-20">
            <div className="featured-panel">
              <div>
                <p className="eyebrow">{heroUpcoming?'Next transmission':'Just released'} / RED HOOD</p>
                <h2 className="display uppercase">{hero.title}</h2>
                {hero.description ? <p className="max-w-md text-sm leading-7 text-white/75">{hero.description}</p> : null}
                {heroUpcoming ? (
                  <Countdown date={hero.release_date||hero.release_at} enabled={hero.countdown_enabled} label={hero.coming_soon_label||'COMING SOON'}/>
                ) : (
                  <div className="flex flex-wrap gap-2 mt-7">
                    {hero.spotify_url ? <a className="btn btn-dark" href={hero.spotify_url} target="_blank" rel="noreferrer">Spotify</a> : null}
                    {hero.soundcloud_url ? <a className="btn btn-dark" href={hero.soundcloud_url} target="_blank" rel="noreferrer">SoundCloud</a> : null}
                    {hero.youtube_url ? <a className="btn btn-dark" href={hero.youtube_url} target="_blank" rel="noreferrer">YouTube</a> : null}
                  </div>
                )}
                <Link href={'/music/'+encodeURIComponent(String(hero.slug||hero.id).trim())} className="inline-flex items-center gap-2 mt-7 text-[10px] tracking-[.18em] uppercase border-b border-white/60 pb-2">
                  Release details <ArrowUpRight size={14}/>
                </Link>
              </div>
              <div className="featured-image">
                {hero.cover_url ? <img src={hero.cover_url} alt={hero.title+' cover'}/> : null}
              </div>
            </div>
          </section>
        ) : null}

        {upcoming.length ? (
          <section className="section border-t border-black/10">
            <div className="section-heading">
              <div><p className="eyebrow mb-4">On the horizon</p><h2 className="display">UPCOMING<span className="ruby">.</span></h2></div>
              <Link href="/music" className="nav-link">All releases ↗</Link>
            </div>
            <Stagger className="release-grid">{upcoming.map((item:any)=><StaggerItem key={item.id}><ReleaseCard item={item}/></StaggerItem>)}</Stagger>
          </section>
        ) : null}

        {showFeatured ? (
          <section className="section border-t border-black/10">
            <div className="section-heading"><div><p className="eyebrow mb-4">Selected work / 001</p><h2 className="display">FEATURED<span className="ruby">.</span></h2></div></div>
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h3 className="display text-6xl sm:text-8xl uppercase leading-[.85]">{featured.title}</h3>
                <p className="mt-6 max-w-md text-sm leading-7 text-[#706c67]">{featured.description}</p>
                <Link href={'/music/'+encodeURIComponent(String(featured.slug||featured.id).trim())} className="btn mt-8">Discover release</Link>
              </div>
              <div className="aspect-square bg-white border border-black/10 overflow-hidden">
                {featured.cover_url ? <img src={featured.cover_url} alt={featured.title+' cover'} className="w-full h-full object-cover"/> : null}
              </div>
            </div>
          </section>
        ) : null}

        {pages.length ? (
          <section className="section border-y border-black/10">
            <div className="section-heading"><div><p className="eyebrow mb-4">Beyond the music</p><h2 className="display">THE WORLD<span className="ruby">.</span></h2></div></div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {pages.map((page:any)=>(
                <Link key={page.id} href={'/'+page.slug} className="group bg-white border border-black/10 p-3 hover:border-[#e32636] transition">
                  {page.hero_image ? (
                    <div className="aspect-[16/10] overflow-hidden bg-[#e8e5df]">
                      <img src={page.hero_image} alt="" className="w-full h-full object-cover transition duration-700 group-hover:scale-105"/>
                    </div>
                  ) : (
                    <div className="aspect-[16/10] bg-[#eeeae4] flex items-center justify-center wordmark text-4xl">RED HOOD</div>
                  )}
                  <div className="flex items-center justify-between p-3"><h3 className="display text-2xl uppercase">{page.title}</h3><ArrowUpRight size={18}/></div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        <section id="music" className="section">
          <div className="section-heading">
            <div><p className="eyebrow mb-4">The catalog / all sound</p><h2 className="display">DISCOGRAPHY<span className="ruby">.</span></h2></div>
            <span className="eyebrow">{String(released.length).padStart(2,'0')} releases</span>
          </div>
          {released.length ? (
            <Stagger className="release-grid">{released.map((item:any)=><StaggerItem key={item.id}><ReleaseCard item={item}/></StaggerItem>)}</Stagger>
          ) : (
            <p className="text-sm text-[#706c67]">No releases published yet.</p>
          )}
          <Link href="/music" className="btn btn-outline mt-10">View full discography</Link>
        </section>
      </main>
      <footer className="site-footer">
        <span className="wordmark text-3xl">RED HOOD</span>
        <span className="eyebrow">Independent by design · © {new Date().getFullYear()}</span>
        <Link href="/admin" className="nav-link">Admin</Link>
      </footer>
    </>
  );
}
