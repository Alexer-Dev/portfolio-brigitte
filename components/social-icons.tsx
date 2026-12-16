import { Instagram, Linkedin, Twitter, Mail } from 'lucide-react';

const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, viewBox: '0 0 24 24' };

export function TikTokIcon({ className }: { className?: string }) {
  return <svg className={className} {...base}><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></svg>;
}
export function PinterestIcon({ className }: { className?: string }) {
  return <svg className={className} {...base}><circle cx="12" cy="12" r="10" /><path d="M8 20l4-9" /><path d="M10.7 14c.4 1 1.3 1.6 2.4 1.6 2 0 3.3-1.8 3.3-3.9 0-2-1.5-3.5-3.6-3.5-2.6 0-4 1.8-4 3.6 0 .9.4 1.7 1.1 2" /></svg>;
}
export function WhatsAppIcon({ className }: { className?: string }) {
  return <svg className={className} {...base}><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" /><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" /></svg>;
}

export function SocialIcon({ id, className }: { id: string; className?: string }) {
  switch (id) {
    case 'instagram': return <Instagram className={className} />;
    case 'linkedin': return <Linkedin className={className} />;
    case 'x': return <Twitter className={className} />;
    case 'tiktok': return <TikTokIcon className={className} />;
    case 'pinterest': return <PinterestIcon className={className} />;
    case 'whatsapp': return <WhatsAppIcon className={className} />;
    default: return <Mail className={className} />;
  }
}

export function BehanceIcon({ className }: { className?: string }) {
  return <svg className={className} {...base}><path d="M3 12h6.5a3.5 3.5 0 1 0 0-7H3v14h7a4 4 0 1 0 0-8" /><path d="M15 7h6" /><path d="M15 17c3.31 0 6-2.69 6-6s-2.69-6-6-6" /></svg>;
}
