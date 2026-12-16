'use client';

import { useRef, useState, KeyboardEvent } from 'react';
import { Play } from 'lucide-react';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';
import { useI18n } from '@/lib/i18n';
import { VIDEO_CATS, VIDEOS, VIDEO_PROFILES, VideoItem } from '@/lib/data';
import { SocialIcon } from '@/components/social-icons';
import { Sparkle, SectionRule } from '@/components/ornaments';
import { cn } from '@/lib/utils';

const PLATFORM_NAME: Record<VideoItem['platform'], string> = { tiktok: 'TikTok', instagram: 'Instagram', youtube: 'YouTube' };

const EXTS = ['jpg', 'png', 'webp'];

function VideoCard({ v, i }: { v?: VideoItem; i: number }) {
  const { t, l } = useI18n();
  const [ext, setExt] = useState(0);
  const src = v ? (v.thumb ?? (ext < EXTS.length ? `/videos/${v.id}.${EXTS[ext]}` : '')) : '';
  const title = v?.title ? l(v.title) : v ? `${PLATFORM_NAME[v.platform]}` : t('videos.soon');
  const live = !!v?.url;

  const body = (
    <>
      <div className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-white/10 bg-card transition-colors duration-300 group-hover:border-champagne/50">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt="" loading="lazy" onError={() => setExt((n) => n + 1)} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-card to-background flex items-center justify-center">
            <Sparkle className="w-10 opacity-30" twinkle />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
        {v && (
          <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-black/45 backdrop-blur px-2 py-1 text-[10px] tracking-wide text-champagne">
            <SocialIcon id={v.platform} className="w-3 h-3" />
            {PLATFORM_NAME[v.platform]}
          </span>
        )}
        {live && (
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="w-12 h-12 rounded-full bg-champagne/90 text-background flex items-center justify-center shadow-lg opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 scale-90 group-hover:scale-100 transition-all duration-300">
              <Play className="w-5 h-5 ml-0.5" fill="currentColor" />
            </span>
          </span>
        )}
        {!live && (
          <span className="absolute bottom-3 inset-x-0 text-center text-[11px] tracking-[0.18em] uppercase text-foreground/50">{t('videos.soon')}</span>
        )}
      </div>
      <p className="mt-2.5 text-xs sm:text-[13px] text-center text-foreground/75 leading-snug line-clamp-2">{v?.title ? title : ''}</p>
    </>
  );

  const style = { animationDelay: `${i * 70}ms` };
  return live ? (
    <a href={v!.url} target="_blank" rel="noopener noreferrer" style={style} className="vid-in group block"
       aria-label={`${title} · ${t('videos.watch')} ${PLATFORM_NAME[v!.platform]}`}>{body}</a>
  ) : (
    <div style={style} className="vid-in group block" aria-hidden={!v}>{body}</div>
  );
}

export default function VideosSection() {
  const { t, l } = useI18n();
  const ref = useScrollReveal();
  const [active, setActive] = useState(VIDEO_CATS[0].id);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const list = VIDEOS.filter((v) => v.cat === active);
  const cards: (VideoItem | undefined)[] = list.length ? list : [undefined, undefined, undefined, undefined];
  const cat = VIDEO_CATS.find((c) => c.id === active)!;
  const profiles = VIDEO_PROFILES.filter((p) => p.href);

  const onKey = (e: KeyboardEvent, idx: number) => {
    const n = VIDEO_CATS.length;
    const next = ['ArrowDown', 'ArrowRight'].includes(e.key) ? (idx + 1) % n : ['ArrowUp', 'ArrowLeft'].includes(e.key) ? (idx - 1 + n) % n : -1;
    if (next < 0) return;
    e.preventDefault();
    setActive(VIDEO_CATS[next].id);
    tabs.current[next]?.focus();
  };

  return (
    <section id="videos" ref={ref} className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid gap-8 lg:gap-10 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)]">
          {/* IZQUIERDA: tipos de contenido */}
          <div className="reveal">
            <h2 className="text-4xl sm:text-5xl text-champagne leading-tight">{t('videos.heading')}</h2>
            <p className="mt-3 text-foreground/65">{t('videos.lead')}</p>

            <div role="tablist" aria-orientation="vertical" aria-label={t('videos.heading')}
                 className="mt-8 -mx-6 px-6 lg:mx-0 lg:px-0 flex lg:flex-col gap-2.5 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 [scrollbar-width:none]">
              {VIDEO_CATS.map((c, idx) => {
                const on = c.id === active;
                const n = VIDEOS.filter((v) => v.cat === c.id).length;
                return (
                  <button key={c.id} ref={(el) => { tabs.current[idx] = el; }} role="tab" id={`vtab-${c.id}`}
                    aria-selected={on} aria-controls="videos-panel" tabIndex={on ? 0 : -1}
                    onClick={() => setActive(c.id)} onKeyDown={(e) => onKey(e, idx)}
                    className={cn(
                      'group shrink-0 flex items-center gap-4 rounded-full border px-5 py-3 text-left transition-all duration-300',
                      on ? 'bg-champagne text-background border-champagne' : 'border-white/15 text-foreground/80 hover:border-champagne/50 hover:text-champagne'
                    )}>
                    <span className={cn('text-sm tabular-nums', on ? 'text-background/60' : 'text-champagne/70')}>{String(idx + 1).padStart(2, '0')}</span>
                    <span className="text-base tracking-wide whitespace-nowrap">{l(c.label)}</span>
                    <span className={cn('ml-auto hidden lg:block text-xs tabular-nums', on ? 'text-background/60' : 'text-foreground/40')}>{n ? String(n).padStart(2, '0') : '—'}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* DERECHA: videos de la categoría activa */}
          <div id="videos-panel" role="tabpanel" aria-labelledby={`vtab-${active}`}
               className="reveal relative rounded-3xl border border-white/12 bg-card/40 p-5 sm:p-7" style={{ transitionDelay: '.1s' }}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl sm:text-3xl tracking-[0.12em] uppercase text-foreground">
                  {t('videos.title1')} <span className="font-title font-bold text-champagne">{t('videos.title2')}</span>
                </h3>
                <p className="mt-1 text-sm text-foreground/55">{l(cat.label)}</p>
              </div>
              {profiles.length > 0 && (
                <div className="flex items-center gap-2 rounded-full border border-champagne/40 pl-4 pr-1.5 py-1.5 text-[11px] tracking-[0.16em] uppercase text-champagne/90">
                  <span>{t('videos.more')}</span>
                  {profiles.map((p) => (
                    <a key={p.id} href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`${p.label}`}
                       className="w-8 h-8 rounded-full border border-champagne/40 flex items-center justify-center hover:bg-champagne hover:text-background transition-colors">
                      <SocialIcon id={p.id} className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              )}
            </div>
            <SectionRule className="mt-5" />

            <div key={active} className="mt-6 grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-5">
              {cards.map((v, i) => <VideoCard key={v?.id ?? i} v={v} i={i} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
