'use client';

import { Instagram, Linkedin, Twitter } from 'lucide-react';
import { TikTokIcon, PinterestIcon } from '@/components/social-icons';
import { useI18n } from '@/lib/i18n';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';

const socialLinks = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { Component: TikTokIcon, label: 'TikTok', href: '#' },
  { Component: PinterestIcon, label: 'Pinterest', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Twitter, label: 'X (Twitter)', href: '#' },
];

export default function SocialBox() {
  const { t } = useI18n();
  const ref = useScrollReveal();

  return (
    <section className="relative py-10">
      <div
        ref={ref}
        className="scroll-reveal max-w-7xl mx-auto px-6 lg:px-12"
      >
        <h3 className="text-lg font-display text-center mb-6 text-muted-foreground">
          {t('hero.social.title')}
        </h3>

        <div className="flex items-center justify-center gap-6 sm:gap-8">
          {socialLinks.map(({ icon: Icon, Component, label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-2"
              aria-label={label}
            >
              <div className="flex items-center justify-center w-12 h-12 rounded-xl border border-white/10 bg-white/[0.03] text-muted-foreground group-hover:text-violet group-hover:border-violet/30 group-hover:bg-violet/5 transition-all duration-300 group-hover:scale-110">
                {Component ? (
                  <Component className="w-5 h-5" />
                ) : Icon ? (
                  <Icon className="w-5 h-5" />
                ) : null}
              </div>
              <span className="text-[11px] font-body text-muted-foreground/60 group-hover:text-foreground/80 transition-colors duration-300">
                {label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
