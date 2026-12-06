import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, ArrowRight, Play, Menu, X, Check, Mail, Clapperboard, Radio, Globe, Music, Box, Video as VideoIcon, AudioLines, Camera, Wand2, MonitorSmartphone, Shirt, Sparkles } from 'lucide-react';
const ICONS: Record<string, React.ElementType> = { Clapperboard, Radio, Globe, Music, Box, Video: VideoIcon, AudioLines, Camera, Wand2, MonitorSmartphone, Shirt, Sparkles };
import { CO, CLIENTS, PRODUCTIONS, SLATE, SERVICES, SUITE, PROCESS, NETWORK, GEAR, BTS, yt, type Video, type Production } from './data';
import { Reveal, Kicker, Head, Loop, Bot } from './ui';

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
const EASE = [0.16, 1, 0.3, 1] as const;

// ------------------------------------------------------------------ nav
const LINKS = [['work', 'Productions'], ['services', 'Services'], ['studio', 'Our Tech'], ['process', 'Process'], ['gear', 'Gear'], ['contact', 'Contact']];
export const Nav: React.FC = () => {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => { const f = () => setSolid(window.scrollY > 40); f(); window.addEventListener('scroll', f, { passive: true }); return () => window.removeEventListener('scroll', f); }, []);
  const to = (id: string) => { setOpen(false); go(id); };
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? 'bg-ink/80 backdrop-blur-xl border-b border-white/5' : ''}`}>
      <nav className="mx-auto max-w-[1400px] px-5 md:px-10 h-[72px] flex items-center justify-between">
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-3" aria-label="Intrepid Media Giant, back to top">
          <img src="/models/intrepid-bot.jpg" alt="" className="w-9 h-9 rounded-full object-cover ring-1 ring-gold/40" />
          <span className="leading-none text-left">
            <span className="block font-serif text-[1.35rem] text-ivory">Intrepid Media Giant</span>
            <span className="block font-mono text-[9px] tracking-[0.35em] uppercase text-gold/80 mt-1">Los Angeles · Est. {CO.since}</span>
          </span>
        </button>
        <div className="hidden lg:flex items-center gap-1">
          {LINKS.map(([id, t]) => <button key={id} onClick={() => to(id)} className="px-3.5 py-2 text-[13px] tracking-wide text-ivory/65 hover:text-ivory transition-colors">{t}</button>)}
          <button onClick={() => to('contact')} className="ml-4 px-5 py-2.5 rounded-full bg-ivory text-ink text-[13px] font-semibold hover:bg-gold-soft transition-colors">Start a production</button>
        </div>
        <button className="lg:hidden p-2 text-ivory" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </nav>
      {open && (
        <div className="lg:hidden bg-ink/97 backdrop-blur-xl border-b border-white/5 px-5 pb-5 flex flex-col">
          {LINKS.map(([id, t]) => <button key={id} onClick={() => to(id)} className="py-3.5 text-left font-serif text-2xl text-ivory/90 border-b border-white/5">{t}</button>)}
          <button onClick={() => to('contact')} className="mt-5 py-3.5 rounded-full bg-ivory text-ink font-semibold">Start a production</button>
        </div>
      )}
    </header>
  );
};

// ------------------------------------------------------------------ hero: the reel, full bleed, letterboxed
export const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 160]);
  const fade = useTransform(scrollY, [0, 600], [1, 0]);
  return (
    <section className="relative h-[100svh] min-h-[640px] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <video src="/media/hero-reel.mp4" poster="/media/hero-reel.jpg" autoPlay muted loop playsInline className="w-full h-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/20 to-ink" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/40 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(9,9,10,.75)_100%)]" />
      {/* cinema bars */}
      <div className="absolute inset-x-0 top-0 h-[7vh] bg-ink" /><div className="absolute inset-x-0 bottom-0 h-[7vh] bg-ink" />
      <motion.div style={{ opacity: fade }} className="relative z-10 h-full mx-auto max-w-[1400px] px-5 md:px-10 flex flex-col justify-end pb-[14vh]">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 1, ease: EASE }}>
          <Kicker>A Hollywood production company</Kicker>
        </motion.div>
        <h1 className="mt-6 font-serif text-ivory leading-[0.92] text-[15vw] sm:text-[11vw] lg:text-[8.6rem] xl:text-[10rem] max-w-[14ch]">
          {['We bring', 'your vision', 'to life.'].map((l, i) => (
            <span key={l} className="block overflow-hidden pb-[0.04em]">
              <motion.span className={`block ${i === 1 ? 'italic gold-text' : ''}`} initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ delay: 0.35 + i * 0.12, duration: 1.1, ease: EASE }}>{l}</motion.span>
            </span>
          ))}
        </h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }} className="mt-8 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <p className="max-w-xl text-lg md:text-xl text-ivory/75 font-light leading-relaxed">
            You bring the idea and the budget. We build the production, run it and put it in front of the world: shows, music videos, live streams, virtual sets, websites and runway, at any scale.
          </p>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => go('contact')} className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-ivory text-ink font-semibold hover:bg-gold-soft transition-colors">Start a production <ArrowRight className="w-4 h-4" /></button>
            <button onClick={() => go('work')} className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-ivory/25 text-ivory hover:bg-white/5 transition-colors"><Play className="w-4 h-4 fill-current" /> Our productions</button>
          </div>
        </motion.div>
      </motion.div>
      <div className="absolute bottom-[7vh] inset-x-0 z-10 translate-y-full pt-3 text-center font-mono text-[10px] tracking-[0.3em] uppercase text-ivory/35">
        Childish · The Pressers Draft · Heat Check · Living Your Life Without Limits
      </div>
    </section>
  );
};

// ------------------------------------------------------------------ clients
export const Clients: React.FC = () => (
  <section className="relative py-16 border-y border-white/5 bg-coal/40">
    <Reveal><div className="text-center font-mono text-[11px] tracking-[0.35em] uppercase text-ivory/45">Brands & companies we've worked with</div></Reveal>
    <div className="mt-9 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className="marquee flex w-max gap-4">
        {[...CLIENTS, ...CLIENTS].map((c, i) => (
          <div key={i} title={c.name} className={`w-48 h-24 shrink-0 rounded-xl grid place-items-center px-6 ${c.dark ? 'bg-[#17171a] ring-1 ring-white/10' : 'bg-ivory'}`}>
            <img src={c.logo} alt={c.name} loading="lazy" className="max-h-12 max-w-full object-contain" />
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ------------------------------------------------------------------ the pitch
export const Pitch: React.FC = () => (
  <section className="relative py-28 md:py-40">
    <div className="mx-auto max-w-[1400px] px-5 md:px-10 grid lg:grid-cols-[1.25fr_1fr] gap-14 items-end">
      <div>
        <Reveal><Kicker>Who we are</Kicker></Reveal>
        <Reveal delay={0.06}>
          <p className="mt-7 font-serif text-[2.2rem] sm:text-5xl md:text-6xl leading-[1.08] text-ivory">
            Got an idea and a budget? That's all you need. <span className="italic text-ivory/55">From the first sketch to the premiere,</span> we handle everything in between.
          </p>
        </Reveal>
      </div>
      <Reveal delay={0.15}>
        <p className="text-lg leading-relaxed text-ivory/60">
          Intrepid Media Giant is a full-service production company in Los Angeles. We don't just shoot your project: we develop it, build it, launch it and keep it running. Shows, platforms, brands, artists and nonprofits come to us with an idea, and leave with a production the world can watch.
        </p>
        <div className="mt-10 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
          {[[String(CO.since), 'Founded'], ['17 yrs', 'Behind the camera'], ['0', 'AI training on your data']].map(([n, l]) => (
            <div key={l}><div className="font-serif text-4xl md:text-5xl gold-text">{n}</div><div className="mt-2 font-mono text-[10px] tracking-[0.2em] uppercase text-ivory/45">{l}</div></div>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);

// ------------------------------------------------------------------ productions
const ProductionRow: React.FC<{ p: Production; i: number; onPlay: (v: Video) => void }> = ({ p, i, onPlay }) => {
  const flip = i % 2 === 1;
  return (
    <div className="grid lg:grid-cols-[1.35fr_1fr] gap-10 lg:gap-16 items-center">
      <Reveal className={flip ? 'lg:order-2' : ''}>
        <div className="group relative aspect-video rounded-2xl overflow-hidden ring-1 ring-white/10 bg-coal shadow-[0_60px_120px_-40px_rgba(0,0,0,.9)]">
          {p.media.loop ? <Loop src={`/media/${p.media.loop}.mp4`} poster={`/media/${p.media.loop}.jpg`} className="absolute inset-0 w-full h-full object-cover" />
            : <img src={p.media.img} alt={p.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-[1.2s] group-hover:scale-[1.03]" />}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          {p.logo && <img src={p.logo} alt="" className="absolute top-5 left-5 h-10 md:h-12 w-auto drop-shadow-[0_2px_12px_rgba(0,0,0,.8)]" />}
          {p.videos && (
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2">
              {p.videos.map((v) => (
                <button key={v.id} onClick={() => onPlay(v)} className="inline-flex items-center gap-2 pl-3 pr-4 py-2 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-ivory text-sm hover:bg-ivory hover:text-ink transition-colors">
                  <Play className="w-3.5 h-3.5 fill-current" /> {v.title.split(' · ')[0]}
                </button>
              ))}
            </div>
          )}
        </div>
      </Reveal>
      <Reveal delay={0.1} className={flip ? 'lg:order-1' : ''}>
        <div className="flex items-baseline gap-4">
          <span className="font-serif text-6xl text-ivory/10 leading-none">{String(i + 1).padStart(2, '0')}</span>
          <Kicker>{p.kicker}</Kicker>
        </div>
        <h3 className="mt-4 font-serif text-5xl md:text-6xl leading-[0.98] text-ivory">{p.name}</h3>
        <div className="mt-3 font-mono text-[11px] tracking-[0.2em] uppercase text-ivory/45">{p.role}</div>
        <p className="mt-6 text-ivory/65 leading-relaxed text-[17px]">{p.text}</p>
        <ul className="mt-7 grid sm:grid-cols-2 gap-x-6 gap-y-3">
          {p.points.map((x) => <li key={x} className="flex gap-2.5 text-sm text-ivory/80"><Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />{x}</li>)}
        </ul>
        {p.link && <a href={p.link.href} target="_blank" rel="noopener" className="mt-8 inline-flex items-center gap-2 text-gold hover:text-gold-soft border-b border-gold/40 pb-1">{p.link.label} <ArrowUpRight className="w-4 h-4" /></a>}
      </Reveal>
    </div>
  );
};

export const Productions: React.FC<{ onPlay: (v: Video) => void }> = ({ onPlay }) => (
  <section id="work" className="relative py-28 md:py-36 border-t border-white/5">
    <div className="mx-auto max-w-[1400px] px-5 md:px-10">
      <Head kicker="Productions we launched & run" title={<>We don't just film it. <span className="italic gold-text">We get it up and running.</span></>}
        text="Shows, platforms and brands we built from an idea, and keep running today." />
      <div className="mt-20 md:mt-28 space-y-28 md:space-y-40">
        {PRODUCTIONS.map((p, i) => <ProductionRow key={p.id} p={p} i={i} onPlay={onPlay} />)}
      </div>
      {/* more from the slate */}
      <div className="mt-32">
        <Reveal><div className="flex items-end justify-between gap-6 flex-wrap"><h3 className="font-serif text-4xl md:text-5xl text-ivory">More from the slate</h3><Kicker>Music videos · series · pilots · brand films</Kicker></div></Reveal>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SLATE.map((v, i) => (
            <Reveal key={v.id} delay={(i % 3) * 0.07}>
              <button onClick={() => onPlay(v)} className="group text-left w-full">
                <div className="relative aspect-video rounded-xl overflow-hidden ring-1 ring-white/10 bg-coal">
                  <img src={yt(v.id)} alt={v.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-ivory/90 text-ink grid place-items-center group-hover:scale-110 transition-transform"><Play className="w-4 h-4 fill-current ml-0.5" /></span>
                  <span className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.2em] uppercase text-ivory/90 bg-black/50 backdrop-blur px-2.5 py-1 rounded-full">{v.label}</span>
                </div>
                <div className="mt-4 font-serif text-2xl text-ivory group-hover:text-gold-soft transition-colors">{v.title}</div>
                <div className="mt-1 text-sm text-ivory/50">{v.text}</div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// ------------------------------------------------------------------ services
export const Services: React.FC = () => (
  <section id="services" className="relative py-28 md:py-36 bg-coal/50 border-y border-white/5">
    <div className="mx-auto max-w-[1400px] px-5 md:px-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <Head kicker="Everything, under one roof" title={<>One company. <span className="italic gold-text">Every part of the production.</span></>} />
        <Reveal delay={0.1}><p className="max-w-md text-ivory/60 leading-relaxed">From a live stream to a website, a music video to a runway show: one team takes it from the first call to the final delivery.</p></Reveal>
      </div>
      <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/8">
        {SERVICES.map((s, i) => {
          const I = ICONS[s.icon] || Sparkles;
          return (
            <Reveal key={s.t} delay={(i % 4) * 0.05} className="border-r border-b border-white/8">
              <div className="group h-full p-7 md:p-8 hover:bg-white/[0.025] transition-colors">
                <I className="w-6 h-6 text-gold" strokeWidth={1.5} />
                <h3 className="mt-6 font-serif text-[1.65rem] leading-tight text-ivory">{s.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/55">{s.d}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

// ------------------------------------------------------------------ our own technology
export const Studio: React.FC = () => (
  <section id="studio" className="relative py-28 md:py-36">
    <div className="mx-auto max-w-[1400px] px-5 md:px-10">
      <Head kicker="Our own technology" title={<>Built in-house. <span className="italic gold-text">Owned by us.</span></>}
        text="We build our own production tools: private AI, our own cloud and our own software for audio, video, photo, virtual sets and fashion. Clients work inside it with us, and nothing leaves our servers." />
      <div className="mt-16 grid md:grid-cols-2 gap-6 md:gap-8">
        {SUITE.map((s, i) => (
          <Reveal key={s.k} delay={(i % 2) * 0.08}>
            <div className="group h-full rounded-2xl overflow-hidden ring-1 ring-white/10 bg-coal">
              <div className="relative aspect-[16/9] overflow-hidden">
                <img src={s.img} alt={s.t} loading="lazy" className="w-full h-full object-cover object-top transition-transform duration-[1.2s] group-hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/10 to-transparent" />
              </div>
              <div className="p-7 md:p-9 -mt-10 relative">
                <Kicker>{s.k}</Kicker>
                <h3 className="mt-4 font-serif text-3xl md:text-4xl text-ivory leading-tight">{s.t}</h3>
                <p className="mt-4 text-ivory/60 leading-relaxed">{s.d}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

// ------------------------------------------------------------------ process + network
export const Process: React.FC = () => (
  <section id="process" className="relative py-28 md:py-36 border-t border-white/5">
    <div className="mx-auto max-w-[1400px] px-5 md:px-10">
      <Head kicker="How we work" title={<>From your idea <span className="italic gold-text">to opening night.</span></>} />
      <div className="mt-16 grid md:grid-cols-5 gap-px bg-white/8 rounded-2xl overflow-hidden ring-1 ring-white/8">
        {PROCESS.map((s, i) => (
          <Reveal key={s.t} delay={i * 0.07} className="bg-ink">
            <div className="h-full p-7">
              <div className="font-serif text-5xl gold-text">{String(i + 1).padStart(2, '0')}</div>
              <h3 className="mt-6 font-serif text-2xl text-ivory">{s.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/55">{s.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-24 grid lg:grid-cols-[1fr_1.4fr] gap-12 items-center">
        <div>
          <Reveal><Kicker>Any scale</Kicker></Reveal>
          <Reveal delay={0.06}><h3 className="mt-5 font-serif text-4xl md:text-5xl text-ivory leading-tight">Whatever it takes, <span className="italic gold-text">we know who to call.</span></h3></Reveal>
          <Reveal delay={0.1}><p className="mt-5 text-ivory/60 leading-relaxed">Behind every production is our network of partners across Los Angeles and beyond, so a one-camera podcast and a full stage show get the same care.</p></Reveal>
        </div>
        <div className="grid sm:grid-cols-2 gap-3">
          {NETWORK.map((n, i) => (
            <Reveal key={n} delay={i * 0.05}>
              <div className="flex items-center gap-3 px-5 py-4 rounded-xl border border-white/10 bg-white/[0.02] text-ivory/85"><span className="w-1.5 h-1.5 rounded-full bg-gold" />{n}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// ------------------------------------------------------------------ behind the scenes
export const BehindTheScenes: React.FC = () => (
  <section className="relative py-24 md:py-32 bg-coal/50 border-y border-white/5">
    <div className="mx-auto max-w-[1400px] px-5 md:px-10">
      <Head kicker="Behind the scenes" title={<>On set, <span className="italic gold-text">on the job.</span></>} />
      <div className="mt-14 grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] sm:auto-rows-[260px] lg:auto-rows-[300px] gap-3 md:gap-4">
        {BTS.map((p, i) => (
          <Reveal key={p.src} delay={(i % 4) * 0.06} className={i === 0 ? 'col-span-2' : ''}>
            <figure className="group relative w-full h-full rounded-xl overflow-hidden ring-1 ring-white/10">
              <img src={p.src} alt={p.t} loading="lazy" className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 to-transparent text-sm text-ivory opacity-0 group-hover:opacity-100 transition-opacity">{p.t}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

// ------------------------------------------------------------------ gear (small) + ShareGrid
export const Gear: React.FC = () => (
  <section id="gear" className="relative py-24 md:py-32">
    <div className="mx-auto max-w-[1400px] px-5 md:px-10 grid lg:grid-cols-[1fr_1.5fr] gap-12">
      <div>
        <Head kicker="The kit" title={<>Our gear, <span className="italic gold-text">for rent.</span></>}
          text="We own the kit we shoot with, and you can rent it for your own productions." />
        <Reveal delay={0.15}>
          <a href={CO.sharegrid} target="_blank" rel="noopener" className="mt-9 inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-gold/50 text-gold hover:bg-gold hover:text-ink transition-colors">
            Rent our gear on ShareGrid <ArrowUpRight className="w-4 h-4" />
          </a>
        </Reveal>
      </div>
      <div className="grid sm:grid-cols-2 gap-x-10 border-t border-white/10">
        {GEAR.map((g, i) => (
          <Reveal key={g.t} delay={(i % 2) * 0.06}>
            <div className="py-6 border-b border-white/10">
              <div className="font-mono text-[11px] tracking-[0.25em] uppercase text-gold">{g.t}</div>
              <div className="mt-2 text-ivory/75 leading-relaxed">{g.d}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

// ------------------------------------------------------------------ contact: the form writes an email to the business inbox
const TYPES = ['A show or podcast', 'Live stream / live event', 'Music video', 'Brand film or commercial', 'Virtual production', 'Remote production', 'Website / digital footprint', 'Fashion / runway', 'Something else'];
const BUDGETS = ['Under $5K', '$5K – $15K', '$15K – $50K', '$50K – $150K', '$150K+', 'Not sure yet'];
export const Contact: React.FC = () => {
  const [f, setF] = useState({ name: '', email: '', company: '', type: TYPES[0], budget: BUDGETS[5], when: '', idea: '' });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Name: ${f.name}\nEmail: ${f.email}\nCompany / project: ${f.company}\nWhat we're making: ${f.type}\nBudget: ${f.budget}\nTimeline: ${f.when}\n\nThe idea:\n${f.idea}`;
    window.location.href = `mailto:${CO.email}?subject=${encodeURIComponent(`New production: ${f.type}${f.company ? ` · ${f.company}` : ''}`)}&body=${encodeURIComponent(body)}`;
  };
  const field = 'w-full bg-transparent border-b border-white/15 focus:border-gold outline-none py-3 text-ivory placeholder:text-ivory/30 transition-colors';
  const label = 'font-mono text-[10px] tracking-[0.25em] uppercase text-ivory/45';
  return (
    <section id="contact" className="relative py-28 md:py-36 border-t border-white/5 overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-gold/10 blur-[140px] pointer-events-none" />
      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10 grid lg:grid-cols-[1fr_1.15fr] gap-14 items-start">
        <div>
          <Head kicker="Start a production" title={<>Bring us the idea. <span className="italic gold-text">We'll bring it to life.</span></>}
            text="Tell us what you're making and what you have to spend. We'll come back with a plan, a crew and a date." />
          <Reveal delay={0.15}>
            <a href={`mailto:${CO.email}`} className="mt-9 inline-flex items-center gap-3 font-serif text-2xl md:text-3xl text-ivory hover:text-gold-soft transition-colors break-all"><Mail className="w-6 h-6 text-gold shrink-0" />{CO.email}</a>
            <div className="mt-3 font-mono text-[11px] tracking-[0.25em] uppercase text-ivory/40">{CO.city} · Remote productions worldwide</div>
          </Reveal>
          <Reveal delay={0.2}><Bot className="mt-6 h-[320px] md:h-[380px] w-full max-w-md" /></Reveal>
        </div>
        <Reveal delay={0.1}>
          <form onSubmit={send} className="rounded-2xl border border-white/10 bg-coal/70 backdrop-blur p-7 md:p-10 grid sm:grid-cols-2 gap-x-8 gap-y-7">
            <label className="block"><span className={label}>Your name</span><input required value={f.name} onChange={set('name')} className={field} placeholder="Full name" /></label>
            <label className="block"><span className={label}>Email</span><input required type="email" value={f.email} onChange={set('email')} className={field} placeholder="you@company.com" /></label>
            <label className="block sm:col-span-2"><span className={label}>Company or project</span><input value={f.company} onChange={set('company')} className={field} placeholder="Who it's for" /></label>
            <label className="block"><span className={label}>What we're making</span>
              <select value={f.type} onChange={set('type')} className={`${field} [&>option]:bg-coal`}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select></label>
            <label className="block"><span className={label}>Budget</span>
              <select value={f.budget} onChange={set('budget')} className={`${field} [&>option]:bg-coal`}>{BUDGETS.map((t) => <option key={t}>{t}</option>)}</select></label>
            <label className="block sm:col-span-2"><span className={label}>Timeline</span><input value={f.when} onChange={set('when')} className={field} placeholder="When should it go live?" /></label>
            <label className="block sm:col-span-2"><span className={label}>The idea</span><textarea required rows={4} value={f.idea} onChange={set('idea')} className={`${field} resize-none`} placeholder="Tell us the vision" /></label>
            <button type="submit" className="sm:col-span-2 mt-2 inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-ivory text-ink font-semibold hover:bg-gold-soft transition-colors">Send to Intrepid Media Giant <ArrowRight className="w-4 h-4" /></button>
            <p className="sm:col-span-2 -mt-3 text-center text-xs text-ivory/40">Opens your email app with everything filled in, addressed to {CO.email}</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

export const Footer: React.FC = () => (
  <footer className="border-t border-white/5 py-12">
    <div className="mx-auto max-w-[1400px] px-5 md:px-10 flex flex-col md:flex-row items-center justify-between gap-5 text-sm text-ivory/45">
      <div className="font-serif text-2xl text-ivory/80">Intrepid Media Giant</div>
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
        <a href={`mailto:${CO.email}`} className="hover:text-ivory">{CO.email}</a>
        <a href={CO.sharegrid} target="_blank" rel="noopener" className="hover:text-ivory">Gear rentals</a>
        <a href={CO.founderSite} target="_blank" rel="noopener" className="hover:text-ivory">Founded by Bernard Mathis Jr.</a>
      </div>
      <div>© {new Date().getFullYear()} {CO.legal} · {CO.city}</div>
    </div>
  </footer>
);
