'use client';

import { useScrollReveal } from '@/hooks/use-scroll-reveal';
import { useI18n } from '@/lib/i18n';
import { EDUCATION, LANGUAGES, TOOLS } from '@/lib/data';
import { CornerLines, Swirl, SparkDivider, Sparkle } from '@/components/ornaments';

const MONO: Record<string, string> = { Photoshop: 'Ps', Illustrator: 'Ai', CapCut: 'Cc', Canva: 'Ca' };

export default function AboutSection() {
  const { t, l } = useI18n();
  const ref = useScrollReveal();

  return (
    <section id="about" ref={ref} className="relative py-28 px-6">
      <SparkDivider className="absolute top-0 left-1/2 -translate-x-1/2 max-w-xl" />
      <div className="relative max-w-6xl mx-auto grid lg:grid-cols-[1.1fr_1fr] gap-16">
        <CornerLines className="absolute -top-10 -left-8 w-20 hidden lg:block" />
        <CornerLines className="absolute -bottom-10 -right-8 w-20 hidden lg:block rotate-180" />
        <div className="reveal">
          <h2 className="text-4xl sm:text-5xl text-champagne">{t('about.title')} <Sparkle className="w-5 h-5 align-top" twinkle /></h2>
          <p className="mt-8 text-lg leading-[1.8] text-foreground/80 max-w-prose">{t('about.bio')}</p>

          <h3 className="mt-12 text-xl text-champagne">{t('tools.title')}</h3>
          <ul className="mt-5 grid grid-cols-2 gap-3 max-w-md">
            {TOOLS.map((x) => (
              <li key={x} className="flex items-center gap-3 h-14 px-4 border border-white/10 bg-card/60 hover:border-champagne/40 transition-colors">
                <span aria-hidden className="w-8 h-8 flex items-center justify-center border border-champagne/50 text-champagne text-xs font-display">{MONO[x] ?? x[0]}</span>
                <span className="text-sm text-foreground/85">{x}</span>
              </li>
            ))}
          </ul>
          <Swirl className="mt-10 w-64 hidden lg:block" />
        </div>

        <div className="reveal space-y-12" style={{ transitionDelay: '.1s' }}>
          <div>
            <h3 className="text-xl text-champagne">{t('about.education')}</h3>
            <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
              {EDUCATION.map((e, i) => (
                <li key={i} className="py-4">
                  <p className="text-foreground">{l(e.title)}</p>
                  <p className="text-sm text-foreground/55 mt-0.5">{e.place}{e.years ? ` · ${e.years}` : ''}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl text-champagne">{t('about.languages')}</h3>
            <ul className="mt-5 space-y-4">
              {LANGUAGES.map((x, i) => (
                <li key={i}>
                  <span className="text-sm">{l(x.name)}</span>
                  <div className="mt-2 h-px bg-white/15 relative" role="img" aria-label={`${l(x.name)} ${x.level}%`}>
                    <div className="absolute inset-y-[-1px] left-0 h-[3px] bg-champagne" style={{ width: `${x.level}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
