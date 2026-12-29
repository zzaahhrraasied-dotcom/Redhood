'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

type Release = {
  id: string; slug: string; title: string; cover_url?: string | null;
  release_date?: string | null; release_type?: string | null; description?: string | null;
  status?: string; spotify_url?: string | null; soundcloud_url?: string | null; youtube_url?: string | null;
};
type Settings = {
  bio?: string | null; profile_image?: string | null; logo_url?: string | null;
  spotify_url?: string | null; soundcloud_url?: string | null; instagram_url?: string | null; youtube_url?: string | null;
};
type PageLink = { id: string; title: string; slug: string; hero_image?: string | null };
const words = ['Music', 'Identity', 'Culture', 'Art'];

function IntroSequence({ reduced }: { reduced: boolean }) {
  const [visible, setVisible] = useState(false);
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (reduced || sessionStorage.getItem('rh-intro-seen')) { setDone(true); return; }
    setVisible(true);
    const timer = window.setTimeout(() => {
      setVisible(false); setDone(true); sessionStorage.setItem('rh-intro-seen', '1');
    }, 2250);
    return () => window.clearTimeout(timer);
  }, [reduced]);
  if (done || !visible) return null;
  return (
    <motion.div className="intro-screen" initial={{ y: 0 }} animate={{ y: '-100%' }} transition={{ delay: 1.75, duration: .48, ease: [0.76, 0, 0.24, 1] }} onAnimationComplete={() => { setVisible(false); setDone(true); sessionStorage.setItem('rh-intro-seen', '1'); }}>
      <motion.div className="intro-red" initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ delay: 1.28, duration: .45, ease: [0.76, 0, 0.24, 1] }} />
      <div className="intro-wordmark" aria-label="RED HOOD">
        {'RED HOOD'.split('').map((letter, i) => <motion.span key={i} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: .12 + i * .075, duration: .48, ease: [0.22, 1, .36, 1] }}>{letter === ' ' ? '\u00a0' : letter}</motion.span>)}
      </div>
      <button className="intro-skip" onClick={() => { sessionStorage.setItem('rh-intro-seen', '1'); setVisible(false); setDone(true); }}>Skip intro ↗</button>
    </motion.div>
  );
}

function RotatingHeadline({ reduced }: { reduced: boolean }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => setIndex(value => (value + 1) % words.length), 2200);
    return () => window.clearInterval(timer);
  }, [reduced]);
  return <h1 className="hero-title">
    <span className="hero-line"><motion.span initial={reduced ? false : { y: '110%' }} animate={{ y: 0 }} transition={{ delay: .68, duration: .72, ease: [0.76, 0, 0.24, 1] }}>We create</motion.span></span>
    <span className="hero-word-window"><AnimatePresence mode="wait" initial={false}><motion.span key={words[index]} className="hero-word" initial={{ y: '105%' }} animate={{ y: 0 }} exit={{ y: '-105%' }} transition={{ duration: .52, ease: [0.76, 0, 0.24, 1] }}>{words[index]}</motion.span></AnimatePresence></span>
  </h1>;
}

function RevealText({ children }: { children: string }) {
  const reduced = useReducedMotion();
  return <motion.p className="about-copy" initial={reduced ? false : { opacity: .25 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: .55 }} transition={{ duration: .8 }}>{children}</motion.p>;
}

