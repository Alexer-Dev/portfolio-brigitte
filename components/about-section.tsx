'use client';

import { useScrollReveal } from '@/hooks/use-scroll-reveal';
import { useI18n } from '@/lib/i18n';
import {
  Cat,
  Instagram,
  Youtube,
  Twitter,
  Facebook,
  Palette,
  TrendingUp,
  Camera,
  PenTool,
  Zap,
  Heart,
} from 'lucide-react';

const skills = [
  { icon: Instagram, label: 'Instagram' },
  { icon: Youtube, label: 'YouTube' },
  { icon: Twitter, label: 'Twitter/X' },
  { icon: Facebook, label: 'Facebook' },
  { icon: Camera, label: 'Photography' },
  { icon: PenTool, label: 'Copywriting' },
  { icon: Palette, label: 'Design' },
  { icon: TrendingUp, label: 'Analytics' },
  { icon: Zap, label: 'Ads Manager' },
];

export default function AboutSection() {
  const revealRef = useScrollReveal();
  const { t } = useI18n();

  return (
    <section id="about" className="relative py-32 px-6" ref={revealRef}>
      <div className="max-w-7xl mx-auto">
        <div className="scroll-reveal mb-16">
          <span className="font-mono text-xs tracking-widest text-violet uppercase">
            {t('about.tag')}
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display mt-3">
            {t('about.title1')}
            <br />
            {t('about.title2')} <span className="text-violet italic">{t('about.title3')}</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="scroll-reveal-left">
            <div className="relative aspect-[4/5] max-w-md">
              <div className="absolute inset-0 bg-gradient-to-br from-violet/20 to-transparent rounded-2xl" />
              <img
                src="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Social media manager at work"
                className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute -bottom-4 -right-4 bg-card border border-white/10 rounded-xl p-4 violet-glow-sm">
                <div className="flex items-center gap-2">
                  <Cat className="w-5 h-5 text-violet" />
                  <span className="font-mono text-sm text-foreground">{t('about.cat')}</span>
                </div>
              </div>
              <div className="absolute -top-4 -left-4 bg-card border border-white/10 rounded-xl px-3 py-2">
                <span className="font-mono text-xs text-violet">{t('about.exp')}</span>
              </div>
            </div>
          </div>

          <div className="scroll-reveal-right space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t('about.p1')}
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t('about.p2')}
              <Heart className="inline w-4 h-4 text-violet mx-1" />
              {t('about.p2b')}
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t('about.p3')}
            </p>

            <div className="pt-6">
              <h3 className="font-display text-xl mb-6 text-foreground">
                {t('about.skills')}
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {skills.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-white/5 bg-white/[0.02] hover:border-violet/30 hover:bg-violet/5 transition-all duration-300 group"
                  >
                    <Icon className="w-4 h-4 text-muted-foreground group-hover:text-violet transition-colors" />
                    <span className="text-xs font-body text-muted-foreground group-hover:text-foreground transition-colors">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
