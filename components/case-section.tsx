'use client';

import { useState } from 'react';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';
import { useI18n } from '@/lib/i18n';
import { CASES, Case } from '@/lib/data';
import Lightbox from '@/components/lightbox';
import CoverSlider from '@/components/cover-slider';
import LogoCarousel from '@/components/logo-carousel';
import { Sparkle, SectionRule, ArchFrame, Orbit, LineSparks, SparkDivider } from '@/components/ornaments';

type Deco = 'arch' | 'orbit' | 'lines';

export default function CaseSection({ id, section, titleKey, leadKey, showLogos, deco = 'lines' }: {
  id: string; section: Case['section']; titleKey: string; leadKey: string; showLogos?: boolean; deco?: Deco;
}) {
  const { t, l } = useI18n();
  const ref = useScrollReveal();
  const [open, setOpen] = useState<Case | null>(null);
  const items = CASES.filter((c) => c.section === section);

  return (
    <section id={id} ref={ref} className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto relative">
        {/* decoración de la cabecera */}
        {deco === 'arch' && <ArchFrame className="absolute right-0 -top-6 w-32 sm:w-44 hidden sm:block" />}
        {deco === 'orbit' && <Orbit className="absolute right-0 -top-4 w-72 hidden md:block" />}
        {deco === 'lines' && <LineSparks className="absolute right-0 top-2 w-56 hidden md:block" />}

        <div className="reveal max-w-2xl">
          <h2 className="text-4xl sm:text-5xl text-champagne">{t(titleKey)}</h2>
          <p className="mt-4 text-foreground/65 text-lg">{t(leadKey)}</p>
        </div>

        {showLogos && <LogoCarousel />}

        <div className="reveal mt-14 flex items-center gap-4">
          <span className="text-sm tracking-[0.14em] text-foreground/70 whitespace-nowrap">{t('case.selected')}</span>
          <SectionRule className="flex-1" />
        </div>

        <ul className={`mt-6 grid border ${items.length >= 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : items.length === 2 ? 'sm:grid-cols-2' : ''} border border-white/10 divide-y sm:divide-y-0 sm:divide-x divide-white/10 [&>li]:border-white/10`}>
          {items.map((c, i) => (
            <li key={c.id} className="reveal" style={{ transitionDelay: `${i * 0.08}s` }}>
              <button onClick={() => setOpen(c)} aria-label={`${t('case.view')}: ${c.name}`} className="group w-full h-full text-left p-5 hover:bg-card/70 focus-visible:bg-card/70 transition-colors">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-champagne/80 text-lg tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="text-lg text-foreground leading-tight">{c.name}</h3>
                </div>
                <p className="mt-1 ml-9 text-xs text-foreground/50 line-clamp-1">{l(c.title)}{c.instagram ? ` · @${c.instagram}` : ''}</p>
                <div className="mt-4 aspect-[4/5] overflow-hidden bg-black/30 border border-white/10">
                  {c.autoplay && c.images.length > 1 ? (
                    <CoverSlider images={c.images} />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={c.cover} alt="" loading="lazy" className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]" />
                  )}
                </div>
                {c.tags && (
                  <ul className="mt-4 grid grid-cols-3 gap-1.5">
                    {c.tags.slice(0, 3).map((tg, k) => (
                      <li key={k} className="text-[11px] tracking-wide text-center text-foreground/70 border border-white/15 py-1.5 px-1 truncate group-hover:border-champagne/40 transition-colors">{l(tg)}</li>
                    ))}
                  </ul>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <SparkDivider className="absolute bottom-0 left-1/2 -translate-x-1/2 max-w-md" />
      {open && <Lightbox item={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
