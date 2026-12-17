'use client';

import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import SocialLinks from '@/components/social-links';
import { Sparkle, Orbit, CornerLines, PillLines } from '@/components/ornaments';

export default function HeroSection() {
  const { t } = useI18n();
  const go = (id: string) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative min-h-screen overflow-hidden flex flex-col">
      <div aria-hidden className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(60% 55% at 50% 58%, hsl(344 68% 22% / .75) 0%, transparent 70%)' }} />

      {/* etiquetas superiores */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-6 lg:px-12 pt-24 lg:pt-28 flex justify-between gap-6 text-xs sm:text-sm lg:text-base tracking-[0.18em] text-foreground/55">
        <span className="max-w-[10rem] sm:max-w-none">{t('hero.labelL')}</span>
        <span className="text-right">{t('hero.labelR')}</span>
      </div>

      {/* título gigante detrás de la foto */}
      <div aria-hidden className="absolute inset-x-0 top-[20%] lg:top-[17%] flex justify-center pointer-events-none select-none">
        <span className="font-title font-bold leading-none text-[16vw] lg:text-[17vw] tracking-tight text-transparent bg-clip-text hero-in"
          style={{ backgroundImage: 'linear-gradient(180deg, hsl(38 48% 82%) 0%, hsl(38 40% 70% / .55) 60%, hsl(38 40% 60% / .05) 100%)' }}>
          BRIGITTE
        </span>
      </div>

      {/* órbita fina alrededor de la foto */}
      <Orbit className="absolute z-[5] left-1/2 -translate-x-1/2 top-[34%] w-[120vw] max-w-[1100px] hidden sm:block" />
      <CornerLines className="absolute z-[5] left-4 top-36 w-16 lg:w-24 hidden md:block" />
      <Sparkle className="absolute z-[5] right-[14%] top-[30%] w-4 h-4" twinkle />

      <div className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 lg:px-12 grid lg:grid-cols-[1fr_auto_1fr] items-end">
        <div className="order-2 lg:order-1 pb-16 lg:pb-24 lg:max-w-xs text-center lg:text-left mx-auto lg:mx-0">
          <p className="font-display text-2xl leading-snug text-champagne whitespace-pre-line">{t('hero.statement')}</p>
          <div className="relative mt-7 inline-flex items-center gap-2 px-6 h-12 text-sm text-foreground/85">
            <PillLines className="absolute inset-0 w-full h-full" />
            <span className="relative">{t('hero.avail')}</span><Sparkle className="relative w-3.5 h-3.5" twinkle />
          </div>
          <div className="mt-6 flex flex-wrap gap-3 justify-center lg:justify-start">
            <button onClick={() => go('#contact')} className="h-12 px-7 rounded-full bg-champagne text-background text-sm font-medium hover:bg-champagne-soft transition-colors">{t('hero.contact')}</button>
            <button onClick={() => go('#about')} className="h-12 px-7 rounded-full border border-champagne/50 text-champagne text-sm hover:bg-champagne/10 transition-colors">{t('hero.about')}</button>
          </div>
        </div>

        <div className="order-1 lg:order-2 relative flex justify-center self-end mt-24 lg:mt-0">
          <div className="relative w-[92vw] max-w-[540px] lg:w-[min(42vw,610px)] hero-in" style={{ animationDelay: '.15s' }}>
            <Image src="/brigitte-cutout-5.webp" alt="Brigitte Escorihuela, Social Media Manager" width={1000} height={1122} priority className="w-full h-auto" />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-background to-transparent" />
          </div>
        </div>

        <div className="order-3 pb-16 lg:pb-24 lg:justify-self-end text-center lg:text-right lg:max-w-[16rem]">
          <p className="text-foreground/70 text-sm leading-relaxed">{t('hero.short')}</p>
          <p className="mt-6 mb-3 text-[11px] tracking-[0.18em] text-foreground/45">{t('hero.social')}</p>
          <SocialLinks className="justify-center lg:justify-end" />
        </div>
      </div>

      <button onClick={() => go('#about')} aria-label="Scroll" className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 p-2 text-champagne/60 hover:text-champagne">
        <ChevronDown className="w-6 h-6 animate-bounce" />
      </button>
    </section>
  );
}
