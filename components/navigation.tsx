'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Menu, X, Globe } from 'lucide-react';
import { useI18n, LANGS, Lang } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const ITEMS = [
  { href: '#home', key: 'nav.home' },
  { href: '#about', key: 'nav.about' },
  { href: '#content', key: 'nav.content' },
  { href: '#videos', key: 'nav.videos' },
  { href: '#branding', key: 'nav.branding' },
  { href: '#cm', key: 'nav.cm' },
  { href: '#metrics', key: 'nav.metrics' },
  { href: '#contact', key: 'nav.contact' },
];

export default function Navigation() {
  const { lang, setLang, t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { threshold: 0.35 }
    );
    ITEMS.forEach((i) => { const el = document.querySelector(i.href); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const go = (href: string) => { document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }); setOpen(false); };

  const LangPicker = ({ className }: { className?: string }) => (
    <div className={cn('flex items-center gap-1', className)} role="group" aria-label={t('nav.languages')}>
      <Globe className="w-4 h-4 text-champagne/70 mr-1" aria-hidden />
      {LANGS.map((l: Lang) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={cn('px-2.5 h-9 min-w-[40px] rounded-full text-xs tracking-wider transition-colors',
            lang === l ? 'bg-champagne text-background' : 'text-champagne/80 hover:text-champagne')}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );

  return (
    <>
      <nav className={cn('fixed top-0 inset-x-0 z-50 transition-all duration-500', scrolled ? 'bg-background/85 backdrop-blur-xl border-b border-white/5' : 'bg-transparent')}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-6">
          <button onClick={() => go('#home')} aria-label="Brigitte Escorihuela" className="shrink-0">
            <Image src="/milogo.png" alt="Brigitte" width={144} height={57} className="brightness-0 invert h-11 sm:h-12 lg:h-14 w-auto" />
          </button>

          <div className="hidden lg:flex items-center gap-1">
            {ITEMS.map((i) => (
              <button
                key={i.href}
                onClick={() => go(i.href)}
                className={cn('px-3 h-10 text-[13px] tracking-wide whitespace-nowrap transition-colors',
                  active === i.href.slice(1) ? 'text-champagne' : 'text-foreground/60 hover:text-foreground')}
              >
                {t(i.key)}
              </button>
            ))}
            <LangPicker className="ml-3 pl-3 border-l border-white/10" />
          </div>

          <button onClick={() => setOpen((v) => !v)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} className="lg:hidden p-2 text-champagne">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-0 z-40 bg-background/97 backdrop-blur-xl lg:hidden flex flex-col items-center justify-center gap-4">
          {ITEMS.map((i) => (
            <button key={i.href} onClick={() => go(i.href)} className="font-display text-2xl text-foreground/80 hover:text-champagne py-1">
              {t(i.key)}
            </button>
          ))}
          <LangPicker className="mt-6" />
        </div>
      )}
    </>
  );
}
