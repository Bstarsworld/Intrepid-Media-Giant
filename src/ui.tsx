import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import type { Video } from './data';

const EASE = [0.16, 1, 0.3, 1] as const;

export const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string; y?: number }> = ({ children, delay = 0, className = '', y = 24 }) => (
  <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.9, delay, ease: EASE }}>{children}</motion.div>
);

export const Kicker: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`flex items-center gap-3 font-mono text-[11px] tracking-[0.32em] uppercase text-gold ${className}`}>
    <span className="h-px w-8 bg-gold/60" />{children}
  </div>
);

// a section heading: small gold kicker, a big serif line, optional text
export const Head: React.FC<{ kicker: string; title: React.ReactNode; text?: React.ReactNode; center?: boolean; className?: string }> = ({ kicker, title, text, center, className = '' }) => (
  <div className={`${center ? 'text-center mx-auto flex flex-col items-center' : ''} max-w-3xl ${className}`}>
    <Reveal><Kicker>{kicker}</Kicker></Reveal>
    <Reveal delay={0.06}><h2 className="mt-5 font-serif text-[2.7rem] leading-[1.02] sm:text-6xl md:text-7xl text-ivory">{title}</h2></Reveal>
    {text && <Reveal delay={0.12}><p className="mt-6 text-lg leading-relaxed text-ivory/60">{text}</p></Reveal>}
  </div>
);

// a muted silent loop that only plays while on screen
export const Loop: React.FC<{ src: string; poster?: string; className?: string }> = ({ src, poster, className = '' }) => {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.15 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" className={className} />;
};

// YouTube in a full-screen player (privacy-enhanced embed)
export const Player: React.FC<{ video: Video | null; onClose: () => void }> = ({ video, onClose }) => {
  useEffect(() => {
    if (!video) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [video, onClose]);
  return (
    <AnimatePresence>
      {video && (
        <motion.div className="fixed inset-0 z-[70] bg-black/92 backdrop-blur-sm grid place-items-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div className="relative w-full max-w-6xl" initial={{ scale: 0.96 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-3">
              <div><div className="font-mono text-[11px] tracking-[0.3em] uppercase text-gold">{video.label}</div><div className="font-serif text-2xl text-ivory">{video.title}</div></div>
              <button onClick={onClose} className="w-11 h-11 rounded-full border border-white/15 grid place-items-center text-ivory/80 hover:bg-white/10" aria-label="Close"><X className="w-5 h-5" /></button>
            </div>
            <div className="aspect-video w-full bg-black rounded-lg overflow-hidden ring-1 ring-white/10">
              <iframe className="w-full h-full" src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`} title={video.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Intrepid Bot: the company's mascot and logo, in real 3D (Google's model-viewer, loaded only when it comes into view)
const MV = 'https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js';
let mvLoading: Promise<void> | null = null;
const loadMV = () => mvLoading || (mvLoading = new Promise<void>((res) => {
  if (customElements.get('model-viewer')) return res();
  const s = document.createElement('script'); s.type = 'module'; s.src = MV; s.onload = () => res(); s.onerror = () => res();
  document.head.appendChild(s);
}));
export const Bot: React.FC<{ className?: string }> = ({ className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { loadMV().then(() => setOn(true)); io.disconnect(); } }, { rootMargin: '300px' });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className}>
      {on ? React.createElement('model-viewer', {
        src: '/models/intrepid-bot.glb', poster: '/models/intrepid-bot.jpg', alt: 'Intrepid Bot, the Intrepid Media Giant mascot',
        'auto-rotate': '', 'rotation-per-second': '18deg', 'camera-controls': '', 'disable-zoom': '', 'interaction-prompt': 'none',
        'shadow-intensity': '1', exposure: '1.05', 'environment-image': 'neutral', style: { width: '100%', height: '100%', background: 'transparent' },
      }) : <img src="/models/intrepid-bot.jpg" alt="Intrepid Bot" className="w-full h-full object-contain" />}
    </div>
  );
};
