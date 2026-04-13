'use client';

import { useState, useEffect, useRef } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { useScrollProgress } from '@/hooks/use-parallax';
import { useI18n, Lang } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const navItems = [
  { id: 'home', href: '#home', key: 'nav.home' },
  { id: 'smm', href: '#about', key: 'nav.smm' },
  { id: 'content', href: '#projects', key: 'nav.content' },
  { id: 'branding', href: '#videos', key: 'nav.branding' },
  { id: 'cm', href: '#results', key: 'nav.cm' },
  { id: 'metrics', href: '#results', key: 'nav.metrics' },
  { id: 'contact', href: '#contact', key: 'nav.contact' },
];

const sectionIds = ['home', 'about', 'projects', 'videos', 'results', 'contact'];

const langs: Lang[] = ['es', 'en', 'it'];
const langLabels: Record<Lang, string> = { es: 'ES', en: 'EN', it: 'IT' };

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress();
  const { lang, setLang, t } = useI18n();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-80px 0px 0px 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMobileOpen(false);
    }
  };

  const getActiveForItem = (item: typeof navItems[0]) => {
    if (item.id === 'home') return activeSection === 'home';
    if (item.id === 'smm') return activeSection === 'about';
    if (item.id === 'content') return activeSection === 'projects';
    if (item.id === 'branding') return activeSection === 'videos';
    if (item.id === 'cm' || item.id === 'metrics') return activeSection === 'results';
    if (item.id === 'contact') return activeSection === 'contact';
    return false;
  };

  return (
    <>
      <div
        className="fixed top-0 left-0 h-[2px] z-[60] bg-gradient-to-r from-violet to-violet-light"
        style={{ width: `${progress * 100}%` }}
      />

      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-background/80 backdrop-blur-xl border-b border-white/5'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex items-center justify-between h-10">
            <div className="hidden lg:flex items-center gap-0.5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.href)}
                  className={cn(
                    'px-2.5 py-2 text-[13px] font-body tracking-wide transition-all duration-300 relative whitespace-nowrap',
                    getActiveForItem(item)
                      ? 'text-violet'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {t(item.key)}
                  {getActiveForItem(item) && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-violet" />
                  )}
                </button>
              ))}

              <div ref={langRef} className="relative ml-1">
                <button
                  onClick={() => setLangMenuOpen(!langMenuOpen)}
                  className={cn(
                    'px-2.5 py-2 text-[13px] font-body tracking-wide transition-all duration-300 relative whitespace-nowrap flex items-center gap-1.5',
                    langMenuOpen
                      ? 'text-violet'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  <Globe className="w-3.5 h-3.5" />
                  {t('nav.languages')}
                </button>

                {langMenuOpen && (
                  <div className="absolute top-full left-0 mt-2 rounded-lg border border-white/10 bg-background/95 backdrop-blur-xl p-1.5 min-w-[80px]">
                    {langs.map((l) => (
                      <button
                        key={l}
                        onClick={() => {
                          setLang(l);
                          setLangMenuOpen(false);
                        }}
                        className={cn(
                          'block w-full text-left px-3 py-1.5 text-xs font-mono rounded-md transition-colors duration-200',
                          lang === l
                            ? 'text-violet bg-violet/10'
                            : 'text-muted-foreground hover:text-foreground hover:bg-white/5'
                        )}
                      >
                        {langLabels[l]}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-foreground p-2"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col items-center justify-center h-full gap-5">
            {navItems.map((item, i) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.href)}
                className={cn(
                  'text-2xl font-display transition-all duration-300',
                  getActiveForItem(item)
                    ? 'text-violet violet-glow-text'
                    : 'text-muted-foreground hover:text-foreground'
                )}
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                {t(item.key)}
              </button>
            ))}

            <div className="flex items-center gap-3 mt-4 px-3 py-2 rounded-full border border-white/10">
              {langs.map((l, i) => (
                <span key={l} className="flex items-center">
                  {i > 0 && <span className="text-[10px] text-muted-foreground/30 mx-1">/</span>}
                  <button
                    onClick={() => setLang(l)}
                    className={cn(
                      'text-sm font-mono px-1 transition-colors duration-200',
                      lang === l ? 'text-violet' : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    {langLabels[l]}
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
