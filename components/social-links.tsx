import { SOCIALS } from '@/lib/data';
import { SocialIcon } from '@/components/social-icons';
import { cn } from '@/lib/utils';

export default function SocialLinks({ className, labels = false }: { className?: string; labels?: boolean }) {
  const active = SOCIALS.filter((s) => s.href);
  return (
    <ul className={cn('flex flex-wrap items-center gap-3', className)}>
      {active.map((s) => (
        <li key={s.id}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className="flex items-center gap-2 h-11 px-3.5 min-w-[44px] justify-center rounded-full border border-champagne/30 text-champagne hover:bg-champagne hover:text-background transition-colors"
          >
            <SocialIcon id={s.id} className="w-[18px] h-[18px]" />
            {labels && <span className="text-sm">{s.label}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
