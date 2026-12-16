'use client';

import { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Instagram } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import type { Case } from '@/lib/data';

export default function Lightbox({ item, onClose }: { item: Case; onClose: () => void }) {
  const { l, t } = useI18n();
  const [idx, setIdx] = useState(0);
  const [manual, setManual] = useState(false);
  const n = item.images.length;

  useEffect(() => {
    if (!item.autoplay || manual || n < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % n), 3500);
    return () => clearInterval(t);
  }, [item.autoplay, manual, n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') { setManual(true); setIdx((i) => (i + 1) % n); }
      if (e.key === 'ArrowLeft') { setManual(true); setIdx((i) => (i - 1 + n) % n); }
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [n, onClose]);

  return (
    <div className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={item.name} onClick={onClose}>
      <div className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl bg-card border border-white/10 grid md:grid-cols-[1.2fr_1fr]" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} aria-label={t('case.close')} className="absolute top-3 right-3 z-10 w-11 h-11 rounded-full bg-background/80 text-champagne flex items-center justify-center hover:bg-background">
          <X className="w-5 h-5" />
        </button>

        <div className="relative bg-black/40 flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.images[idx]} alt={`${item.name} ${idx + 1}`} className="w-full h-auto max-h-[92vh] object-contain" />
          {n > 1 && (
            <>
              <button onClick={() => { setManual(true); setIdx((i) => (i - 1 + n) % n); }} aria-label={t('case.prev')} className="absolute left-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-background/80 text-champagne flex items-center justify-center"><ChevronLeft className="w-5 h-5" /></button>
              <button onClick={() => { setManual(true); setIdx((i) => (i + 1) % n); }} aria-label={t('case.next')} className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-background/80 text-champagne flex items-center justify-center"><ChevronRight className="w-5 h-5" /></button>
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs px-3 py-1 rounded-full bg-background/80 text-champagne">{idx + 1} / {n}</span>
            </>
          )}
        </div>

        <div className="p-7 md:p-9 flex flex-col justify-center">
          <h3 className="text-2xl text-champagne">{item.name}</h3>
          {item.year && <p className="text-sm text-foreground/50 mt-1">{item.year}</p>}
          <p className="mt-5 font-display text-lg text-foreground">{l(item.title)}</p>
          <p className="mt-3 text-foreground/75 leading-relaxed">{l(item.desc)}</p>
          {item.instagram && (
            <a href={`https://www.instagram.com/${item.instagram}`} target="_blank" rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 self-start h-11 px-5 rounded-full bg-champagne text-background text-sm font-medium hover:bg-champagne-soft transition-colors">
              <Instagram className="w-4 h-4" /> {t('case.instagram')} · @{item.instagram}
            </a>
          )}
          {item.tags && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {item.tags.map((tg, i) => <li key={i} className="px-3 h-8 inline-flex items-center rounded-full border border-champagne/30 text-xs text-champagne">{l(tg)}</li>)}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