export default function EditorialHome({ settings, releases, pages }: { settings: Settings; releases: Release[]; pages: PageLink[] }) {
  const reduced = !!useReducedMotion();
  const rootRef = useRef<HTMLElement | null>(null);
  const pathname = usePathname();
  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, syncTouch: false });
    lenis.on('scroll', () => ScrollTrigger.update());
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.section-kicker, .about-copy, .focus-row, .closing-section h2').forEach((element) => {
        gsap.fromTo(element, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 88%', once: true } });
      });
      gsap.utils.toArray<HTMLElement>('.project-card').forEach((element, index) => {
        gsap.fromTo(element, { y: 55, opacity: .7 }, { y: 0, opacity: 1, duration: .8, delay: index * .04, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 90%', once: true } });
      });
    }, rootRef);
    return () => { ctx.revert(); gsap.ticker.remove(raf); lenis.destroy(); };
  }, [reduced, pathname]);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, .22], [0, reduced ? 0 : 90]);
  const published = useMemo(() => releases.filter(item => item.status === 'released').sort((a,b) => new Date(b.release_date || 0).getTime() - new Date(a.release_date || 0).getTime()), [releases]);
  const projects = published.slice(0, 4);
  const upcoming = releases.filter(item => item.status === 'upcoming').slice(0, 2);
  const heroImage = published[0]?.cover_url || settings.profile_image || null;
  const bio = settings.bio || 'Independent artist. South Tehran DNA.';
  const socialLinks = [
    ['Spotify', settings.spotify_url], ['SoundCloud', settings.soundcloud_url],
    ['Instagram', settings.instagram_url], ['YouTube', settings.youtube_url],
  ].filter((item): item is [string, string] => !!item[1]);

  return (
    <>
      <IntroSequence reduced={reduced} />
      <main ref={rootRef}>
        <section className="hero-section" id="top">
          <div className="hero-meta"><span>Independent artist / 021</span><span>Tehran · Worldwide</span></div>
          <motion.div className="hero-art" style={{ y: heroY }}>
            {heroImage ? <motion.img src={heroImage} alt={published[0]?.title || 'RED HOOD visual'} initial={reduced ? false : { clipPath: 'inset(100% 0 0 0)', scale: 1.15 }} animate={{ clipPath: 'inset(0% 0 0 0)', scale: 1 }} transition={{ delay: .35, duration: 1.15, ease: [0.76, 0, 0.24, 1] }} /> : <div className="hero-art-placeholder"><span>RH</span></div>}
          </motion.div>
          <div className="hero-content">
            <div className="eyebrow">A creative world by RED HOOD</div>
            <RotatingHeadline reduced={reduced} />
            <div className="hero-bottomline"><p>Independent sound.<br/>Unfiltered perspective.</p><a href="#about" className="scroll-cue"><span>Scroll to explore</span><b>↓</b></a></div>
          </div>
          <div className="hero-index">RH—001 / 2026</div>
        </section>

        <section className="about-section editorial-grid" id="about">
          <div className="section-kicker"><span>01 / About</span><span>THE POINT OF VIEW</span></div>
          <div className="about-main">
            <h2 className="statement">Not made to fit in.<br/><em>Made to mean something.</em></h2>
            <RevealText>{bio}</RevealText>
            <div className="about-foot"><span>RED HOOD / INDEPENDENT BY DESIGN</span><span>021 — GLOBAL</span></div>
          </div>
          {settings.profile_image && <motion.div className="about-portrait" initial={reduced ? false : { y: 60, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: .8 }}><img src={settings.profile_image} alt="RED HOOD artist portrait"/></motion.div>}
        </section>

        <section className="work-section" id="work">
          <div className="section-kicker"><span>02 / Selected work</span><span>{String(projects.length).padStart(2,'0')} RELEASES</span></div>
          <div className="work-heading"><h2>Selected<br/><em>sound.</em></h2><p>A collection of releases<br/>and moments in motion.</p></div>
          {projects.length ? <div className="project-stack">
            {projects.map((item, index) => <motion.article key={item.id} className="project-card" style={{ top: reduced ? 'auto' : 96 + index * 15, zIndex: index + 1 }} initial={reduced ? false : { y: 70, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .7, delay: reduced ? 0 : .05 }}>
              <Link href={'/music/' + encodeURIComponent(String(item.slug || item.id).trim())} className="project-link">
                <div className="project-image">{item.cover_url ? <motion.img src={item.cover_url} alt={item.title + ' cover'} whileHover={reduced ? {} : { scale: 1.035 }} transition={{ duration: .7 }} /> : <div className="project-image-empty">RED HOOD</div>}<span className="project-number">{String(index + 1).padStart(2,'0')}//{String(projects.length).padStart(2,'0')}</span><span className="project-open">OPEN PROJECT ↗</span></div>
                <div className="project-caption"><div><span className="eyebrow">{item.release_type || 'Release'} / {String(index + 1).padStart(2,'0')}</span><h3>{item.title}</h3></div><span className="project-arrow">↗</span></div>
              </Link>
            </motion.article>)}
          </div> : <div className="empty-work"><span>01—04</span><p>New work is being prepared.<br/>The next release will appear here.</p></div>}
          {upcoming.length > 0 && <div className="upcoming-strip"><span>ON THE HORIZON</span>{upcoming.map(item => <Link key={item.id} href={'/music/' + encodeURIComponent(String(item.slug || item.id).trim())}>{item.title} ↗</Link>)}</div>}
        </section>

        <section className="focus-section" id="services">
          <div className="section-kicker"><span>03 / Focus</span><span>THE CREATIVE PRACTICE</span></div>
          <div className="focus-heading"><h2>One vision.<br/><em>Different forms.</em></h2><p>Sound is the starting point.<br/>The world around it is part of the work.</p></div>
          <div className="focus-list">
            {[
              ['01','Music','Original releases, sound and the ideas behind them.','SOUND / WRITING / PRODUCTION'],
              ['02','Identity','A distinct visual language built around the work.','ART DIRECTION / VISUALS'],
              ['03','Culture','References, people and scenes that shape perspective.','COMMUNITY / INFLUENCE'],
              ['04','Art','Experiments across image, motion and expression.','IMAGE / MOTION / FORM'],
            ].map(([number,title,description,tags]) => <motion.div key={number} className="focus-row" initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .55 }}>
              <span className="focus-number">{number}</span><h3>{title}</h3><p>{description}</p><span className="focus-tags">{tags}</span><span className="focus-plus">↗</span>
            </motion.div>)}
          </div>
        </section>

        <section className="closing-section" id="contact">
          <div className="section-kicker"><span>04 / Contact</span><span>START A CONVERSATION</span></div>
          <p className="eyebrow">Have something real in mind?</p>
          <h2>Make it<br/><em>resonate.</em></h2>
          <div className="closing-actions"><a href={settings.instagram_url || 'mailto:hello@redhood.ir'} target={settings.instagram_url ? '_blank' : undefined} rel={settings.instagram_url ? 'noreferrer' : undefined} className="button-light">Get in touch ↗</a><Link href="/music" className="button-outline">Explore the music ↗</Link></div>
        </section>

        <footer className="site-footer">
          <div className="footer-top"><Link href="/" className="wordmark wordmark--footer">RED HOOD</Link><span>INDEPENDENT BY DESIGN.</span></div>
          <div className="footer-bottom"><div className="footer-links"><Link href="/#about">About</Link><Link href="/#work">Work</Link><Link href="/#services">Focus</Link><Link href="/music">Discography</Link>{pages.map(page => <Link key={page.id} href={'/' + page.slug}>{page.title}</Link>)}</div><div className="footer-socials">{socialLinks.map(([label,url]) => <a key={label} href={url} target="_blank" rel="noreferrer">{label} ↗</a>)}</div><span>© {new Date().getFullYear()} RED HOOD</span></div>
          <Link href="#top" className="back-top">BACK TO TOP ↑</Link>
        </footer>
      </main>
    </>
  );
}
