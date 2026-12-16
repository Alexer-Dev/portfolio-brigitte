'use client';

import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { LOGOS } from '@/lib/data';
import { Sparkle } from '@/components/ornaments';

type Logo = (typeof LOGOS)[number];

function Tile({ logo, onOpen, dup }: { logo: Logo; onOpen: () => void; dup?: boolean }) {
  const { t } = useI18n();
  return (
    <button
      onClick={onOpen}
      tabIndex={dup ? -1 : 0}
      aria-hidden={dup || undefined}
      aria-label={`${t('logos.open')}: ${logo.name}`}
      className="group relative shrink-0 w-44 h-44 sm:w-52 sm:h-52 bg-champagne-soft flex flex-col items-center justify-center p-5 border border-white/10 transition-transform duration-500 hover:-translate-y-2 focus-visible:-translate-y-2"
    >
      <Sparkle className="absolute top-3 right-3 w-3 h-3 !text-wine opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity" />
      {/* blanco y negro; multiply funde el blanco del logo con el champagne del fondo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo.src} alt={dup ? '' : logo.name} loading="lazy" draggable={false}
        className="max-h-[70%] w-auto object-contain grayscale contrast-125 mix-blend-multiply transition-[filter] duration-500 group-hover:contrast-150" />
      <span className="mt-3 text-[11px] text-neutral-600 text-center leading-tight">{logo.name}</span>
    </button>
  );
}

function Row({ logos, rev, onOpen }: { logos: Logo[]; rev?: boolean; onOpen: (l: Logo) => void }) {
  // cada mitad repite los logos hasta cubrir pantallas anchas; la animación recorre exactamente una mitad
  const REPEAT = 3;
  const half = (copy: number) =>
    Array.from({ length: REPEAT }, (_, r) =>
      logos.map((l) => <Tile key={`${copy}-${r}-${l.name}`} logo={l} dup={copy > 0 || r > 0} onOpen={() => onOpen(l)} />)
    );
  return (
    <div className="marquee overflow-hidden" style={{ maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)', WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)' }}>
      <div className={`marquee-track ${rev ? 'rev' : ''}`}>
        {half(0)}
        <div className="marquee-dup contents">{half(1)}</div>
      </div>
    </div>
  );
}

function LogoModal({ index, onClose, onIndex }: { index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const { t } = useI18n();
  const n = LOGOS.length;
  const logo = LOGOS[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onIndex((index + 1) % n);
      if (e.key === 'ArrowLeft') onIndex((index - 1 + n) % n);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [index, n, onClose, onIndex]);

  return (
    <div className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={logo.name} onClick={onClose}>
      <div className="relative w-full max-w-xl bg-white rounded-sm overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} aria-label={t('case.close')} className="absolute top-3 right-3 z-10 w-11 h-11 rounded-full bg-background text-champagne flex items-center justify-center shadow-lg"><X className="w-5 h-5" /></button>
        <div className="aspect-square flex items-center justify-center p-10 sm:p-14">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo.src} alt={logo.name} className="max-w-full max-h-full object-contain animate-[heroIn_.5s_ease-out]" key={logo.src} />
        </div>
        <div className="flex items-center justify-between gap-3 bg-background px-4 py-3">
          <button onClick={() => onIndex((index - 1 + n) % n)} aria-label={t('case.prev')} className="w-11 h-11 rounded-full border border-champagne/40 text-champagne flex items-center justify-center hover:bg-champagne/10"><ChevronLeft className="w-5 h-5" /></button>
          <p className="text-center text-champagne font-display text-lg leading-tight">{logo.name}<span className="block text-xs text-foreground/50 font-body">{index + 1} / {n}</span></p>
          <button onClick={() => onIndex((index + 1) % n)} aria-label={t('case.next')} className="w-11 h-11 rounded-full border border-champagne/40 text-champagne flex items-center justify-center hover:bg-champagne/10"><ChevronRight className="w-5 h-5" /></button>
        </div>
      </div>
    </div>
  );
}

export default function LogoCarousel() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(null);
  const half = Math.ceil(LOGOS.length / 2);
  const a = LOGOS.slice(0, half), b = LOGOS.slice(half);
  const idx = (l: Logo) => LOGOS.indexOf(l);

  return (
    <div className="reveal mt-12">
      <div className="space-y-4 -mx-6">
        <Row logos={a} onOpen={(l) => setOpen(idx(l))} />
        <Row logos={b} rev onOpen={(l) => setOpen(idx(l))} />
      </div>
      <p className="mt-5 text-sm text-foreground/50 flex items-center gap-2"><Sparkle className="w-3 h-3" /> {t('logos.hint')}</p>
      {open !== null && <LogoModal index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
    </div>
  );
}
