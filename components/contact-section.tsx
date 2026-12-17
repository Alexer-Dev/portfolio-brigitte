'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Send, Mail, Instagram } from 'lucide-react';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';
import { useI18n } from '@/lib/i18n';
import { PROFILE } from '@/lib/data';
import SocialLinks from '@/components/social-links';
import { Sparkle, Swirl, CornerLines, Orbit } from '@/components/ornaments';

export default function ContactSection() {
  const { t } = useI18n();
  const ref = useScrollReveal();
  const [f, setF] = useState({ name: '', email: '', message: '' });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF((p) => ({ ...p, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`${f.name} — Portfolio`);
    const body = encodeURIComponent(`${f.message}\n\n${f.name}\n${f.email}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const input = 'w-full h-12 px-4 bg-card border border-white/10 text-foreground placeholder:text-foreground/30 focus:border-champagne/60 focus:outline-none';

  return (
    <section id="contact" ref={ref} className="relative py-28 px-6 overflow-hidden">
      <Orbit className="absolute -right-24 top-10 w-[520px] hidden lg:block" />
      <CornerLines className="absolute right-4 bottom-10 w-20 hidden lg:block rotate-180" />
      <div className="max-w-6xl mx-auto relative">
        <div className="reveal">
          <h2 className="text-4xl sm:text-6xl text-champagne leading-[1.05] max-w-3xl">{t('cta.title')} <Sparkle className="w-6 h-6 align-top" twinkle /></h2>
          <p className="mt-5 text-foreground/70 text-lg max-w-xl whitespace-pre-line">{t('cta.sub')}</p>
        </div>

        <div className="mt-14 grid lg:grid-cols-[auto_1fr_1.1fr] gap-10 lg:gap-14 items-start">
          <div className="reveal relative w-48 sm:w-56 mx-auto lg:mx-0">
            <div className="border border-white/15 bg-card aspect-[4/5] overflow-hidden">
              <Image src="/brigitte-cutout.webp" alt="" aria-hidden width={894} height={1252} className="w-full h-full object-cover object-top grayscale contrast-110" style={{ WebkitMaskImage: 'linear-gradient(to bottom, #000 60%, transparent 100%)', maskImage: 'linear-gradient(to bottom, #000 60%, transparent 100%)' }} />
            </div>
            <Swirl className="absolute -bottom-10 -left-10 w-40 -z-10" />
          </div>

          <div className="reveal" style={{ transitionDelay: '.05s' }}>
            <p className="font-display text-xl text-champagne">{t('cta.open')}</p>
            <ul className="mt-6 space-y-2">
              <li><a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-3 text-foreground/85 hover:text-champagne min-h-[44px] break-all"><Mail className="w-5 h-5 text-champagne shrink-0" />{PROFILE.email}</a></li>
              <li><a href={PROFILE.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-foreground/85 hover:text-champagne min-h-[44px]"><Instagram className="w-5 h-5 text-champagne shrink-0" />{PROFILE.instagramHandle}</a></li>
            </ul>
            <SocialLinks className="mt-6" labels />
          </div>

          <form onSubmit={submit} className="reveal space-y-4" style={{ transitionDelay: '.1s' }}>
            <label className="block"><span className="text-sm text-foreground/60">{t('contact.name')}</span>
              <input required value={f.name} onChange={set('name')} autoComplete="name" className={`${input} mt-1.5`} /></label>
            <label className="block"><span className="text-sm text-foreground/60">{t('contact.email')}</span>
              <input required type="email" value={f.email} onChange={set('email')} autoComplete="email" className={`${input} mt-1.5`} /></label>
            <label className="block"><span className="text-sm text-foreground/60">{t('contact.message')}</span>
              <textarea required rows={4} value={f.message} onChange={set('message')} className={`${input} mt-1.5 h-auto py-3`} /></label>
            <button type="submit" className="inline-flex items-center gap-2 h-12 px-8 rounded-full bg-champagne text-background text-sm font-medium hover:bg-champagne-soft transition-colors">
              {t('contact.send')} <Send className="w-4 h-4" />
            </button>
            <p className="text-xs text-foreground/40">{t('contact.hint')}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
