'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useScrollReveal } from '@/hooks/use-scroll-reveal';
import { useI18n } from '@/lib/i18n';
import { Send, Mail, MapPin, Cat, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import { BehanceIcon, WhatsAppIcon } from '@/components/social-icons';
import { cn } from '@/lib/utils';

const contactSocials = [
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { Component: BehanceIcon, label: 'Behance', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Twitter, label: 'X', href: '#' },
  { Component: WhatsAppIcon, label: 'WhatsApp', href: '#' },
  { icon: Mail, label: 'Email', href: 'mailto:hello@studio.com' },
];

export default function ContactSection() {
  const { t } = useI18n();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const revealRef = useScrollReveal();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('sending');
    const { error } = await supabase.from('contact_messages').insert([formData]);

    if (error) {
      setStatus('error');
    } else {
      setStatus('sent');
      setFormData({ name: '', email: '', message: '' });
    }

    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <section id="contact" className="relative py-32 px-6" ref={revealRef}>
      <div className="max-w-7xl mx-auto">
        <div className="scroll-reveal mb-16">
          <span className="font-mono text-xs tracking-widest text-violet uppercase">
            {t('contact.tag')}
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display mt-3">
            {t('contact.title1')} <span className="text-violet italic">{t('contact.title2')}</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <div className="scroll-reveal-left">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-xs font-mono text-muted-foreground uppercase tracking-widest mb-2">
                  {t('contact.name')}
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-transparent border-b border-white/10 focus:border-violet pb-3 text-foreground font-body outline-none transition-colors placeholder:text-muted-foreground/30"
                  placeholder={t('contact.name.placeholder')}
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-muted-foreground uppercase tracking-widest mb-2">
                  {t('contact.email')}
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-transparent border-b border-white/10 focus:border-violet pb-3 text-foreground font-body outline-none transition-colors placeholder:text-muted-foreground/30"
                  placeholder={t('contact.email.placeholder')}
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-mono text-muted-foreground uppercase tracking-widest mb-2">
                  {t('contact.message')}
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="w-full bg-transparent border-b border-white/10 focus:border-violet pb-3 text-foreground font-body outline-none transition-colors resize-none placeholder:text-muted-foreground/30"
                  placeholder={t('contact.message.placeholder')}
                  required
                />
              </div>
              <button
                type="submit"
                disabled={status === 'sending'}
                className={cn(
                  'flex items-center gap-2 px-8 py-3 rounded-full font-body text-sm tracking-wide transition-all duration-300',
                  status === 'sent'
                    ? 'bg-green-600 text-white'
                    : status === 'error'
                    ? 'bg-red-600 text-white'
                    : 'bg-violet text-white hover:bg-violet-light violet-glow hover:scale-105'
                )}
              >
                {status === 'sending' && t('contact.sending')}
                {status === 'sent' && t('contact.sent')}
                {status === 'error' && t('contact.error')}
                {status === 'idle' && (
                  <>
                    {t('contact.send')}
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="scroll-reveal-right space-y-10">
            <div>
              <h3 className="font-display text-2xl text-foreground mb-6">{t('contact.getintouch')}</h3>
              <div className="space-y-4">
                <a
                  href="mailto:hello@studio.com"
                  className="flex items-center gap-3 text-muted-foreground hover:text-violet transition-colors group"
                >
                  <div className="p-2 rounded-lg border border-white/10 group-hover:border-violet/30 transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="font-body text-sm">hello@studio.com</span>
                </a>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <div className="p-2 rounded-lg border border-white/10">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="font-body text-sm">{t('contact.location')}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-display text-lg text-foreground mb-4">{t('contact.followme')}</h4>
              <div className="flex flex-wrap gap-3">
                {contactSocials.map(({ icon: Icon, Component, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl border border-white/10 text-muted-foreground hover:text-violet hover:border-violet/30 hover:bg-violet/5 transition-all duration-300"
                    aria-label={label}
                  >
                    {Component ? (
                      <Component className="w-5 h-5" />
                    ) : Icon ? (
                      <Icon className="w-5 h-5" />
                    ) : null}
                  </a>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-xl border border-white/5 bg-white/[0.02]">
              <div className="flex items-center gap-3 mb-3">
                <Cat className="w-5 h-5 text-violet" />
                <span className="font-display text-base text-foreground">{t('contact.funfact')}</span>
              </div>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">
                {t('contact.funtext')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
