'use client';

import { useI18n } from '@/lib/i18n';
import SocialLinks from '@/components/social-links';
import { Sparkle } from '@/components/ornaments';

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer>
      <div className="bg-primary/70 py-4 text-center text-xs tracking-[0.2em] text-champagne flex items-center justify-center gap-3">
        {t('thanks')} <Sparkle className="w-3 h-3" twinkle />
      </div>
      <div className="border-t border-white/10 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-sm text-foreground/50">© {new Date().getFullYear()} Brigitte Escorihuela · {t('footer.rights')}</p>
          <SocialLinks />
        </div>
      </div>
    </footer>
  );
}
