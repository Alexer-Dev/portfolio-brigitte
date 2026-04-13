'use client';

import { Star, Sparkles, Zap, Cat } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

const itemKeys = [
  { key: 'marquee.social', icon: Sparkles },
  { key: 'marquee.content', icon: Star },
  { key: 'marquee.brand', icon: Zap },
  { key: 'marquee.cat', icon: Cat },
  { key: 'marquee.viral', icon: Star },
  { key: 'marquee.community', icon: Sparkles },
  { key: 'marquee.analytics', icon: Zap },
  { key: 'marquee.story', icon: Star },
];

export default function MarqueeBand() {
  const { t } = useI18n();

  return (
    <div className="relative py-6 border-y border-white/5 overflow-hidden bg-white/[0.01]">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...itemKeys, ...itemKeys].map(({ key, icon: Icon }, i) => (
          <div key={i} className="flex items-center gap-3 mx-8">
            <Icon className="w-4 h-4 text-violet/40 flex-shrink-0" />
            <span className="font-mono text-sm tracking-widest uppercase text-muted-foreground/40">
              {t(key)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
