'use client';

import { useEffect, useRef, useState } from 'react';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';
import { useI18n } from '@/lib/i18n';
import { METRICS, VIEW_SOURCES, AUDIENCE_SPLIT } from '@/lib/data';
import { cn } from '@/lib/utils';
import { DotCircle, SparkDivider, Sparkle } from '@/components/ornaments';

/** true cuando el elemento entra en pantalla (una sola vez) */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

/** cuenta de 0 al valor, con desaceleración; sin animación si el usuario lo pide */
function useCountUp(target: number, run: boolean, ms = 1600) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(target); return; }
    let raf = 0; const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - t0) / ms, 1);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target, ms]);
  return n;
}

function Ring({ pct, run }: { pct: number; run: boolean }) {
  const r = 52, c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full -rotate-90" aria-hidden>
      <circle cx="60" cy="60" r={r} fill="none" stroke="hsl(var(--accent) / .12)" strokeWidth="6" />
      <circle cx="60" cy="60" r={r} fill="none" stroke="hsl(var(--accent))" strokeWidth="6" strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={run ? c * (1 - pct / 100) : c}
        style={{ transition: 'stroke-dashoffset 1.6s cubic-bezier(.22,1,.36,1)' }} />
    </svg>
  );
}

function MetricCard({ m, i }: { m: (typeof METRICS)[number]; i: number }) {
  const { l } = useI18n();
  const [ref, seen] = useInView<HTMLLIElement>();
  const n = useCountUp(m.value, seen);
  return (
    <li ref={ref} tabIndex={0}
      className="group relative border border-white/10 bg-card/60 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-champagne/50 hover:bg-card focus-visible:-translate-y-1.5 focus-visible:border-champagne/50"
      style={{ transitionDelay: seen ? '0s' : `${i * 0.08}s` }}>
      {m.ring ? (
        <div className="relative w-28 h-28 mb-4">
          <Ring pct={m.value} run={seen} />
          <p className="absolute inset-0 flex items-center justify-center font-display text-4xl text-champagne tabular-nums">{n}{m.suffix}</p>
        </div>
      ) : (
        <p className="font-display text-6xl sm:text-7xl text-champagne leading-none tabular-nums mb-4 transition-transform duration-300 group-hover:scale-105 origin-left">{n}{m.suffix}</p>
      )}
      <p className="text-foreground/70 text-sm leading-snug">{l(m.label)}</p>
      <span aria-hidden className="absolute left-6 right-6 bottom-0 h-0.5 bg-champagne scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 origin-left transition-transform duration-500" />
    </li>
  );
}

function SourcesBar() {
  const { t, l } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);
  const total = VIEW_SOURCES.reduce((a, s) => a + s.value, 0);
  const shades = ['bg-champagne', 'bg-wine-light', 'bg-foreground/40'];
  const cur = hover !== null ? VIEW_SOURCES[hover] : null;

  return (
    <div ref={ref} className="border border-white/10 bg-card/60 p-6">
      <h3 className="text-lg text-champagne">{t('metrics.sources')}</h3>
      <div className="mt-5 flex h-4 rounded-full overflow-hidden bg-white/5" role="list">
        {VIEW_SOURCES.map((s, i) => (
          <button key={i} role="listitem" aria-label={`${l(s.label)}: ${s.value}`}
            onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}
            className={cn('h-full transition-all duration-[1400ms] ease-out hover:brightness-125 focus-visible:brightness-125', shades[i], hover !== null && hover !== i && 'opacity-40')}
            style={{ width: seen ? `${(s.value / total) * 100}%` : '0%', transitionDelay: `${i * 0.15}s` }} />
        ))}
      </div>
      <p className="mt-4 min-h-[3rem] text-sm text-foreground/70" aria-live="polite">
        {cur ? <><span className="font-display text-2xl text-champagne tabular-nums">{cur.value}</span> {t('metrics.views')} · {l(cur.label)} ({Math.round((cur.value / total) * 100)}%)</>
             : <span className="text-foreground/40">{VIEW_SOURCES.map((s) => `${l(s.label)} ${s.value}`).join(' · ')}</span>}
      </p>
    </div>
  );
}

function AudienceBar() {
  const { t } = useI18n();
  const [ref, seen] = useInView<HTMLDivElement>();
  const n = useCountUp(Math.round(AUDIENCE_SPLIT.nonFollowers * 10), seen) / 10;
  return (
    <div ref={ref} className="border border-white/10 bg-card/60 p-6">
      <h3 className="text-lg text-champagne">{t('metrics.audience')}</h3>
      <div className="mt-5 flex h-4 rounded-full overflow-hidden bg-white/5">
        <div className="h-full bg-wine-light transition-[width] duration-[1600ms] ease-out" style={{ width: seen ? `${AUDIENCE_SPLIT.followers}%` : '0%' }} />
        <div className="h-full bg-champagne transition-[width] duration-[1600ms] ease-out" style={{ width: seen ? `${AUDIENCE_SPLIT.nonFollowers}%` : '0%' }} />
      </div>
      <div className="mt-4 flex justify-between text-sm">
        <span className="text-foreground/70"><span className="inline-block w-2.5 h-2.5 rounded-full bg-wine-light mr-2" />{t('metrics.followers')} {AUDIENCE_SPLIT.followers}%</span>
        <span className="text-champagne tabular-nums"><span className="inline-block w-2.5 h-2.5 rounded-full bg-champagne mr-2" />{t('metrics.nonfollowers')} {n.toFixed(1)}%</span>
      </div>
    </div>
  );
}

export default function MetricsSection() {
  const { t } = useI18n();
  const ref = useScrollReveal();
  return (
    <section id="metrics" ref={ref} className="relative py-24 px-6">
      <SparkDivider className="absolute top-0 left-1/2 -translate-x-1/2 max-w-md" />
      <div className="max-w-6xl mx-auto">
        <DotCircle className="absolute right-6 top-20 w-24 hidden md:block" />
        <div className="reveal">
          <h2 className="text-4xl sm:text-5xl text-champagne">{t('metrics.title')} <Sparkle className="w-5 h-5 align-top" twinkle /></h2>
          <p className="mt-4 text-foreground/65 text-lg">{t('metrics.lead')}</p>
        </div>
        <ul className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {METRICS.map((m, i) => <MetricCard key={i} m={m} i={i} />)}
        </ul>
        <div className="mt-4 grid md:grid-cols-2 gap-4">
          <SourcesBar />
          <AudienceBar />
        </div>
        <p className="reveal mt-8 text-sm text-foreground/45">{t('metrics.note')}</p>
      </div>
    </section>
  );
}
