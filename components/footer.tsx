'use client';

import { Cat, Heart, ArrowUp, Facebook, Instagram, Linkedin, Twitter, Mail } from 'lucide-react';
import { BehanceIcon, WhatsAppIcon } from '@/components/social-icons';
import { useI18n } from '@/lib/i18n';

const navKeys = [
  { href: '#home', key: 'nav.home' },
  { href: '#about', key: 'nav.smm' },
  { href: '#projects', key: 'nav.content' },
  { href: '#videos', key: 'nav.branding' },
  { href: '#results', key: 'nav.cm' },
  { href: '#contact', key: 'nav.contact' },
];

const footerSocials = [
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { Component: BehanceIcon, label: 'Behance', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Twitter, label: 'X', href: '#' },
  { Component: WhatsAppIcon, label: 'WhatsApp', href: '#' },
  { icon: Mail, label: 'Email', href: 'mailto:hello@studio.com' },
];

export default function Footer() {
  const { t } = useI18n();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/5">
      <div className="scanline absolute inset-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Cat className="w-6 h-6 text-violet" />
              <span className="font-display text-xl text-foreground">
                Studio<span className="text-violet">.</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground font-body leading-relaxed max-w-sm">
              {t('footer.tagline')}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm text-foreground mb-4">{t('footer.nav')}</h4>
            <ul className="space-y-2">
              {navKeys.map(({ href, key }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm text-muted-foreground hover:text-violet transition-colors font-body"
                  >
                    {t(key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm text-foreground mb-4">{t('footer.social')}</h4>
            <div className="flex flex-wrap gap-2">
              {footerSocials.map(({ icon: Icon, Component, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg border border-white/5 text-muted-foreground hover:text-violet hover:border-violet/20 transition-all duration-300"
                  aria-label={label}
                >
                  {Component ? (
                    <Component className="w-4 h-4" />
                  ) : Icon ? (
                    <Icon className="w-4 h-4" />
                  ) : null}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground font-body">
            {t('footer.made')} <Heart className="inline w-3 h-3 text-violet mx-0.5" /> {t('footer.cats')}
          </p>
          <button
            onClick={scrollToTop}
            className="p-2 rounded-full border border-white/10 text-muted-foreground hover:text-violet hover:border-violet/30 transition-all duration-300"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
